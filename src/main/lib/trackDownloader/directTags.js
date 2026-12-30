const fs = require('node:fs/promises');

const MAX_METADATA = 32 * 1024 * 1024;
const MAX_FLAC_BLOCK = 0xffffff;
const COPY_BUFFER_SIZE = 1024 * 1024;
const FLAC_SIGNATURE = Buffer.from('fLaC');
const MP4_TEXT_TAGS = { artist: '©ART', title: '©nam', album: '©alb', date: '©day', genre: '©gen' };
const MP4_TOP_LEVEL = new Set(['ftyp', 'mdat', 'moov', 'free', 'skip', 'wide', 'uuid']);
const EMPTY_WORD = Buffer.alloc(4);

class UnsupportedTagFormat extends Error {}

function requireStructure(condition) {
    if (!condition) throw new UnsupportedTagFormat();
}

async function readBytes(file, position, buffer, signal) {
    for (let offset = 0; offset < buffer.length;) {
        signal?.throwIfAborted();
        const { bytesRead } = await file.read(buffer, offset, buffer.length - offset, position + offset);
        if (!bytesRead) throw new Error('Audio input ended unexpectedly');
        offset += bytesRead;
    }
    return buffer;
}

async function writeBytes(file, buffer, signal) {
    for (let offset = 0; offset < buffer.length;) {
        signal?.throwIfAborted();
        const { bytesWritten } = await file.write(buffer, offset, buffer.length - offset);
        if (!bytesWritten) throw new Error('Could not write tagged audio');
        offset += bytesWritten;
    }
}

function jpegDimensions(cover) {
    requireStructure(cover.length >= 4 && cover.length <= MAX_FLAC_BLOCK - 42 && cover.readUInt16BE() === 0xffd8);
    let offset = 2;
    while (offset + 4 <= cover.length && cover[offset] === 0xff) {
        const marker = cover[offset + 1];
        if (marker === 0xff) {
            offset += 1;
            continue;
        }
        const size = cover.readUInt16BE(offset + 2);
        requireStructure(size >= 2 && offset + 2 + size <= cover.length && marker !== 0xda && marker !== 0xd9);
        if (marker === 0xc0 || marker === 0xc1 || marker === 0xc2) {
            requireStructure(size >= 8);
            const height = cover.readUInt16BE(offset + 5);
            const width = cover.readUInt16BE(offset + 7);
            const depth = cover[offset + 4] * cover[offset + 9];
            requireStructure(width && height && depth);
            return { width, height, depth };
        }
        offset += 2 + size;
    }
    throw new UnsupportedTagFormat();
}

function vorbisComments(previous, tags) {
    const additions = new Map([...tags].map(([key, value]) => [key.toUpperCase(), Buffer.from(`${key.toUpperCase()}=${value}`)]));
    let vendor = Buffer.from('PulseSync');
    const fields = [];
    if (previous) {
        let offset = 0;
        const readLength = () => {
            requireStructure(offset + 4 <= previous.length);
            const length = previous.readUInt32LE(offset);
            offset += 4;
            return length;
        };
        const readField = () => {
            const length = readLength();
            requireStructure(length <= previous.length - offset);
            const field = previous.subarray(offset, offset + length);
            offset += length;
            return field;
        };
        vendor = readField();
        const count = readLength();
        requireStructure(count <= 16384 && count <= (previous.length - offset) / 4);
        for (let i = 0; i < count; i += 1) {
            const field = readField();
            const delimiter = field.indexOf(0x3d);
            requireStructure(delimiter >= 0);
            if (!additions.has(field.toString('latin1', 0, delimiter).toUpperCase())) fields.push(field);
        }
        requireStructure(offset === previous.length);
    }
    fields.push(...additions.values());
    const writeLength = (length) => {
        const result = Buffer.alloc(4);
        result.writeUInt32LE(length);
        return result;
    };
    const size = vendor.length + 8 + fields.reduce((sum, field) => sum + 4 + field.length, 0);
    requireStructure(size <= MAX_FLAC_BLOCK);
    return Buffer.concat([writeLength(vendor.length), vendor, writeLength(fields.length), ...fields.flatMap((field) => [writeLength(field.length), field])], size);
}

function flacPicture(cover, { width, height, depth }) {
    const header = Buffer.alloc(42);
    header.writeUInt32BE(3);
    header.writeUInt32BE(10, 4);
    header.write('image/jpeg', 8);
    header.writeUInt32BE(width, 22);
    header.writeUInt32BE(height, 26);
    header.writeUInt32BE(depth, 30);
    header.writeUInt32BE(cover.length, 38);
    return Buffer.concat([header, cover]);
}

async function planFlac(read, size, tags, picture) {
    requireStructure(size >= 46 && (await read(0, 4)).equals(FLAC_SIGNATURE));
    const blocks = [];
    let commentsIndex = -1;
    let pictureIndex = -1;
    let offset = 4;
    for (;;) {
        requireStructure(offset + 4 <= size && blocks.length < 1024);
        const header = await read(offset, 4);
        const type = header[0] & 0x7f;
        const length = header.readUIntBE(1, 3);
        offset += 4;
        requireStructure(offset + length <= MAX_METADATA && offset + length < size);
        requireStructure(blocks.length === 0 ? type === 0 && length === 34 : type > 0 && type <= 6);
        const data = await read(offset, length);
        if (type === 4) {
            requireStructure(commentsIndex === -1);
            commentsIndex = blocks.length;
        }
        if (type === 6 && picture && pictureIndex === -1) {
            requireStructure(data.length >= 32);
            if (data.readUInt32BE() === 3) pictureIndex = blocks.length;
        }
        blocks.push({ type, data });
        offset += length;
        if (header[0] & 0x80) break;
    }
    requireStructure(offset + 2 <= size && ((await read(offset, 2)).readUInt16BE() & 0xfffe) === 0xfff8);
    if (tags.size) blocks[commentsIndex < 0 ? blocks.length : commentsIndex] = { type: 4, data: vorbisComments(blocks[commentsIndex]?.data, tags) };
    if (picture) blocks[pictureIndex < 0 ? blocks.length : pictureIndex] = { type: 6, data: picture };

    const before = [FLAC_SIGNATURE];
    for (const [index, { type, data }] of blocks.entries()) {
        const header = Buffer.alloc(4);
        header[0] = type | (index === blocks.length - 1 ? 0x80 : 0);
        header.writeUIntBE(data.length, 1, 3);
        before.push(header, data);
    }
    return [...before, { start: offset, end: size }];
}

function parseBoxes(data, offset = 0) {
    const boxes = [];
    while (offset < data.length) {
        requireStructure(offset + 8 <= data.length && boxes.length < 16384);
        const size = data.readUInt32BE(offset);
        requireStructure(size >= 8 && size <= data.length - offset);
        const end = offset + size;
        boxes.push({ type: data.toString('latin1', offset + 4, offset + 8), data: data.subarray(offset + 8, end), bytes: data.subarray(offset, end) });
        offset = end;
    }
    return boxes;
}

function findBox(boxes, type, optional = false) {
    const matches = boxes.filter((box) => box.type === type);
    requireStructure(matches.length === 1 || (optional && !matches.length));
    return matches[0];
}

function boxBytes(type, ...parts) {
    const header = Buffer.alloc(8);
    const size = parts.reduce((sum, part) => sum + part.length, header.length);
    requireStructure(size <= MAX_METADATA);
    header.writeUInt32BE(size);
    header.write(type, 4, 'latin1');
    return Buffer.concat([header, ...parts], size);
}

function replaceBox(boxes, previous, next) {
    const children = boxes.map((box) => (box === previous ? next : box.bytes));
    if (!previous) children.push(next);
    return children;
}

function descriptor(data, offset, tag) {
    requireStructure(offset < data.length && data[offset++] === tag);
    let size = 0;
    for (let i = 0; i < 4 && offset < data.length; i += 1) {
        const byte = data[offset++];
        size = size * 128 + (byte & 0x7f);
        if (!(byte & 0x80)) {
            requireStructure(size <= data.length - offset);
            return data.subarray(offset, offset + size);
        }
    }
    throw new UnsupportedTagFormat();
}

function requireAacTrack(movie, media) {
    const track = parseBoxes(findBox(movie, 'trak').data);
    const trackMedia = parseBoxes(findBox(track, 'mdia').data);
    requireStructure(findBox(trackMedia, 'hdlr').data.toString('latin1', 8, 12) === 'soun');
    const minf = parseBoxes(findBox(trackMedia, 'minf').data);
    const dref = findBox(parseBoxes(findBox(minf, 'dinf').data), 'dref').data;
    requireStructure(dref.length >= 8 && dref.readUInt32BE() === 0 && dref.readUInt32BE(4) === 1);
    const references = parseBoxes(dref, 8);
    requireStructure(references.length === 1 && references[0].type === 'url ' && references[0].data.equals(Buffer.from([0, 0, 0, 1])));

    const table = parseBoxes(findBox(minf, 'stbl').data);
    const stsd = findBox(table, 'stsd').data;
    requireStructure(stsd.length >= 8 && stsd.readUInt32BE() === 0 && stsd.readUInt32BE(4) === 1);
    const entries = parseBoxes(stsd, 8);
    requireStructure(entries.length === 1 && entries[0].type === 'mp4a');
    const entry = entries[0].data;
    requireStructure(entry.length >= 28 && entry.readUInt16BE(6) === 1 && entry.readUInt16BE(8) === 0);
    const esds = findBox(parseBoxes(entry, 28), 'esds').data;
    requireStructure(esds.length >= 4 && esds.readUInt32BE() === 0);
    const es = descriptor(esds, 4, 3);
    requireStructure(es.length >= 3 && (es[2] & 0xe0) === 0);
    const decoder = descriptor(es, 3, 4);
    requireStructure(decoder.length >= 13 && decoder[0] === 0x40 && decoder[1] >> 2 === 5);
    const config = descriptor(decoder, 13, 5);
    requireStructure(config.length >= 2 && config[0] >> 3 === 2);

    const offsets = table.filter(({ type }) => type === 'stco' || type === 'co64');
    requireStructure(offsets.length === 1);
    const [{ type, data }] = offsets;
    const stride = type === 'stco' ? 4 : 8;
    requireStructure(data.length >= 8 && data.readUInt32BE() === 0 && data.readUInt32BE(4) > 0 && data.readUInt32BE(4) * stride === data.length - 8);
    for (let i = 8; i < data.length; i += stride) {
        const offset = stride === 4 ? data.readUInt32BE(i) : Number(data.readBigUInt64BE(i));
        requireStructure(offset >= media.start && offset < media.end);
    }
}

function mp4Data(type, data) {
    const flags = Buffer.alloc(8);
    flags.writeUInt32BE(type);
    return boxBytes('data', flags, data);
}

function isIsrcBox(box) {
    if (box.type !== '----') return false;
    const fields = parseBoxes(box.data);
    return (
        findBox(fields, 'mean', true)?.data.toString('utf8', 4) === 'com.apple.iTunes' && findBox(fields, 'name', true)?.data.toString('utf8', 4).toUpperCase() === 'ISRC'
    );
}

function updateMp4Meta(movie, tags, cover) {
    const udta = findBox(movie, 'udta', true);
    const userData = udta ? parseBoxes(udta.data) : [];
    const meta = findBox(userData, 'meta', true);
    requireStructure(!meta || (meta.data.length >= 4 && meta.data.readUInt32BE() === 0));
    const metadata = meta ? parseBoxes(meta.data, 4) : [];
    const handler = findBox(metadata, 'hdlr', !meta);
    requireStructure(!handler || handler.data.toString('latin1', 8, 12) === 'mdir');
    const ilst = findBox(metadata, 'ilst', true);
    let items = ilst ? parseBoxes(ilst.data) : [];
    const changes = new Map();
    for (const [key, atom] of Object.entries(MP4_TEXT_TAGS)) {
        if (tags.has(key)) changes.set(atom, boxBytes(atom, mp4Data(1, Buffer.from(tags.get(key)))));
    }
    if (tags.has('genre')) items = items.filter(({ type }) => type !== 'gnre');
    if (tags.has('isrc')) items = items.filter((item) => !isIsrcBox(item));
    const parts = items.filter(({ type }) => !changes.has(type) && !(cover && type === 'covr')).map(({ bytes }) => bytes);
    parts.push(...changes.values());
    if (tags.has('isrc')) {
        parts.push(
            boxBytes(
                '----',
                boxBytes('mean', EMPTY_WORD, Buffer.from('com.apple.iTunes')),
                boxBytes('name', EMPTY_WORD, Buffer.from('ISRC')),
                mp4Data(1, Buffer.from(tags.get('isrc'))),
            ),
        );
    }
    if (cover) {
        const previous = findBox(items, 'covr', true);
        const pictures = previous ? parseBoxes(previous.data) : [];
        requireStructure(pictures.every(({ type }) => type === 'data'));
        parts.push(boxBytes('covr', mp4Data(13, cover), ...pictures.slice(1).map(({ bytes }) => bytes)));
    }
    const nextMeta = replaceBox(metadata, ilst, boxBytes('ilst', ...parts));
    if (!handler) nextMeta.unshift(boxBytes('hdlr', Buffer.concat([Buffer.alloc(8), Buffer.from('mdirappl'), Buffer.alloc(9)])));
    const nextUdta = boxBytes('udta', ...replaceBox(userData, meta, boxBytes('meta', EMPTY_WORD, ...nextMeta)));
    return boxBytes('moov', ...replaceBox(movie, udta, nextUdta));
}

async function planM4a(read, size, tags, cover) {
    let media;
    let movieBox;
    let offset = 0;
    for (let i = 0; i < 32 && offset + 8 <= size; i += 1) {
        const header = await read(offset, 8);
        const length = header.readUInt32BE();
        const type = header.toString('latin1', 4);
        const end = offset + length;
        requireStructure(MP4_TOP_LEVEL.has(type) && (i === 0) === (type === 'ftyp') && length >= (type === 'uuid' ? 24 : 8) && end <= size);
        if (type === 'mdat') {
            requireStructure(!media && length > 8);
            media = { start: offset + 8, end };
        }
        if (type === 'moov') {
            requireStructure(!movieBox && length <= MAX_METADATA);
            movieBox = { start: offset, end };
        }
        offset = end;
    }
    requireStructure(media && movieBox && offset === size);
    const oldMovie = await read(movieBox.start, movieBox.end - movieBox.start);
    const movie = parseBoxes(oldMovie, 8);
    requireStructure(movie.every(({ type }) => type !== 'mvex' && type !== 'meta' && type !== 'cmov'));
    requireAacTrack(movie, media);
    const newMovie = updateMp4Meta(movie, tags, cover);
    const prefix = { start: 0, end: movieBox.start };
    if (movieBox.end === size) return [prefix, newMovie];

    // Replace the old movie with equal-sized padding so the media chunks keep their offsets.
    oldMovie.write('free', 4);
    oldMovie.fill(0, 8);
    return [prefix, oldMovie, { start: movieBox.end, end: size }, newMovie];
}

async function writeDirectTags({ input, output, extension, tags, cover, signal }) {
    signal?.throwIfAborted();
    if (extension !== 'flac' && extension !== 'm4a') return false;
    const source = await fs.open(input, 'r');
    try {
        const { size } = await source.stat();
        const read = (offset, length) => readBytes(source, offset, Buffer.alloc(length), signal);
        const values = new Map(Object.keys({ ...MP4_TEXT_TAGS, isrc: '' }).flatMap((key) => (tags[key] == null || tags[key] === '' ? [] : [[key, String(tags[key])]])));
        let plan;
        try {
            requireStructure(Number.isSafeInteger(size) && [...values.values()].every((value) => Buffer.byteLength(value) <= 1024 * 1024));
            const dimensions = cover ? jpegDimensions(cover) : undefined;
            plan = extension === 'flac' ? await planFlac(read, size, values, cover && flacPicture(cover, dimensions)) : await planM4a(read, size, values, cover);
        } catch (error) {
            if (!(error instanceof UnsupportedTagFormat)) throw error;
            signal?.throwIfAborted();
            return false;
        }

        signal?.throwIfAborted();
        const target = await fs.open(output, 'wx');
        try {
            const buffer = Buffer.allocUnsafe(COPY_BUFFER_SIZE);
            for (const part of plan) {
                if (Buffer.isBuffer(part)) {
                    await writeBytes(target, part, signal);
                    continue;
                }
                for (let offset = part.start; offset < part.end; offset += buffer.length) {
                    const chunk = buffer.subarray(0, Math.min(buffer.length, part.end - offset));
                    await readBytes(source, offset, chunk, signal);
                    await writeBytes(target, chunk, signal);
                }
            }
            signal?.throwIfAborted();
        } finally {
            await target.close();
        }
        return true;
    } finally {
        await source.close();
    }
}

exports.writeDirectTags = writeDirectTags;
