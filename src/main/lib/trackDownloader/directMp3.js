const fs = require('fs').promises;
const NodeID3 = require('node-id3');

const ID3_HEADER_SIZE = 10;
const MAX_TAG_SIZE = 16 * 1024 * 1024;
const AUDIO_BUFFER_SIZE = 256 * 1024;
const SAMPLE_RATES = [44100, 48000, 32000];
const MPEG1_BITRATES = [0, 32, 40, 48, 56, 64, 80, 96, 112, 128, 160, 192, 224, 256, 320];
const MPEG2_BITRATES = [0, 8, 16, 24, 32, 40, 48, 56, 64, 80, 96, 112, 128, 144, 160];
const MPEG_FORMAT_MASK = 0x00180c00; // MPEG version and sample rate index
const TEXT_FRAMES = {
    artist: 'TPE1',
    title: 'TIT2',
    album: 'TALB',
    date: 'TYER',
    genre: 'TCON',
    isrc: 'TSRC',
};

function readSynchsafeSize(buffer, offset) {
    const bytes = buffer.subarray(offset, offset + 4);
    if (bytes.some((byte) => byte & 0x80)) return -1;
    return bytes.reduce((size, byte) => size * 128 + byte, 0);
}

async function readBytes(file, buffer, length, position, signal) {
    for (let offset = 0; offset < length;) {
        signal?.throwIfAborted();
        const { bytesRead } = await file.read(buffer, offset, length - offset, position + offset);
        if (!bytesRead) throw new Error('MP3 input ended unexpectedly');
        offset += bytesRead;
    }
    signal?.throwIfAborted();
}

async function writeBytes(file, buffer, length, signal) {
    for (let offset = 0; offset < length;) {
        signal?.throwIfAborted();
        const { bytesWritten } = await file.write(buffer, offset, length - offset);
        if (!bytesWritten) throw new Error('Failed to write MP3 output');
        offset += bytesWritten;
    }
}

async function getAudioStart(source, size, replaced, signal) {
    const header = Buffer.alloc(ID3_HEADER_SIZE);
    await readBytes(source, header, header.length, 0, signal);
    if (header.toString('latin1', 0, 3) !== 'ID3') return 0;

    const version = header[3];
    const tagSize = readSynchsafeSize(header, 6);
    const tagEnd = ID3_HEADER_SIZE + tagSize;
    if ((version !== 3 && version !== 4) || header[4] !== 0 || header[5] !== 0 || tagSize < 0 || tagSize > MAX_TAG_SIZE || tagEnd >= size) return;

    const body = Buffer.allocUnsafe(tagSize);
    await readBytes(source, body, body.length, ID3_HEADER_SIZE, signal);
    for (let offset = 0; offset < body.length;) {
        if (body[offset] === 0) {
            if (body.subarray(offset).some((byte) => byte !== 0)) return;
            break;
        }
        const frameStart = offset + ID3_HEADER_SIZE;
        if (frameStart > body.length || body.readUInt16BE(offset + 8) !== 0) return;
        const identifier = body.toString('latin1', offset, offset + 4);
        if (!replaced.has(identifier)) return;
        const frameSize = version === 4 ? readSynchsafeSize(body, offset + 4) : body.readUInt32BE(offset + 4);
        if (frameSize <= 0 || frameStart + frameSize > body.length) return;
        offset = frameStart + frameSize;
    }
    return tagEnd;
}

function getFrameSize(header) {
    if (header >>> 21 !== 0x7ff || ((header >>> 17) & 3) !== 1 || (header & 3) === 2) return 0;

    const version = (header >>> 19) & 3;
    const baseSampleRate = SAMPLE_RATES[(header >>> 10) & 3];
    const bitrate = (version === 3 ? MPEG1_BITRATES : MPEG2_BITRATES)[(header >>> 12) & 15];
    if (version === 1 || !baseSampleRate || !bitrate) return 0;

    const sampleRate = baseSampleRate / (version === 3 ? 1 : version === 2 ? 2 : 4);
    const padding = (header >>> 9) & 1;
    return Math.floor(((version === 3 ? 144000 : 72000) * bitrate) / sampleRate) + padding;
}

async function writeDirectMp3({ input, output, tags, cover, lyricsFrames, signal }) {
    signal?.throwIfAborted();
    if (cover && (cover.length < 5 || cover.readUIntBE(0, 3) !== 0xffd8ff || cover.readUInt16BE(cover.length - 2) !== 0xffd9)) return false;
    if ((cover?.length || 0) + (lyricsFrames?.length || 0) > MAX_TAG_SIZE) return false;

    // The FFmpeg path replaces the encoder tag and only maps the newly supplied artwork.
    const replaced = new Set(['APIC', 'TSSE']);
    const metadata = {};
    for (const [field, frame] of Object.entries(TEXT_FRAMES)) {
        const value = String(tags[field] ?? '');
        if (!value) continue;
        if (value.includes('\0')) return false;
        metadata[frame] = value;
        replaced.add(frame);
    }
    if (metadata.TYER) replaced.add('TDRC');
    if (cover) metadata.image = { mime: 'image/jpeg', description: 'Album cover', imageBuffer: cover };
    if (lyricsFrames?.length) {
        replaced.add('USLT');
        replaced.add('SYLT');
    }

    const source = await fs.open(input, 'r');
    let target;
    let complete = false;
    try {
        const stat = await source.stat();
        signal?.throwIfAborted();
        if (!stat.isFile() || stat.size < ID3_HEADER_SIZE) return false;
        const audioStart = await getAudioStart(source, stat.size, replaced, signal);
        if (audioStart === undefined) return false;

        const buffer = Buffer.allocUnsafe(AUDIO_BUFFER_SIZE);
        let format;
        let frames = 0;
        for (let position = audioStart; position < stat.size;) {
            const length = Math.min(buffer.length, stat.size - position);
            await readBytes(source, buffer, length, position, signal);

            // Advance only across complete MPEG frames. Reread the last partial frame with the next chunk.
            let offset = 0;
            while (offset + 4 <= length) {
                const header = buffer.readUInt32BE(offset);
                const frameSize = getFrameSize(header);
                format ??= header & MPEG_FORMAT_MASK;
                if (!frameSize || (header & MPEG_FORMAT_MASK) !== format) return false;
                if (offset + frameSize > length) break;
                offset += frameSize;
                frames++;
            }
            if (!offset || (length < buffer.length && offset !== length)) return false;

            if (!target) {
                const tag = NodeID3.create(metadata);
                let tagSize = tag.length - ID3_HEADER_SIZE + (lyricsFrames?.length || 0);
                if (tagSize > MAX_TAG_SIZE) return false;
                for (let index = 9; index >= 6; index--) {
                    tag[index] = tagSize & 0x7f;
                    tagSize >>>= 7;
                }
                signal?.throwIfAborted();
                target = await fs.open(output, 'wx');
                await writeBytes(target, tag, tag.length, signal);
                if (lyricsFrames?.length) await writeBytes(target, lyricsFrames, lyricsFrames.length, signal);
            }
            // Copy Xing/Info, VBRI, LAME gapless data, and every audio frame byte for byte.
            await writeBytes(target, buffer, offset, signal);
            position += offset;
        }
        if (frames < 2) return false;
        await target.close();
        signal?.throwIfAborted();
        complete = true;
        return true;
    } finally {
        try {
            await source.close();
        } finally {
            if (target && !complete) {
                try {
                    await target.close();
                } finally {
                    await fs.rm(output, { force: true });
                }
            }
        }
    }
}

exports.writeDirectMp3 = writeDirectMp3;
