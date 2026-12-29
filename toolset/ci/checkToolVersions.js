const { globSync, readFileSync } = require('node:fs');
const { resolve } = require('node:path');

const tools = [
    '@stylistic/eslint-plugin',
    '@types/node',
    '@types/react',
    '@types/react-dom',
    '@vitejs/plugin-react',
    'eslint',
    'oxfmt',
    'oxlint',
    'sass-embedded',
    'typescript',
    'vite',
];
const root = resolve(__dirname, '../..');
const manifests = ['package.json', ...globSync('webModules/*/package.json', { cwd: root }).sort()];
const versions = new Map();

for (const file of manifests) {
    const { packageManager, dependencies, devDependencies } = JSON.parse(readFileSync(resolve(root, file), 'utf8'));
    const declared = { ...dependencies, ...devDependencies };
    for (const name of ['packageManager', ...tools]) {
        const version = name === 'packageManager' ? packageManager : declared[name];
        if (name !== 'packageManager' && version === undefined) continue;

        const reference = versions.get(name);
        if (!version) {
            console.error(`${file}: missing ${name}`);
            process.exitCode = 1;
        } else if (!reference) {
            versions.set(name, { file, version });
        } else if (version !== reference.version) {
            console.error(`${file}: ${name} is ${version}, expected ${reference.version} from ${reference.file}`);
            process.exitCode = 1;
        }
    }
}
