const { randomUUID } = require('node:crypto');
const { createWriteStream } = require('node:fs');
const { readdir, rename, rm } = require('node:fs/promises');
const path = require('node:path');
const { pipeline } = require('node:stream/promises');
const { ZipFile } = require('yazl');

async function packUnpackedZip(folder, destination, { includeRoot = false } = {}) {
    const root = path.resolve(folder);
    const prefix = includeRoot ? `${path.basename(root)}/` : '';
    const entries = await readdir(root, { recursive: true, withFileTypes: true });
    const paths = entries.map((entry) => {
        const file = path.join(entry.parentPath, entry.name);
        if (!entry.isFile() && !entry.isDirectory()) throw new Error(`Unsupported ZIP entry: ${file}`);
        return { file, name: prefix + path.relative(root, file).split(path.sep).join('/'), directory: entry.isDirectory() };
    });
    paths.sort((a, b) => (a.name < b.name ? -1 : a.name > b.name ? 1 : 0));

    // ZIP stores local time. Avoid extended UTC fields, filesystem timestamps and host-specific permissions.
    const fixed = { mtime: new Date(2000, 0, 1), forceDosTimestamp: true };
    const zip = new ZipFile();
    const temp = `${destination}.${randomUUID()}.tmp`;
    zip.on('error', (error) => zip.outputStream.destroy(error));
    const output = pipeline(zip.outputStream, createWriteStream(temp, { flags: 'wx' }));
    try {
        if (prefix) zip.addEmptyDirectory(prefix, { ...fixed, mode: 0o40755 });
        for (const { file, name, directory } of paths) {
            if (directory) zip.addEmptyDirectory(name, { ...fixed, mode: 0o40755 });
            else zip.addFile(file, name, { ...fixed, mode: /\.exe$/i.test(name) ? 0o100755 : 0o100644 });
        }
        zip.end();
        await output;
        await rename(temp, destination);
    } catch (error) {
        zip.outputStream.destroy();
        await output.catch(() => {});
        await rm(temp, { force: true });
        throw error;
    }
    return destination;
}

module.exports = { packUnpackedZip };
