const fs = require('node:fs');
const path = require('node:path');
const { execFileSync, spawnSync } = require('node:child_process');

const root = path.resolve(__dirname, '../..');
const stableVersion = /^(0|[1-9]\d*)\.(0|[1-9]\d*)\.(0|[1-9]\d*)$/;

function git(...args) {
    return execFileSync('git', args, { cwd: root, encoding: 'utf8', stdio: ['ignore', 'pipe', 'inherit'] }).trim();
}

function readPackage(file) {
    return JSON.parse(fs.readFileSync(path.join(root, file), 'utf8'));
}

function output(values) {
    for (const [key, value] of Object.entries(values)) {
        fs.appendFileSync(process.env.GITHUB_OUTPUT, `${key}=${value}\n`);
    }
}

function writePatchNotes(previousVersion, targetVersion, mainBase) {
    const file = path.join(root, 'PATCHNOTES.md');
    const notes = fs.readFileSync(file, 'utf8').trim();
    const lastTag = git('describe', '--tags', '--abbrev=0', '--match', 'v[0-9]*', '--always', mainBase);
    const alreadyPublished = /^v\d+\.\d+\.\d+$/.test(lastTag) && git('show', `${lastTag}:PATCHNOTES.md`) === notes.replaceAll('\r\n', '\n');
    const heading = alreadyPublished || !notes ? '# Что нового' : notes;
    fs.writeFileSync(file, `${heading}\n- Версия Яндекс Музыки обновлена с ${previousVersion} до ${targetVersion}\n`, 'utf8');
}

function pushRelease() {
    const { SPOOF_MAIN_BASE: base, SPOOF_REF: ref, RELEASE_TAG: tag } = process.env;
    if (!/^[a-f0-9]{40}$/.test(base) || git('rev-parse', 'HEAD') !== ref || git('show', '-s', '--format=%P', ref) !== base) {
        throw new Error('The prepared release must have exactly the original main commit as its parent.');
    }
    if (!/^v\d+\.\d+\.\d+$/.test(tag) || tag !== `v${readPackage('package.json').version}` || git('rev-parse', `refs/tags/${tag}^{commit}`) !== ref) {
        throw new Error('Unexpected release tag.');
    }
    git('push', '--atomic', `--force-with-lease=refs/heads/main:${base}`, 'origin', `${ref}:refs/heads/main`, `refs/tags/${tag}`);
}

async function repeatSpoof(ref, tag, devBase, supportsCheckpoints, { publishedBase, inspect, github }) {
    const buildDev = devBase === ref && (await publishedBase(ref)) !== ref;
    let publish;
    if (supportsCheckpoints) {
        const { plan } = await inspect(ref, tag);
        publish = plan.build || Boolean(plan.notify);
    } else {
        const release = await github(`releases/tags/${tag}`, { optional: true });
        publish = !release || release.draft;
    }
    return { publish: String(publish), build_dev: String(buildDev), ref, release_tag: tag };
}

async function main() {
    if (process.argv.includes('--push')) return pushRelease();
    if (process.argv.includes('--prepare-branch')) {
        git('fetch', 'origin', '--prune', '--tags');
        const devBase = git('rev-parse', 'origin/dev');
        const mainBase = git('rev-parse', 'origin/main');
        git('config', 'user.name', 'github-actions[bot]');
        git('config', 'user.email', '41898282+github-actions[bot]@users.noreply.github.com');
        git('checkout', '--detach', mainBase);
        output({ dev_base: devBase, main_base: mainBase });
        return;
    }

    const expectedVersion = process.env.EXPECTED_YM_VERSION || '';
    if (
        process.env.YM_RELEASE_CHANNEL !== 'stable' ||
        (expectedVersion && !stableVersion.test(expectedVersion)) ||
        (process.env.GITHUB_EVENT_NAME === 'repository_dispatch' && !expectedVersion)
    ) {
        throw new Error('Only stable Yandex Music versions in MAJOR.MINOR.PATCH format are supported.');
    }

    const devBase = process.env.SPOOF_DEV_BASE;
    const mainBase = process.env.SPOOF_MAIN_BASE;
    if (![devBase, mainBase].every((ref) => /^[a-f0-9]{40}$/.test(ref ?? '')) || git('rev-parse', 'HEAD') !== mainBase) {
        throw new Error('Missing prepared source branch; run --prepare-branch before installing dependencies.');
    }

    const semver = require('semver');
    const { createToolsetCore } = require('../core.js');

    const core = await createToolsetCore();
    let latest = expectedVersion ? null : await core.extractUtils.fetchLatestYmYaml();
    const targetVersion = expectedVersion || latest?.version;
    if (!stableVersion.test(targetVersion ?? '') || !semver.valid(targetVersion)) {
        throw new Error('The stable manifest did not provide a valid version.');
    }

    const previousVersion = readPackage('src/package.json').version;
    if (!stableVersion.test(previousVersion) || !semver.valid(previousVersion)) {
        throw new Error('The source Yandex Music version is invalid.');
    }

    if (semver.lte(targetVersion, previousVersion)) {
        // A duplicate event can resume a prepared release without another version bump.
        const tag = `v${readPackage('package.json').version}`;
        const existing = spawnSync('git', ['rev-parse', '--verify', `refs/tags/${tag}^{commit}`], { cwd: root, encoding: 'utf8' });
        if (targetVersion === previousVersion && existing.status === 0) {
            const ref = existing.stdout.trim();
            git('merge-base', '--is-ancestor', ref, mainBase);
            const taggedPackage = JSON.parse(git('show', `${ref}:src/package.json`));
            if (taggedPackage.version === targetVersion) {
                const supportsCheckpoints = spawnSync('git', ['cat-file', '-e', `${ref}:toolset/ci/spoofRelease.js`], { cwd: root }).status === 0;
                output(
                    await repeatSpoof(ref, tag, devBase, supportsCheckpoints, {
                        publishedBase: require('./branchRelease.js').publishedBase,
                        inspect: require('./spoofRelease.js').inspect,
                        github: require('./githubAssets.js').github,
                    }),
                );
                return;
            }
        }
        console.log(`Yandex Music ${targetVersion} is already covered by ${previousVersion}; skipping.`);
        output({ publish: 'false' });
        return;
    }

    latest ??= await core.extractUtils.fetchLatestYmYaml();
    if (!stableVersion.test(latest?.version ?? '') || !semver.valid(latest.version)) {
        throw new Error('The stable manifest did not provide a valid version.');
    }
    if (semver.gt(latest.version, targetVersion)) {
        throw new Error(`Stable manifest is ${latest.version}, newer than spoof target ${targetVersion}; refusing to downgrade.`);
    }
    if (!(latest.files?.[0]?.sha512 ?? latest.sha512)) {
        throw new Error('Stable manifest must contain an installer SHA512.');
    }

    console.log(`Preparing spoof ${targetVersion} using stable Yandex Music ${latest.version}.`);
    const extracted = await core.extractUtils.downloadAndExtractYm({ expectedVersion: latest.version, manifest: latest });
    if (!extracted || JSON.parse(fs.readFileSync(path.join(extracted, 'package.json'), 'utf8')).version !== latest.version) {
        throw new Error('Downloaded Yandex Music does not match the stable manifest version.');
    }
    await core.buildUtils.spoof('extracted', targetVersion);
    const sourcePackage = readPackage('src/package.json');
    if (sourcePackage.version !== targetVersion || sourcePackage.buildInfo?.VERSION !== targetVersion || !sourcePackage.modification) {
        throw new Error('Spoofed source does not match the target version.');
    }

    const modPackage = readPackage('package.json');
    modPackage.version = semver.inc(modPackage.version, 'patch');
    if (!modPackage.version || !stableVersion.test(modPackage.version)) throw new Error('Invalid mod release version.');
    fs.writeFileSync(path.join(root, 'package.json'), `${JSON.stringify(modPackage, null, 4)}\n`, 'utf8');
    await core.packageUtils.syncModVersion();
    writePatchNotes(previousVersion, targetVersion, mainBase);

    const tag = `v${modPackage.version}`;
    const sourcesPath = 'toolset/ci/dataminer-sources.json';
    const sources = readPackage(sourcesPath);
    const { downloadUrl, sha512, size } = core.extractUtils.resolveYmDownloadInfo(latest);
    if (/^https:\/\/desktop\.app\.music\.yandex\.net\/stable\/[\w.-]+\.exe$/.test(downloadUrl)) {
        sources[latest.version] = { url: downloadUrl, sha512, size };
        fs.writeFileSync(path.join(root, sourcesPath), `${JSON.stringify(sources, null, 4)}\n`, 'utf8');
    }
    git('add', '--', 'package.json', 'src/package.json', 'PATCHNOTES.md', sourcesPath);
    git('commit', '-m', `chore(spoof): update Yandex Music to ${targetVersion}`);
    const ref = git('rev-parse', 'HEAD');
    git('tag', tag, ref);
    const dataminer = semver.gt(latest.version, previousVersion)
        ? {
              dataminer_old_version: previousVersion,
              dataminer_new_version: latest.version,
          }
        : {};
    output({ prepared: 'true', publish: 'true', ref, release_tag: tag, ...dataminer });
}

if (require.main === module)
    main().catch((error) => {
        console.error(error.message);
        process.exitCode = 1;
    });

module.exports = { repeatSpoof };
