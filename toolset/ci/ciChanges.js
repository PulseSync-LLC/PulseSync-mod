const { execFileSync } = require('node:child_process');
const { appendFileSync, lstatSync } = require('node:fs');

const WEB_MODULES = ['miniplayer', 'pulsesyncRuntime', 'pulsesyncSettings', 'pulsesyncWebHost'];
const NATIVE_MODULES = ['globalShortcuts', 'setIconicThumbnail', 'wasapiExclusive'];
const SHA = /^[a-f0-9]{40}$/i;

function git(args) {
    return execFileSync('git', args, { encoding: 'utf8', maxBuffer: 16 * 1024 * 1024, stdio: ['ignore', 'pipe', 'pipe'] });
}

function changedPaths(base) {
    if (SHA.test(base)) {
        try {
            return git(['diff', '--name-only', '--no-renames', '-z', `${base}^{commit}`, 'HEAD', '--'])
                .split('\0')
                .filter(Boolean);
        } catch {
            console.log('The base commit is unavailable. Checking the full tree.');
        }
    } else {
        console.log('No base commit was supplied. Checking the full tree.');
    }
    return null;
}

function checkJavaScript(paths) {
    let checked = 0;
    for (const file of paths) {
        if (!/\.[cm]?js$/.test(file) || !lstatSync(file, { throwIfNoEntry: false })?.isFile()) continue;
        execFileSync(process.execPath, ['--check', '--', file], { stdio: 'inherit' });
        checked++;
    }
    console.log(`Syntax checked ${checked} JavaScript files.`);
}

function main() {
    const ref = process.env.CI_REF;
    if (!SHA.test(ref) || git(['rev-parse', 'HEAD']).trim() !== ref.toLowerCase()) {
        throw new Error('CI requires checkout of the requested commit SHA.');
    }

    const paths = changedPaths(process.env.CI_BASE);
    const affects = (pattern) => paths === null || paths.some((file) => pattern.test(file));
    const pullRequest = process.env.GITHUB_EVENT_NAME === 'pull_request';
    const webShared = affects(/^(?:webModules\/scripts\/|(?:webModules\/)?\.yarnrc\.yml$|\.ox(?:lint|fmt)rc\.json$)/);
    const sharedContracts = affects(/^webModules\/shared\//);
    const settings = affects(/^webModules\/pulsesyncSettings\//);
    const hostDependencies = settings || affects(/^webModules\/pulsesyncRuntime\//);
    const web = WEB_MODULES.filter(
        (module) =>
            webShared ||
            (sharedContracts && module !== 'miniplayer') ||
            (hostDependencies && module === 'pulsesyncWebHost') ||
            paths.some((file) => file.startsWith(`webModules/${module}/`)),
    );
    const nativeShared = affects(/^native\/build-rust\.js$/);
    const native = NATIVE_MODULES.filter((module) => nativeShared || paths.some((file) => file.startsWith(`native/${module}/`)));
    const dom =
        webShared ||
        settings ||
        affects(/^(?:src\/(?:app\/|main\/lib\/(?:globalShortcuts|miniplayer)\/)|webModules\/miniplayer\/|toolset\/tests\/controls\.|yarn\.lock$)/);
    const workflows = pullRequest || affects(/^\.github\/(?:(?:workflows|actions)\/|actionlint\.ya?ml$)/);
    const release = workflows || affects(/^(?:toolset(?:\.js|\/)|(?:src\/)?package\.json$|yarn\.lock$|\.yarnrc\.yml$|PATCHNOTES\.md$)/);

    checkJavaScript(paths ?? git(['ls-files', '-z']).split('\0').filter(Boolean));
    appendFileSync(process.env.GITHUB_OUTPUT, `web=${web.join(' ')}\nnative=${JSON.stringify(native)}\ndom=${dom}\nworkflows=${workflows}\nrelease=${release}\n`);
}

main();
