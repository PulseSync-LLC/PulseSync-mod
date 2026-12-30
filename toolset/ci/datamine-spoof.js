const fs = require('node:fs');
const path = require('node:path');
const { spawnSync } = require('node:child_process');
const semver = require('semver');
const { createToolsetCore } = require('../core.js');
const { compareDependencies } = require('../../dataminer/dependencies.js');
const sources = require('./dataminer-sources.json');

const root = path.resolve(__dirname, '../..');
const stableVersion = /^(0|[1-9]\d*)\.(0|[1-9]\d*)\.(0|[1-9]\d*)$/;
let stage = 'checking version inputs';
const requiredSnapshots = [
    'simpleRoutes.json',
    'simplePages.json',
    'experiments.json',
    'formatted_ru.json',
    'icons.json',
    'mobxConstructs.json',
    'cssClasses.json',
    'dependencies.json',
];

function runNode(args) {
    const result = spawnSync(process.execPath, args, { cwd: root, encoding: 'utf8', maxBuffer: 32 * 1024 * 1024 });
    if (result.stdout) process.stdout.write(result.stdout);
    if (result.stderr) process.stderr.write(result.stderr);
    if (result.error) throw result.error;
    if (result.status !== 0 || result.stderr.includes('❌')) throw new Error(`Dataminer command failed: ${args[0]}`);
    return result.stdout;
}

function validateSource(source, version) {
    if (!source || JSON.parse(fs.readFileSync(path.join(source, 'package.json'), 'utf8')).version !== version) {
        throw new Error(`Dataminer source does not match Yandex Music ${version}.`);
    }
}

async function main() {
    const oldVersion = process.env.DATAMINER_OLD_VERSION;
    const newVersion = process.env.DATAMINER_NEW_VERSION;
    if (![oldVersion, newVersion].every((version) => stableVersion.test(version ?? '') && semver.valid(version)) || !semver.gt(newVersion, oldVersion)) {
        throw new Error('Dataminer requires two increasing stable Yandex Music versions.');
    }
    const core = await createToolsetCore();
    for (const version of [oldVersion, newVersion]) {
        const file = sources[version];
        stage = `looking up the verified installer for ${version}`;
        if (!file?.sha512 || !file.size) throw new Error(`No pinned installer for Yandex Music ${version}.`);
        stage = `downloading, validating or extracting Yandex Music ${version}`;
        const source = await core.extractUtils.downloadAndExtractYm({ expectedVersion: version, manifest: { version, files: [file] }, force: true });
        validateSource(source, version);
        stage = `creating the snapshot for ${version}`;
        const destination = path.join(root, 'extracted', `${version}@pretty`);
        await core.buildUtils.prettifySource({ srcPath: source, destDir: destination });
        const output = path.join(root, 'dataminer/output', version.replaceAll('.', '_'));
        runNode(['dataminer/dataminer.js', destination, output]);
        for (const file of requiredSnapshots) JSON.parse(fs.readFileSync(path.join(output, file), 'utf8'));
    }

    stage = 'comparing vanilla and mod dependencies';
    const output = path.join(root, 'dataminer/output');
    const dependencies = compareDependencies(path.join(output, newVersion.replaceAll('.', '_')), newVersion);
    fs.writeFileSync(path.join(output, 'dependencies.json'), JSON.stringify(dependencies, null, 2));
    if (process.env.GITHUB_STEP_SUMMARY) {
        const { same, changed, onlyVanilla, onlyMod } = dependencies;
        const summary = [
            `### Зависимости ЯМ ${newVersion} и PulseSync ${dependencies.modVersion}`,
            '',
            `Совпадают ${same.length} · отличаются ${changed.length} · только ЯМ ${onlyVanilla.length} · только мод ${onlyMod.length}.`,
            `За пределами диапазона ЯМ — ${changed.filter((item) => item.outsideRange).length}. Сменили основную версию — ${changed.filter((item) => item.majorChanged).length}.`,
            '',
        ];
        fs.appendFileSync(process.env.GITHUB_STEP_SUMMARY, summary.join('\n'));
    }

    stage = 'comparing snapshots';
    const args = ['dataminer/diffCalculator.js', 'diff', `--old=${oldVersion}`, `--new=${newVersion}`];
    const report = runNode(args);
    fs.writeFileSync(path.join(root, 'dataminer/output/diff.txt'), report, 'utf8');
    stage = 'sending the report to Discord';
    if (process.env.DISCORD_DATAMINER_WEBHOOK_URL) runNode([...args, '--send']);
    else console.warn('::warning::DISCORD_DATAMINER_WEBHOOK_URL is not configured; saving the diff without sending to Discord.');
}

main().catch((error) => {
    if (process.env.GITHUB_OUTPUT) fs.appendFileSync(process.env.GITHUB_OUTPUT, `failure_stage=${stage}\n`);
    console.error(error.message);
    process.exitCode = 1;
});
