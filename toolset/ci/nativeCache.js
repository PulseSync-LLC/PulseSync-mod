'use strict';

const { execFileSync } = require('node:child_process');
const { createHash } = require('node:crypto');
const fs = require('node:fs');
const path = require('node:path');
const { getRustBuildConfig } = require('../../native/build-rust.js');
const { rust: targets } = require('./windowsNative.json');

const cacheDir = path.resolve('temp', 'ci-native');
const sha256 = (data) => createHash('sha256').update(data).digest('hex');

// Compute keys before installing Rust or restoring target/. JS wrappers always come from this checkout.
function modules() {
    const files = execFileSync('git', ['ls-files', '-z', '--', 'native', '.cargo'], { encoding: 'utf8' }).split('\0').filter(Boolean);
    const configs = fs
        .readdirSync('native', { withFileTypes: true })
        .filter((entry) => entry.isDirectory() && fs.existsSync(path.join('native', entry.name, 'native-build.json')));
    const expected = new Set(targets);
    const result = configs.map(({ name: moduleName }) => {
        const root = `native/${moduleName}`;
        const nativeDir = path.resolve(root);
        const { target, profile, artifactName, rustflags } = getRustBuildConfig(nativeDir);
        if (!expected.delete(artifactName)) throw new Error(`Unexpected native output: ${artifactName}`);
        const inputs = files.filter(
            (file) =>
                file.startsWith('.cargo/') ||
                file === 'native/build-rust.js' ||
                file === `${root}/build-rust.js` ||
                file === `${root}/native-build.json` ||
                file.startsWith(`${root}/rust/`),
        );
        const flags = Object.entries(process.env)
            .filter(([name]) => /^CARGO_(PROFILE_RELEASE_|TARGET_.*_(RUSTFLAGS|LINKER)$)/.test(name))
            .sort();
        const key = sha256(
            JSON.stringify({
                platform: process.platform,
                arch: process.arch,
                target,
                profile,
                rustflags,
                flags,
                inputs: inputs.map((file) => [file, sha256(fs.readFileSync(file))]),
            }),
        );
        const id = path.parse(artifactName).name;
        return { id, moduleName, nativeDir, artifactName, key, file: path.join(cacheDir, artifactName), dest: path.resolve('src/main/native_modules', id, artifactName) };
    });
    if (expected.size) throw new Error(`Missing native modules: ${[...expected].join(', ')}`);
    return result;
}

function readCache(file) {
    if (!fs.lstatSync(file, { throwIfNoEntry: false })?.isFile()) return null;
    return fs.readFileSync(file);
}

function inspect() {
    const manifest = JSON.parse(process.env.NATIVE_MANIFEST || '{}');
    const hits = {};
    const missing = [];
    const summary = ['### Нативные модули Windows', '', '| Файл | Источник |', '| --- | --- |'];
    for (const { id, artifactName, key, file } of modules()) {
        const trusted = manifest[artifactName];
        const exact = process.env[`HIT_${id}`] === 'true';
        const data = exact && trusted?.key === key ? readCache(file) : null;
        if (data?.length && sha256(data) === trusted.sha256) {
            hits[artifactName] = trusted;
            summary.push(`| \`${artifactName}\` | Кеш, SHA-256 проверен |`);
            console.log(`Verified unsigned cache: ${artifactName} (${data.length} bytes)`);
        } else {
            missing.push(id);
            summary.push(`| \`${artifactName}\` | ${exact ? 'Пересборка, кеш не подтверждён' : 'Сборка из исходников'} |`);
            console.log(`Build from source: ${artifactName} (${exact ? 'unverified cache' : 'cache miss'})`);
        }
    }
    fs.appendFileSync(process.env.GITHUB_ENV, `PULSESYNC_NATIVE_HITS=${JSON.stringify(hits)}\n`);
    fs.appendFileSync(process.env.GITHUB_OUTPUT, `build=${missing.length > 0}\n`);
    if (process.env.GITHUB_STEP_SUMMARY) fs.appendFileSync(process.env.GITHUB_STEP_SUMMARY, summary.join('\n') + '\n');
}

async function prepare(buildUtils) {
    const hits = JSON.parse(process.env.PULSESYNC_NATIVE_HITS);
    const manifest = {};
    fs.mkdirSync(cacheDir, { recursive: true });
    if (!fs.lstatSync(cacheDir).isDirectory()) throw new Error('Invalid native cache directory.');
    const builds = modules().map(async ({ id, moduleName, nativeDir, artifactName, key, file, dest }) => {
        const trusted = hits[artifactName];
        if (trusted) {
            const data = readCache(file);
            if (!data?.length || trusted.key !== key || sha256(data) !== trusted.sha256) throw new Error(`Native cache changed: ${artifactName}`);
            await buildUtils.stageNativeModule(nativeDir, dest, data);
            manifest[artifactName] = trusted;
            return;
        }

        // Only a new build can populate the unsigned cache. Signing changes the staged copy only.
        if (fs.existsSync(dest)) throw new Error(`Unexpected pre-existing native binary: ${artifactName}`);
        await buildUtils.buildNativeModule(moduleName);
        if (fs.existsSync(file)) fs.unlinkSync(file);
        fs.copyFileSync(dest, file, fs.constants.COPYFILE_EXCL);
        const digest = sha256(fs.readFileSync(file));
        manifest[artifactName] = { key, sha256: digest };
        fs.appendFileSync(process.env.GITHUB_OUTPUT, `${id}=${key}-${digest}\n`);
    });
    const results = await Promise.allSettled(builds);
    const failed = results.find((result) => result.status === 'rejected');
    if (failed) throw failed.reason;
    fs.writeFileSync(path.join(process.env.RUNNER_TEMP, 'pulsesync-native.json'), JSON.stringify(manifest));
}

if (require.main === module) {
    if (process.argv[2] === '--keys') {
        // A failed publication must not reserve the key for a future build of the same sources.
        const manifest = JSON.parse(process.env.NATIVE_MANIFEST || '{}');
        let complete = true;
        for (const { id, key, artifactName } of modules()) {
            const prior = manifest[artifactName];
            if (prior?.key === key && /^[a-f0-9]{64}$/.test(prior.sha256)) {
                fs.appendFileSync(process.env.GITHUB_OUTPUT, `${id}=${key}-${prior.sha256}\n`);
            } else complete = false;
        }
        fs.appendFileSync(process.env.GITHUB_OUTPUT, `complete=${complete}\n`);
    } else if (process.argv[2] === '--inspect') inspect();
    else throw new Error('Specify --keys or --inspect.');
}

module.exports = { prepare };
