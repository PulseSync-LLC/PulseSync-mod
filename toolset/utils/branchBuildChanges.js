const { execFileSync } = require('node:child_process');
const fs = require('node:fs');
const { isDeepStrictEqual } = require('node:util');

const PACKAGE_BUILD_FIELDS = ['version', 'dependencies', 'devDependencies', 'optionalDependencies', 'resolutions', 'engines', 'packageManager'];
const BUILD_CONFIG_FILES = new Set([
    'yarn.lock',
    '.npmrc',
    '.yarnrc',
    '.yarnrc.yml',
    '.gitattributes',
    '.github/actions/pack-checkout/action.yml',
    '.github/actions/setup-mod-build/action.yml',
    '.github/actions/windows-node/action.yml',
    '.github/actions/build-caches/action.yml',
    '.github/actions/build-caches/restore.mjs',
    '.github/actions/build-caches/save.mjs',
    'toolset/utils/unpackedZip.js',
    'toolset/ci/branchRelease.js',
    'toolset/ci/githubAssets.js',
    'toolset/ci/nativeCache.js',
    'toolset/ci/setupRust.ps1',
    'toolset/ci/windowsNative.js',
    'toolset/ci/windowsNative.json',
    'toolset/ci/windowsNative.ps1',
]);
const PACKAGING_CODE =
    /^toolset(?:\.js|\/(?:core|commands\/build|utils\/(?:buildUtils|commandTasks|incrementalAsar|packageUtils|runtime|options|zstdUtils|integrityUtils))\.js)$/;

function shouldBuildBranch(changedFiles, previousPackage, currentPackage) {
    if (changedFiles.some((file) => /^(src|webModules|native)\//.test(file) || BUILD_CONFIG_FILES.has(file))) return true;
    if (!changedFiles.includes('package.json')) return false;
    if (!previousPackage || !currentPackage) return true;
    return PACKAGE_BUILD_FIELDS.some((field) => !isDeepStrictEqual(previousPackage[field], currentPackage[field]));
}

function resolveBranchBuild({ eventName, beforeSha, git = (args) => execFileSync('git', args, { encoding: 'utf8' }) }) {
    if (eventName === 'workflow_dispatch' || !/^[a-f0-9]{40,64}$/i.test(beforeSha ?? '') || /^0+$/.test(beforeSha)) return true;
    try {
        const changedFiles = git(['diff', '--name-only', '-z', beforeSha, 'HEAD', '--']).split('\0').filter(Boolean);
        if (changedFiles.some((file) => PACKAGING_CODE.test(file))) return true;
        if (!changedFiles.includes('package.json')) return shouldBuildBranch(changedFiles);
        return shouldBuildBranch(changedFiles, JSON.parse(git(['show', `${beforeSha}:package.json`])), JSON.parse(git(['show', 'HEAD:package.json'])));
    } catch (error) {
        console.warn(`Cannot classify changes, enabling development build: ${error.message}`);
        return true;
    }
}

function main() {
    const eventName = process.env.GITHUB_EVENT_NAME;
    const build = resolveBranchBuild({ eventName, beforeSha: process.env.CI_BASE });
    fs.appendFileSync(process.env.GITHUB_OUTPUT, `build=${build}\n`);
    console.log(`Development artifact build: ${build ? 'enabled' : 'skipped'}`);
}

if (require.main === module) main();

module.exports = { shouldBuildBranch, resolveBranchBuild };
