const { execFileSync } = require('node:child_process');
const { readFile, writeFile } = require('node:fs/promises');
const { github, digest, downloadAsset, replaceAssets } = require('./githubAssets.js');

const tag = 'branch-dev';
const files = ['app.asar.zst', 'app.asar.unpacked.zip'];
const tagPath = `git/refs/tags/${tag}`;
const getTag = async () => (await github(`git/ref/tags/${tag}`, { optional: true }))?.object.sha;
const getRelease = () => github(`releases/tags/${tag}`, { optional: true });

async function readCommit(release) {
    if (!release || release.draft || !release.prerelease || release.tag_name !== tag) return null;
    const metadata = JSON.parse(await downloadAsset(release, 'build.json'));
    if (
        metadata.branch !== 'dev' ||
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
    return metadata.commit;
}

async function publishedBase(head = 'HEAD') {
    try {
        const commit = await readCommit(await getRelease());
        if (!commit || commit !== (await getTag())) throw new Error('Unverified release');
        execFileSync('git', ['merge-base', '--is-ancestor', commit, head]);
        return commit;
    } catch {
        console.warn('Cannot verify published development build or its ancestry. Building the full artifact.');
        return null;
    }
}

async function publish() {
    const sha = process.env.BUILD_SHA;
    if (!/^[a-f0-9]{40}$/.test(sha) || execFileSync('git', ['rev-parse', 'HEAD'], { encoding: 'utf8' }).trim() !== sha) throw new Error('Unexpected checkout.');
    const currentHead = async () => (await github('git/ref/heads/dev')).object.sha;
    if ((await currentHead()) !== sha) {
        console.log('Skipping publication because dev has moved to a newer commit.');
        return;
    }
    const metadata = JSON.parse(await readFile('build.json'));
    if (metadata.commit !== sha || metadata.branch !== 'dev') throw new Error('Unexpected build metadata.');
    metadata.digests = {};
    for (const name of files) metadata.digests[name] = digest(await readFile(`builds/latest/${name}`));
    await writeFile('build.json', JSON.stringify(metadata, null, 2));

    let release = await getRelease();
    if (release) {
        if (!release.prerelease || release.draft) throw new Error('Expected a published development prerelease.');
    } else {
        release = await github('releases', { method: 'POST', json: { tag_name: tag, target_commitish: sha, name: 'dev', prerelease: true } });
    }
    const previousTag = await getTag();
    await replaceAssets(release, [...files.map((name) => `builds/latest/${name}`), 'build.json'], {
        async beforeSwap() {
            if ((await currentHead()) !== sha) throw new Error('Development branch changed during upload.');
            if ((await getTag()) !== previousTag) throw new Error('Development tag changed during upload.');
        },
        async verify(published) {
            if ((await readCommit(published)) !== sha) throw new Error('Published build metadata does not match the artifacts.');
            try {
                if (previousTag !== sha) {
                    if (previousTag) await github(tagPath, { method: 'PATCH', json: { sha, force: true } });
                    else await github('git/refs', { method: 'POST', json: { ref: `refs/tags/${tag}`, sha } });
                }
                if ((await getTag()) !== sha || (await readCommit(await getRelease())) !== sha) throw new Error('Development release verification failed.');
            } catch (error) {
                if (previousTag && previousTag !== sha && (await getTag()) === sha) {
                    await github(tagPath, { method: 'PATCH', json: { sha: previousTag, force: true } });
                    if ((await getTag()) !== previousTag) throw new Error('Could not restore the development tag.', { cause: error });
                }
                throw error;
            }
        },
    });
    console.log(`Verified ${tag} at ${sha} with both release artifacts.`);
}

if (require.main === module)
    publish().catch((error) => {
        console.error(error.message);
        process.exitCode = 1;
    });

module.exports = { publishedBase };
