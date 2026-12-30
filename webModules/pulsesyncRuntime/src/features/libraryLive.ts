import { registerNativePlayerRoot, type NativePlayerAdapter } from './nativePlayer';

type Store = Record<string, any>;
type Changes = { artists: Iterable<string>; albums: Iterable<string>; tracks: Iterable<string> };
type Root = {
    store: Store;
    environment: (store: Store) => Store;
    adapter?: NativePlayerAdapter;
    deferred?: { page: Store; route: string; tracks: Set<string>; dispose: () => void };
};

const roots = new Set<Root>();
const pendingArtists = new Set<string>();
const pendingAlbums = new Set<string>();
const pendingTracks = new Set<string>();
let scheduled = false;
let running = false;
let revision = 0;

export function registerNativeMetadataRoot(
    store: Store,
    environment: Root['environment'],
    adapter?: NativePlayerAdapter,
) {
    const entry: Root = { store, environment, adapter };

    roots.add(entry);

    const disposePlayer = registerNativePlayerRoot(store, adapter);

    return () => {
        entry.deferred?.dispose();
        disposePlayer();
        roots.delete(entry);
    };
}

export function notifyLibraryChanges(changes: Changes) {
    if (!roots.size) {
        return;
    }

    for (const id of changes.artists) {
        pendingArtists.add(id);
    }

    for (const id of changes.albums) {
        pendingAlbums.add(id);
    }

    for (const id of changes.tracks) {
        pendingTracks.add(id);
    }

    revision++;

    if (scheduled || running) {
        return;
    }

    scheduled = true;
    queueMicrotask(() => void refresh());
}

function currentRoute() {
    return `${window.location.pathname}${window.location.search}`;
}

function routeId(type: 'album' | 'artist') {
    if (window.location.pathname.split('/')[1] !== type) {
        return '';
    }

    return new URLSearchParams(window.location.search).get(`${type}Id`) ?? '';
}

function deferUntilLoaded(
    root: Root,
    type: 'artist' | 'album',
    id: string,
    route: string,
    tracks: Set<string>,
    loading: () => boolean,
) {
    const { adapter } = root;
    const page = root.store[type];

    if (!adapter || !loading()) {
        return false;
    }

    if (root.deferred && root.deferred.page === page && root.deferred.route === route) {
        for (const track of tracks) {
            root.deferred.tracks.add(track);
        }

        return true;
    }

    root.deferred?.dispose();

    const changed = new Set(tracks);
    let queued = false;
    const dispose = adapter.subscribe(page, () => {
        if (queued) {
            return;
        }

        queued = true;
        queueMicrotask(() => {
            queued = false;

            if (!roots.has(root) || root.deferred?.dispose !== dispose) {
                return;
            }

            const active =
                currentRoute() === route &&
                root.store[type] === page &&
                adapter.isAlive(page) &&
                String(page.id) === id;

            if (active && loading()) {
                return;
            }

            dispose();
            root.deferred = undefined;

            if (active) {
                notifyLibraryChanges({
                    artists: type === 'artist' ? [id] : [],
                    albums: type === 'album' ? [id] : [],
                    tracks: changed,
                });
            }
        });
    });

    root.deferred = { page, route, tracks: changed, dispose };

    return true;
}

async function refreshAlbum(root: Root, ids: Set<string>, tracks: Set<string>, generation: number, route: string) {
    const id = routeId('album');
    const page = root.store.album;

    if (
        !ids.has(id) ||
        String(page?.id) !== id ||
        deferUntilLoaded(root, 'album', id, route, tracks, () => page.loadingState === 'PENDING') ||
        (!page.isResolved && !page.isNotFound) ||
        typeof page.refreshLibraryVolumes !== 'function'
    ) {
        return;
    }

    const resource = root.environment(page).albumResource;

    if (typeof resource?.getAlbumWithTracksIds !== 'function') {
        return;
    }

    const isCurrent = () =>
        roots.has(root) &&
        revision === generation &&
        currentRoute() === route &&
        root.store.album === page &&
        String(page.id) === id;
    let album;

    try {
        album = await resource.getAlbumWithTracksIds({ albumId: Number(id), resumeStream: false });
    } catch (error) {
        if ((error as Store)?.statusCode !== 404) {
            throw error;
        }

        album = { error: 'not-found' };
    }

    if (
        !isCurrent() ||
        (!Array.isArray(album?.volumes) && album?.error !== 'not-found' && !album?.deprecation?.targetAlbumId)
    ) {
        return;
    }

    await page.refreshLibraryVolumes({
        albumId: Number(id),
        preloadedAlbum: album,
        sonataState: root.store.sonataState,
        changedTracks: tracks,
        isCurrent,
    });
}

function artistBlocks(landing: Store): Store[] {
    const blocks = [...(landing.upperBlocks ?? [])];

    for (const tab of landing.tabs?.data ?? []) {
        blocks.push(...(tab.blocks ?? []));
    }

    return blocks
        .slice(0, 100)
        .filter(
            (block) =>
                ['ARTIST_POPULAR_TRACKS', 'ARTIST_ALBUMS'].includes(block.type) && block.loadingState === 'RESOLVE',
        );
}

async function refreshArtistTracks(
    list: Store,
    trackIds: string[],
    changed: Set<string>,
    stillCurrent: () => boolean,
    id: string,
) {
    await list.getTracksIds({ artistId: id, preloadedTrackIds: trackIds });

    if (!stillCurrent() || !list.isResolved) {
        return;
    }

    const loaded = [...changed].filter((trackId) => list.tracks.has(trackId));

    for (let index = 0; index < loaded.length; index += 100) {
        if (!stillCurrent() || !list.isResolved) {
            return;
        }

        await list.getTracks({ trackIds: loaded.slice(index, index + 100), isCurrent: stillCurrent });
    }
}

async function refreshArtist(root: Root, ids: Set<string>, tracks: Set<string>, generation: number, route: string) {
    const id = routeId('artist');
    const page = root.store.artist;

    if (!id || String(page?.id) !== id) {
        return;
    }

    const stillCurrent = () =>
        roots.has(root) && revision === generation && currentRoute() === route && String(page.id) === id;
    const subpage = window.location.pathname.split('/')[2];

    if (
        ids.has(id) &&
        deferUntilLoaded(
            root,
            'artist',
            id,
            route,
            tracks,
            () => page.infoLoadingState?.isLoading || (subpage === 'tracks' && page.fullTracksListSubpage?.isLoading),
        )
    ) {
        return;
    }

    if (!page.meta) {
        return;
    }

    if (!ids.has(id)) {
        const list = page.fullTracksListSubpage;

        if (
            subpage === 'tracks' &&
            list?.isResolved &&
            tracks.size &&
            list.ids?.some((key: string) => tracks.has(key))
        ) {
            await refreshArtistTracks(list, [...list.ids], tracks, stillCurrent, id);
        }

        return;
    }

    const resource = root.environment(page).artistsResource;

    if (!resource) {
        return;
    }

    const info = await resource.getInfo({ artistId: id });

    if (!stillCurrent()) {
        return;
    }

    await page.getInfo({ artistId: id, preloadedArtist: info });

    if (!stillCurrent()) {
        return;
    }

    if (!subpage) {
        for (const block of artistBlocks(page.landing)) {
            if (!stillCurrent()) {
                return;
            }

            await page.landing.getBlock(block);
        }
    } else if (subpage === 'tracks') {
        const list = page.fullTracksListSubpage;

        if (!list?.isResolved) {
            return;
        }

        const trackIds = await resource.getArtistTrackIds({ artistId: id });

        if (!stillCurrent() || !list.isResolved || !Array.isArray(trackIds)) {
            return;
        }

        await refreshArtistTracks(list, trackIds, tracks, stillCurrent, id);
    } else if (subpage === 'albums') {
        await refreshArtistAlbums(page.albumsSubpage, resource, id, stillCurrent);
    }
}

async function refreshArtistAlbums(page: Store, resource: Store, id: string, stillCurrent: () => boolean) {
    const loader = page?.pagesLoader;

    if (!page?.isResolved || page.variant !== 'albums') {
        return;
    }

    const pageSize = loader.pager?.perPage;
    const pages: number[] = [];

    for (const [index, state] of (loader.pageStates ?? []).entries()) {
        if (state === 'RESOLVE') {
            pages.push(index);
        }
    }

    if (!pages.length || pages.length > 20 || !Number.isSafeInteger(pageSize) || pageSize <= 0) {
        return;
    }

    const responses = [];

    for (const index of pages) {
        const albums = await resource.getDirectAlbums({
            artistId: id,
            page: index,
            pageSize,
            sort: { sortBy: 'year' },
        });

        if (!stillCurrent() || !Array.isArray(albums?.albums)) {
            return;
        }

        responses.push({ index, albums });
    }

    loader.reset();

    for (const { index, albums } of responses) {
        if (!stillCurrent()) {
            return;
        }

        await page.getData({ artistId: id, page: index, pageSize, sort: { sortBy: 'year' }, preloadedAlbums: albums });
    }
}

async function refresh() {
    scheduled = false;

    if (running) {
        return;
    }

    running = true;

    try {
        while (pendingArtists.size || pendingAlbums.size || pendingTracks.size) {
            const generation = revision;
            const route = currentRoute();

            for (const root of roots) {
                try {
                    await refreshAlbum(root, pendingAlbums, pendingTracks, generation, route);

                    if (revision === generation && roots.has(root) && currentRoute() === route) {
                        await refreshArtist(root, pendingArtists, pendingTracks, generation, route);
                    }
                } catch (error) {
                    console.warn('[PulseSync] Could not refresh library page', error);
                }
            }

            if (revision === generation) {
                pendingArtists.clear();
                pendingAlbums.clear();
                pendingTracks.clear();
            }
        }
    } finally {
        running = false;
    }
}
