'use strict';
const fs = require('node:fs/promises');
const path = require('node:path');
const { github, digest, downloadAsset } = require('./githubAssets.js');

const assetNames = ['app.asar', 'app.asar.zst', 'app.asar.gz', 'app.asar.unpacked.zip'];
const context = (tag, stage) => `pulsesync/${tag}/${stage}`;

function fingerprint(ref, tag, release) {
    const assets = assetNames.map((name) => {
        const asset = release.assets.find((entry) => entry.name === name);
        if (!asset?.size || asset.state !== 'uploaded' || !/^sha256:[a-f0-9]{64}$/.test(asset.digest)) {
            throw new Error(`Missing or unverified ${name} for ${tag}`);
        }
        return [name, asset.size, asset.digest];
    });
    return digest(JSON.stringify({ ref, tag, id: release.id, assets }));
}

function planRelease(ref, tag, release, statuses) {
    const recorded = (stage) => statuses.find((item) => item.context === context(tag, stage));
    const stages = ['artifacts', 'backend', 'discord'];
    const saved = stages.filter((stage) => recorded(stage));
    if (!saved.length) {
        // Pre-checkpoint public releases were already announced. Never replay legacy side effects.
        return { build: !release || release.draft, legacy: Boolean(release && !release.draft) };
    }
    if (!release || release.tag_name !== tag || release.prerelease) throw new Error(`Unexpected release for ${tag}`);
    const hash = fingerprint(ref, tag, release);
    for (const stage of saved) {
        const status = recorded(stage);
        if (status.state !== 'success' || status.description !== hash) throw new Error(`Unexpected ${stage} checksum for ${tag}`);
    }
    const backend = Boolean(recorded('backend'));
    const notified = Boolean(recorded('discord'));
    if (!recorded('artifacts') || (!release.draft && !backend) || (release.draft && notified)) throw new Error(`Inconsistent release checkpoints for ${tag}`);
    return { build: false, upload: !backend, publish: release.draft, notify: !notified, hash };
}

async function findRelease(tag) {
    const release = await github(`releases/tags/${tag}`, { optional: true });
    if (release) return release;

    // The by-tag endpoint can omit drafts. Look for an existing draft before creating one.
    for (let page = 1; ; page++) {
        const releases = await github(`releases?per_page=100&page=${page}`);
        const draft = releases.find((item) => item.tag_name === tag);
        if (draft || releases.length < 100) return draft;
    }
}

async function inspect(ref, tag) {
    if (!/^[a-f0-9]{40}$/.test(ref) || !/^v\d+\.\d+\.\d+$/.test(tag)) throw new Error('Invalid spoof reference.');
    const [release, { statuses }] = await Promise.all([findRelease(tag), github(`commits/${ref}/status?per_page=100`)]);
    if (release && (release.prerelease || release.tag_name !== tag)) throw new Error(`Unexpected release for ${tag}`);
    return { release, plan: planRelease(ref, tag, release, statuses) };
}

async function record(ref, tag, stage, hash) {
    await github(`statuses/${ref}`, { method: 'POST', json: { state: 'success', context: context(tag, stage), description: hash } });
}

async function restoreDraft(core, release) {
    const dir = await fs.mkdtemp(path.join(core.constants.TEMP_DIR, 'spoof-'));
    const asar = path.join(dir, 'app.asar');
    for (const name of ['app.asar', 'app.asar.zst', 'app.asar.unpacked.zip']) {
        await fs.writeFile(path.join(dir, name), await downloadAsset(release, name));
    }
    await core.runtime.deps.sevenZip.unpack(`${asar}.unpacked.zip`, `${asar}.unpacked`);
    await core.releaseUtils.validateReleaseUnpacked(asar);
    return asar;
}

async function resumeRelease(core, ref, tag, { inspectState = inspect, checkpoint = record, restore = restoreDraft } = {}) {
    const utils = core.releaseUtils;
    let { release, plan } = await inspectState(ref, tag);
    if (plan.legacy || (!plan.build && !plan.notify)) return;

    const version = tag.slice(1);
    const patchNote = utils.getReleasePatchNote(version, require('../../src/package.json').version);
    let payload;
    if (plan.build) {
        payload = await utils.prepareReleasePayload({});
        if (payload.version !== version || payload.ymVersion !== patchNote.ymVersion) throw new Error('Spoof build version mismatch.');
        const prepared = await utils.prepareGitHubRelease(version, payload.dest, payload.patchNote, { draft: release, preserveZip: true });
        if (!prepared?.release?.draft) throw new Error('Expected a staged draft.');
        release = (await inspectState(ref, tag)).release;
        if (!release?.draft || release.id !== prepared.release.id) throw new Error('Spoof draft changed while uploading.');
        const hash = fingerprint(ref, tag, release);
        await checkpoint(ref, tag, 'artifacts', hash);
        plan = { upload: true, publish: true, notify: true, hash };
    }

    if (plan.upload) {
        if (!payload) {
            const dest = await restore(core, release);
            payload = await utils.prepareReleasePayload({ dest });
            if (payload.version !== version || payload.ymVersion !== patchNote.ymVersion) throw new Error('Restored artifact version mismatch.');
        }
        const verifiedAssets = Object.fromEntries(release.assets.map(({ name, digest }) => [name, digest]));
        await utils.uploadReleaseAppAsar({ ...payload, verifiedAssets });
        await checkpoint(ref, tag, 'backend', plan.hash);
    }
    if (plan.publish) {
        const [owner, repo] = process.env.GITHUB_REPOSITORY.split('/');
        const published = await utils.publishGitHubRelease({ owner, repo, release, version, tagName: tag, body: patchNote.toGitHub() });
        if (!published || published.draft || fingerprint(ref, tag, published) !== plan.hash) throw new Error('Spoof publication verification failed.');
    }
    if (plan.notify) {
        await utils.sendPatchNoteToDiscord(patchNote);
        await checkpoint(ref, tag, 'discord', plan.hash);
    }
}

async function main() {
    const { SPOOF_REF: ref, RELEASE_TAG: tag } = process.env;
    if (process.argv.includes('--inspect')) {
        const { plan } = await inspect(ref, tag);
        await fs.appendFile(process.env.GITHUB_OUTPUT, `build=${plan.build}\nupload=${plan.build || Boolean(plan.upload)}\n`);
        return;
    }
    const core = await require('../core.js').createToolsetCore();
    await resumeRelease(core, ref, tag);
}

if (require.main === module)
    main().catch((error) => {
        console.error(error.message);
        process.exitCode = 1;
    });

module.exports = { inspect, planRelease, fingerprint, resumeRelease };
