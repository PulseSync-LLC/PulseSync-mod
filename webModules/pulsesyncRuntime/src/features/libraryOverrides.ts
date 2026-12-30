import { copyResourceData } from './resourceData';
import { validateMetadataPatch } from './metadataOverrides';
import { notifyLibraryChanges } from './libraryLive';

type Data = Record<string, any>;
type Registration = {
    artists: Map<string, Data>;
    albums: Map<string, Data>;
    tracks: Map<string, Data>;
    trackSelectors: Map<string, Data>;
    localAlbums: Map<string, Data>;
};

const registrations = new Map<string, Registration>();
const MAX_NATIVE_ITEMS = 5000;
const PAGE_SIZE = 100;
const PAGE_CONCURRENCY = 3;
const CACHE_TTL = 30_000;
let revision = 0;
const listCache = new Map<string, { expires: number; total: number; items: any[] }>();
const pendingLists = new Map<string, Promise<any[] | undefined>>();

function invalidateLists() {
    revision++;
    listCache.clear();
    pendingLists.clear();
}

export type ResourceInvoke = (request: Data) => Promise<any>;
export type ResourceAuxiliary = (method: string, request: Data) => Promise<any>;

function object(value: any): value is Data {
    return value !== null && typeof value === 'object' && !Array.isArray(value);
}

function owner(value: unknown): string {
    if (typeof value !== 'string' || !value.trim() || value.length > 256) {
        throw new TypeError('Library owner is required');
    }

    return value;
}

function id(value: unknown): string {
    if (typeof value !== 'string' || !/^[1-9][0-9]{0,15}$/.test(value) || !Number.isSafeInteger(Number(value))) {
        throw new TypeError('Library IDs must be positive safe decimal strings');
    }

    return value;
}

function keys(value: any, allowed: string[]) {
    if (!object(value) || Object.keys(value).some((key) => !allowed.includes(key))) {
        throw new TypeError('Unsupported library fields');
    }
}

function text(value: unknown) {
    if (typeof value !== 'string' || !value || value.length > 4096) {
        throw new TypeError('Library title/name is required');
    }
}

function artists(value: unknown) {
    if (!Array.isArray(value) || value.length > 100) {
        throw new TypeError('Library artists are required');
    }

    return value.map((artist) => {
        if (!object(artist)) {
            throw new TypeError('Invalid library artist');
        }

        id(String(artist.id));
        text(artist.name);

        return validateMetadataPatch(artist, 'artist', true);
    });
}

function albumReference(value: any): Data {
    if (!object(value)) {
        throw new TypeError('Invalid library album');
    }

    const { id: entityId, ...meta } = value;

    id(entityId);
    text(meta.title);

    return {
        id: entityId,
        ...validateMetadataPatch(meta, 'album'),
        ...(meta.artists ? { artists: artists(meta.artists) } : {}),
    };
}

function track(value: any): Data {
    if (!object(value)) {
        throw new TypeError('Invalid library track');
    }

    const { id: entityId, durationMs, albums, ...meta } = value;

    id(entityId);
    text(meta.title);

    if (!Number.isSafeInteger(durationMs) || durationMs < 0 || typeof meta.available !== 'boolean') {
        throw new TypeError('Track duration and availability are required');
    }

    if (!Array.isArray(albums) || albums.length > 100) {
        throw new TypeError('Track albums are required');
    }

    return {
        ...validateMetadataPatch(meta, 'track'),
        id: entityId,
        durationMs,
        artists: artists(meta.artists),
        albums: albums.map(albumReference),
    };
}

function volumes(value: unknown): Data[][] {
    if (!Array.isArray(value) || value.length > 100) {
        throw new TypeError('Invalid album volumes');
    }

    const seen = new Set<string>();

    return value.map((volume) => {
        if (!Array.isArray(volume) || volume.length > 1000) {
            throw new TypeError('Invalid album volume');
        }

        return volume.map(track).filter((item) => {
            if (seen.has(item.id)) {
                return false;
            }

            seen.add(item.id);

            return true;
        });
    });
}

function album(value: any): Data {
    if (!object(value)) {
        throw new TypeError('Invalid library album');
    }

    const { volumes: tracks, available, ...meta } = value;

    if (typeof available !== 'boolean') {
        throw new TypeError('Album availability is required');
    }

    const normalized = volumes(tracks);
    const items = normalized.flat();

    return {
        ...albumReference(meta),
        artists: artists(meta.artists),
        available,
        volumes: normalized,
        trackCount: items.length,
        durationMs: items.reduce((total, item) => total + item.durationMs, 0),
    };
}

function insertions(value: any, kind: 'track' | 'album'): Data[] {
    if (value === undefined) {
        return [];
    }

    if (!Array.isArray(value) || value.length > 1000) {
        throw new TypeError('Invalid library insertions');
    }

    const seen = new Set<string>();

    return value
        .map((entry, order) => {
            keys(entry, ['index', kind]);

            if (!Number.isSafeInteger(entry.index) || Math.abs(entry.index) > MAX_NATIVE_ITEMS) {
                throw new TypeError('Invalid insertion index');
            }

            return { index: entry.index, order, entity: kind === 'track' ? track(entry.track) : album(entry.album) };
        })
        .filter((entry) => {
            if (seen.has(entry.entity.id)) {
                return false;
            }

            seen.add(entry.entity.id);

            return true;
        })
        .sort((a, b) => {
            if (a.index < 0 !== b.index < 0) {
                return a.index < 0 ? 1 : -1;
            }

            return (a.index < 0 ? b.index - a.index : a.index - b.index) || a.order - b.order;
        });
}

function indexTracks(registration: Registration, items: Data[][], albumInfo?: Data, albumId?: string) {
    items.forEach((volume, volumeIndex) =>
        volume.forEach((value, index) => {
            const item = copyResourceData(value);

            if (albumInfo) {
                const { volumes: _volumes, available: _available, ...meta } = albumInfo;

                item.albums = [
                    { ...meta, trackPosition: { volume: volumeIndex + 1, index: index + 1 } },
                    ...item.albums.filter((entry: Data) => String(entry.id) !== String(meta.id)),
                ];
            }

            if (albumId) {
                const reference = item.albums.find((entry: Data) => entry.id === albumId);

                if (!reference) {
                    throw new TypeError('Replacement tracks must reference their album');
                }

                reference.trackPosition = { volume: volumeIndex + 1, index: index + 1 };
                item.albums = [reference, ...item.albums.filter((entry: Data) => entry.id !== albumId)];
            }

            registration.tracks.set(item.id, item);
            registration.trackSelectors.set(`${item.id}:${albumId ?? albumInfo?.id}`, item);
        }),
    );
}

function buildRegistration(artists: Map<string, Data>, albums: Map<string, Data>): Registration {
    const result: Registration = {
        artists,
        albums,
        tracks: new Map(),
        trackSelectors: new Map(),
        localAlbums: new Map(),
    };

    for (const entry of artists.values()) {
        for (const item of entry.tracks) {
            result.tracks.set(item.entity.id, item.entity);
            result.trackSelectors.set(item.entity.id, item.entity);
        }

        for (const item of entry.albums) {
            result.localAlbums.set(item.entity.id, item.entity);
            indexTracks(result, item.entity.volumes, item.entity);
        }
    }

    for (const [albumId, entry] of albums) {
        indexTracks(result, entry.volumes, undefined, albumId);
    }

    return result;
}

export function setLibraryOverrides(value: unknown, ownerId?: string): number {
    const key = owner(ownerId),
        data = copyResourceData(value);

    keys(data, ['artists', 'albums']);

    if ((data.artists !== undefined && !object(data.artists)) || (data.albums !== undefined && !object(data.albums))) {
        throw new TypeError('Library entity maps must be objects');
    }

    const artists = new Map<string, Data>();
    const albums = new Map<string, Data>();

    for (const [artistId, raw] of Object.entries(data.artists ?? {})) {
        id(artistId);
        keys(raw, ['tracks', 'albums']);

        const entry = raw as Data;
        const value = { tracks: insertions(entry.tracks, 'track'), albums: insertions(entry.albums, 'album') };

        artists.set(artistId, value);
    }

    for (const [albumId, raw] of Object.entries(data.albums ?? {})) {
        id(albumId);
        keys(raw, ['volumes']);

        const value = { volumes: volumes((raw as Data).volumes) };

        albums.set(albumId, value);
    }

    const count = artists.size + albums.size;
    const next = buildRegistration(artists, albums);

    if (count > 1000 || next.tracks.size > 1000) {
        throw new RangeError('Library limit is 1000 entities/tracks per owner');
    }

    invalidateLists();

    const previous = registrations.get(key);

    registrations.delete(key);

    if (count) {
        registrations.set(key, next);
    }

    notifyLibraryChanges({
        artists: new Set([...(previous?.artists.keys() ?? []), ...next.artists.keys()]),
        tracks: new Set([...(previous?.tracks.keys() ?? []), ...next.tracks.keys()]),
        albums: new Set([
            ...(previous?.albums.keys() ?? []),
            ...next.albums.keys(),
            ...(previous?.localAlbums.keys() ?? []),
            ...next.localAlbums.keys(),
        ]),
    });

    return count;
}

export function clearLibraryOverrides(ownerId?: string) {
    const key = owner(ownerId);
    const previous = registrations.get(key);
    const removed = registrations.delete(key);

    if (removed) {
        invalidateLists();
        notifyLibraryChanges({
            artists: previous!.artists.keys(),
            tracks: previous!.tracks.keys(),
            albums: [...previous!.albums.keys(), ...previous!.localAlbums.keys()],
        });
    }

    return removed;
}

export function removeLibraryOverride(type: 'artist' | 'album', entityId: string, ownerId?: string) {
    const key = owner(ownerId);

    id(entityId);

    if (type !== 'artist' && type !== 'album') {
        throw new TypeError('Invalid library entity type');
    }

    const old = registrations.get(key);

    if (!old) {
        return false;
    }

    const entries = type === 'artist' ? old.artists : old.albums;

    if (!entries.has(entityId)) {
        return false;
    }

    // Rebuild indexes without changing the owner's priority relative to other registrations.
    const artists = new Map(old.artists);
    const albums = new Map(old.albums);

    (type === 'artist' ? artists : albums).delete(entityId);
    invalidateLists();

    if (artists.size || albums.size) {
        registrations.set(key, buildRegistration(artists, albums));
    } else {
        registrations.delete(key);
    }

    notifyLibraryChanges({
        artists: type === 'artist' ? [entityId] : [],
        tracks: [...old.tracks.keys()].filter((id) => old.tracks.get(id) !== registrations.get(key)?.tracks.get(id)),
        albums: type === 'album' ? [entityId] : old.artists.get(entityId)!.albums.map((item: Data) => item.entity.id),
    });

    return true;
}

function lookup(type: keyof Registration, entityId: unknown): Data | undefined {
    const key = String(entityId);
    const [base, album] = key.split(':');
    let result: Data | undefined;

    for (const entry of registrations.values()) {
        const match =
            type === 'tracks' && album
                ? (entry.trackSelectors.get(key) ?? entry.trackSelectors.get(base))
                : entry[type].get(base);

        result = match ?? result;
    }

    return result;
}

export function hasLibraryAlbum(albumId: number) {
    return registrations.size > 0 && Boolean(lookup('albums', albumId) ?? lookup('localAlbums', albumId));
}

function merge(
    base: any[],
    entries: Data[],
    extract = (value: any) => String(value?.id ?? value),
    convert = (value: Data): any => copyResourceData(value),
): any[] {
    const seen = new Set<string>();
    const unique = base.filter((item) => {
        const key = extract(item);

        if (seen.has(key)) {
            return false;
        }

        seen.add(key);

        return true;
    });
    const additions = entries.filter((entry) => !seen.has(entry.entity.id));
    const result = [...unique];
    let lastIndex: number | undefined,
        equalOffset = 0;

    for (const entry of additions) {
        equalOffset = lastIndex === entry.index ? equalOffset + 1 : 0;
        lastIndex = entry.index;

        const index =
            entry.index < 0 ? Math.max(equalOffset, result.length + entry.index + 1) : entry.index + equalOffset;

        result.splice(Math.min(index, result.length), 0, convert(entry.entity));
    }

    return result;
}

function albumResult(value: any, request: Data, rich: boolean): any {
    if (!object(value)) {
        return value;
    }

    const albumId = request.albumId ?? value.id;
    const replacement = lookup('albums', albumId);
    const selectedVolumes = replacement?.volumes ?? value.volumes;

    if (!replacement && !lookup('localAlbums', albumId)) {
        return value;
    }

    if (!Array.isArray(selectedVolumes)) {
        return value;
    }

    const tracks = selectedVolumes.flat();
    const durationMs = tracks.reduce((n: number, t: Data) => n + (t.durationMs ?? 0), 0);
    let flatIndex = 0;
    const page = Number(request.page ?? 0),
        size = Number(request.pageSize ?? tracks.length);
    const start = page * size,
        end = start + size;
    const mapped = selectedVolumes.map((volume: Data[], v: number) =>
        volume
            .map((item, i) => {
                const position = flatIndex++;

                if (position < start || position >= end) {
                    return undefined;
                }

                return rich
                    ? {
                          ...copyResourceData(lookup('tracks', `${item.id}:${albumId}`) ?? item),
                          trackPosition: { volume: v + 1, index: i + 1 },
                      }
                    : { id: String(item.id) };
            })
            .filter(Boolean),
    );

    return {
        ...value,
        volumes: mapped,
        trackCount: flatIndex,
        ...(value.pager ? { pager: { ...value.pager, total: flatIndex, page, perPage: size } } : {}),
        durationMs,
        durationSec: durationMs / 1000,
    };
}

async function collectUncached(
    method: string,
    request: Data,
    first: any,
    invoke: ResourceInvoke,
    signal?: AbortSignal,
): Promise<any[] | undefined> {
    const key =
        method === 'getArtistTracks' || method === 'landingTracks'
            ? 'tracks'
            : method === 'landingAlbums'
              ? 'items'
              : 'albums';

    if (Array.isArray(first)) {
        return first;
    }

    if (!Array.isArray(first?.[key])) {
        return undefined;
    }

    const total = Number(first.pager?.total);

    if (!Number.isSafeInteger(total) || total < 0 || total > MAX_NATIVE_ITEMS) {
        return undefined;
    }

    const page = Number(request.page ?? 0),
        size = Number(request.pageSize ?? first.pager?.perPage ?? PAGE_SIZE);

    if (page === 0 && first[key].length >= total) {
        return first[key];
    }

    const generation = revision;
    const all: any[] = [];
    const pages = Math.ceil(total / PAGE_SIZE);

    for (let start = 0; start < pages; start += PAGE_CONCURRENCY) {
        if (generation !== revision || signal?.aborted) {
            return undefined;
        }

        const batch = Array.from({ length: Math.min(PAGE_CONCURRENCY, pages - start) }, async (_, offset) => {
            const p = start + offset;

            return page === p && size === PAGE_SIZE ? first : invoke({ ...request, page: p, pageSize: PAGE_SIZE });
        });

        for (const response of await Promise.all(batch)) {
            if (!Array.isArray(response?.[key])) {
                return undefined;
            }

            all.push(...response[key]);
        }
    }

    return signal?.aborted ? undefined : all;
}

function listKey(method: string, request: Data, total: number) {
    const { page: _page, pageSize: _pageSize, ...identity } = request;

    if (identity.source) {
        const {
            page: _sourcePage,
            pageSize: _sourceSize,
            count: _count,
            countWeb: _countWeb,
            ...source
        } = identity.source;

        identity.source = source;
    }

    return method + JSON.stringify(identity) + ':' + total;
}

async function collect(
    method: string,
    request: Data,
    first: any,
    invoke: ResourceInvoke,
    signal?: AbortSignal,
): Promise<any[] | undefined> {
    const total = Number(first?.pager?.total),
        key = listKey(method, request, total);
    const cached = listCache.get(key);

    if (cached && cached.expires > Date.now() && cached.total === total) {
        return copyResourceData(cached.items, 8 * 1024 * 1024, true);
    }

    const generation = revision;
    let pending = !signal ? pendingLists.get(key) : undefined;

    if (!pending) {
        pending = collectUncached(method, request, first, invoke, signal).then((items) => {
            if (items && revision === generation) {
                if (listCache.size >= 16) {
                    listCache.delete(listCache.keys().next().value!);
                }

                listCache.set(key, {
                    expires: Date.now() + CACHE_TTL,
                    total,
                    items: copyResourceData(items, 8 * 1024 * 1024, true),
                });
            }

            return revision === generation ? items : undefined;
        });

        if (!signal) {
            pendingLists.set(key, pending);
        }

        void pending
            .finally(() => {
                if (pendingLists.get(key) === pending) {
                    pendingLists.delete(key);
                }
            })
            .catch(() => {});
    }

    const items = await pending;

    return items ? copyResourceData(items, 8 * 1024 * 1024, true) : undefined;
}

function countMerged(items: any[], entries: Data[]) {
    const ids = new Set(items.map((item) => String(item?.id ?? item)));

    for (const entry of entries) {
        ids.add(entry.entity.id);
    }

    return ids.size;
}

async function adjustArtistCounts(
    artistId: string,
    patch: Data,
    counts: Data,
    auxiliary: ResourceAuxiliary,
    signal?: AbortSignal,
) {
    const generation = revision;

    if (patch.tracks.length && !signal?.aborted) {
        const ids = await auxiliary('getArtistTrackIds', { artistId });

        if (Array.isArray(ids)) {
            counts.tracks = countMerged(ids, patch.tracks);
        }
    }

    if (!patch.albums.length || generation !== revision || signal?.aborted) {
        return;
    }

    const request = { artistId, page: 0, pageSize: PAGE_SIZE };
    const cached = listCache.get(listKey('getDirectAlbums', request, Number(counts.directAlbums)));

    if (cached && cached.total === Number(counts.directAlbums) && cached.expires > Date.now()) {
        counts.directAlbums = countMerged(cached.items, patch.albums);

        return;
    }

    const first = await auxiliary('getDirectAlbums', request);

    if (generation !== revision || signal?.aborted) {
        return;
    }

    const all = await collect('getDirectAlbums', request, first, (r) => auxiliary('getDirectAlbums', r), signal);

    if (all && generation === revision && !signal?.aborted) {
        counts.directAlbums = countMerged(all, patch.albums);
    }
}

function getArtistId(request: Data): string {
    if (!object(request)) {
        return '';
    }

    if (request.artistId) {
        return String(request.artistId);
    }

    if (request.source?.artistId) {
        return String(request.source.artistId);
    }

    const match = String(request.source?.uri ?? '').match(/(?:^|\/)artists\/(\d+)(?:\/|$|\?)/);

    return match?.[1] ?? '';
}

/** Native lookups are only bypassed for explicitly registered complete DTOs. Auxiliary calls bypass hooks. */
async function resolveLibraryBatch(kind: 'tracks' | 'localAlbums', request: Data, invoke: ResourceInvoke) {
    const field = kind === 'tracks' ? 'trackIds' : 'albumIds';
    const ids: string[] = request[field].map(String);
    const local = ids.map((key) => lookup(kind, key));
    const missing = ids.filter((_, index) => !local[index]);

    if (missing.length === ids.length) {
        return invoke(request);
    }

    const generation = revision;
    const native: Data[] = missing.length ? await invoke({ ...request, [field]: missing }) : [];

    if (generation !== revision) {
        return invoke(request);
    }

    const byId = new Map<string, Data>();

    for (const entity of native) {
        const key = String(entity.id);
        const albumId = kind === 'tracks' ? entity.albums?.[0]?.id : undefined;

        if (!byId.has(key)) {
            byId.set(key, entity);
        }

        if (albumId != null) {
            byId.set(`${key}:${albumId}`, entity);
        }
    }

    const seen = new Set<string>();
    const result = [];

    for (const [index, key] of ids.entries()) {
        const item = local[index] ?? byId.get(key) ?? byId.get(key.split(':')[0]);

        if (!item || (kind === 'tracks' && request.removeDuplicates && seen.has(String(item.id)))) {
            continue;
        }

        seen.add(String(item.id));
        result.push(copyResourceData(item, undefined, true));
    }

    return result;
}

export async function runLibraryResource(
    resource: string,
    method: string,
    request: Data,
    invoke: ResourceInvoke,
    auxiliary?: ResourceAuxiliary,
    signal?: AbortSignal,
): Promise<any> {
    if (!registrations.size && resource !== 'artists' && resource !== 'landing') {
        return invoke(request);
    }

    if (resource === 'tracks' && method === 'getTracksMeta' && Array.isArray(request.trackIds)) {
        return resolveLibraryBatch('tracks', request, invoke);
    }

    if (resource === 'tracks' && method.startsWith('getFullInfoTrack')) {
        const local = lookup('tracks', request.trackId);

        if (local) {
            const data = { track: copyResourceData(local), similarTracks: [] };

            return method.endsWith('WithEtag') ? { notModified: false, data } : data;
        }
    }

    if (resource === 'albums' && method === 'getAlbums' && Array.isArray(request.albumIds)) {
        return resolveLibraryBatch('localAlbums', request, invoke);
    }

    if (resource === 'albums' && method.startsWith('getAlbumWith')) {
        const local = lookup('localAlbums', request.albumId),
            replacement = lookup('albums', request.albumId);
        const etag = method.endsWith('WithEtag');
        const response = local
            ? etag
                ? { data: copyResourceData(local), notModified: false }
                : copyResourceData(local)
            : await invoke(replacement && etag ? { ...request, ifNoneMatch: undefined } : request);
        const data = etag ? response.data : response;
        const result = albumResult(data, request, method === 'getAlbumWithRichTracks');

        return etag ? { ...response, ...(result === undefined ? {} : { data: result }) } : result;
    }

    const response = await invoke(request);

    if (!registrations.size) {
        return response;
    }

    const artistId = getArtistId(request),
        patch = lookup('artists', artistId);

    if (!patch) {
        return response;
    }

    if (resource === 'artists' && method === 'getArtistTrackIds' && Array.isArray(response)) {
        if (!patch.tracks.length) {
            return response;
        }

        let all;

        try {
            all =
                request.page === undefined
                    ? response
                    : await invoke({ ...request, page: undefined, pageSize: undefined });
        } catch {
            return response;
        }

        if (!Array.isArray(all) || all.length > MAX_NATIVE_ITEMS || lookup('artists', artistId) !== patch) {
            return response;
        }

        const merged = merge(all, patch.tracks, undefined, (value) => value.id);

        if (request.page === undefined) {
            return merged;
        }

        const page = Number(request.page),
            size = Number(request.pageSize ?? PAGE_SIZE);

        return merged.slice(page * size, (page + 1) * size);
    }

    if (resource === 'artists' && ['getArtistTracks', 'getDirectAlbums'].includes(method)) {
        const key = method === 'getArtistTracks' ? 'tracks' : 'albums',
            entries = patch[key];

        if (!entries.length) {
            return response;
        }

        let all: any[] | undefined;

        try {
            all = await collect(method, request, response, invoke, signal);
        } catch {
            return response;
        }

        if (!all || lookup('artists', artistId) !== patch) {
            return response;
        }

        const merged = merge(all, entries);

        if (Array.isArray(response)) {
            return merged;
        }

        const page = Number(request.page ?? 0),
            perPage = Number(request.pageSize ?? response.pager?.perPage ?? PAGE_SIZE);

        return {
            ...response,
            [key]: merged.slice(page * perPage, (page + 1) * perPage),
            pager: { ...response.pager, total: merged.length, page, perPage },
        };
    }

    if (resource === 'artists' && ['getInfo', 'getBriefInfo'].includes(method) && object(response)) {
        const result = copyResourceData(response, undefined, true);

        for (const key of ['tracks', 'popularTracks']) {
            if (Array.isArray(result[key])) {
                result[key] = merge(result[key], patch.tracks);
            }
        }

        for (const key of ['albums', 'lastReleases']) {
            if (Array.isArray(result[key])) {
                result[key] = merge(result[key], patch.albums);
            }
        }

        if (result.artist?.counts && auxiliary) {
            try {
                await adjustArtistCounts(artistId, patch, result.artist.counts, auxiliary, signal);
            } catch {
                return response;
            }
        }

        return lookup('artists', artistId) === patch ? result : response;
    }

    if (resource === 'landing' && method === 'getBlock' && object(response)) {
        const isTracks = request.type === 'ARTIST_POPULAR_TRACKS',
            isAlbums = request.type === 'ARTIST_ALBUMS';

        if (!isTracks && !isAlbums) {
            return response;
        }

        const key = isTracks ? 'tracks' : 'items',
            entries = isTracks ? patch.tracks : patch.albums;

        if (!entries.length || !Array.isArray(response[key])) {
            return response;
        }

        const page = Number(request.source?.page ?? request.page ?? 0);
        const size = Number(
            request.source?.pageSize ??
                request.source?.countWeb ??
                request.source?.count ??
                request.pageSize ??
                response.pager?.perPage ??
                PAGE_SIZE,
        );
        let base: any[] | undefined = response[key];

        if (response.pager) {
            const listRequest = { ...request, page, pageSize: size };

            try {
                base = await collect(
                    isTracks ? 'landingTracks' : 'landingAlbums',
                    listRequest,
                    response,
                    (next) =>
                        invoke({
                            ...request,
                            source: {
                                ...request.source,
                                page: next.page,
                                pageSize: next.pageSize,
                                count: next.pageSize,
                                countWeb: next.pageSize,
                            },
                        }),
                    signal,
                );
            } catch {
                return response;
            }

            if (!base || lookup('artists', artistId) !== patch) {
                return response;
            }
        } else if (page > 0) {
            return response;
        }

        if (!base) {
            return response;
        }

        const merged = isTracks
            ? merge(base, entries)
            : merge(
                  base,
                  entries,
                  (item) => String(item.data?.album?.id ?? ''),
                  (value) => ({
                      type: 'album_item',
                      data: { album: copyResourceData(value), artists: copyResourceData(value.artists) },
                  }),
              );

        return {
            ...response,
            [key]: response.pager ? merged.slice(page * size, (page + 1) * size) : merged,
            ...(response.pager ? { pager: { ...response.pager, total: merged.length, page, perPage: size } } : {}),
        };
    }

    return response;
}
