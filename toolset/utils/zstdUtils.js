const { randomUUID } = require('node:crypto');
const { pipeline } = require('node:stream/promises');
const { createZstdCompress, constants } = require('node:zlib');

function createZstdUtils(runtime) {
    const { fs, fsp, path } = runtime.deps;

    function getCompressedAsarPath(asarPath) {
        return `${asarPath}.zst`;
    }

    async function compressZstdToFile(sourcePath, outputPath) {
        if (typeof createZstdCompress !== 'function') {
            throw new Error('Zstandard compression requires Node.js 22.15.0 or later in the 22.x series, or Node.js 24 or later.');
        }

        await fsp.mkdir(path.dirname(outputPath), { recursive: true });
        const temporaryPath = `${outputPath}.${randomUUID()}.tmp`;
        const compressor = createZstdCompress({
            params: { [constants.ZSTD_c_compressionLevel]: 3 },
            chunkSize: 256 * 1024,
        });
        try {
            await pipeline(
                fs.createReadStream(sourcePath, { highWaterMark: 1024 * 1024 }),
                compressor,
                fs.createWriteStream(temporaryPath, { flags: 'wx', highWaterMark: 256 * 1024 }),
            );
            await fsp.rename(temporaryPath, outputPath);
        } catch (error) {
            await fsp.rm(temporaryPath, { force: true });
            throw error;
        }
        return outputPath;
    }

    async function ensureCompressedAsarArtifact(asarPath, outputPath = getCompressedAsarPath(asarPath)) {
        if (!fs.existsSync(asarPath)) {
            throw new Error(`ASAR file not found: ${asarPath}`);
        }

        const asarStat = await fsp.stat(asarPath);

        if (fs.existsSync(outputPath)) {
            const compressedStat = await fsp.stat(outputPath);
            if (compressedStat.mtimeMs >= asarStat.mtimeMs) {
                return outputPath;
            }
        }

        await compressZstdToFile(asarPath, outputPath);
        return outputPath;
    }

    return {
        getCompressedAsarPath,
        compressZstdToFile,
        ensureCompressedAsarArtifact,
    };
}

module.exports = {
    createZstdUtils,
};
