const FormData = require('form-data');
const { pipeline } = require('node:stream/promises');
const { createGzip } = require('node:zlib');
const { computeFileSha256, validateAsarUnpacked } = require('./asarUnpacked.js');

function createReleaseUtils(runtime, { packageUtils, extractUtils, zstdUtils }) {
    const { asar, fs, fsp, path, axios, sevenZip, Octokit, execSync, crypto } = runtime.deps;
    const { DEFAULT_DIST_PATH, TEMP_DIR, PATCH_NOTES_PATH } = runtime.constants;
    const { webhookUrl, serverUrl, githubToken, githubOwnerEnv, githubRepoEnv, githubTagPrefix, authToken } = runtime.env;

    const patchNoteStringMD = fs.readFileSync(PATCH_NOTES_PATH, { encoding: 'utf8' });

    class PatchNote {
        constructor(ymVersion, version, patchNoteString) {
            this.ymVersion = ymVersion;
            this.version = version;
            this.patchNoteString = patchNoteString;
        }

        static forSpoofPatch(ymVersion, version, previousYmVersion) {
            return new PatchNote(ymVersion, version, `# Что нового\n- Версия спуфнута c ${previousYmVersion} до ${ymVersion}`);
        }

        toDiscord() {
            return `# Client ${this.version}\n\n${this.patchNoteString}`;
        }

        toGitHub() {
            return `## Patch for Yandex Music ${this.ymVersion}\n\n${this.patchNoteString}`;
        }
    }

    async function sendPatchNoteToDiscord(patchNote) {
        const webhookResponse = await fetch(webhookUrl, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                content: patchNote.toDiscord(),
            }),
        });

        if (!webhookResponse.ok) {
            throw new Error(`Не удалось отправить webhook: ${webhookResponse.statusText}`);
        }
        console.log('Патчноут отправлен в Discord');
    }

    function parseGitHubRepoFromRemoteUrl(remoteUrl) {
        if (!remoteUrl) return null;
        const match = String(remoteUrl)
            .trim()
            .match(/github\.com[:/]([^/]+)\/(.+?)(?:\.git)?$/i);
        if (!match) return null;
        return { owner: match[1], repo: match[2] };
    }

    function resolveGitHubRepo() {
        if (githubOwnerEnv && githubRepoEnv) {
            return { owner: githubOwnerEnv, repo: githubRepoEnv };
        }

        try {
            const remoteUrl = execSync('git config --get remote.origin.url', {
                encoding: 'utf8',
                stdio: ['ignore', 'pipe', 'ignore'],
            }).trim();
            return parseGitHubRepoFromRemoteUrl(remoteUrl);
        } catch {
            return null;
        }
    }

    function getAsarUnpackedDirPath(asarPath) {
        return path.join(path.dirname(asarPath), `${path.basename(asarPath)}.unpacked`);
    }

    function validateReleaseUnpacked(asarPath, unpackedPath) {
        return validateAsarUnpacked(asar, asarPath, unpackedPath);
    }

    async function zipFolder(folderPath, outputZipPath) {
        if (!fs.existsSync(folderPath)) return null;
        if (fs.existsSync(outputZipPath)) {
            await fsp.rm(outputZipPath, { force: true });
        }
        await sevenZip.cmd(['a', outputZipPath, path.join(path.resolve(folderPath), '*')]);
        return outputZipPath;
    }

    async function deleteReleaseAssetIfExists(octokit, owner, repo, releaseId, assetName) {
        const assetsResponse = await octokit.rest.repos.listReleaseAssets({
            owner,
            repo,
            release_id: releaseId,
            per_page: 100,
        });

        const existingAsset = assetsResponse.data.find((asset) => asset.name === assetName);
        if (!existingAsset) return;

        await octokit.rest.repos.deleteReleaseAsset({
            owner,
            repo,
            asset_id: existingAsset.id,
        });
        console.log(`Удалён существующий ассет GitHub: ${assetName}`);
    }

    async function uploadGitHubReleaseAssetWithRetry(octokit, owner, repo, releaseId, assetPath, contentType, maxRetries = 3) {
        const assetName = path.basename(assetPath);
        const assetData = fs.readFileSync(assetPath);
        let lastError = null;

        for (let attempt = 1; attempt <= maxRetries; attempt++) {
            try {
                await deleteReleaseAssetIfExists(octokit, owner, repo, releaseId, assetName);
                console.log(`Загрузка ассета GitHub ${assetName} (${attempt}/${maxRetries})...`);
                const response = await octokit.rest.repos.uploadReleaseAsset({
                    owner,
                    repo,
                    release_id: releaseId,
                    name: assetName,
                    data: assetData,
                    headers: {
                        'content-type': contentType,
                        'content-length': assetData.length,
                    },
                });
                console.log(`Ассет GitHub загружен: ${assetName}`);
                return response;
            } catch (error) {
                lastError = error;
                console.warn(`Не удалось загрузить ассет GitHub ${assetName}:`, error?.message ?? error);
                if (attempt < maxRetries) {
                    await new Promise((resolve) => setTimeout(resolve, 2000 * attempt));
                }
            }
        }

        throw lastError;
    }

    async function ensureGitHubRelease(octokit, owner, repo, tagName, releaseName, body, existingRelease) {
        if (!existingRelease) {
            try {
                const existingReleaseResponse = await octokit.rest.repos.getReleaseByTag({
                    owner,
                    repo,
                    tag: tagName,
                });
                existingRelease = existingReleaseResponse.data;
            } catch (error) {
                const status = error?.status ?? error?.response?.status;
                if (status !== 404) throw error;
            }
        }

        if (existingRelease) {
            if (!existingRelease.draft) return existingRelease;
            console.log(`Релиз GitHub для тега ${tagName} уже существует, обновляю draft`);
            const updatedReleaseResponse = await octokit.rest.repos.updateRelease({
                owner,
                repo,
                release_id: existingRelease.id,
                tag_name: tagName,
                name: releaseName,
                body,
                prerelease: false,
            });

            return updatedReleaseResponse.data;
        }

        console.log(`Создание релиза GitHub ${tagName}...`);
        const createdReleaseResponse = await octokit.rest.repos.createRelease({
            owner,
            repo,
            tag_name: tagName,
            name: releaseName,
            draft: true,
            prerelease: false,
            body,
        });

        return createdReleaseResponse.data;
    }

    async function prepareGitHubRelease(version, asarPath, patchNote, { draft, preserveZip = false } = {}) {
        if (!githubToken) {
            console.warn('GITHUB_TOKEN не задан, релиз GitHub пропущен');
            return null;
        }

        if (!fs.existsSync(asarPath)) {
            throw new Error(`app.asar не найден: ${asarPath}`);
        }
        await validateReleaseUnpacked(asarPath);

        const repoInfo = resolveGitHubRepo();
        if (!repoInfo) {
            console.warn('Не удалось определить owner/repo GitHub. Укажите GITHUB_REPO_OWNER и GITHUB_REPO_NAME');
            return null;
        }

        const { owner, repo } = repoInfo;
        const octokit = new Octokit({ auth: githubToken });
        const tagName = `${githubTagPrefix}${version}`;
        const body = patchNote.toGitHub();
        const release = await ensureGitHubRelease(octokit, owner, repo, tagName, version, body, draft);
        const preparedRelease = { owner, repo, release, version, tagName, body };

        if (!release.draft) {
            const { data: assets } = await octokit.rest.repos.listReleaseAssets({ owner, repo, release_id: release.id, per_page: 100 });
            const expectedNames = [path.basename(asarPath), `${path.basename(asarPath)}.zst`, `${path.basename(asarPath)}.gz`];
            if (fs.existsSync(getAsarUnpackedDirPath(asarPath))) expectedNames.push('app.asar.unpacked.zip');
            if (expectedNames.some((name) => !assets.some((asset) => asset.name === name && asset.state === 'uploaded'))) {
                throw new Error(`Опубликованный релиз ${tagName} содержит неполный набор файлов. Выпустите новую версию.`);
            }
            const asarAsset = assets.find((asset) => asset.name === path.basename(asarPath));
            if (asarAsset.digest !== `sha256:${await computeFileSha256(asarPath)}`) {
                throw new Error(`ASAR не совпадает с опубликованным релизом ${tagName} или его checksum недоступен. Выпустите новую версию.`);
            }
            if (runtime.env.githubActions) {
                const { downloadAsset } = require('../ci/githubAssets.js');
                for (const suffix of ['.zst', '.gz', '.unpacked.zip']) {
                    await fsp.writeFile(asarPath + suffix, await downloadAsset({ assets }, path.basename(asarPath) + suffix));
                }
                await require('../ci/windowsNative.js').verifyWindowsPackage(asarPath);
            }
            console.log(`Релиз GitHub ${tagName} уже опубликован с тем же ASAR, файлы сохранены`);
            return preparedRelease;
        }

        const zstdPath = await zstdUtils.ensureCompressedAsarArtifact(asarPath);
        const gzipPath = `${asarPath}.gz`;
        await pipeline(fs.createReadStream(asarPath), createGzip({ level: 9 }), fs.createWriteStream(gzipPath));

        const asarUnpackedDirPath = getAsarUnpackedDirPath(asarPath);
        preserveZip ||= runtime.env.githubActions;
        let tempZipPath = null;

        try {
            if (fs.existsSync(asarUnpackedDirPath)) {
                tempZipPath = preserveZip ? `${asarPath}.unpacked.zip` : path.join(TEMP_DIR, 'app.asar.unpacked.zip');
                await zipFolder(asarUnpackedDirPath, tempZipPath);
            } else {
                console.warn(`Директория app.asar.unpacked не найдена, пропускаю: ${asarUnpackedDirPath}`);
            }
            if (runtime.env.githubActions) {
                if (!tempZipPath) throw new Error('Missing Windows helper archive.');
                await require('../ci/windowsNative.js').verifyWindowsPackage(asarPath);
            }
            await uploadGitHubReleaseAssetWithRetry(octokit, owner, repo, release.id, asarPath, 'application/octet-stream');
            await uploadGitHubReleaseAssetWithRetry(octokit, owner, repo, release.id, zstdPath, 'application/zstd');
            await uploadGitHubReleaseAssetWithRetry(octokit, owner, repo, release.id, gzipPath, 'application/gzip');
            if (tempZipPath) await uploadGitHubReleaseAssetWithRetry(octokit, owner, repo, release.id, tempZipPath, 'application/zip');
        } finally {
            if (!preserveZip && tempZipPath && fs.existsSync(tempZipPath)) {
                await fsp.rm(tempZipPath, { force: true });
            }
        }

        return preparedRelease;
    }

    async function publishGitHubRelease(preparedRelease) {
        if (!preparedRelease || !preparedRelease.release.draft) return;
        const { owner, repo, release, version, tagName, body } = preparedRelease;
        const octokit = new Octokit({ auth: githubToken });
        const { data: publishedRelease } = await octokit.rest.repos.updateRelease({
            owner,
            repo,
            release_id: release.id,
            tag_name: tagName,
            name: version,
            body,
            draft: false,
            prerelease: false,
        });

        preparedRelease.release = publishedRelease;
        console.log(`Релиз GitHub опубликован: ${owner}/${repo}@${tagName}`);
        return publishedRelease;
    }

    function joinUrl(baseUrl, endpointPath) {
        const normalizedBase = String(baseUrl || '').replace(/\/+$/, '');
        const normalizedPath = String(endpointPath || '').startsWith('/') ? String(endpointPath) : `/${String(endpointPath || '')}`;
        return `${normalizedBase}${normalizedPath}`;
    }

    async function prepareCompressedAsarForUpload(sourcePath) {
        const zstdOutputPath = await zstdUtils.ensureCompressedAsarArtifact(sourcePath);
        return {
            filePath: zstdOutputPath,
            compressionType: 'zstd',
            shouldCleanup: false,
        };
    }

    function uploadError(stage, response, code) {
        const status = Number.isInteger(response?.status) ? `HTTP ${response.status}` : 'NETWORK_ERROR';
        const requestId = response?.headers?.['x-amz-request-id'] ?? response?.headers?.['x-request-id'];
        const id = typeof requestId === 'string' && /^[a-zA-Z0-9_-]{1,128}$/.test(requestId) ? ` requestId=${requestId}` : '';
        const reason = ['ECONNABORTED', 'ECONNRESET', 'ECONNREFUSED', 'ENOTFOUND', 'ETIMEDOUT', 'EAI_AGAIN', 'MISSING_ETAG'].includes(code) ? ` ${code}` : '';
        return new Error(`${stage}: ${status}${reason}${id}`);
    }

    async function sendAuthorizedJson(method, endpointPath, payload) {
        const stage = `MULTIPART_${endpointPath.split('/').pop().toUpperCase()}${payload.partNumber ? ` part=${payload.partNumber}` : ''}`;
        const response = await axios({
            method,
            url: joinUrl(serverUrl, endpointPath),
            data: payload,
            headers: {
                Authorization: `Bearer ${authToken}`,
            },
            maxBodyLength: Infinity,
            maxContentLength: Infinity,
            timeout: 360000,
            maxRedirects: 0,
        }).catch((error) => {
            throw uploadError(stage, error.response, error.code);
        });

        if (response?.data?.ok) {
            return response.data;
        }

        throw uploadError(stage, response);
    }

    async function uploadMultipartPart(signedUrl, filePath, start, end, partNumber) {
        const stage = `UPLOAD_PART_FAILED part=${partNumber}`;
        const response = await axios
            .put(signedUrl, fs.createReadStream(filePath, { start, end }), {
                headers: {
                    'Content-Length': end - start + 1,
                },
                maxBodyLength: Infinity,
                maxContentLength: Infinity,
                timeout: 360000,
                maxRedirects: 0,
                validateStatus: () => true,
            })
            .catch((error) => {
                throw uploadError(stage, error.response, error.code);
            });

        if (response.status < 200 || response.status >= 300) {
            throw uploadError(stage, response);
        }

        const eTag = response.headers?.etag || response.headers?.ETag;
        if (!eTag) {
            throw uploadError(stage, response, 'MISSING_ETAG');
        }

        return eTag;
    }

    async function abortMultipartUploadIfNeeded(multipartBasePath, uploadState) {
        if (!uploadState?.uploadId || !uploadState?.key) return;

        try {
            await sendAuthorizedJson('post', `${multipartBasePath}/abort`, {
                uploadId: uploadState.uploadId,
                key: uploadState.key,
            });
        } catch (error) {
            console.warn('Не удалось отменить multipart upload:', error?.message ?? error);
        }
    }

    async function uploadUnpacked({ sourcePath = undefined, endpointPath = '/cdn/upload/unpacked', asarChecksum = undefined } = {}) {
        let tempZipPath = null;

        try {
            if (!serverUrl) {
                console.error('SERVER_URL не задан');
                return;
            }

            if (!authToken) {
                console.error('AUTH_TOKEN не задан');
                return;
            }

            const resolvedSourcePath = sourcePath ?? getAsarUnpackedDirPath(DEFAULT_DIST_PATH);

            if (!fs.existsSync(resolvedSourcePath)) {
                console.error('Источник app.asar.unpacked не найден:', resolvedSourcePath);
                return;
            }

            const stat = await fsp.stat(resolvedSourcePath);
            let uploadPath = resolvedSourcePath;

            if (stat.isDirectory()) {
                tempZipPath = path.join(TEMP_DIR, `app.asar.unpacked-${crypto.randomUUID()}.zip`);
                console.log(`Упаковка директории app.asar.unpacked: ${resolvedSourcePath}`);
                await zipFolder(resolvedSourcePath, tempZipPath);
                uploadPath = tempZipPath;
            }

            if (!uploadPath.endsWith('.zip')) {
                console.warn('Источник unpacked не является zip-файлом. Продолжаю загрузку как есть:', uploadPath);
            }

            console.log('Загрузка app.asar.unpacked на сервер...');

            const formData = new FormData();
            formData.append('unpacked', fs.createReadStream(uploadPath));
            formData.append('type', 'zstd');
            if (asarChecksum) formData.append('asarChecksum', asarChecksum);

            const response = await axios.post(joinUrl(serverUrl, endpointPath), formData, {
                headers: {
                    ...formData.getHeaders(),
                    Authorization: `Bearer ${authToken}`,
                },
                maxBodyLength: Infinity,
                maxContentLength: Infinity,
                validateStatus: () => true,
                timeout: 360000,
            });

            if (response?.data?.ok) {
                console.log('app.asar.unpacked успешно загружен на сервер');
                return response.data;
            }

            console.error(uploadError('UPLOAD_UNPACKED_FAILED', response).message);
            return null;
        } catch (error) {
            console.error(uploadError('UPLOAD_UNPACKED_FAILED', error.response, error.code).message);
            return null;
        } finally {
            if (tempZipPath && fs.existsSync(tempZipPath)) {
                await fsp.rm(tempZipPath, { force: true });
            }
        }
    }

    async function uploadAppAsar({
        targetPath = DEFAULT_DIST_PATH,
        modVersion,
        musicVersion,
        spoof,
        changelog,
        unpackedPath = null,
        verifiedAssets,
        multipartBasePath = '/cdn/upload/asar/multipart',
    }) {
        let preparedUpload = null;
        let uploadState = null;

        try {
            if (!modVersion) {
                throw new Error('modVersion обязателен');
            }

            if (!serverUrl) {
                throw new Error('SERVER_URL не задан');
            }

            if (!authToken) {
                throw new Error('AUTH_TOKEN не задан');
            }

            if (!fs.existsSync(targetPath)) {
                throw new Error('app.asar не найден');
            }

            const normalizedChangelog = changelog !== undefined && changelog !== null ? (Array.isArray(changelog) ? changelog.join('\n') : String(changelog)) : undefined;

            console.log('Подготавливаю app.asar к прямой multipart загрузке в S3...');

            const rawChecksum = await computeFileSha256(targetPath);
            const resolvedUnpackedPath = unpackedPath ?? getAsarUnpackedDirPath(targetPath);
            const unpackedCount = await validateReleaseUnpacked(targetPath, resolvedUnpackedPath);
            const zipPath = `${targetPath}.unpacked.zip`;
            if (
                verifiedAssets &&
                (verifiedAssets['app.asar'] !== `sha256:${rawChecksum}` || verifiedAssets['app.asar.unpacked.zip'] !== `sha256:${await computeFileSha256(zipPath)}`)
            ) {
                throw new Error('ASAR or unpacked ZIP does not match the staged GitHub assets.');
            }
            preparedUpload = await prepareCompressedAsarForUpload(targetPath);
            const compressedChecksum = await computeFileSha256(preparedUpload.filePath);
            if (verifiedAssets && verifiedAssets['app.asar.zst'] !== `sha256:${compressedChecksum}`)
                throw new Error('Compressed ASAR does not match the staged GitHub asset.');
            let unpackedReference;
            if (unpackedCount > 0) {
                unpackedReference = await uploadUnpacked({
                    sourcePath: verifiedAssets || runtime.env.githubActions ? zipPath : resolvedUnpackedPath,
                    endpointPath: '/cdn/upload/unpacked/release',
                    asarChecksum: rawChecksum,
                });
                if (
                    !unpackedReference?.ok ||
                    unpackedReference.asarChecksum !== rawChecksum ||
                    !unpackedReference.key?.startsWith(`builds/mod/unpacked/${rawChecksum}/`) ||
                    !/^[a-f0-9]{64}$/.test(unpackedReference.unpackedChecksum ?? '')
                ) {
                    throw new Error('Не удалось загрузить app.asar.unpacked для этой сборки. Требуется backend с поддержкой release unpacked.');
                }
            }
            const compressedStat = await fsp.stat(preparedUpload.filePath);

            console.log(`Сжатие завершено (${preparedUpload.compressionType}), размер: ${compressedStat.size} байт`);

            uploadState = await sendAuthorizedJson('post', `${multipartBasePath}/init`, {
                modVersion: String(modVersion),
                version: String(musicVersion),
                spoof: Boolean(spoof),
                changelog: normalizedChangelog,
                type: String(preparedUpload.compressionType),
                fileSize: compressedStat.size,
            });

            const partSize = Number(uploadState?.partSize) > 0 ? Number(uploadState.partSize) : 16 * 1024 * 1024;
            const totalParts = Math.max(1, Math.ceil(compressedStat.size / partSize));
            const parts = [];

            for (let index = 0; index < totalParts; index += 1) {
                const partNumber = index + 1;
                const start = index * partSize;
                const end = Math.min(start + partSize, compressedStat.size) - 1;

                const signedPart = await sendAuthorizedJson('post', `${multipartBasePath}/part-url`, {
                    key: uploadState.key,
                    uploadId: uploadState.uploadId,
                    partNumber,
                });

                const eTag = await uploadMultipartPart(signedPart.signedUrl, preparedUpload.filePath, start, end, partNumber);
                parts.push({ partNumber, eTag });
                console.log(`Загружена часть ${partNumber}/${totalParts}`);
            }

            const completed = await sendAuthorizedJson('post', `${multipartBasePath}/complete`, {
                key: uploadState.key,
                uploadId: uploadState.uploadId,
                parts,
                modVersion: String(modVersion),
                version: String(musicVersion),
                spoof: Boolean(spoof),
                changelog: normalizedChangelog,
                type: String(preparedUpload.compressionType),
                checksum: rawChecksum,
                checksumCompressed: compressedChecksum,
                ...(unpackedReference ? { unpackedKey: unpackedReference.key, unpackedChecksum: unpackedReference.unpackedChecksum } : {}),
            });

            console.log('app.asar успешно загружен напрямую в S3');
            return completed;
        } catch (error) {
            await abortMultipartUploadIfNeeded(multipartBasePath, uploadState);
            console.error('Ошибка при выполнении multipart загрузки app.asar:', error.message);
            throw error;
        } finally {
            if (preparedUpload?.shouldCleanup && preparedUpload?.filePath && fs.existsSync(preparedUpload.filePath)) {
                await fsp.rm(preparedUpload.filePath, { force: true });
            }
        }
    }

    function getReleasePatchNote(version, ymVersion) {
        return new PatchNote(ymVersion, version, patchNoteStringMD);
    }

    async function prepareReleasePayload({ dest = DEFAULT_DIST_PATH, versions = undefined }) {
        const version = await packageUtils.getModVersion();
        const { version: ymVersion } = await extractUtils.getLatestYMVersion('customAsar', dest);
        const patchNote = versions ? PatchNote.forSpoofPatch(versions.newVersion, version, versions.oldVersion) : getReleasePatchNote(version, ymVersion);

        return { dest, version, ymVersion, patchNote };
    }

    async function uploadReleaseAppAsar({ dest, version, ymVersion, patchNote, verifiedAssets }) {
        return uploadAppAsar({
            targetPath: dest,
            verifiedAssets,
            modVersion: version,
            musicVersion: ymVersion,
            spoof: true,
            changelog: patchNote.patchNoteString,
            unpackedPath: null,
            multipartBasePath: '/cdn/upload/asar/multipart',
        });
    }

    async function uploadReleaseUnpacked({ dest = undefined } = {}) {
        const asarPath = dest ?? DEFAULT_DIST_PATH;
        return uploadUnpacked({
            sourcePath: getAsarUnpackedDirPath(asarPath),
        });
    }

    async function release({ dest, versions = undefined, onlyUploadAppAsar = false, onlyUploadUnpacked = false, onlySendPatchNotes = false }) {
        const exclusiveModes = [
            ['onlyUploadAppAsar', onlyUploadAppAsar],
            ['onlyUploadUnpacked', onlyUploadUnpacked],
            ['onlySendPatchNotes', onlySendPatchNotes],
        ].filter(([, enabled]) => enabled);

        if (exclusiveModes.length > 1) {
            throw new Error(`Release: режимы ${exclusiveModes.map(([name]) => name).join(', ')} нельзя использовать вместе`);
        }

        if (onlyUploadUnpacked) {
            await uploadReleaseUnpacked({ dest });
            console.log('Релиз: включён режим onlyUploadUnpacked, GitHub release, app.asar и Discord патчноут пропущены');
            return;
        }

        const payload = await prepareReleasePayload({ dest, versions });

        if (onlyUploadAppAsar) {
            await uploadReleaseAppAsar(payload);
            console.log('Релиз: включён режим onlyUploadAppAsar, релиз GitHub и Discord патчноут пропущены');
            return;
        }

        if (onlySendPatchNotes) {
            await sendPatchNoteToDiscord(payload.patchNote);
            console.log('Релиз: включён режим onlySendPatchNotes, релиз GitHub и загрузка app.asar пропущены');
            return;
        }

        const githubRelease = await prepareGitHubRelease(payload.version, payload.dest, payload.patchNote);
        await uploadReleaseAppAsar(payload);
        await publishGitHubRelease(githubRelease);
        await sendPatchNoteToDiscord(payload.patchNote);
    }

    return {
        validateReleaseUnpacked,
        release,
        prepareReleasePayload,
        getReleasePatchNote,
        uploadReleaseAppAsar,
        uploadReleaseUnpacked,
        sendPatchNoteToDiscord,
        uploadAppAsar,
        uploadUnpacked,
        prepareGitHubRelease,
        publishGitHubRelease,
    };
}

module.exports = {
    createReleaseUtils,
};
