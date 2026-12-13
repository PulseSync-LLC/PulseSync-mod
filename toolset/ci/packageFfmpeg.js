const { execFileSync } = require('node:child_process');
const { mkdir, writeFile } = require('node:fs/promises');
const { github, digest, downloadAsset, replaceAssets } = require('./githubAssets.js');

function isWindowsX64(data) {
    if (data.toString('ascii', 0, 2) !== 'MZ') return false;
    const pe = data.readUInt32LE(60);
    return data.readUInt32LE(pe) === 0x4550 && data.readUInt16LE(pe + 4) === 0x8664 && data.readUInt16LE(pe + 24) === 0x20b;
}

function isMachExecutable(data, cpu) {
    return data.readUInt32LE(0) === 0xfeedfacf && data.readUInt32LE(4) === cpu && data.readUInt32LE(12) === 2;
}

const targets = [
    ['linux-x86_64', 'linux-x64', (data) => data.toString('hex', 0, 6) === '7f454c460201' && data.readUInt16LE(18) === 62],
    ['macos-x86_64', 'darwin-x64', (data) => isMachExecutable(data, 0x01000007)],
    ['macos-arm64', 'darwin-arm64', (data) => isMachExecutable(data, 0x0100000c)],
    ['windows-x86_64', 'win32-x64', isWindowsX64],
];

async function main() {
    const version = process.env.FFMPEG_VERSION;
    if (!/^\d+\.\d+(?:\.\d+)?$/.test(version)) throw new Error('Invalid FFmpeg version.');
    const repo = 'eugeneware/ffmpeg-static';
    const upstream = await github(`releases/tags/b${version}`, { repo });
    const files = [];
    await mkdir('out');
    for (const [platform, source, format] of targets) {
        const data = await downloadAsset(upstream, `ffmpeg-${source}`, repo);
        if (data.length < 1024 * 1024 || !format(data)) throw new Error(`Invalid FFmpeg size or architecture: ${source}`);
        const dir = `out/${platform}`;
        const binary = source.startsWith('win32') ? 'ffmpeg.exe' : 'ffmpeg';
        const path = `${dir}/${binary}`;
        await mkdir(dir);
        await writeFile(path, data, { mode: 0o755 });

        const archive = `out/ffmpeg-${platform}.tar.gz`;
        const checksum = `out/ffmpeg-${platform}.sha256`;
        execFileSync('tar', ['-czf', archive, '-C', dir, binary]);
        await mkdir(`${dir}/check`);
        execFileSync('tar', ['-xzf', archive, '-C', `${dir}/check`]);
        execFileSync('cmp', [path, `${dir}/check/${binary}`]);
        await writeFile(checksum, digest(data).slice('sha256:'.length) + '\n');
        files.push(archive, checksum);
        console.log(`Verified ${platform}`);
    }

    const tag = 'ffmpeg-binaries';
    const release =
        (await github(`releases/tags/${tag}`, { optional: true })) ??
        (await github('releases', { method: 'POST', json: { tag_name: tag, name: 'FFmpeg prebuilt binaries', make_latest: 'false' } }));
    await replaceAssets(release, files);
}

main().catch((error) => {
    console.error(error.message);
    process.exitCode = 1;
});
