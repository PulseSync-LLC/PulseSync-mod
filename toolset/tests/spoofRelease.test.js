'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const test = require('node:test');
const yaml = require('js-yaml');
const { repeatSpoof } = require('../ci/prepare-spoof.js');
const { planRelease, fingerprint, resumeRelease } = require('../ci/spoofRelease.js');

const ref = 'a'.repeat(40);
const tag = 'v1.2.3';

function fixture(t) {
    const previousRepo = process.env.GITHUB_REPOSITORY;
    process.env.GITHUB_REPOSITORY = 'example/repo';
    t.after(() => {
        if (previousRepo === undefined) delete process.env.GITHUB_REPOSITORY;
        else process.env.GITHUB_REPOSITORY = previousRepo;
    });
    const statuses = [];
    const calls = [];
    let release;
    let failAt;
    const run = (stage) => {
        calls.push(stage);
        if (failAt === stage) throw new Error(stage);
    };
    const core = {
        releaseUtils: {
            getReleasePatchNote: (version, ymVersion) => ({ version, ymVersion, toGitHub: () => 'notes' }),
            prepareReleasePayload({ dest = 'built.asar' }) {
                run('payload');
                return { version: tag.slice(1), ymVersion: require('../../src/package.json').version, dest };
            },
            prepareGitHubRelease() {
                run('stage');
                release = {
                    id: 1,
                    tag_name: tag,
                    draft: true,
                    assets: ['app.asar', 'app.asar.gz', 'app.asar.unpacked.zip', 'app.asar.zst'].map((name, i) => ({
                        name,
                        size: 123,
                        state: 'uploaded',
                        digest: 'sha256:' + String(i).repeat(64),
                    })),
                };
                return { release };
            },
            uploadReleaseAppAsar({ dest }) {
                assert.equal(dest, calls.includes('restore') ? 'restored.asar' : 'built.asar');
                run('backend');
            },
            publishGitHubRelease() {
                run('publish');
                release.draft = false;
                return release;
            },
            sendPatchNoteToDiscord() {
                run('discord');
            },
        },
    };
    const inspectState = () => ({ release, plan: planRelease(ref, tag, release, statuses) });
    const checkpoint = (sha, releaseTag, stage, description) => {
        assert.equal(sha, ref);
        assert.equal(releaseTag, tag);
        assert.equal(description, fingerprint(ref, tag, release));
        statuses.push({ context: 'pulsesync/' + tag + '/' + stage, state: 'success', description });
    };
    return {
        calls,
        statuses,
        inspectState,
        resume(failure) {
            failAt = failure;
            calls.length = 0;
            return resumeRelease(core, ref, tag, {
                inspectState,
                checkpoint,
                restore() {
                    run('restore');
                    return 'restored.asar';
                },
            });
        },
    };
}

test('repeating a prepared tag independently restores only an absent dev build at the current SHA', async () => {
    const retry = (devBase, published, plan) => repeatSpoof(ref, tag, devBase, true, { publishedBase: async () => published, inspect: async () => ({ plan }) });
    const missing = await retry(ref, null, { build: true });
    assert.deepEqual(missing, { ref, release_tag: tag, build_dev: 'true', publish: 'true' });
    assert.equal((await retry(ref, ref, { notify: true })).build_dev, 'false');
    assert.equal((await retry('b'.repeat(40), null, { build: true })).build_dev, 'false');
    assert.equal((await retry(ref, null, { notify: false })).publish, 'false');
    assert.equal((await retry(ref, null, { notify: false })).build_dev, 'true');
});

for (const [failure, expected] of [
    ['backend', ['restore', 'payload', 'backend', 'publish', 'discord']],
    ['publish', ['publish', 'discord']],
    ['discord', ['discord']],
]) {
    test('spoof resumes after ' + failure + ' failure without replacing verified artifacts', async (t) => {
        const fixtureState = fixture(t);
        await assert.rejects(fixtureState.resume(failure), new RegExp(failure));
        const before = fixtureState.inspectState().plan.hash;
        await fixtureState.resume();
        assert.deepEqual(fixtureState.calls, expected);
        assert.equal(fixtureState.inspectState().plan.hash, before);
        await fixtureState.resume();
        assert.deepEqual(fixtureState.calls, []);
    });
}

test('spoof recovery rejects any changed archive or wrong commit before effects', async (t) => {
    const state = fixture(t);
    await assert.rejects(state.resume('discord'), /discord/);
    const { release } = state.inspectState();
    assert.throws(() => planRelease('b'.repeat(40), tag, release, state.statuses), /checksum/);
    for (const asset of release.assets) {
        const previous = asset.digest;
        asset.digest = 'sha256:' + 'f'.repeat(64);
        await assert.rejects(state.resume(), /checksum/);
        assert.deepEqual(state.calls, []);
        asset.digest = previous;
    }
});

test('release workflow skips the ordinary publish task and ASAR build for a verified spoof retry', () => {
    const workflow = (name) => yaml.load(fs.readFileSync(path.join(__dirname, '../../.github/workflows/', name), 'utf8'));
    const caller = workflow('spoof.yml');
    const job = workflow('release.yml').jobs.release;
    assert.equal(caller.jobs.release.permissions.statuses, 'write');
    const step = (run) => job.steps.find((entry) => entry.run === run);
    assert.equal(step('yarn buildModProd').if, "steps.spoof.outputs.build != 'false'");
    assert.equal(step('yarn release').if, "steps.spoof.outcome == 'skipped'");
    assert.equal(step('node toolset/ci/spoofRelease.js').if, "steps.spoof.outcome == 'success'");
    assert.equal(step('node toolset/ci/spoofRelease.js --inspect').id, 'spoof');
});
