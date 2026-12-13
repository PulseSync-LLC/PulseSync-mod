const { execFileSync } = require('node:child_process');
const { writeFile } = require('node:fs/promises');
const asar = require('@electron/asar');
const { github, downloadAsset, replaceAssets } = require('./githubAssets.js');

async function main() {
    const tag = process.env.RELEASE_TAG;
    const release = await github(tag ? `releases/tags/${encodeURIComponent(tag)}` : 'releases/latest');
    const data = await downloadAsset(release, 'app.asar');
    await writeFile('app.asar', data, { flag: 'wx' });
    const { header, headerSize } = asar.getRawHeader('app.asar');
    const payloadSize = data.length - 8 - headerSize;
    function validateFiles(files) {
        for (const entry of Object.values(files)) {
            if (entry.files) validateFiles(entry.files);
            else if (!entry.unpacked && !entry.link && Number(entry.offset) + entry.size > payloadSize) throw new Error('Truncated ASAR payload.');
        }
    }
    validateFiles(header.files);
    if (!JSON.parse(asar.extractFile('app.asar', 'package.json')).version) throw new Error('Missing ASAR package version.');

    execFileSync('gzip', ['-k', '-9', 'app.asar']);
    execFileSync('zstd', ['-11', '-k', 'app.asar']);
    execFileSync('bash', ['-euo', 'pipefail', '-c', 'gzip -dc app.asar.gz | cmp - app.asar; zstd -dc app.asar.zst | cmp - app.asar']);
    await replaceAssets(release, ['app.asar.gz', 'app.asar.zst'], {
        async beforeSwap() {
            const current = await github(`releases/${release.id}`);
            const source = current.assets.find((asset) => asset.name === 'app.asar');
            if (source?.digest !== release.assets.find((asset) => asset.name === 'app.asar').digest) throw new Error('Source changed during compression.');
        },
    });
}

main().catch((error) => {
    console.error(error.message);
    process.exitCode = 1;
});
