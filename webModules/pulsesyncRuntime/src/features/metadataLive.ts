import type { PulseSyncMetadataEntityType } from '@pulsesync/yamusic-types';
import { getPlayerInstance } from '../core/values';
import { subscribePlayer } from './addonCapabilities';
import { applyAlbum, applyArtist, applyTrack } from './metadataAdapters';
import { hasMetadataOverrides, onMetadataOverridesChange } from './metadataRegistry';
import {
    hasMetadataSource,
    hasMetadataSources,
    metadataEqual,
    metadataFields,
    restoreMetadataBaseline,
    toNativeMetadata,
    toRawMetadata,
    withoutMetadataSourceCapture,
    type MetadataSnapshot,
} from './metadataProvenance';

type Kind = PulseSyncMetadataEntityType;
type Patch = { op: 'replace'; path: string; value: unknown };
export interface NativeMetadataAdapter {
    getSnapshot(model: object): MetadataSnapshot;
    applyPatches(model: object, patches: Patch[]): void;
    isAlive(model: object): boolean;
}
type Model = {
    kind: Kind;
    target: object;
    adapter: NativeMetadataAdapter;
    baseline?: MetadataSnapshot;
    applied?: MetadataSnapshot;
};

// A broader pending refresh includes the work of each narrower scope.
const RefreshScope = { Idle: 0, CurrentTrack: 1, Queue: 2, ModelsAndQueue: 3, RegistryChange: 4 } as const;

type RefreshScope = (typeof RefreshScope)[keyof typeof RefreshScope];

const models = new Set<Model>();
const queueStates = new WeakMap<object, { baseline: MetadataSnapshot; applied: MetadataSnapshot }>();
let pendingRefresh: RefreshScope = RefreshScope.Idle;
let queueCleanup: (() => void) | undefined;

function applyPolicy(kind: Kind, value: MetadataSnapshot): MetadataSnapshot {
    return withoutMetadataSourceCapture(
        () =>
            (kind === 'track'
                ? applyTrack(value)
                : kind === 'album'
                  ? applyAlbum(value)
                  : applyArtist(value)) as MetadataSnapshot,
    );
}

function isMetadataObject(value: unknown): value is MetadataSnapshot {
    return value !== null && typeof value === 'object' && !Array.isArray(value);
}

function updateBaseline(baseline: MetadataSnapshot, previous: MetadataSnapshot, current: MetadataSnapshot): void {
    for (const field of new Set([...Object.keys(previous), ...Object.keys(current)])) {
        if (field === 'id' || metadataEqual(previous[field], current[field])) {
            continue;
        }

        const native = baseline[field];
        const before = previous[field];
        const after = current[field];

        if (!(field in current)) {
            delete baseline[field];
        } else if (
            (field === 'artists' || field === 'albums') &&
            Array.isArray(native) &&
            Array.isArray(before) &&
            Array.isArray(after) &&
            before.length === after.length &&
            before.every((item, index) => item?.id != null && String(item.id) === String(after[index]?.id))
        ) {
            // Keep the native list and merge external edits to individual artists or albums.
            const originals = new Map(native.map((item) => [String(item.id), item]));

            after.forEach((item, index) => {
                const original = originals.get(String(item.id));

                if (original) {
                    updateBaseline(original, before[index], item);
                }
            });
        } else if (
            (field === 'substituted' || field === 'cover') &&
            isMetadataObject(native) &&
            isMetadataObject(before) &&
            isMetadataObject(after) &&
            native.id === before.id &&
            before.id === after.id
        ) {
            updateBaseline(native, before, after);
        } else {
            baseline[field] = structuredClone(after);
        }
    }
}

function prepareModel(entry: Model): void {
    if (!entry.adapter.isAlive(entry.target)) {
        models.delete(entry);

        return;
    }

    const current = entry.adapter.getSnapshot(entry.target);

    if (
        !entry.baseline &&
        !hasMetadataSource(entry.kind, current) &&
        (!hasMetadataOverrides() || applyPolicy(entry.kind, current) === current)
    ) {
        return;
    }

    entry.baseline ??= restoreMetadataBaseline(entry.kind, current, true);

    if (entry.applied) {
        updateBaseline(entry.baseline, entry.applied, current);
    }
}

function collectPatches(current: MetadataSnapshot, desired: MetadataSnapshot, path = ''): Patch[] {
    const patches: Patch[] = [];

    for (const field of Object.keys(current)) {
        if (field === 'id' || metadataEqual(current[field], desired[field])) {
            continue;
        }

        const nextPath = `${path}/${field.replace(/~/g, '~0').replace(/\//g, '~1')}`;
        const before = current[field],
            after = desired[field];

        if (
            (field === 'artists' || field === 'albums') &&
            Array.isArray(before) &&
            Array.isArray(after) &&
            before.length === after.length &&
            before.every((item, index) => item && after[index] && String(item.id) === String(after[index].id))
        ) {
            before.forEach((item, index) =>
                patches.push(...collectPatches(item, after[index], `${nextPath}/${index}`)),
            );
        } else {
            patches.push({ op: 'replace', path: nextPath, value: after });
        }
    }

    return patches;
}

function applyModelChanges(entry: Model, current: MetadataSnapshot, desired: MetadataSnapshot): void {
    const patches = collectPatches(current, desired);

    // Native applyPatches owns the MST action; protection and audio state remain untouched.
    for (const patch of patches) {
        try {
            entry.adapter.applyPatches(entry.target, [patch]);
        } catch {
            /* An unsupported optional field must not block the rest. */
        }
    }
}

function refreshModel(entry: Model): void {
    if (!entry.baseline || !entry.adapter.isAlive(entry.target)) {
        return;
    }

    const current = entry.adapter.getSnapshot(entry.target);
    const raw = toRawMetadata(entry.kind, entry.baseline);
    const desired = applyPolicy(entry.kind, raw);

    if (desired === raw) {
        applyModelChanges(entry, current, entry.baseline);
        entry.baseline = undefined;
        entry.applied = undefined;

        return;
    }

    applyModelChanges(entry, current, toNativeMetadata(entry.kind, desired, entry.baseline));
}

function refreshQueueTrack(target: unknown, hasOverrides: boolean): void {
    if (!target || typeof target !== 'object') {
        return;
    }

    const track = target as MetadataSnapshot;
    const state = queueStates.get(track);

    if (state) {
        updateBaseline(state.baseline, state.applied, track);
    }

    const baseline =
        state?.baseline ?? (hasMetadataSource('track', track) ? restoreMetadataBaseline('track', track, false) : track);
    const desired = hasOverrides ? applyPolicy('track', baseline) : baseline;

    if (desired === track) {
        return;
    }

    const original = baseline === track ? structuredClone(track) : baseline;

    for (const field of metadataFields('track')) {
        if (metadataEqual(track[field], desired[field])) {
            continue;
        }

        try {
            if (field in desired) {
                track[field] = structuredClone(desired[field]);
            } else {
                delete track[field];
            }
        } catch {}
    }

    if (desired !== baseline) {
        queueStates.set(track, { baseline: original, applied: structuredClone(track) });
    } else {
        queueStates.delete(track);
    }
}

function refreshModels(): void {
    const nested = new Set<object>();

    for (const entry of models) {
        if (entry.kind === 'artist') {
            continue;
        }

        try {
            if (!entry.adapter.isAlive(entry.target)) {
                models.delete(entry);

                continue;
            }

            const target = entry.target as MetadataSnapshot;

            for (const field of entry.kind === 'track' ? ['artists', 'albums'] : ['artists']) {
                for (const child of target[field] ?? []) {
                    nested.add(child);
                }
            }
        } catch {
            continue;
        }
    }

    // The parent applies the policy to its children and owns their rollback baseline.
    const batch = [...models].filter((entry) => !nested.has(entry.target));

    // Capture external changes before any child or parent writes. Otherwise a child patch
    // could be mistaken for a new server baseline when its parent is visited later.
    for (const operation of [
        prepareModel,
        refreshModel,
        (entry: Model) => {
            if (entry.baseline && entry.adapter.isAlive(entry.target)) {
                entry.applied = structuredClone(entry.adapter.getSnapshot(entry.target));
            }
        },
    ]) {
        for (const entry of batch) {
            try {
                operation(entry);
            } catch {
                /* A stale model cannot block the rest of the batch. */
            }
        }
    }
}

function refreshQueue(scope: RefreshScope, release = false): void {
    try {
        const queue = getPlayerInstance()?.state?.queueState;
        const hasOverrides = !release && hasMetadataOverrides();
        const entities = scope === RefreshScope.CurrentTrack ? [] : (queue?.entityList?.value ?? []);
        const current = queue?.currentEntity?.value?.entity;
        const tracks = new Set<unknown>([current?.entityData?.meta ?? current?.data?.meta]);

        // On rollback a previously patched track may have moved outside the live update window.
        const limit = scope === RefreshScope.RegistryChange ? entities.length : Math.min(entities.length, 2000);

        for (let index = 0; index < limit; index++) {
            const entry = entities[index];
            const track = entry?.entity?.entityData?.meta ?? entry?.entity?.data?.meta;

            if (track && (index < 2000 || queueStates.has(track) || hasMetadataSource('track', track))) {
                tracks.add(track);
            }
        }

        for (const track of tracks) {
            try {
                refreshQueueTrack(track, hasOverrides);
            } catch {}
        }
    } catch {}
}

export function releasePlayerMetadata() {
    if (queueCleanup) {
        refreshQueue(RefreshScope.RegistryChange, true);
    }
}

function refresh(): void {
    const scope = pendingRefresh;

    pendingRefresh = RefreshScope.Idle;

    if (scope >= RefreshScope.ModelsAndQueue) {
        refreshModels();
    }

    refreshQueue(scope);

    if (!hasMetadataOverrides() && !hasMetadataSources()) {
        queueCleanup?.();
        queueCleanup = undefined;
    }
}

function scheduleRefresh(scope: RefreshScope): void {
    if (pendingRefresh === RefreshScope.Idle) {
        queueMicrotask(refresh);
    }

    if (scope > pendingRefresh) {
        pendingRefresh = scope;
    }
}

function watchQueue(): void {
    if (queueCleanup || !hasMetadataOverrides() || typeof window === 'undefined') {
        return;
    }

    const cleanups: (() => void)[] = [];

    try {
        cleanups.push(
            subscribePlayer(
                () => scheduleRefresh(RefreshScope.CurrentTrack),
                (player) => [player.state?.queueState?.currentEntity],
            ),
        );
        cleanups.push(
            subscribePlayer(
                () => scheduleRefresh(hasMetadataOverrides() ? RefreshScope.ModelsAndQueue : RefreshScope.Queue),
                (player) => [player.state?.queueState?.entityList],
            ),
        );
        queueCleanup = () => cleanups.forEach((cleanup) => cleanup());
    } catch {
        cleanups.forEach((cleanup) => cleanup());
    }
}

/** Called by the native model's afterCreate; cleanup belongs to its beforeDestroy. */
export function registerNativeMetadataModel(kind: Kind, target: object, adapter: NativeMetadataAdapter): () => void {
    const entry: Model = { kind, target, adapter };

    models.add(entry);

    if (hasMetadataOverrides()) {
        scheduleRefresh(RefreshScope.ModelsAndQueue);
        watchQueue();
    } else if (pendingRefresh < RefreshScope.ModelsAndQueue && hasMetadataSource(kind, target)) {
        // A cached resource can create a model after its addon has already been disabled.
        queueMicrotask(() => {
            if (pendingRefresh >= RefreshScope.ModelsAndQueue || !models.has(entry)) {
                return;
            }

            try {
                if (adapter.isAlive(target)) {
                    const current = adapter.getSnapshot(target);

                    applyModelChanges(entry, current, restoreMetadataBaseline(kind, current, true));
                }
            } catch {
                /* A stale cached model can disappear during hydration. */
            }
        });
    }

    return () => {
        models.delete(entry);
    };
}

onMetadataOverridesChange(() => {
    scheduleRefresh(RefreshScope.RegistryChange);
    watchQueue();
});
