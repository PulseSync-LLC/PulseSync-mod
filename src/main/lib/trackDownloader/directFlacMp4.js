'use strict';

const fs = require('node:fs/promises');
const { execFile } = require('node:child_process');
const { promisify } = require('node:util');

const COPY_BYTES = 1024 * 1024;
const MAX_MOVIE = 8 * 1024 * 1024;
const FLAC_PADDING = Buffer.alloc(8192);
const BOX_TYPES = new Set(['ftyp', 'uuid', 'free', 'skip', 'moov', 'mdat']);
const run = promisify(execFile);

class UnsupportedFlacMp4 extends Error {}

function check(condition) {
    if (!condition) throw new UnsupportedFlacMp4();
}

async function read(source, position, data, signal) {
    for (let done = 0; done < data.length;) {
        signal?.throwIfAborted();
        const { bytesRead } = await source.read(data, done, data.length - done, position + done);
        check(bytesRead > 0);
        done += bytesRead;
    }
    return data;
}

async function write(target, data, signal) {
    for (let done = 0; done < data.length;) {
        signal?.throwIfAborted();
        const { bytesWritten } = await target.write(data, done, data.length - done);
        if (!bytesWritten) throw new Error('Failed to write FLAC output');
        done += bytesWritten;
    }
}

// Only ordinary, single-track, self-contained files. Duplicate boxes, extended
// sizes and fragmented media go through the full demuxer.
function boxes(buffer, offset = 0) {
    const result = Object.create(null);
    for (let count = 0; offset < buffer.length; count++) {
        check(count < 128 && offset + 8 <= buffer.length);
        const length = buffer.readUInt32BE(offset);
        const type = buffer.toString('latin1', offset + 4, offset + 8);
        check(!result[type] && length >= 8 && offset + length <= buffer.length);
        result[type] = buffer.subarray(offset + 8, offset + length);
        offset += length;
    }
    return result;
}

function table(buffer, stride) {
    check(buffer?.length >= 8 && buffer.readUInt32BE() === 0);
    const count = buffer.readUInt32BE(4);
    check(count && count * stride === buffer.length - 8);
    return count;
}

function parseMovie(movie) {
    check(movie.trak && movie.mvhd?.length >= 20 && !movie.mvex && !movie.meta && !movie.cmov);
    let hasEncoder = false;
    if (movie.udta) {
        const udta = boxes(movie.udta);
        check(udta.meta?.length >= 4 && Object.keys(udta).length === 1);
        const { ilst } = boxes(udta.meta, 4);
        check(ilst);
        const keys = Object.keys(boxes(ilst));
        check(!keys.length || (keys.length === 1 && keys[0] === '©too'));
        hasEncoder = keys.length === 1;
    }
    const track = boxes(movie.trak);
    check(track.mdia && !track.udta);
    const mdia = boxes(track.mdia);
    check(mdia.hdlr?.toString('latin1', 8, 12) === 'soun' && mdia.minf && mdia.mdhd?.length >= 20 && mdia.mdhd[0] === 0);
    const minf = boxes(mdia.minf);
    check(minf.dinf && minf.stbl);
    const { dref } = boxes(minf.dinf);
    check(dref?.length === 20 && dref.readUInt32BE() === 0 && dref.readUInt32BE(4) === 1 && boxes(dref, 8)['url ']?.readUInt32BE() === 1);
    const stbl = boxes(minf.stbl);
    const { stsd, stts } = stbl;
    check(stsd?.length >= 16 && stsd.readUInt32BE() === 0 && stsd.readUInt32BE(4) === 1 && !stbl.ctts && !stbl.co64 && !stbl.stz2);
    const { fLaC } = boxes(stsd, 8);
    check(fLaC?.length >= 28 && fLaC.length === stsd.length - 16 && fLaC.readUInt16BE(6) === 1 && fLaC.readUInt16BE(8) === 0);
    const { dfLa } = boxes(fLaC, 28);
    check(dfLa?.length === 42 && dfLa.readUInt32BE() === 0 && dfLa.readUInt32BE(4) === 0x80000022);
    const streamInfo = dfLa.subarray(8);
    const rate = streamInfo.readUInt32BE(10) >>> 12;
    const samples = streamInfo.readUIntBE(13, 5) % 2 ** 36;
    check(rate > 0 && samples > 0 && rate === mdia.mdhd.readUInt32BE(12) && samples === mdia.mdhd.readUInt32BE(16));
    if (track.edts) {
        const { elst } = boxes(track.edts);
        const scale = movie.mvhd.readUInt32BE(12);
        check(movie.mvhd[0] === 0 && scale > 0 && table(elst, 12) === 1 && elst.readUInt32BE(12) === 0 && elst.readUInt32BE(16) === 65536);
        check(Math.abs(elst.readUInt32BE(8) - (samples * scale) / rate) <= Math.min(1, scale / 1000));
    }
    const count = table(stts, 8);
    let duration = 0;
    let frames = 0;
    for (let i = 0; i < count; i++) {
        const n = stts.readUInt32BE(8 + i * 8);
        const delta = stts.readUInt32BE(12 + i * 8);
        check(n && delta && delta <= 65535);
        duration += n * delta;
        frames += n;
    }
    check(duration === samples && frames <= 262144);
    return { stbl, streamInfo, frames, hasEncoder };
}

// stco points to the first sample in each chunk. There can be unrelated bytes
// between chunks, so never copy mdat wholesale. Split long chunks on frame boundaries.
function planChunks({ stco, stsc, stsz }, frames, start, end) {
    const count = table(stco, 4);
    const runs = table(stsc, 12);
    check(count <= frames && count <= 16384 && runs <= count && stsc.readUInt32BE(8) === 1);
    check(stsz?.length === 12 + frames * 4 && stsz.readBigUInt64BE() === 0n && stsz.readUInt32BE(8) === frames);
    const spans = [];
    let run = 0;
    let frame = 0;
    let previousEnd = start;
    for (let chunk = 1; chunk <= count; chunk++) {
        if (run + 1 < runs && stsc.readUInt32BE(20 + run * 12) === chunk) run++;
        const n = stsc.readUInt32BE(12 + run * 12);
        check(n && n + frame <= frames && stsc.readUInt32BE(16 + run * 12) === 1);
        let offset = stco.readUInt32BE(4 + chunk * 4);
        check(offset >= previousEnd);
        let first = frame;
        let length = 0;
        for (let j = 0; j < n; j++, frame++) {
            const size = stsz.readUInt32BE(12 + frame * 4);
            check(size >= 8 && size <= COPY_BYTES);
            if (length + size > COPY_BYTES) {
                spans.push({ offset, length, first, last: frame });
                offset += length;
                first = frame;
                length = 0;
            }
            length += size;
        }
        check(offset + length <= end);
        spans.push({ offset, length, first, last: frame });
        previousEnd = offset + length;
    }
    check(run + 1 === runs && frame === frames);
    return spans;
}

async function inspect(source, signal) {
    const { size } = await source.stat();
    let ftyp, movie, start, end;
    const header = Buffer.alloc(8);
    for (let offset = 0, count = 0; offset < size; count++) {
        check(count < 32 && offset + 8 <= size);
        await read(source, offset, header, signal);
        const length = header.readUInt32BE();
        const type = header.toString('latin1', 4);
        check(BOX_TYPES.has(type) && (offset === 0) === (type === 'ftyp') && length >= 8 && offset + length <= size);
        if (type === 'ftyp') {
            check(length >= 20 && length <= 128 && length % 4 === 0);
            ftyp = await read(source, offset + 8, Buffer.alloc(length - 8), signal);
        } else if (type === 'moov') {
            check(!movie && length <= MAX_MOVIE);
            movie = boxes(await read(source, offset + 8, Buffer.alloc(length - 8), signal));
        } else if (type === 'mdat') {
            check(!start);
            start = offset + 8;
            end = offset + length;
        }
        offset += length;
    }
    check(ftyp && movie && start);
    const { stbl, streamInfo, frames, hasEncoder } = parseMovie(movie);
    const spans = planChunks(stbl, frames, start, end);
    return { ftyp, hasEncoder, streamInfo, spans, sizes: stbl.stsz };
}

function picture(cover) {
    check(cover.length >= 4 && cover.length <= 0xffffff - 53 && cover.readUInt16BE() === 0xffd8);
    for (let pos = 2; pos + 4 <= cover.length && cover[pos] === 255;) {
        const marker = cover[pos + 1];
        const size = cover.readUInt16BE(pos + 2);
        check(size >= 2 && pos + 2 + size <= cover.length && marker !== 0xda);
        if (marker === 0xc0 || marker === 0xc2) {
            check(size >= 11 && cover[pos + 4] === 8);
            const components = cover[pos + 9];
            const sampling = cover[pos + 11];
            check((components === 1 && size === 11) || (components === 3 && size === 17 && cover[pos + 14] === 17 && cover[pos + 17] === 17));
            const depth = components === 1 ? 8 : { 17: 24, 18: 16, 33: 16, 34: 12, 65: 12 }[sampling];
            const width = cover.readUInt16BE(pos + 7);
            const height = cover.readUInt16BE(pos + 5);
            check(width && height && depth);
            const header = Buffer.alloc(53);
            header.writeUInt32BE(3);
            header.writeUInt32BE(10, 4);
            header.write('image/jpeg', 8);
            header.writeUInt32BE(11, 18);
            header.write('Album cover', 22);
            header.writeUInt32BE(width, 33);
            header.writeUInt32BE(height, 37);
            header.writeUInt32BE(depth, 41);
            header.writeUInt32BE(cover.length, 49);
            return Buffer.concat([header, cover]);
        }
        pos += size + 2;
    }
    throw new UnsupportedFlacMp4();
}

// Keep the installed muxer's metadata layout for byte-for-byte benchmark comparisons.
// Query its version once, even when multiple writers start at the same time.
let vendorPath, vendorTask;
async function getVendor(ffmpegPath) {
    if (!vendorTask || vendorPath !== ffmpegPath) {
        vendorPath = ffmpegPath;
        vendorTask = run(ffmpegPath, ['-version'], { windowsHide: true, timeout: 5000 })
            .then(({ stdout }) => {
                const version = /^libavformat\s+(\d+)\.\s*(\d+)\.\s*(\d+)/m.exec(stdout);
                return version && 'Lavf' + version.slice(1).join('.');
            })
            .catch(() => null);
    }
    return vendorTask;
}

function comments({ ftyp, hasEncoder }, tags, vendor) {
    const values = [];
    for (const [key, value] of Object.entries(tags)) {
        if (value == null || value === '') continue;
        check(Buffer.byteLength(String(value)) <= 1024 * 1024 && !String(value).includes('\0'));
        values.push((key === 'isrc' ? 'ISRC' : key) + '=' + value);
    }
    // libavformat fills the slot vacated by an input encoder tag with the last added field.
    if (hasEncoder && values.length) values.unshift(values.pop());
    const fields = [
        'major_brand=' + ftyp.toString('latin1', 0, 4),
        'minor_version=' + ftyp.readUInt32BE(4),
        'compatible_brands=' + ftyp.toString('latin1', 8),
        ...values,
        'encoder=' + vendor,
    ];
    const word = (n) => {
        const result = Buffer.alloc(4);
        result.writeUInt32LE(n);
        return result;
    };
    const field = (value) => [word(Buffer.byteLength(value)), Buffer.from(value)];
    return Buffer.concat([...field(vendor), word(fields.length), ...fields.flatMap(field)]);
}

function block(type, data) {
    const header = Buffer.alloc(4);
    check(data.length <= 0xffffff);
    header[0] = type;
    header.writeUIntBE(data.length, 1, 3);
    return [header, data];
}

async function writeDirectFlacMp4({ input, output, extension, tags, cover, ffmpegPath, signal }) {
    signal?.throwIfAborted();
    if (extension !== 'flac' || !ffmpegPath) return false;
    const source = await fs.open(input, 'r');
    let created = false;
    try {
        const plan = await inspect(source, signal);
        const image = cover && picture(cover);
        const vendor = await getVendor(ffmpegPath);
        check(vendor);
        const header = Buffer.concat([
            Buffer.from('fLaC'),
            ...block(0, plan.streamInfo),
            ...(image ? block(6, image) : []),
            ...block(4, comments(plan, tags, vendor)),
            ...block(129, FLAC_PADDING),
        ]);
        signal?.throwIfAborted();
        const target = await fs.open(output, 'wx');
        created = true;
        try {
            await write(target, header, signal);
            const buffer = Buffer.allocUnsafe(COPY_BYTES);
            for (const { offset, length, first, last } of plan.spans) {
                const data = await read(source, offset, buffer.subarray(0, length), signal);
                for (let i = first, pos = 0; i < last; i++) {
                    check((data.readUInt16BE(pos) & 0xfffe) === 0xfff8);
                    pos += plan.sizes.readUInt32BE(12 + i * 4);
                }
                await write(target, data, signal);
            }
            signal?.throwIfAborted();
        } finally {
            await target.close();
        }
        return true;
    } catch (error) {
        if (created) await fs.unlink(output);
        signal?.throwIfAborted();
        if (error instanceof UnsupportedFlacMp4) return false;
        throw error;
    } finally {
        await source.close();
    }
}

exports.writeDirectFlacMp4 = writeDirectFlacMp4;
