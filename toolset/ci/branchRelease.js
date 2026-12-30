const { execFileSync } = require('node:child_process');
const { appendFile, readFile, writeFile } = require('node:fs/promises');
const path = require('node:path');
const { setTimeout: delay } = require('node:timers/promises');
const { github, digest, downloadAsset, replaceAssets } = require('./githubAssets.js');

const branch = process.env.BUILD_BRANCH ?? 'dev';
if (branch !== 'dev' && branch !== 'listen-together') throw new Error('Unsupported branch for preview publication.');
const tag = `branch-${branch}`;
const files = ['app.asar.zst', 'app.asar.unpacked.zip'];
const tagPath = `git/refs/tags/${tag}`;
const getTag = async () => (await github(`git/ref/tags/${tag}`, { optional: true }))?.object.sha;
const getRelease = () => github(`releases/tags/${tag}`, { optional: true });

async function readMetadata(release) {
    if (!release || release.draft || !release.prerelease || release.tag_name !== tag) return null;
    const metadata = JSON.parse(await downloadAsset(release, 'build.json'));
    if (
        metadata.branch !== branch ||
        !/^[a-f0-9]{40}$/.test(metadata.commit) ||
        !metadata.version ||
        !metadata.yandexMusicVersion ||
        !Number.isFinite(Date.parse(metadata.builtAt))
    )
        return null;
    for (const name of files) {
        const asset = release.assets.find((entry) => entry.name === name);
        if (!asset?.size || asset.state !== 'uploaded' || !/^sha256:[a-f0-9]{64}$/.test(asset.digest) || asset.digest !== metadata.digests?.[name]) return null;
    }
    return metadata;
}

async function readCommit(release) {
    return (await readMetadata(release))?.commit;
}

// GitHub's tag and release endpoints may briefly disagree after a ref update.
// Retry reads only. Never repeat the swap or overwrite an unrelated tag on rollback.
async function confirmPublication(sha, metadataDigest) {
    const waits = [0, 500, 1000, 2000, 4000, 8000];
    for (const wait of waits) {
        if (wait) await delay(wait);
        const [tagged, release] = await Promise.all([getTag(), metadataDigest ? getRelease() : null]);
        if (!metadataDigest && tagged === sha) return;
        const current = release?.assets?.find((asset) => asset.name === 'build.json')?.digest === metadataDigest;
        if (tagged === sha && current && (await readCommit(release)) === sha) return;
        console.warn(`Development publication not confirmed yet (tag ${tagged ?? 'missing'}, current manifest: ${current}).`);
    }
    throw new Error('Development release verification failed.');
}

async function publishedBuild(head) {
    try {
        const [metadata, tagged] = await Promise.all([getRelease().then(readMetadata), getTag()]);
        if (!metadata || metadata.commit !== tagged) throw new Error('Unverified release');
        execFileSync('git', ['merge-base', '--is-ancestor', metadata.commit, head]);
        return metadata;
    } catch {
        console.warn('Cannot verify published development build or its ancestry. Checking and building the full tree.');
        return null;
    }
}

async function publishedBase(head = 'HEAD') {
    return (await publishedBuild(head))?.commit ?? null;
}

async function reportBase() {
    const metadata = await publishedBuild('HEAD');
    const base = metadata?.commit;
    const native = {};
    for (const name of require('./windowsNative.json').rust) {
        const entry = metadata?.native?.[name];
        if (/^[a-f0-9]{64}$/.test(entry?.key) && /^[a-f0-9]{64}$/.test(entry?.sha256)) {
            native[name] = { key: entry.key, sha256: entry.sha256 };
        }
    }
    console.log(`${branch} comparison base: ${base ?? 'full tree'}`);
    await appendFile(process.env.GITHUB_OUTPUT, `base=${base ?? ''}\nnative_manifest=${JSON.stringify(native)}\n`);
}

function checkoutSha() {
    const sha = process.env.BUILD_SHA;
    if (!/^[a-f0-9]{40}$/.test(sha) || execFileSync('git', ['rev-parse', 'HEAD'], { encoding: 'utf8' }).trim() !== sha) throw new Error('Unexpected checkout.');
    return sha;
}

async function prepare() {
    const sha = checkoutSha();
    const metadata = JSON.parse(await readFile('build.json'));
    if (metadata.commit !== sha || metadata.branch !== branch) throw new Error('Unexpected build metadata.');
    const archive = path.resolve('builds/latest/app.asar');
    await require('../utils/unpackedZip.js').packUnpackedZip(`${archive}.unpacked`, `${archive}.unpacked.zip`, { includeRoot: true });
    await require('./windowsNative.js').verifyWindowsPackage(archive, { dev: true });
    metadata.native = JSON.parse(await readFile(path.join(process.env.RUNNER_TEMP, 'pulsesync-native.json'), 'utf8'));
    metadata.digests = {};
    for (const name of files) metadata.digests[name] = digest(await readFile(`builds/latest/${name}`));
    await writeFile('builds/latest/build.json', JSON.stringify(metadata, null, 2));
}

async function publish() {
    const sha = checkoutSha();
    const currentHead = async () => (await github(`git/ref/heads/${branch}`)).object.sha;
    if ((await currentHead()) !== sha) {
        console.log(`Skipping publication because ${branch} has moved to a newer commit.`);
        return;
    }
    const rawMetadata = await readFile('builds/latest/build.json');
    const metadata = JSON.parse(rawMetadata);
    if (
        metadata.commit !== sha ||
        metadata.branch !== branch ||
        metadata.version !== require('../../package.json').version ||
        metadata.yandexMusicVersion !== require('../../src/package.json').version
    )
        throw new Error('Unexpected build metadata.');
    const sizes = [];
    for (const name of files) {
        const data = await readFile(`builds/latest/${name}`);
        if (!data.length || digest(data) !== metadata.digests?.[name]) throw new Error(`Transferred artifact mismatch: ${name}`);
        sizes.push(`- ${name} — ${(data.length / 1024 ** 2).toFixed(2)} MiB`);
    }

    let [release, previousTag] = await Promise.all([getRelease(), getTag()]);
    if (release) {
        if (!release.prerelease || release.draft) throw new Error('Expected a published development prerelease.');
    } else {
        release = await github('releases', { method: 'POST', json: { tag_name: tag, target_commitish: sha, name: branch, prerelease: true } });
        previousTag = await getTag();
    }
    await replaceAssets(
        release,
        [...files, 'build.json'].map((name) => `builds/latest/${name}`),
        {
            reusable: files,
            async beforeSwap() {
                const [head, tagged] = await Promise.all([currentHead(), getTag()]);
                if (head !== sha) throw new Error('Development branch changed during upload.');
                if (tagged !== previousTag) throw new Error('Development tag changed during upload.');
            },
            async verify(published) {
                if ((await readCommit(published)) !== sha) throw new Error('Published build metadata does not match the artifacts.');
                try {
                    if (previousTag !== sha) {
                        if (previousTag) await github(tagPath, { method: 'PATCH', json: { sha, force: true } });
                        else await github('git/refs', { method: 'POST', json: { ref: `refs/tags/${tag}`, sha } });
                    }
                    await confirmPublication(sha, digest(rawMetadata));
                } catch (error) {
                    if (previousTag && previousTag !== sha && (await getTag()) === sha) {
                        await github(tagPath, { method: 'PATCH', json: { sha: previousTag, force: true } });
                        await confirmPublication(previousTag);
                    }
                    throw error;
                }
            },
        },
    );
    console.log(`Verified ${tag} at ${sha} with both release artifacts.`);
    await appendFile(
        process.env.GITHUB_STEP_SUMMARY,
        [
            `### ${branch} · ${metadata.version} · Яндекс Музыка ${metadata.yandexMusicVersion}`,
            '',
            `Коммит \`${sha}\` опубликован. Подписи и SHA-256 проверены.`,
            '',
            ...sizes,
            '',
        ].join('\n'),
    );
}

if (require.main === module) {
    const commands = { '--base': reportBase, '--prepare': prepare, '--publish': publish };
    const command = process.argv[2];
    if (!Object.hasOwn(commands, command)) throw new Error('Specify --base, --prepare or --publish.');
    commands[command]().catch((error) => {
        console.error(error.message);
        process.exitCode = 1;
    });
}

module.exports = { publishedBase };
