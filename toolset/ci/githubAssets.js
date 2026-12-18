const { createHash, randomUUID } = require('node:crypto');
const { readFile } = require('node:fs/promises');
const { basename } = require('node:path');

const repository = process.env.GITHUB_REPOSITORY;

async function github(path, { method = 'GET', json, upload, download = false, optional = false, repo = repository } = {}) {
    const host = upload ? 'https://uploads.github.com' : process.env.GITHUB_API_URL;
    const response = await fetch(`${host}/repos/${repo}/${path}`, {
        method,
        headers: {
            Accept: download ? 'application/octet-stream' : 'application/vnd.github+json',
            Authorization: `Bearer ${process.env.GH_TOKEN}`,
            'Content-Type': upload ? 'application/octet-stream' : 'application/json',
        },
        body: upload ?? JSON.stringify(json),
        signal: AbortSignal.timeout(300000),
    });
    if (optional && response.status === 404) return null;
    if (!response.ok) throw new Error(`GitHub ${method} ${path}: HTTP ${response.status}`);
    if (response.status === 204) return;
    if (download) return Buffer.from(await response.arrayBuffer());
    return response.json();
}

function digest(data) {
    return `sha256:${createHash('sha256').update(data).digest('hex')}`;
}

function verifyAsset(asset, size, hash) {
    if (!size || asset?.state !== 'uploaded' || asset.size !== size || asset.digest !== hash) {
        throw new Error(`Unexpected release asset state, size or SHA-256: ${asset?.name ?? 'missing'}`);
    }
}

async function downloadAsset(release, name, repo = repository) {
    const asset = release.assets.find((entry) => entry.name === name);
    if (!asset || !/^sha256:[a-f0-9]{64}$/.test(asset.digest)) throw new Error(`Missing trusted digest for ${name}`);
    const data = await github(`releases/assets/${asset.id}`, { repo, download: true });
    verifyAsset(asset, data.length, digest(data));
    return data;
}

async function rename(asset, name) {
    await github(`releases/assets/${asset.id}`, { method: 'PATCH', json: { name } });
}

// Wait for every upload before attempting rollback, including uploads that finished after the first error.
async function inParallel(items, operation) {
    const results = await Promise.allSettled(items.map(operation));
    const failure = results.find((result) => result.status === 'rejected');
    if (failure) throw failure.reason;
}

// Keep input order for the swap. The manifest is hidden first and restored last.
async function replaceAssets(release, files, { beforeSwap, verify, reusable = [] } = {}) {
    const suffix = randomUUID();
    const entries = files.map((file) => ({ file, name: basename(file) }));
    const backups = [];
    const remove = (asset) => github(`releases/assets/${asset.id}`, { method: 'DELETE' });
    try {
        await inParallel(entries, async (entry) => {
            const { file, name } = entry;
            const data = await readFile(file);
            const hash = digest(data);
            const old = release.assets.find((asset) => asset.name === name);
            if (reusable.includes(name) && data.length && old?.state === 'uploaded' && old.size === data.length && old.digest === hash) {
                entry.asset = old;
                console.log(`Reusing verified asset ${name} (${data.length} bytes)`);
                return;
            }
            entry.staged = true;
            entry.asset = await github(`releases/${release.id}/assets?name=${name}.new-${suffix}`, { method: 'POST', upload: data });
            verifyAsset(entry.asset, data.length, hash);
            console.log(`Staged and verified ${name} (${data.length} bytes)`);
        });
        const staged = entries.filter((entry) => entry.staged);
        await beforeSwap?.();
        for (const { name } of staged.toReversed()) {
            const old = release.assets.find((asset) => asset.name === name);
            if (!old) continue;
            backups.push(old);
            await rename(old, `${name}.old-${suffix}`);
        }
        for (const { asset, name } of staged) await rename(asset, name);

        const published = await github(`releases/${release.id}`);
        for (const { asset, name } of entries) {
            const current = published.assets.find((entry) => entry.id === asset.id && entry.name === name);
            verifyAsset(current, asset.size, asset.digest);
        }
        await verify?.(published);
    } catch (error) {
        for (const { staged, asset } of entries.reverse()) {
            if (staged && asset) await remove(asset).catch(() => console.error(`Failed to remove staged asset ${asset.id}`));
        }
        for (const asset of backups.reverse()) await rename(asset, asset.name).catch(() => console.error(`Failed to restore asset ${asset.id}`));
        throw error;
    }
    await inParallel(backups, remove);
}

module.exports = { github, digest, downloadAsset, replaceAssets };
