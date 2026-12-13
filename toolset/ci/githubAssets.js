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

// Stage the complete set without clobbering live files. The last file is hidden first and restored last.
async function replaceAssets(release, files, { beforeSwap, verify } = {}) {
    const suffix = randomUUID();
    const staged = [];
    const backups = [];
    const remove = (asset) => github(`releases/assets/${asset.id}`, { method: 'DELETE' });
    try {
        for (const file of files) {
            const name = basename(file);
            const data = await readFile(file);
            const asset = await github(`releases/${release.id}/assets?name=${name}.new-${suffix}`, { method: 'POST', upload: data });
            staged.push({ asset, name });
            verifyAsset(asset, data.length, digest(data));
        }
        await beforeSwap?.();
        for (const { name } of staged.toReversed()) {
            const old = release.assets.find((asset) => asset.name === name);
            if (!old) continue;
            backups.push(old);
            await rename(old, `${name}.old-${suffix}`);
        }
        for (const { asset, name } of staged) await rename(asset, name);

        const published = await github(`releases/${release.id}`);
        for (const { asset, name } of staged) {
            const current = published.assets.find((entry) => entry.id === asset.id && entry.name === name);
            verifyAsset(current, asset.size, asset.digest);
        }
        await verify?.(published);
    } catch (error) {
        for (const { asset } of staged.reverse()) await remove(asset).catch(() => console.error(`Failed to remove staged asset ${asset.id}`));
        for (const asset of backups.reverse()) await rename(asset, asset.name).catch(() => console.error(`Failed to restore asset ${asset.id}`));
        throw error;
    }
    for (const asset of backups) await remove(asset);
}

module.exports = { github, digest, downloadAsset, replaceAssets };
