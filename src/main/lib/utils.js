'use strict';
Object.defineProperty(exports, '__esModule', { value: true });
exports.throttle =
    exports.downloadFileWithProgress =
    exports.makeDecryptor =
    exports.numberToUint8Counter =
    exports.hexStringToUint8Array =
    exports.createDirIfNotExist =
        void 0;

const fs = require('fs');
const fsp = require('fs').promises;
const crypto = require('crypto');
const { Readable, Transform } = require('stream');
const { pipeline } = require('stream/promises');

async function createDirIfNotExist(target) {
    if (!fs.existsSync(target)) {
        await fsp.mkdir(target);
    }
}
exports.createDirIfNotExist = createDirIfNotExist;

function throttle(callee, delay) {
    let lastCall = 0;
    let timeout = null;
    let lastArgs;
    let lastContext;

    return function (...args) {
        const now = Date.now();
        const remaining = delay - (now - lastCall);
        lastContext = this;
        lastArgs = args;

        if (remaining <= 0) {
            if (timeout) {
                clearTimeout(timeout);
                timeout = null;
            }
            lastCall = now;
            callee.apply(lastContext, lastArgs);
        } else if (!timeout) {
            timeout = setTimeout(() => {
                timeout = null;
                lastCall = Date.now();
                callee.apply(lastContext, lastArgs);
            }, remaining);
        }
    };
}

exports.throttle = throttle;

function downloadHttpError(response, message) {
    const error = new Error(message);
    error.status = response.status;
    error.noRetry = response.status >= 400 && response.status < 500 && ![408, 425, 429].includes(response.status);
    if (response.status === 429) {
        const value = response.headers.get('retry-after');
        error.retryAfterMs = /^\d+$/.test(value) ? Number(value) * 1000 : Date.parse(value) - Date.now();
    }
    return error;
}
exports.downloadHttpError = downloadHttpError;

function samePartialFile(response, previous) {
    const { total, offset, etag, finalUrl } = previous;
    return (
        response.url === finalUrl &&
        response.headers.get('etag') === etag &&
        (response.headers.get('content-encoding') ?? 'identity') === 'identity' &&
        response.headers.get('content-range') === `bytes ${offset}-${total - 1}/${total}` &&
        Number(response.headers.get('content-length')) === total - offset
    );
}

async function hasPartialFile(file, offset) {
    try {
        return (await fsp.stat(file)).size === offset;
    } catch (error) {
        if (error.code !== 'ENOENT') throw error;
        return false;
    }
}

/**
 * Скачивает файл по URL, потоково обрабатывает (через трансформер) и сохраняет в файл.
 *
 * @param {string} url - Ссылка на файл
 * @param {string} outputPath - Путь для сохранения файла
 * @param {(progress: number, downloadedBytes: number, totalBytes: number | null) => void} [onProgress] - Колбэк прогресса (0..1)
 * @param {(() => import('stream').Transform | Promise<import('stream').Transform>)} [transformStream] - Опциональная функция-трансформер
 * @param {{ signal?: AbortSignal, retrySignal?: AbortSignal, beforeRetry?: () => Promise<void>, headersTimeoutMs?: number, idleTimeoutMs?: number,
 * allowResume?: boolean, redirect?: RequestRedirect, limitBytes?: Function, destination?: import('stream').Writable }} [options] - Опции выполнения
 */
async function downloadFileWithProgress(url, outputPath, onProgress, transformStream, options = {}, previous) {
    const { signal, headersTimeoutMs = 20000, idleTimeoutMs = 20000 } = options;
    const startedAt = previous?.startedAt ?? Date.now();
    const controller = new AbortController();
    const retrySignal = !previous && options.allowResume && !transformStream && !options.destination ? options.retrySignal : undefined;
    const downloadSignal = AbortSignal.any([controller.signal, signal, retrySignal].filter(Boolean));
    let downloaded = 0;
    let total = 0;
    let response, destination;
    let resumedFrom = 0;
    let lastChunkAt = startedAt;
    let timeout;
    const armTimeout = (phase, timeoutMs) => {
        clearTimeout(timeout);
        timeout = setTimeout(() => {
            const error = new Error(`Audio download timed out during ${phase} after ${timeoutMs} ms without progress`);
            error.code = 'ETIMEDOUT';
            error.phase = phase;
            error.downloadedBytes = downloaded;
            error.contentLength = total || null;
            controller.abort(error);
        }, timeoutMs);
        timeout.unref?.();
    };

    try {
        downloadSignal.throwIfAborted();
        armTimeout('headers', headersTimeoutMs);
        if (previous) {
            const headers = { Range: `bytes=${previous.offset}-`, 'If-Range': previous.etag, 'Accept-Encoding': 'identity' };
            response = await fetch(url, { headers, signal: downloadSignal, redirect: options.redirect });
            if (response.status === 206 && samePartialFile(response, previous)) {
                resumedFrom = downloaded = previous.offset;
            } else if (
                [206, 400, 405, 412, 416].includes(response.status) ||
                (response.status === 200 && (response.headers.has('content-range') || Number(response.headers.get('content-length')) !== previous.total))
            ) {
                await response.body?.cancel();
                response = undefined;
                clearTimeout(timeout);
                await options.beforeRetry?.();
                armTimeout('headers', headersTimeoutMs);
            }
        }
        response ??= await fetch(url, { signal: downloadSignal, redirect: options.redirect });
        if (!response.ok) {
            await response.body?.cancel();
            throw downloadHttpError(response, `HTTP error: ${response.status}`);
        }
        if (!response.body) throw new Error('Response body is empty');
        if (!resumedFrom && (response.status === 206 || response.headers.has('content-range'))) throw new Error('Unexpected partial response to full download');
        total = resumedFrom ? previous.total : parseInt(response.headers.get('content-length') || '0', 10);
        if (previous && !resumedFrom) onProgress?.(0, 0, total);
        armTimeout('body', idleTimeoutMs);
        const progressStream = new Transform({
            transform(chunk, encoding, callback) {
                try {
                    downloaded += chunk.length;
                    lastChunkAt = Date.now();
                    const delay = options.limitBytes?.(chunk.length, downloadSignal);
                    if (delay) {
                        // Deliberate backpressure is not a stalled response.
                        clearTimeout(timeout);
                        delay
                            .then(() => {
                                downloadSignal.throwIfAborted();
                                armTimeout('body', idleTimeoutMs);
                                if (onProgress) onProgress(total ? downloaded / total : 0, downloaded, total || null);
                                callback(null, chunk);
                            })
                            .catch(callback);
                    } else {
                        timeout.refresh();
                        if (onProgress) onProgress(total ? downloaded / total : 0, downloaded, total || null);
                        callback(null, chunk);
                    }
                } catch (error) {
                    callback(error);
                }
            },
        });

        const transform = typeof transformStream === 'function' ? await transformStream() : undefined;
        downloadSignal.throwIfAborted();
        const streams = [Readable.fromWeb(response.body), progressStream];
        if (transform) streams.push(transform);
        destination = options.destination ?? fs.createWriteStream(outputPath, resumedFrom ? { flags: 'r+', start: resumedFrom } : undefined);
        streams.push(destination);
        await pipeline(...streams, { signal: downloadSignal });
        if (previous && (downloaded !== total || (previous.etag === response.headers.get('etag') && downloaded !== previous.total))) {
            throw new Error('Unexpected file length after retry');
        }

        const finishedAt = Date.now();
        return {
            bytes: downloaded,
            resumedFrom,
            contentLength: total || null,
            downloadMs: Math.max(lastChunkAt - startedAt, 0),
            writeFinishMs: Math.max(finishedAt - lastChunkAt, 0),
            elapsedMs: Math.max(finishedAt - startedAt, 0),
        };
    } catch (error) {
        const downloadError = downloadSignal.aborted ? (downloadSignal.reason ?? error) : error;
        // Also cancel a response when setup fails before pipeline owns its streams.
        if (!controller.signal.aborted) controller.abort(downloadError);
        clearTimeout(timeout);
        // Resume at most once, only for an unmodified file on disk. A stale validator
        // makes the server return the complete file, which replaces the partial one.
        const code = downloadError.cause?.code ?? downloadError.code;
        const slow = retrySignal?.aborted && downloadError === retrySignal.reason && !signal?.aborted;
        const offset = destination?.bytesWritten;
        const etag = response?.headers.get('etag');
        if (
            options.allowResume &&
            !previous &&
            !signal?.aborted &&
            !transformStream &&
            !options.destination &&
            (slow || ['UND_ERR_SOCKET', 'ECONNRESET', 'ETIMEDOUT', 'UND_ERR_BODY_TIMEOUT'].includes(code)) &&
            response?.status === 200 &&
            Number.isSafeInteger(total) &&
            offset >= 1024 * 1024 &&
            offset < total &&
            response.headers.get('accept-ranges') === 'bytes' &&
            (response.headers.get('content-encoding') ?? 'identity') === 'identity' &&
            /^"[^"]+"$/.test(etag) &&
            (await hasPartialFile(outputPath, offset))
        ) {
            await options.beforeRetry?.();
            if (offset < downloaded) onProgress?.(offset / total, offset, total);
            return downloadFileWithProgress(url, outputPath, onProgress, undefined, options, { startedAt, total, offset, etag, finalUrl: response.url });
        }
        // Without a validated prefix, replace the backup in its existing slot.
        // Never start a second recovery or turn a caller's cancellation into a retry.
        if (slow && !signal?.aborted && (!response || response.status === 200)) {
            await options.beforeRetry?.();
            onProgress?.(0, 0, total);
            const restartMs = Date.now() - startedAt;
            const fresh = await downloadFileWithProgress(url, outputPath, onProgress, undefined, { ...options, retrySignal: undefined, allowResume: false });
            return { ...fresh, downloadMs: restartMs + fresh.downloadMs, elapsedMs: restartMs + fresh.elapsedMs };
        }
        throw downloadError;
    } finally {
        clearTimeout(timeout);
    }
}

exports.downloadFileWithProgress = downloadFileWithProgress;

/**
 * Преобразует строку шестнадцатеричных символов в Uint8Array.
 * @param {string} hexString - Строка, содержащая шестнадцатеричные цифры (например, "a1b2c3...").
 * @returns {Uint8Array} - Массив байтов.
 */
function hexStringToUint8Array(hexString) {
    // Разбиваем строку на пары символов
    const hexPairs = hexString.match(/.{1,2}/g);
    // Преобразуем каждую пару в число
    const byteValues = hexPairs.map((pair) => parseInt(pair, 16));
    return new Uint8Array(byteValues);
}

exports.hexStringToUint8Array = hexStringToUint8Array;

/**
 * Преобразует число в 16-байтовый массив, используемый в качестве counter для AES-CTR.
 * @param {number} num - Число, которое нужно преобразовать.
 * @returns {Uint8Array} - 16-байтовый массив, заполненный байтами числа.
 */
function numberToUint8Counter(num) {
    let value = num;
    const counter = new Uint8Array(16);
    // Записываем число в массив, начиная с младших байтов (с конца массива)
    for (let i = 0; i < 16; i++) {
        counter[15 - i] = value & 0xff; // Получаем младший байт
        value >>= 8; // Сдвигаем число на 8 бит вправо
    }
    return counter;
}

exports.numberToUint8Counter = numberToUint8Counter;

/**
 * Делает Node.js stream-трансформер, который расшифровывает входной поток (AES-CTR).
 * @param {string} keyHex - AES key в hex
 * @returns {() => import('stream').Transform}
 */
function makeDecryptor(keyHex) {
    const key = Buffer.from(keyHex, 'hex');
    if (![16, 24, 32].includes(key.length)) {
        throw new Error(`Invalid AES key length: ${key.length}`);
    }

    const algorithm = `aes-${key.length * 8}-ctr`;

    return function decryptTransform() {
        return crypto.createDecipheriv(algorithm, key, Buffer.alloc(16));
    };
}

exports.makeDecryptor = makeDecryptor;

function artists2string(artists) {
    if (!artists || artists?.length === 0) return;
    if (artists.length <= 1) return artists?.[0].name;
    return artists.map((artist) => artist.name).join(' & ');
}

exports.artists2string = artists2string;

function getFileExtensionFromCodec(codec) {
    return codec
        .replaceAll('he-aac', 'm4a')
        .replaceAll('aac', 'm4a')
        .replace(/(.*)-mp4/, '$1');
}
exports.getFileExtensionFromCodec = getFileExtensionFromCodec;

function removeInvalidCharsFromFilename(str) {
    return str.replace(/[/\\?%*:|"<>]/g, '_');
}
exports.removeInvalidCharsFromFilename = removeInvalidCharsFromFilename;

function removeInvalidEndingsFromTrackTitle(str) {
    if (str.endsWith('.mp3')) str.replaceAll('.mp3', '');
    if (str.endsWith('.mp4')) str.replaceAll('.mp4', '');
    if (str.endsWith('.m4a')) str.replaceAll('.m4a', '');
    if (str.endsWith('.flac')) str.replaceAll('.flac', '');
    return str;
}
exports.removeInvalidEndingsFromTrackTitle = removeInvalidEndingsFromTrackTitle;

function LRC2SYLT(lrcString) {
    const lines = lrcString.split(/\r?\n/);
    const result = [];

    const timeTagRegex = /\[(\d{1,2}):(\d{2})(?:\.(\d{1,3}))?\]/g;
    const metaTagRegex = /^\[(ar|ti|al|by|offset|re|ve):.*?\]$/i;

    for (const line of lines) {
        const trimmed = line.trim();
        if (!trimmed) continue;

        // Игнорируем метаданные
        if (metaTagRegex.test(trimmed)) continue;

        let match;
        const times = [];
        let text = trimmed;

        // Извлекаем все временные теги
        while ((match = timeTagRegex.exec(trimmed)) !== null) {
            const minutes = parseInt(match[1], 10);
            const seconds = parseInt(match[2], 10);
            const milliseconds = match[3] ? parseInt(match[3].padEnd(3, '0'), 10) : 0;
            const timestamp = (minutes * 60 + seconds) * 1000 + milliseconds;
            times.push(timestamp);
        }

        // Убираем временные теги из текста
        text = trimmed.replace(timeTagRegex, '').trim();

        // Если нет текста — пропускаем
        if (!text) continue;

        // Добавляем элементы synchronisedText
        for (const timeStamp of times) {
            result.push({
                text,
                timeStamp,
            });
        }
    }

    // Сортируем по времени
    result.sort((a, b) => a.timeStamp - b.timeStamp);

    return result;
}
exports.LRC2SYLT = LRC2SYLT;

function escapeRestrictedShellChars(str) {
    return str.replace(/(["\\])/g, '\\$1');
}

exports.escapeRestrictedShellChars = escapeRestrictedShellChars;
