import { restoreCache } from '@actions/cache';
import { appendFileSync } from 'node:fs';
import { parse } from 'node:path';
import targets from '../../../toolset/ci/windowsNative.json' with { type: 'json' };

const start = performance.now();
const { WEB_PREFIX, HOST_HASH, RUNTIME_HASH, MINIPLAYER_HASH, NATIVE_KEYS } = process.env;
const web = [
    { key: `${WEB_PREFIX}-host-${HOST_HASH}`, paths: ['webModules/pulsesyncWebHost/.build-meta.json', 'webModules/pulsesyncWebHost/dist'] },
    { key: `${WEB_PREFIX}-runtime-${RUNTIME_HASH}`, paths: ['webModules/pulsesyncRuntime/.build-meta.json', 'webModules/pulsesyncRuntime/dist'] },
    { key: `${WEB_PREFIX}-miniplayer-${MINIPLAYER_HASH}`, paths: ['webModules/miniplayer/.build-meta.json', 'src/main/lib/miniplayer/renderer'] },
];
const nativeKeys = JSON.parse(NATIVE_KEYS || '{}') ?? {};
const native = targets.rust.map((file) => {
    const id = parse(file).name;
    return { id, key: nativeKeys[id] && `native-unsigned-v2-branch-${id}-${nativeKeys[id]}`, paths: [`temp/ci-native/${file}`] };
});

// Each cache has its own output paths. The subsequent native inspection also requires the published SHA-256.
async function restore({ key, paths }) {
    if (!key) return false;
    try {
        const hit = (await restoreCache(paths, key)) === key;
        console.log(hit ? `Cache restored from key: ${key}` : `No exact cache match for ${key}`);
        return hit;
    } catch {
        console.warn(`::warning::Could not restore ${key}. Building from source.`);
        return false;
    }
}

const hits = await Promise.all([...web, ...native].map(restore));
const misses = web.filter((_, index) => !hits[index]);
appendFileSync(process.env.GITHUB_STATE, `web=${JSON.stringify(misses)}\n`);
for (const [index, { id }] of native.entries()) {
    appendFileSync(process.env.GITHUB_ENV, `HIT_${id}=${hits[web.length + index]}\n`);
}
console.log(`Parallel cache restore: ${hits.filter(Boolean).length} hits in ${Math.round(performance.now() - start)} ms`);
