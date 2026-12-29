'use strict';
const { execFileSync } = require('node:child_process');
const { createHash } = require('node:crypto');
const fs = require('node:fs/promises');
const os = require('node:os');
const path = require('node:path');
const { gunzipSync, zstdDecompressSync } = require('node:zlib');
const asar = require('@electron/asar');
const sevenZip = require('7zip-min');
const { rust: targets, prebuilt } = require('./windowsNative.json');

async function buildWindowsNative() {
    const core = await require('../core.js').createToolsetCore();
    core.buildUtils.installSourceDependencies(core.constants.SRC_PATH);
    const addon = await fs.readFile(path.join(core.constants.SRC_PATH, prebuilt.directory, prebuilt.name));
    if (createHash('sha256').update(addon).digest('hex') !== prebuilt.sha256) throw new Error('Review the PulseSync thumbnail prebuild before signing.');
    if (process.env.PULSESYNC_NATIVE_HITS) return require('./nativeCache.js').prepare(core.buildUtils);
    const modules = await core.buildUtils.getNativeModuleBuildInfos();
    const outputs = new Set(modules.map(({ destArtifact }) => path.basename(destArtifact)));
    if (modules.length !== targets.length || outputs.size !== targets.length || targets.some((name) => !outputs.has(name))) {
        throw new Error('Review the PulseSync Windows signing targets before building native modules.');
    }
    await core.buildUtils.buildNativeModules(modules);
}

async function verifyWindowsPackage(archive, { dev = false } = {}) {
    const raw = await fs.readFile(archive);
    const formats = [['.zst', zstdDecompressSync]];
    if (!dev) formats.push(['.gz', gunzipSync]);
    for (const [suffix, decompress] of formats) {
        const compressed = await fs.readFile(archive + suffix);
        if (!decompress(compressed, { maxOutputLength: raw.length }).equals(raw)) throw new Error(`ASAR mismatch in ${suffix}.`);
    }

    const directory = await fs.mkdtemp(path.join(os.tmpdir(), 'pulsesync-authenticode-'));
    try {
        for (const name of [...targets, prebuilt.name]) {
            const relative = name === prebuilt.name ? path.join(prebuilt.directory, name) : path.join('main', 'native_modules', path.parse(name).name, name);
            const entry = asar.statFile(archive, relative, false);
            const unpacked = name.endsWith('.exe') || name === prebuilt.name;
            if (entry.link || Boolean(entry.unpacked) !== unpacked || entry.integrity?.algorithm !== 'SHA256') {
                throw new Error(`Invalid ASAR entry for ${name}.`);
            }
            const output = path.join(directory, name);
            if (unpacked) {
                // Dev archives include the enclosing app.asar.unpacked folder. Release ZIPs contain its children.
                const member = dev ? path.join('app.asar.unpacked', relative) : relative;
                await sevenZip.cmd(['e', `${archive}.unpacked.zip`, member, `-o${directory}`, '-y']);
            } else {
                await fs.writeFile(output, asar.extractFile(archive, relative));
            }
            const data = await fs.readFile(output);
            if (data.length !== entry.size || createHash('sha256').update(data).digest('hex') !== entry.integrity.hash) {
                throw new Error(`Packaged native binary does not match ASAR integrity for ${name}.`);
            }
        }
        execFileSync('pwsh', ['-NoProfile', '-NonInteractive', '-File', path.join(__dirname, 'windowsNative.ps1'), '-VerifyDirectory', directory], {
            env: { SystemRoot: process.env.SystemRoot, PATH: process.env.PATH, TEMP: os.tmpdir(), TMP: os.tmpdir(), USERPROFILE: os.homedir() },
            stdio: 'inherit',
            windowsHide: true,
        });
    } finally {
        await fs.rm(directory, { recursive: true, force: true });
    }
}

if (require.main === module)
    buildWindowsNative().catch((error) => {
        console.error(error.message);
        process.exitCode = 1;
    });

module.exports = { verifyWindowsPackage };
