import type { AddonSettings, AddonSettingsSnapshot, PulseSyncApi } from '../contracts';
import { areSettingsEqual, cloneValue, isPlainObject, normalizeAddonId } from '../core/values';

const INITIAL_SNAPSHOT_RETRY_DELAYS_MS = [500, 1_000, 2_000, 4_000] as const;
let receivedSnapshot = false;
let updatesDuringRead: Set<string> | undefined;

function notifySettingsListeners(addonId: string) {
    const api = window.pulsesyncApi;
    const listeners = api?._addonSettingsListeners.get(addonId);

    if (!api || !listeners?.size) {
        return;
    }

    const settings = api._addonSettings[addonId] ?? {};
    const report = (error: unknown) => console.error('[PulseSync] Addon settings listener failed:', addonId, error);

    for (const listener of [...listeners]) {
        if (!listeners.has(listener)) {
            continue;
        }

        try {
            void Promise.resolve(listener(cloneValue(settings))).catch(report);
        } catch (error) {
            report(error);
        }
    }
}

export function applyAddonSettingsUpdate(addonId: unknown, settings: unknown) {
    const api = window.pulsesyncApi;
    const key = normalizeAddonId(addonId);

    if (!api || !key) {
        return;
    }

    updatesDuringRead?.add(key);

    const nextSettings: AddonSettings = isPlainObject(settings) ? cloneValue(settings) : {};
    const previousSettings = api._addonSettings[key] ?? {};

    if (areSettingsEqual(previousSettings, nextSettings)) {
        return;
    }

    api._addonSettings[key] = nextSettings;
    notifySettingsListeners(key);
}

export function applyAddonSettingsSnapshot(snapshot: unknown, updated?: ReadonlySet<string>) {
    const api = window.pulsesyncApi;

    if (!api || !isPlainObject(snapshot)) {
        return;
    }

    const previousSnapshot = api._addonSettings;
    const nextSnapshot: AddonSettingsSnapshot = Object.create(null);

    for (const [addonId, settings] of Object.entries(snapshot)) {
        const key = normalizeAddonId(addonId);

        if (key && !updated?.has(key)) {
            nextSnapshot[key] = isPlainObject(settings) ? cloneValue(settings) : {};
        }
    }

    for (const key of updated ?? []) {
        nextSnapshot[key] = previousSnapshot[key] ?? {};
    }

    receivedSnapshot = true;
    api._addonSettings = nextSnapshot;

    for (const addonId of [...api._addonSettingsListeners.keys()]) {
        if (!areSettingsEqual(previousSnapshot[addonId] ?? {}, nextSnapshot[addonId] ?? {})) {
            notifySettingsListeners(addonId);
        }
    }
}

export async function requestInitialAddonSettingsSnapshot(ensureApi: () => PulseSyncApi, failedAttempts = 0) {
    if (receivedSnapshot || updatesDuringRead) {
        return;
    }

    updatesDuringRead = new Set();

    try {
        const snapshot = await window.musicDesktop?.pulsesync.settings.getAddonSnapshot<AddonSettingsSnapshot>();

        if (receivedSnapshot) {
            return;
        }

        if (!isPlainObject(snapshot)) {
            throw new TypeError('Invalid initial addon settings snapshot');
        }

        ensureApi();
        applyAddonSettingsSnapshot(snapshot, updatesDuringRead);
    } catch (error) {
        if (receivedSnapshot) {
            return;
        }

        console.warn('[PulseSync Runtime] Failed to request initial addon settings snapshot:', error);

        const retryDelay = INITIAL_SNAPSHOT_RETRY_DELAYS_MS[failedAttempts];

        if (retryDelay === undefined) {
            console.error('[PulseSync Runtime] Initial addon settings snapshot retries exhausted');

            return;
        }

        window.setTimeout(() => void requestInitialAddonSettingsSnapshot(ensureApi, failedAttempts + 1), retryDelay);
    } finally {
        updatesDuringRead = undefined;
    }
}
