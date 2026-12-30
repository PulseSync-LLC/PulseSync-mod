const fs = require('node:fs');
const fsp = require('node:fs/promises');
const { tmpdir } = require('node:os');
const path = require('node:path');
const { pipeline } = require('node:stream/promises');
const { createGzip, gunzipSync, zstdDecompressSync } = require('node:zlib');
const asar = require('@electron/asar');
const { github, downloadAsset, replaceAssets } = require('./githubAssets.js');
const { releaseStatuses } = require('./spoofRelease.js');
const { createZstdUtils } = require('../utils/zstdUtils.js');

const sourceName = 'app.asar';
const archives = { 'app.asar.gz': gunzipSync, 'app.asar.zst': zstdDecompressSync };
const findAsset = (release, name) => release.assets.find((asset) => asset.name === name);

function assertPublishedStable(release, tag) {
    if (release.tag_name !== tag || release.draft || release.prerelease) throw new Error('Expected the published stable release for the requested tag.');
}

async function getTagCommit(tag) {
    let { object } = await github(`git/ref/tags/${tag}`);
    while (object.type === 'tag') ({ object } = await github(`git/tags/${object.sha}`));
    if (object.type !== 'commit' || !/^[a-f0-9]{40}$/.test(object.sha)) throw new Error('Release tag does not point to a commit.');
    return object.sha;
}

async function assertNoCheckpoints(ref, tag) {
    if ((await releaseStatuses(ref, tag)).length) {
        throw new Error(`Repair blocked for ${tag}: release checkpoints bind all four asset digests. Restore the original verified assets or issue a new release.`);
    }
}

function validateSource(file, size) {
    const { header, headerSize } = asar.getRawHeader(file);
    const payloadSize = size - 8 - headerSize;
    function validateFiles(files) {
        for (const entry of Object.values(files)) {
            if (entry.files) validateFiles(entry.files);
            else if (!entry.unpacked && !entry.link) {
                const offset = Number(entry.offset);
                if (!Number.isSafeInteger(offset) || offset < 0 || !Number.isSafeInteger(entry.size) || entry.size < 0 || offset + entry.size > payloadSize) {
                    throw new Error('Invalid ASAR payload bounds.');
                }
            }
        }
    }
    validateFiles(header.files);
    if (!JSON.parse(asar.extractFile(file, 'package.json')).version) throw new Error('Missing ASAR package version.');
}

function matchesSource(decompress, archive, source) {
    try {
        return decompress(archive, { maxOutputLength: source.length }).equals(source);
    } catch (error) {
        if (!/^(Z_|ZSTD_error_|ERR_ZSTD_|ERR_BUFFER_TOO_LARGE)/.test(error.code)) throw error;
        return false;
    }
}

function assertUnchanged(previous, current, tag, except = []) {
    assertPublishedStable(current, tag);
    const names = [sourceName, 'app.asar.unpacked.zip', ...Object.keys(archives)].filter((name) => !except.includes(name));
    const assetChanged = names.some((name) => {
        const old = findAsset(previous, name);
        const next = findAsset(current, name);
        return old?.id !== next?.id || old?.state !== next?.state || old?.size !== next?.size || old?.digest !== next?.digest;
    });
    if (current.id !== previous.id || assetChanged) throw new Error('Release assets changed during repair.');
}

async function repair(tag, report) {
    if (!tag || tag.trim() !== tag || !/^v(0|[1-9]\d*)\.(0|[1-9]\d*)\.(0|[1-9]\d*)$/.test(tag)) {
        throw new Error('Specify a stable release tag in vMAJOR.MINOR.PATCH format.');
    }
    report.push(`**Release** \`${tag}\``);

    const releasePath = `releases/tags/${tag}`;
    const release = await github(releasePath);
    assertPublishedStable(release, tag);
    const ref = await getTagCommit(tag);
    const workDir = await fsp.mkdtemp(path.join(tmpdir(), 'pulsesync-archive-repair-'));
    try {
        const source = path.join(workDir, sourceName);
        const data = await downloadAsset(release, sourceName);
        await fsp.writeFile(source, data);
        validateSource(source, data.length);

        const repairs = [];
        for (const [name, decompress] of Object.entries(archives)) {
            const asset = findAsset(release, name);
            let result = 'missing or not uploaded';
            if (asset?.state === 'uploaded') {
                if (asset.size && matchesSource(decompress, await downloadAsset(release, name), data)) {
                    report.push(`- \`${name}\` verified and kept.`);
                    continue;
                }
                result = 'damaged or does not expand to the release ASAR';
            }
            report.push(`- \`${name}\` ${result} at inspection.`);
            repairs.push(name);
        }

        if (!repairs.length) return 'Both compressed archives are intact.';
        if (release.immutable) throw new Error('This release is immutable.');
        await assertNoCheckpoints(ref, tag);

        for (const name of repairs) {
            const file = path.join(workDir, name);
            if (name.endsWith('.gz')) {
                await pipeline(fs.createReadStream(source), createGzip({ level: 9 }), fs.createWriteStream(file));
            } else {
                const zstd = createZstdUtils({ deps: { fs, fsp, path } });
                await zstd.compressZstdToFile(source, file);
            }
            if (!matchesSource(archives[name], await fsp.readFile(file), data)) throw new Error(`Generated ${name} does not match app.asar.`);
        }

        await replaceAssets(
            release,
            repairs.map((name) => path.join(workDir, name)),
            {
                async beforeSwap() {
                    const current = await github(releasePath);
                    assertUnchanged(release, current, tag);
                    if (current.immutable) throw new Error('This release became immutable during repair.');
                    if ((await getTagCommit(tag)) !== ref) throw new Error('Release tag moved during repair.');
                    await assertNoCheckpoints(ref, tag);
                },
                verify(current) {
                    assertUnchanged(release, current, tag, repairs);
                },
            },
        );
        return `Repaired and verified ${repairs.map((name) => `\`${name}\``).join(', ')}.`;
    } finally {
        await fsp.rm(workDir, { recursive: true, force: true });
    }
}

async function main() {
    const report = ['### Release archive repair'];
    try {
        report.push(await repair(process.env.RELEASE_TAG, report));
    } catch (error) {
        const reason = error.message.replace(/\s+/g, ' ');
        report.push(`**Repair failed.** ${reason}`);
        process.exitCode = 1;
    } finally {
        const summary = report.join('\n\n');
        console.log(summary);
        if (process.env.GITHUB_STEP_SUMMARY) await fsp.appendFile(process.env.GITHUB_STEP_SUMMARY, `${summary}\n`);
    }
}

main().catch((error) => {
    console.error(error.message);
    process.exitCode = 1;
});
