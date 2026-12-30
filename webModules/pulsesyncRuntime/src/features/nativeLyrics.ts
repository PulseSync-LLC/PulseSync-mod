import type {
    NativeLyricsLine,
    NativeLyricsSnapshot,
    NativeLyricsTimings,
    NativeLyricsWord,
} from '@pulsesync/yamusic-types';
import {
    getNativePlayerRoot,
    notifyNativePlayerChange,
    observeNativePlayer,
    type NativePlayerRoot,
} from './nativePlayer';
import type { NativeLyricsOverride } from '../../../shared/nativeLyrics';
import { safelyInvoke, subscribePlayer } from './addonCapabilities';
import { getPlayerInstance } from '../core/values';

type Row = Record<string, any>;
type RowPatch = {
    original: { words: unknown; toSec: unknown };
    applied: { words: unknown; toSec: unknown };
};
type Lease = {
    root: NativePlayerRoot;
    model: Record<string, any>;
    trackId: string;
    patches: Map<Row, RowPatch>;
    dispose: () => void;
};

const leases = new Map<string, Lease>();

type OverrideLease = {
    owner: string;
    trackId: string;
    root: NativePlayerRoot;
    model: Record<string, any>;
    unsubscribe?: () => void;
    dispose: () => void;
};

let override: OverrideLease | undefined;
let revision = 0;
let previousKey = '';
let previousModel: WeakRef<Record<string, any>> | undefined;
const ms = (seconds: unknown): number | null =>
    typeof seconds === 'number' && Number.isFinite(seconds) ? seconds * 1000 : null;

function syncLeases() {
    const root = getNativePlayerRoot(),
        model = root?.store.fullscreenPlayer?.syncLyrics;

    if (override && (override.root !== root || override.model !== model || !model?.addonLyricsBackup)) {
        override.dispose();
    }

    const trackId = model?.currentTrackId == null ? null : String(model.currentTrackId);

    const rows = leases.size ? new Set<Row>(model?.lines ?? []) : undefined;

    for (const lease of leases.values()) {
        if (
            lease.root !== root ||
            lease.model !== model ||
            lease.trackId !== trackId ||
            [...lease.patches.keys()].some((row) => !rows?.has(row))
        ) {
            lease.dispose();
        }
    }

    return { model, trackId };
}

export function getNativeLyricsSnapshot(): NativeLyricsSnapshot {
    const { model, trackId } = syncLeases();
    const lines: NativeLyricsLine[] = Array.from(model?.lines ?? [], (line: any) => ({
        text: String(line.text),
        startMs: ms(line.fromSec) ?? 0,
        sourceStartMs: ms(line.fromSec),
        endMs: ms(line.toSec),
        words: Array.from(line.words ?? [], (word: any) => ({
            text: String(word.text),
            startMs: ms(word.fromSec) ?? 0,
            endMs: ms(word.toSec),
        })),
    }));
    const data = { available: Boolean(model), trackId, loadingState: String(model?.loadingState ?? 'IDLE'), lines };
    const key = JSON.stringify(data);

    if (key !== previousKey || previousModel?.deref() !== model) {
        ++revision;
        previousKey = key;
        previousModel = model ? new WeakRef(model) : undefined;
    }

    return { ...data, revision };
}

type LyricsObserver = { seen: number; listener: (snapshot: NativeLyricsSnapshot) => void };

const observers = new Set<LyricsObserver>();

observeNativePlayer((lyricsChanged) => {
    if (!lyricsChanged) {
        return;
    }

    if (!observers.size) {
        if (previousModel && previousModel.deref() !== getNativePlayerRoot()?.store.fullscreenPlayer?.syncLyrics) {
            previousModel = undefined;
            previousKey = '';
        }

        if (leases.size || override) {
            syncLeases();
        }

        return;
    }

    const snapshot = getNativeLyricsSnapshot();
    const batch = [...observers];

    for (const observer of batch) {
        if (observers.has(observer) && snapshot.revision !== observer.seen) {
            observer.seen = snapshot.revision;
            safelyInvoke(() => observer.listener(batch.length === 1 ? snapshot : structuredClone(snapshot)));
        }
    }
});

export function onNativeLyricsChange(listener: (snapshot: NativeLyricsSnapshot) => void) {
    const observer = { seen: getNativeLyricsSnapshot().revision, listener };

    observers.add(observer);

    return () => {
        observers.delete(observer);
    };
}

function ownerKey(owner: unknown) {
    if (typeof owner !== 'string' || !owner.trim() || owner.length > 256) {
        throw new TypeError('Lyrics owner is required');
    }

    return owner;
}

function currentTrackId() {
    const entity = getPlayerInstance()?.state?.queueState?.currentEntity?.value?.entity;

    return String((entity?.entityData?.meta ?? entity?.data?.meta)?.id ?? '');
}

function releaseOverride(lease: OverrideLease, resume: boolean) {
    if (override !== lease) {
        return false;
    }

    override = undefined;
    lease.unsubscribe?.();
    lease.root.cleanups.delete(lease.dispose);

    if (lease.root.adapter.isAlive(lease.model) && lease.model.addonLyricsBackup) {
        lease.model.clearAddonLyrics(resume && currentTrackId() === lease.trackId);
    }

    notifyNativePlayerChange();

    return true;
}

export function clearNativeLyricsOverride(ownerId = 'global'): boolean {
    const owner = ownerKey(ownerId);

    return override?.owner === owner && releaseOverride(override, true);
}

function convertOverrideLines(lines: NativeLyricsOverride['lines']) {
    let segments = 0;
    let chars = 0;

    return lines.map((line, index) => {
        if (
            !line ||
            typeof line.text !== 'string' ||
            !Number.isFinite(line.startMs) ||
            line.startMs < 0 ||
            (index > 0 && line.startMs <= lines[index - 1].startMs) ||
            (line.words !== undefined && !Array.isArray(line.words))
        ) {
            throw new TypeError('Invalid addon lyric line');
        }

        const nextStart = lines[index + 1]?.startMs;
        const end = line.endMs ?? nextStart;

        if (
            end !== undefined &&
            (!Number.isFinite(end) || end < line.startMs || (nextStart !== undefined && end > nextStart))
        ) {
            throw new TypeError('Invalid addon lyric line end');
        }

        chars += line.text.length;
        segments += line.words?.length ?? 0;

        if (chars > 512 * 1024 || segments > 30_000) {
            throw new RangeError('Addon lyrics are too large');
        }

        let previous = line.startMs;
        const words = (line.words ?? []).map((word) => {
            if (
                !word ||
                typeof word.text !== 'string' ||
                !word.text.length ||
                !Number.isFinite(word.startMs) ||
                word.startMs < previous ||
                (end !== undefined && word.startMs > end) ||
                (word.endMs != null &&
                    (!Number.isFinite(word.endMs) ||
                        word.endMs < word.startMs ||
                        (end !== undefined && word.endMs > end)))
            ) {
                throw new TypeError('Invalid addon lyric word');
            }

            previous = word.startMs;

            return {
                text: word.text,
                fromSec: word.startMs / 1000,
                toSec: word.endMs == null ? undefined : word.endMs / 1000,
            };
        });

        if (words.length && words.map((word) => word.text).join('') !== line.text) {
            throw new TypeError('Addon lyric words must match the line text');
        }

        return {
            text: line.text,
            fromSec: line.startMs / 1000,
            toSec: end === undefined ? undefined : end / 1000,
            words,
        };
    });
}

export function setNativeLyricsOverride(input: NativeLyricsOverride, ownerId = 'global'): boolean {
    const owner = ownerKey(ownerId);

    if (
        !input ||
        typeof input.trackId !== 'string' ||
        !input.trackId ||
        !Array.isArray(input.lines) ||
        !input.lines.length ||
        input.lines.length > 2000
    ) {
        throw new TypeError('Invalid addon lyrics');
    }

    const lines = convertOverrideLines(input.lines);
    const root = getNativePlayerRoot();
    const model = root?.store.fullscreenPlayer?.syncLyrics;

    if (!root || typeof model?.setAddonLyrics !== 'function' || currentTrackId() !== input.trackId) {
        return false;
    }

    syncLeases();

    if (override && override.trackId !== input.trackId) {
        override.dispose();
    }

    if ((override && override.owner !== owner) || [...leases.keys()].some((id) => id !== owner)) {
        return false;
    }

    clearNativeLyricsTimings(owner);
    model.setAddonLyrics(input.trackId, lines);

    if (!override) {
        const lease: OverrideLease = {
            owner,
            root,
            model,
            trackId: input.trackId,
            dispose: () => releaseOverride(lease, false),
        };

        override = lease;
        root.cleanups.add(lease.dispose);

        try {
            const unsubscribe = subscribePlayer(
                () => {
                    if (currentTrackId() !== lease.trackId) {
                        lease.dispose();
                    }
                },
                (player) => [player.state?.queueState?.currentEntity],
            );

            if (override !== lease) {
                unsubscribe();

                return false;
            }

            lease.unsubscribe = unsubscribe;
        } catch (error) {
            releaseOverride(lease, true);
            throw error;
        }
    }

    notifyNativePlayerChange();

    return true;
}

function same(a: unknown, b: unknown) {
    return JSON.stringify(a) === JSON.stringify(b);
}

function restore(lease: Lease) {
    if (!lease.root.adapter.isAlive(lease.model) || String(lease.model.currentTrackId) !== lease.trackId) {
        return false;
    }

    const changes: Array<{ op: 'replace'; path: string; value: unknown }> = [];

    for (const [index, row] of lease.model.lines?.entries() ?? []) {
        const patch = lease.patches.get(row);

        if (!patch || !lease.root.adapter.isAlive(row)) {
            continue;
        }

        const value = lease.root.adapter.getSnapshot(row);

        if (same(value.words, patch.applied.words)) {
            changes.push({ op: 'replace', path: `/${index}/words`, value: patch.original.words });
        }

        if (Object.is(value.toSec, patch.applied.toSec)) {
            changes.push({ op: 'replace', path: `/${index}/toSec`, value: patch.original.toSec });
        }
    }

    if (changes.length) {
        lease.root.adapter.applyPatches(lease.model.lines, changes);
    }

    return changes.length > 0;
}

export function clearNativeLyricsTimings(ownerId = 'global'): boolean {
    const owner = ownerKey(ownerId),
        lease = leases.get(owner);

    if (!lease) {
        return false;
    }

    leases.delete(owner);
    lease.root.cleanups.delete(lease.dispose);

    const changed = restore(lease);

    notifyNativePlayerChange();

    return changed;
}

export function setNativeLyricsTimings(input: NativeLyricsTimings, ownerId = 'global'): boolean {
    const owner = ownerKey(ownerId);

    if (
        !input ||
        typeof input !== 'object' ||
        typeof input.trackId !== 'string' ||
        !Number.isSafeInteger(input.revision) ||
        !Array.isArray(input.lines) ||
        !input.lines.length ||
        input.lines.length > 2000
    ) {
        throw new TypeError('Invalid native lyric timings');
    }

    const snapshot = getNativeLyricsSnapshot(),
        root = getNativePlayerRoot();
    const model = root?.store.fullscreenPlayer?.syncLyrics;

    if (
        !root ||
        !model ||
        override ||
        snapshot.loadingState !== 'RESOLVE' ||
        snapshot.revision !== input.revision ||
        snapshot.trackId !== input.trackId ||
        currentTrackId() !== input.trackId
    ) {
        return false;
    }

    const seen = new Set<number>();
    const prior = leases.get(owner);
    const patches = new Map(prior?.patches);
    const changes: Array<{ op: 'replace'; path: string; value: unknown }> = [];
    const occupied = new Set<Row>();

    for (const lease of leases.values()) {
        if (lease !== prior) {
            for (const row of lease.patches.keys()) {
                occupied.add(row);
            }
        }
    }

    let segments = 0;

    for (const update of input.lines) {
        if (
            !update ||
            !Number.isSafeInteger(update.index) ||
            update.index < 0 ||
            seen.has(update.index) ||
            !Array.isArray(update.words) ||
            !update.words.length ||
            (segments += update.words.length) > 30000
        ) {
            throw new TypeError('Invalid native lyric row');
        }

        seen.add(update.index);

        const row = model.lines?.[update.index];

        if (!row || row.text !== update.text) {
            return false;
        }

        if (occupied.has(row)) {
            return false;
        }

        let previous = -Infinity;
        const words: Array<{ text: string; fromSec: number; toSec: number | undefined }> = update.words.map(
            (word: NativeLyricsWord) => {
                if (
                    !word ||
                    typeof word.text !== 'string' ||
                    !word.text.length ||
                    !Number.isFinite(word.startMs) ||
                    word.startMs < 0 ||
                    word.startMs < previous ||
                    (word.endMs !== null && (!Number.isFinite(word.endMs) || word.endMs < word.startMs))
                ) {
                    throw new TypeError('Invalid native lyric segment');
                }

                previous = word.startMs;

                return {
                    text: word.text,
                    fromSec: word.startMs / 1000,
                    toSec: word.endMs === null ? undefined : word.endMs / 1000,
                };
            },
        );

        if (words.map((word) => word.text).join('') !== row.text) {
            throw new TypeError('Lyric segments must preserve native text');
        }

        const nextStart = model.lines[update.index + 1]?.fromSec;
        const end = update.endMs === undefined ? row.toSec : update.endMs / 1000;

        if (
            update.endMs !== undefined &&
            (!Number.isFinite(update.endMs) ||
                end! < row.fromSec ||
                (typeof nextStart === 'number' && end! >= nextStart))
        ) {
            throw new TypeError('Invalid native lyric row end');
        }

        const value = root.adapter.getSnapshot(row);
        const previousPatch = prior?.patches.get(row);

        patches.set(row, {
            original: {
                words:
                    previousPatch && same(value.words, previousPatch.applied.words)
                        ? previousPatch.original.words
                        : value.words,
                toSec:
                    previousPatch && Object.is(value.toSec, previousPatch.applied.toSec)
                        ? previousPatch.original.toSec
                        : value.toSec,
            },
            applied: { words, toSec: end },
        });
        changes.push(
            { op: 'replace', path: `/${update.index}/words`, value: words },
            { op: 'replace', path: `/${update.index}/toSec`, value: end },
        );
    }

    // Validate every row before writing; replacing fields keeps native row identities stable.
    root.adapter.applyPatches(model.lines, changes);

    if (prior) {
        root.cleanups.delete(prior.dispose);
    }

    const lease: Lease = {
        root,
        model,
        trackId: input.trackId,
        patches,
        dispose: () => {
            clearNativeLyricsTimings(owner);
        },
    };

    leases.set(owner, lease);
    root.cleanups.add(lease.dispose);
    notifyNativePlayerChange();

    return true;
}
