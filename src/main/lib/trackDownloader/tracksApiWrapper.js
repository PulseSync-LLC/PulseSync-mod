const config_js_1 = require('../../config.js');
const { Logger } = require('../../packages/logger/Logger.js');
const { downloadHttpError } = require('../utils.js');

const REQUEST_TIMEOUT_MS = 20000;
const FILE_INFO_ROUTE = 'resources/v2/file-info';

// Keep the downloader and UGC loudness reader on the same single-URL contract.
function normalizeFileInfo(info) {
    if (!info || info.url || !Array.isArray(info.urls) || !info.urls[0]) return info;
    return { ...info, url: info.urls[0] };
}

function normalizeTrackMetadata(track) {
    if (!track) return track;

    const substituted = track.substituted;
    return {
        ...track,
        title: substituted?.title ?? track.title,
        artists: substituted?.artists ?? track.artists,
        albums: substituted?.albums?.length ? substituted.albums : track.albums,
        isrc: substituted?.isrc ?? track.isrc,
        year: substituted?.year ?? track.year,
        releaseDate: substituted?.releaseDate ?? track.releaseDate,
        version: substituted?.version ?? track.version,
        derivedColors: substituted?.derivedColors ?? track.derivedColors,
        ogImage: substituted?.ogImage ?? substituted?.coverUri ?? track.ogImage,
        coverUri:
            substituted?.coverUri ||
            substituted?.ogImage ||
            substituted?.cover?.uri ||
            substituted?.albums?.[0]?.coverUri ||
            track.albums?.[0]?.coverUri ||
            track.ogImage ||
            track.cover?.uri ||
            track.coverUri,
    };
}

class TracksApiWrapper {
    constructor(token, userAgent, { requestTimeoutMs = REQUEST_TIMEOUT_MS } = {}) {
        this.token = token;
        this.prefixUrl = 'https://api.music.yandex.net/';
        this.codecs = ['flac', 'aac', 'he-aac', 'mp3', 'flac-mp4', 'aac-mp4', 'he-aac-mp4'];
        this.userAgent = userAgent;
        this.requestTimeoutMs = requestTimeoutMs;
        this.requestSequence = 0;
        this.logger = new Logger('TracksApiWrapper');
    }

    getRequestHeaders() {
        return {
            authorization: this.token ? 'OAuth '.concat(this.token) : undefined,
            'x-yandex-music-client': `YandexMusicDesktopAppWindows/${config_js_1.config.buildInfo.VERSION}`,
            'accept-language': 'ru',
            'x-yandex-music-without-invocation-info': '1',
            'user-agent': this.userAgent,
        };
    }

    async getSign(signStr, withSlice = true) {
        let secretKey = 'kzqU4XhfCaY6B6JTHODeq5',
            textEncoder = new TextEncoder(),
            secretKeyEncoded = textEncoder.encode(secretKey);

        return crypto.subtle.importKey('raw', secretKeyEncoded, { name: 'HMAC', hash: { name: 'SHA-256' } }, !0, ['sign', 'verify']).then(async (t) => {
            let signStrEncoded = textEncoder.encode(signStr);
            return crypto.subtle.sign('HMAC', t, signStrEncoded).then((t) => {
                const sign = btoa(String.fromCharCode(...new Uint8Array(t)));
                return withSlice ? sign.slice(0, -1) : sign;
            });
        });
    }

    async request(method, route, { body, headers = {}, searchParams, formData, signal, requestContext } = {}) {
        const url = new URL(route, this.prefixUrl);
        if (searchParams) {
            if (searchParams instanceof URLSearchParams) {
                url.search = searchParams.toString();
            } else if (typeof searchParams === 'object') {
                const sp = new URLSearchParams();
                Object.entries(searchParams).forEach(([k, v]) => {
                    if (v !== undefined && v !== null) sp.append(k, String(v));
                });
                url.search = sp.toString();
            } else if (typeof searchParams === 'string') {
                url.search = searchParams.startsWith('?') ? searchParams.slice(1) : searchParams;
            }
        }

        const opts = {
            method: (method || 'GET').toUpperCase(),
            signal,
            headers: {
                ...this.getRequestHeaders(),
                ...headers,
            },
        };

        // If formData provided and method allows a body, prefer it over plain body.
        if (formData !== undefined && formData !== null && !['GET', 'HEAD'].includes(opts.method)) {
            let fd;
            if (formData instanceof FormData) {
                fd = formData;
            } else if (typeof formData === 'object') {
                fd = new FormData();
                Object.getOwnPropertyNames(formData).forEach((i) => {
                    let s = formData[i];
                    (('number' == typeof s || 'string' == typeof s || 'boolean' == typeof s) && fd.append(i, String(s)),
                        Array.isArray(s) &&
                            s.forEach((t) => {
                                ('number' == typeof t || 'string' == typeof t || 'boolean' == typeof t) && fd.append(i, String(t));
                            }));
                });
            }

            if (fd) {
                // Let the runtime set the proper multipart boundary — remove content-type if present.
                if (opts.headers['content-type']) delete opts.headers['content-type'];
                if (opts.headers['Content-Type']) delete opts.headers['Content-Type'];
                opts.body = fd;
            }
        } else if (body !== undefined && body !== null && !['GET', 'HEAD'].includes(opts.method)) {
            if (body instanceof FormData || body instanceof URLSearchParams || body instanceof Blob) {
                opts.body = body;
            } else if (typeof body === 'object') {
                opts.body = JSON.stringify(body);
                if (!opts.headers['content-type'] && !opts.headers['Content-Type']) {
                    opts.headers['content-type'] = 'application/json';
                }
            } else {
                opts.body = String(body);
            }
        }

        const controller = new AbortController();
        opts.signal = signal ? AbortSignal.any([signal, controller.signal]) : controller.signal;
        const timeoutError = new Error(`Tracks API ${opts.method} ${route} timed out after ${this.requestTimeoutMs} ms`);
        timeoutError.code = 'ETIMEDOUT';
        const timer = setTimeout(() => controller.abort(timeoutError), this.requestTimeoutMs);
        timer.unref?.();
        const startedAt = Date.now();
        const logContext = {
            requestId: ++this.requestSequence,
            method: opts.method,
            route,
            batchId: requestContext?.batchId,
            attempt: requestContext?.attempt,
        };
        this.logger.info('Track API request started', logContext);
        let res;
        try {
            opts.signal.throwIfAborted();
            res = await fetch(url.toString(), opts);
            const result = {
                ok: res.ok,
                status: res.status,
                headers: res.headers,
                data: null,
            };
            const ct = (res.headers.get('content-type') || '').toLowerCase();
            if (ct.includes('application/json')) {
                result.data = await res.json();
            } else if (ct.includes('application/octet-stream') || ct.startsWith('audio/') || ct.startsWith('image/')) {
                result.data = await res.arrayBuffer();
            } else {
                result.data = await res.text();
            }
            if (!res.ok) {
                const err = downloadHttpError(res, `Request failed with status ${res.status}`);
                err.response = result;
                throw err;
            }
            this.logger.info('Track API request finished', { ...logContext, status: res.status, elapsedMs: Date.now() - startedAt });
            return result;
        } catch (error) {
            const requestError = opts.signal.aborted ? (opts.signal.reason ?? error) : error;
            if (requestError instanceof Error && res && !res.ok && !signal?.aborted) {
                requestError.status = res.status;
                requestError.noRetry = res.status >= 400 && res.status < 500 && ![408, 425, 429].includes(res.status);
            }
            this.logger.warn('Track API request failed', {
                ...logContext,
                status: res?.status,
                elapsedMs: Date.now() - startedAt,
                canceled: signal?.aborted ?? false,
                code: requestError?.code,
                error: requestError?.message,
            });
            throw requestError;
        } finally {
            // Keep the deadline active until the response body has been consumed.
            clearTimeout(timer);
        }
    }

    async getTracksMeta(ids, { removeDuplicates = false, withProgress = false, signal, requestContext } = {}) {
        const tracks = (
            await this.request('POST', 'tracks', {
                formData: {
                    trackIds: ids,
                    removeDuplicates,
                    withProgress,
                },
                signal,
                requestContext,
            })
        ).data;

        return Array.isArray(tracks) ? tracks.map(normalizeTrackMetadata) : tracks;
    }

    async getFileInfo(trackId, { quality = 'lossless', codecs = this.codecs, transports = ['encraw', 'raw'], signal, requestContext } = {}) {
        const timestamp = Math.floor(Date.now() / 1e3);
        const signStr = ''.concat(timestamp).concat(trackId).concat(quality).concat(codecs.join('')).concat(transports.join(''));
        const sign = await this.getSign(signStr);

        const { data } = await this.request('GET', FILE_INFO_ROUTE, {
            searchParams: {
                trackId: trackId,
                ts: timestamp,
                quality: quality,
                codecs: codecs.join(','),
                transports: transports.join(','),
                sign: sign,
            },
            signal,
            requestContext,
        });
        return { downloadInfo: normalizeFileInfo(data) };
    }

    async getFileInfoBatch(trackIds, { quality = 'lossless', codecs = this.codecs, transports = ['encraw', 'raw'], signal, requestContext } = {}) {
        const timestamp = Math.floor(Date.now() / 1e3);
        const signStr = ''.concat(timestamp).concat(trackIds.join(',')).concat(quality).concat(codecs.join('')).concat(transports.join(''));
        const sign = await this.getSign(signStr);

        const { data } = await this.request('GET', `${FILE_INFO_ROUTE}/batch`, {
            searchParams: {
                trackIds: trackIds.join(','),
                ts: timestamp,
                quality: quality,
                codecs: codecs.join(','),
                transports: transports.join(','),
                sign: sign,
            },
            signal,
            requestContext,
        });
        if (!Array.isArray(data?.fileInfos)) throw new Error('Invalid resources/v2/file-info/batch response');
        return { downloadInfos: data.fileInfos.map(normalizeFileInfo) };
    }

    async getSyncLyrics(trackId, { format = 'LRC', signal } = {}) {
        const timestamp = Math.floor(Date.now() / 1e3);
        const signStr = ''.concat(trackId).concat(timestamp);
        const sign = await this.getSign(signStr, false);

        const meta = (
            await this.request('GET', `tracks/${trackId}/lyrics`, {
                searchParams: {
                    timeStamp: timestamp,
                    format: format,
                    sign: sign,
                },
                signal,
            })
        ).data;
        const response = await fetch(meta.downloadUrl, { signal });
        if (!response.ok) {
            await response.body?.cancel();
            throw downloadHttpError(response, `Lyrics request failed with status ${response.status}`);
        }
        meta.lrc = await response.text();
        return meta;
    }

    async fetchTrackCover(track, size = 400, options = {}) {
        let coverRes, coverBuffer;
        if (track?.coverUri) {
            coverRes = await fetch('https://' + track?.coverUri.replace('%%', `${size}x${size}`), { signal: options.signal });
            if (!coverRes.ok) {
                await coverRes.body?.cancel();
                throw downloadHttpError(coverRes, `Cover request failed with status ${coverRes.status}`);
            }
            coverBuffer = Buffer.from(await coverRes.arrayBuffer());
        }
        return coverBuffer;
    }
}

exports.TracksApiWrapper = TracksApiWrapper;
