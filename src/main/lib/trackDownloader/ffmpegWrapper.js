const Logger_js_1 = require('../../packages/logger/Logger.js');
const fs = require('fs').promises;
const fsSync = require('fs');
const path = require('path');
const { spawn } = require('child_process');
const { randomUUID } = require('crypto');
const { artists2string } = require('../utils.js');
const { getFfmpegUpdater } = require('../ffmpegInstaller.js');
const { createLyricsFrames, writeLyricsFrames } = require('./id3Lyrics.js');
const { writeDirectMp3 } = require('./directMp3.js');
const { writeDirectTags } = require('./directTags.js');

const STDERR_LIMIT = 8192;

function getReleaseYear(track) {
    const album = track?.albums?.[0];
    for (const value of [album?.year, album?.releaseDate, track?.year, track?.releaseDate]) {
        const year = String(value ?? '')
            .trim()
            .match(/^([1-9]\d{3})(?:$|-\d{2}-\d{2}(?:T|$))/)?.[1];
        if (year) return year;
    }
}

async function getCoverCodec(coverPath) {
    // The downloader uses a .jpg filename for every response, including PNG and WebP.
    let file;
    try {
        file = await fs.open(coverPath, 'r');
        const header = Buffer.alloc(3);
        await file.read(header, 0, header.length, 0);
        return header.readUIntBE(0, 3) === 0xffd8ff ? 'copy' : 'mjpeg';
    } catch (error) {
        if (error.code !== 'ENOENT') throw error;
    } finally {
        await file?.close();
    }
}

async function runProcess(command, args, logger, { signal, streamTo } = {}) {
    let transfer;
    await new Promise((resolve, reject) => {
        signal?.throwIfAborted();

        const child = spawn(command, args, {
            windowsHide: true,
            stdio: [streamTo ? 'pipe' : 'ignore', 'ignore', 'pipe'],
        });

        let stderr = '';
        let processError;
        let killTimer;
        const abortProcess = () => {
            if (child.kill('SIGTERM')) {
                killTimer = setTimeout(() => child.kill('SIGKILL'), 2000);
                killTimer.unref();
            }
        };

        signal?.addEventListener('abort', abortProcess, { once: true });
        child.stderr?.setEncoding('utf8').on('data', (chunk) => {
            stderr = (stderr + chunk).slice(-STDERR_LIMIT);
        });
        child.on('error', (error) => {
            processError = error;
        });
        if (streamTo) {
            child.stdin.on('error', (error) => {
                processError ??= error;
            });
            child.once('spawn', () => {
                transfer = streamTo(child.stdin).catch((error) => {
                    processError = error;
                    child.stdin.destroy();
                    abortProcess();
                });
            });
        }
        // Even on abort, keep the job alive until FFmpeg has released its files.
        child.once('close', async (code, exitSignal) => {
            // The input pipeline may report its final write error after the child exits.
            await transfer;
            clearTimeout(killTimer);
            signal?.removeEventListener('abort', abortProcess);
            if (signal?.aborted) return reject(signal.reason ?? new Error('ffmpeg aborted'));
            if (processError) return reject(processError);
            if (stderr) logger.warn(stderr);
            if (code === 0) resolve();
            else reject(new Error(`ffmpeg exited with ${exitSignal ? 'signal ' + exitSignal : 'code ' + code}`));
        });
    });
}

async function removeTemporaryFile(filepath, logger) {
    try {
        await fs.rm(filepath, { force: true });
    } catch (error) {
        logger.warn(`Failed to remove temporary file: ${error.message}`);
    }
}

// Different jobs may resolve to the same album/title or share an LRC basename.
// Serialize just the final replacements, including rollback, for that path.
const publishing = new Map();
async function publishTrack(stagedTrack, finalFilepath, lrc, signal, logger) {
    const { dir, name } = path.parse(path.resolve(finalFilepath));
    const key = path.join(dir, name).toLowerCase();
    const previous = publishing.get(key);
    const pending = (async () => {
        await previous?.catch(() => {});
        await commitFiles(stagedTrack, finalFilepath, lrc, signal, logger);
    })();
    publishing.set(key, pending);
    try {
        await pending;
    } finally {
        if (publishing.get(key) === pending) publishing.delete(key);
    }
}

async function commitFiles(stagedTrack, finalFilepath, lrc, signal, logger) {
    signal?.throwIfAborted();
    if (!lrc) return fs.rename(stagedTrack, finalFilepath);

    // A rename commits one file at a time. Publish the audio last and restore the
    // previous sidecar if the destination is locked or the download is canceled.
    const { dir, name } = path.parse(finalFilepath);
    const lyricsPath = path.join(dir, `${name}.lrc`);
    const stagedLyrics = `${stagedTrack}.lrc`;
    const backupLyrics = `${stagedLyrics}.bak`;
    let hasBackup = false;
    let lyricsPublished = false;
    try {
        await fs.writeFile(stagedLyrics, lrc, { flag: 'wx', signal });
        try {
            await fs.copyFile(lyricsPath, backupLyrics, fsSync.constants.COPYFILE_EXCL);
            hasBackup = true;
        } catch (error) {
            if (error.code !== 'ENOENT') throw error;
        }

        signal?.throwIfAborted();
        await fs.rename(stagedLyrics, lyricsPath);
        lyricsPublished = true;
        signal?.throwIfAborted();
        await fs.rename(stagedTrack, finalFilepath);
    } catch (error) {
        if (lyricsPublished) {
            if (hasBackup) {
                // Retain the backup for recovery if the rollback itself fails.
                hasBackup = false;
                await fs.rename(backupLyrics, lyricsPath);
            } else {
                await fs.rm(lyricsPath, { force: true });
            }
        }
        throw error;
    } finally {
        if (!lyricsPublished) await removeTemporaryFile(stagedLyrics, logger);
        if (hasBackup) await removeTemporaryFile(backupLyrics, logger);
    }
}

class FfmpegWrapper {
    constructor() {
        this.logger = new Logger_js_1.Logger('FfmpegWrapper');
        this._updater = getFfmpegUpdater(); // предполагается, что updater singleton
        this.ffmpegPath = this._updater.installPath;
    }

    pushMetadata(args, key, value) {
        if (value === undefined || value === null || value === '') return;
        // spawn receives literal arguments without a shell; escaping would alter the tag value.
        args.push('-metadata', `${key}=${String(value)}`);
    }

    async writeTrackFile(data, finalFilepath, tempDirPath, tempFilepath, fileExtension = undefined, lrc = undefined, options = {}) {
        const { signal } = options;
        signal?.throwIfAborted();
        if (!fsSync.existsSync(tempDirPath) || (!options.streamTo && !fsSync.existsSync(tempFilepath))) {
            throw new Error(`Temporary ffmpeg input is missing: ${tempFilepath}`);
        }

        const coverPath = path.join(tempDirPath, '400x400.jpg');
        const coverCodec = options.coverCodec === undefined ? await getCoverCodec(coverPath) : options.coverCodec;

        const args = ['-nostats', '-hide_banner', '-loglevel', 'error', '-nostdin'];
        const lyricsFrames = fileExtension === 'mp3' && lrc ? createLyricsFrames(lrc) : undefined;

        // Input
        if (options.streamTo) args.push('-xerror', '-i', 'pipe:0');
        else args.push('-i', tempFilepath);

        // Cover
        if (coverCodec) {
            args.push('-i', coverPath);
        }

        // Maps
        args.push('-map', '0:a');
        if (coverCodec) {
            args.push('-map', '1:v');
        }

        // Keep the downloaded audio bitstream. For raw MP3 this avoids a useless decode/re-encode pass.
        args.push('-c:a', 'copy');

        if (fileExtension === 'mp3') {
            // Windows Explorer reliably reads cover art from ID3v2.3.
            args.push('-id3v2_version', '3');
            if (lyricsFrames?.length) {
                // Reserve space for USLT/SYLT so adding lyrics does not rewrite the audio.
                args.push('-metadata_header_padding', String(lyricsFrames.length + 10));
                args.push('-metadata', 'lyrics=');
            }
        }

        // Cover embedding
        if (coverCodec) {
            args.push('-c:v', coverCodec, '-metadata:s:v', 'title=Album cover', '-metadata:s:v', 'comment=Cover (front)', '-disposition:v', 'attached_pic');
        }

        const tags = {
            artist: artists2string(data.track?.artists),
            title: data.track?.title,
            album: data.track?.albums?.[0]?.title,
            date: getReleaseYear(data.track),
            genre: data.track?.albums?.[0]?.genre,
            isrc: data.track?.isrc,
        };
        for (const [key, value] of Object.entries(tags)) {
            this.pushMetadata(args, key === 'isrc' ? (fileExtension === 'mp3' ? 'TSRC' : 'ISRC') : key, value);
        }

        // Keep FFmpeg's format detection and the final rename on the destination filesystem.
        const stagedTrack = path.join(path.dirname(finalFilepath), `.pulsesync-${randomUUID()}${path.extname(finalFilepath)}`);
        args.push('-n', stagedTrack);

        try {
            let direct = false;
            if (options.directFlacMp4 && !options.streamTo && data.codec === 'flac-mp4' && fileExtension === 'flac' && (!coverCodec || coverCodec === 'copy')) {
                const { writeDirectFlacMp4 } = require('./directFlacMp4.js');
                const cover = coverCodec ? await fs.readFile(coverPath, { signal }) : undefined;
                direct = await writeDirectFlacMp4({
                    input: tempFilepath,
                    output: stagedTrack,
                    extension: fileExtension,
                    tags,
                    cover,
                    ffmpegPath: this.ffmpegPath,
                    signal,
                });
            }
            if (options.directTags && !options.streamTo && data.codec !== 'flac-mp4' && (!coverCodec || coverCodec === 'copy')) {
                const cover = coverCodec ? await fs.readFile(coverPath, { signal }) : undefined;
                const write = fileExtension === 'mp3' ? writeDirectMp3 : writeDirectTags;
                direct = await write({ input: tempFilepath, output: stagedTrack, extension: fileExtension, tags, cover, lyricsFrames, signal });
            }
            if (!direct) {
                await runProcess(this.ffmpegPath, args, this.logger, options);
                if (lyricsFrames?.length) await writeLyricsFrames(stagedTrack, lyricsFrames, options);
            }
            await publishTrack(stagedTrack, finalFilepath, lrc, signal, this.logger);
            return direct ? 'direct-' + fileExtension : options.streamTo ? 'stream' : 'ffmpeg';
        } catch (error) {
            if (error.code !== 'EEXIST') await removeTemporaryFile(stagedTrack, this.logger);
            if (!signal?.aborted) this.logger.error(`Failed to write track file: ${error.message}`);
            throw error;
        }
    }

    async extractFromMp4(...args) {
        return this.writeTrackFile(...args);
    }
}

exports.FfmpegWrapper = FfmpegWrapper;
