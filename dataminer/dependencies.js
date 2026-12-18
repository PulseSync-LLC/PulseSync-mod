const fs = require('node:fs');
const path = require('node:path');
const yaml = require('js-yaml');
const semver = require('semver');

const root = path.join(__dirname, '..');
const readJson = (file) => JSON.parse(fs.readFileSync(file, 'utf8'));

function collectDependencies(directory) {
    const manifest = readJson(path.join(directory, 'package.json'));
    if (manifest.modification) return null;
    const packages = Object.entries(manifest.dependencies).map(([name, range]) => {
        if (!/^(?:@[\w.-]+\/)?[\w-][\w.-]*$/.test(name)) throw new Error(`Некорректное имя зависимости ЯМ: ${name}`);
        const installed = readJson(path.join(directory, 'node_modules', name, 'package.json'));
        if (installed.name !== name || !semver.valid(installed.version)) throw new Error(`Не удалось определить версию ${name} из дистрибутива ЯМ`);
        return [name, { range, version: installed.version }];
    });
    return { schemaVersion: 1, version: manifest.version, packages: Object.fromEntries(packages) };
}

function readVanillaSnapshot(folder, version) {
    const file = path.join(folder, 'dependencies.json');
    let snapshot;
    if (fs.existsSync(file)) {
        snapshot = readJson(file);
    } else {
        // Older DataMiner snapshots can still be compared if the matching original ASAR was extracted locally.
        if (!semver.valid(version)) return null;
        const directory = path.join(root, 'extracted', `${version}@pure`);
        if (!fs.existsSync(directory)) return null;
        snapshot = collectDependencies(directory);
    }
    if (snapshot?.schemaVersion !== 1 || snapshot.version !== version || !snapshot.packages) throw new Error(`Некорректный снимок зависимостей ЯМ ${version}`);
    return snapshot;
}

function readModDependencies() {
    const manifest = readJson(path.join(root, 'src/package.json'));
    const lock = yaml.load(fs.readFileSync(path.join(root, 'src/yarn.lock'), 'utf8'));
    const workspace = lock[`${manifest.name}@workspace:.`];
    // Yarn can group descriptors in a single entry and resolve several versions of the same package.
    const versions = new Map();
    for (const [descriptors, entry] of Object.entries(lock)) {
        for (const descriptor of descriptors.split(', ')) versions.set(descriptor.split('::locator=')[0], entry.version);
    }
    const packages = Object.keys(manifest.dependencies).map((name) => {
        const descriptor = workspace.dependencies[name];
        const version = versions.get(`${name}@${descriptor}`);
        if (!semver.valid(version)) throw new Error(`Не удалось определить версию ${name} из src/yarn.lock`);
        return [name, { version, vendor: descriptor.startsWith('file:vendor/') }];
    });
    return { version: manifest.modification.version, packages: Object.fromEntries(packages) };
}

function compareDependencies(folder, version) {
    const vanilla = readVanillaSnapshot(folder, version);
    if (!vanilla) return null;
    const mod = readModDependencies();
    const names = new Set([...Object.keys(vanilla.packages), ...Object.keys(mod.packages)]);
    const diff = { musicVersion: vanilla.version, modVersion: mod.version, changed: [], same: [], onlyVanilla: [], onlyMod: [] };
    for (const name of [...names].sort()) {
        const original = Object.hasOwn(vanilla.packages, name) ? vanilla.packages[name] : null;
        const current = Object.hasOwn(mod.packages, name) ? mod.packages[name] : null;
        const item = { name, vanilla: original?.version, range: original?.range, mod: current?.version, vendor: current?.vendor };
        if (!current) diff.onlyVanilla.push(item);
        else if (!original) diff.onlyMod.push(item);
        else if (original.version === current.version) diff.same.push(item);
        else {
            item.outsideRange = semver.validRange(original.range) ? !semver.satisfies(current.version, original.range) : null;
            item.majorChanged = semver.major(original.version) !== semver.major(current.version);
            diff.changed.push(item);
        }
    }
    return diff;
}

module.exports = { collectDependencies, compareDependencies };
