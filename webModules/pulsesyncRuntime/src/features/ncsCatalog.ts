import catalog from '../data/ncsCatalog.json';
import { getPlayerInstance } from '../core/values';
import { subscribePlayer } from './addonCapabilities';

const ANIMATION_VARIANT_KEY = 'modSettings.vibeAnimationEnhancement.animationVariant';
let animationVariant: unknown;

type TrackMetadata = {
    title?: string;
    version?: string;
    artists?: readonly { name?: string }[];
};

export type NcsCatalogTrack = (typeof catalog.tracks)[number];

function normalize(value: string) {
    return value
        .normalize('NFKD')
        .replace(/\p{M}/gu, '')
        .toLowerCase()
        .replace(/&/g, ' and ')
        .replace(/[’'`]/g, '')
        .replace(/[^\p{L}\p{N}]+/gu, ' ')
        .trim();
}

function normalizeTitle(value: string) {
    return normalize(
        value
            .replace(/[([]\s*ncs(?:\s+(?:release|music|official))?\s*[)\]]/gi, '')
            .replace(/[([]\s*(?:feat\.?|ft\.?|featuring)\s+[^)\]]*[)\]]/gi, '')
            .replace(/\s+(?:feat\.?|ft\.?|featuring)\s+[^([]*/i, ''),
    );
}

type CatalogEntry = { track: NcsCatalogTrack; artists?: string[] };

let tracksByTitle: Map<string, CatalogEntry[]> | undefined;

function candidates(title: string) {
    if (!tracksByTitle) {
        tracksByTitle = new Map();

        for (const track of catalog.tracks) {
            const key = normalizeTitle(track.title);
            const entries = tracksByTitle.get(key) ?? [];

            entries.push({ track });
            tracksByTitle.set(key, entries);
        }
    }

    return tracksByTitle.get(title);
}

export function findNcsTrack(track: TrackMetadata | null | undefined): NcsCatalogTrack | null {
    if (typeof track?.title !== 'string' || !Array.isArray(track.artists)) {
        return null;
    }

    let title = normalizeTitle(track.title);
    const version = typeof track.version === 'string' ? normalizeTitle(track.version) : '';

    if (version && !['original', 'original mix', 'ncs release'].includes(version) && !title.endsWith(` ${version}`)) {
        title = `${title} ${version}`;
    }

    const main = track.artists[0]?.name;
    const mainArtist = typeof main === 'string' ? normalize(main) : '';

    if (!title || !mainArtist) {
        return null;
    }

    const entries = candidates(title);

    if (!entries) {
        return null;
    }

    const artists = new Set([mainArtist]);

    for (let index = 1; index < track.artists.length; index++) {
        const artist = track.artists[index];

        if (typeof artist?.name === 'string') {
            artists.add(normalize(artist.name));
        }
    }

    for (const entry of entries) {
        const names = (entry.artists ??= entry.track.artists.map(normalize));

        if (names.includes(mainArtist) && names.every((artist) => artists.has(artist))) {
            return entry.track;
        }
    }

    return null;
}

export function resolveNcsAnimationVariant(track: TrackMetadata | null | undefined): 'vibe' | 'ncs' {
    if (animationVariant === 'auto') {
        return findNcsTrack(track) ? 'ncs' : 'vibe';
    }

    return animationVariant === 'ncs' ? 'ncs' : 'vibe';
}

export function installNcsCatalog() {
    animationVariant = window.nativeSettings?.get?.(ANIMATION_VARIANT_KEY);
    window.PulseSyncNcs = { findTrack: findNcsTrack, resolveAnimationVariant: resolveNcsAnimationVariant };

    let unlocking = false;

    const unlockAnimation = () => {
        const player = getPlayerInstance();

        if (unlocking || player?.state?.playerState?.status?.value !== 'playing' || animationVariant != null) {
            return;
        }

        const track = player.state?.queueState?.currentEntity?.value?.entity?.entityData?.meta;

        if (!findNcsTrack(track)) {
            return;
        }

        const api = window.pulsesyncApi;

        if (!api) {
            return;
        }

        unlocking = true;
        void api
            .setModSetting(ANIMATION_VARIANT_KEY, 'auto')
            .then(() =>
                api.showToast('У этого трека есть секрет. В меню анимации появился режим Auto', { durationMs: 5000 }),
            )
            .catch((error) => {
                unlocking = false;
                console.warn('[PulseSync] Failed to unlock NCS animation:', error);
            });
    };

    window.pulsesyncApi?.onModSettingChange(ANIMATION_VARIANT_KEY, (value) => {
        animationVariant = value;
        unlockAnimation();
    });

    subscribePlayer(unlockAnimation, (player) => [
        player.state?.playerState?.status,
        player.state?.queueState?.currentEntity,
    ]);
}
