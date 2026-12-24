'use strict';
const { execFileSync, spawnSync } = require('node:child_process');
const fs = require('node:fs');
const { publishedBase } = require('./branchRelease.js');

// The stable backport calls the signed workflow at this revision. Only keep
// the corresponding dev files automatically while they still match that revision.
const signedDev = '7b3f6d735b037021f0fbbc2066c437a2d88fba94';
const backportedCI = ['.github/workflows/spoof.yml', 'toolset/ci/syncSpoofDev.js', 'toolset/ci/branchRelease.js'];

function git(...args) {
    return execFileSync('git', args, { encoding: 'utf8' }).trim();
}

function ancestor(base, head) {
    const result = spawnSync('git', ['merge-base', '--is-ancestor', base, head]);
    if (![0, 1].includes(result.status)) throw new Error('Cannot check Git ancestry.');
    return result.status === 0;
}

function mergeRelease(dev, ref, tag) {
    if (ancestor(dev, ref)) return ref;
    // Merge objects without checking out or running code from dev in this write-enabled job.
    const merge = spawnSync('git', ['merge-tree', '--write-tree', '--name-only', dev, ref], { encoding: 'utf8' });
    if (merge.error) throw merge.error;
    const [tree, ...conflicts] = merge.stdout
        .split(/\r?\n\r?\n/)[0]
        .trim()
        .split(/\r?\n/);
    const keepDev = conflicts.filter((file) => backportedCI.includes(file) && !git('diff', '--name-only', signedDev, dev, '--', file));
    const canResolve = conflicts.length > 0 && conflicts.every((file) => file === 'PATCHNOTES.md' || keepDev.includes(file));
    if (merge.status !== 0 && !(merge.status === 1 && canResolve)) {
        throw new Error(`Cannot merge ${tag} cleanly. Sync main into dev manually. The stable release is independent of this job.`);
    }

    // Keep unreleased notes written on dev, including a deliberate removal.
    let mergedTree = tree;
    const base = git('merge-base', dev, ref);
    if (git('diff', '--name-only', base, dev, '--', 'PATCHNOTES.md')) keepDev.push('PATCHNOTES.md');
    if (keepDev.length) {
        git('read-tree', tree);
        git('restore', '--staged', '--source', dev, '--', ...keepDev);
        mergedTree = git('write-tree');
    }
    return git('commit-tree', mergedTree, '-p', dev, '-p', ref, '-m', `chore(spoof): sync ${tag} into dev`);
}

async function main() {
    const { SPOOF_REF: ref, RELEASE_TAG: tag } = process.env;
    if (!/^[a-f0-9]{40}$/.test(ref) || !/^v\d+\.\d+\.\d+$/.test(tag) || git('rev-parse', `refs/tags/${tag}^{commit}`) !== ref || !ancestor(ref, 'origin/main')) {
        throw new Error('Invalid stable release reference.');
    }
    const dev = git('rev-parse', 'origin/dev');
    let head = dev;
    if (!ancestor(ref, dev)) {
        git('config', 'user.name', 'github-actions[bot]');
        git('config', 'user.email', '41898282+github-actions[bot]@users.noreply.github.com');
        head = mergeRelease(dev, ref, tag);
        if (!ancestor(dev, head) || !ancestor(ref, head)) throw new Error('Invalid dev sync commit.');
        git('push', `--force-with-lease=refs/heads/dev:${dev}`, 'origin', `${head}:refs/heads/dev`);
    } else if (head !== ref && !git('show', '-s', '--format=%P', head).split(' ').slice(1).includes(ref)) {
        // A later dev push owns its own build.
        return;
    }
    if (head === dev && (await publishedBase(head)) === head) return;
    fs.appendFileSync(process.env.GITHUB_OUTPUT, `ref=${head}\n`);
    fs.appendFileSync(process.env.GITHUB_STEP_SUMMARY, `### Синхронизация ${tag}\n\nСборка dev из \`${head}\`.\n`);
}

if (require.main === module)
    main().catch((error) => {
        console.error(error.message);
        process.exitCode = 1;
    });

module.exports = { mergeRelease };
