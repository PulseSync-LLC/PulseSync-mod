const { bindListeningSocket } = require('./listeningTransport.js');
const { io } = require('socket.io-client');
const crypto = require('node:crypto');
const net = require('net');
const EventEmitter = require('node:events');
const Logger_js_1 = require('../../packages/logger/Logger.js');
const store_js_1 = require('../store.js');
const store_js_2 = require('../../types/store.js');
const { Events } = require('../../types/events');
const { setAllowedUrls } = require('../handlers/handleHeadersReceived/corsHandler.js');
const { normalizeCanonicalSnapshot, resolveCanonicalAddon } = require('./isolatedAddonExecution.js');
const { findThemeTimerReceivers } = require('./legacyThemeTimers.js');
const { startPulseSyncClient } = require('./clientStartup.js');
const { app: electronApp } = require('electron');
const moduleTransportFs = require('node:fs');
const moduleTransportPath = require('node:path');

const { mergeWithSystem, isSystemId, sanitizeId: sanitizeIdFromSystem } = require('./system/SystemAddons');

const USER_VALIDATION_REFRESH_INTERVAL_MS = 10 * 60 * 1000;
const USER_VALIDATION_RETRY_DELAY_MS = 60 * 1000;
const MOD_MODULE_LIFECYCLE_URL = 'https://ru-node-1.pulsesync.dev/extensions/modules/runtime/mod/';
const ADDON_RECOVERY_STORE_KEY = 'pulsesyncAddonRecovery';
const LEGACY_RECOVERY_MAX_JOURNAL = 128;
const LEGACY_RECOVERY_MAX_AGE_MS = 60 * 1000;

function normalizeSubscription(value) {
    if (!value || !['free', 'basic', 'infinite'].includes(value.type) || typeof value.name !== 'string') return null;
    if (value.expireAt === null && value.type !== 'free') {
        return Object.freeze({ type: value.type, name: value.name, expireAt: null });
    }
    if (typeof value.expireAt !== 'string') return null;
    const expiry = Date.parse(value.expireAt);
    if (!Number.isFinite(expiry)) return null;
    return Object.freeze({ type: value.type, name: value.name, expireAt: new Date(expiry).toISOString() });
}

function createEmptyAddonRecoveryState() {
    return {
        legacy: { active: null, journal: [], quarantine: {} },
        webHost: { quarantine: {} },
        pendingNotice: null,
    };
}

function normalizeRecoveryEntry(value) {
    if (!value || typeof value !== 'object') return null;
    const id = typeof value.id === 'string' ? value.id.trim() : '';
    const fingerprint = typeof value.fingerprint === 'string' ? value.fingerprint.trim() : '';
    if (!id || !fingerprint) return null;
    return {
        id,
        fingerprint,
        name: typeof value.name === 'string' && value.name.trim() ? value.name.trim() : id,
        kind: value.kind === 'theme' ? 'theme' : 'addon',
        isSystem: value.isSystem === true,
        startedAt: Number.isFinite(Number(value.startedAt)) ? Number(value.startedAt) : Date.now(),
    };
}

function normalizeQuarantine(value) {
    const result = {};
    if (!value || typeof value !== 'object' || Array.isArray(value)) return result;
    for (const [id, entry] of Object.entries(value)) {
        const fingerprint = typeof entry?.fingerprint === 'string' ? entry.fingerprint.trim() : '';
        if (!id || !fingerprint) continue;
        result[id] = {
            fingerprint,
            name: typeof entry?.name === 'string' && entry.name.trim() ? entry.name.trim() : id,
            reason: typeof entry?.reason === 'string' ? entry.reason : 'unknown',
            details: typeof entry?.details === 'string' ? entry.details.slice(0, 12000) : '',
            failedAt: Number.isFinite(Number(entry?.failedAt)) ? Number(entry.failedAt) : Date.now(),
        };
    }
    return result;
}

function normalizeAddonRecoveryState(value) {
    const state = createEmptyAddonRecoveryState();
    if (!value || typeof value !== 'object') return state;
    state.legacy.active = normalizeRecoveryEntry(value.legacy?.active);
    state.legacy.journal = Array.isArray(value.legacy?.journal)
        ? value.legacy.journal.map(normalizeRecoveryEntry).filter(Boolean).slice(-LEGACY_RECOVERY_MAX_JOURNAL)
        : [];
    state.legacy.quarantine = normalizeQuarantine(value.legacy?.quarantine);
    state.webHost.quarantine = normalizeQuarantine(value.webHost?.quarantine);
    if (value.pendingNotice && typeof value.pendingNotice === 'object') {
        const id = typeof value.pendingNotice.id === 'string' ? value.pendingNotice.id.trim() : '';
        if (id) {
            state.pendingNotice = {
                id,
                name: typeof value.pendingNotice.name === 'string' && value.pendingNotice.name.trim() ? value.pendingNotice.name.trim() : id,
                runtime: value.pendingNotice.runtime === 'webhost' ? 'webhost' : 'legacy',
                reason: typeof value.pendingNotice.reason === 'string' ? value.pendingNotice.reason : 'unknown',
            };
        }
    }
    return state;
}

function hashRecoveryAsset(value) {
    return crypto.createHash('sha256').update(JSON.stringify(value)).digest('hex');
}

function legacyStyleIdForScriptId(scriptId) {
    if (scriptId.startsWith('ext-script-')) return `css-${scriptId.slice('ext-script-'.length)}`;
    if (scriptId.startsWith('theme-script-')) return `css-${scriptId.slice('theme-script-'.length)}`;
    return '';
}

function sanitizeId(name) {
    return sanitizeIdFromSystem(name);
}

function getAddonContentText(ext) {
    const css = typeof ext?.css === 'string' ? ext.css : '';
    const script = typeof ext?.script === 'string' ? ext.script : '';
    return `${css}\n${script}`;
}

function hasAddonScript(ext) {
    return !!ext?.script && !!String(ext.script).trim();
}

function mapExtensionsById(extensions) {
    const mapped = new Map();
    for (const ext of Array.isArray(extensions) ? extensions : []) {
        mapped.set(sanitizeId(ext.addon || ext.name), ext);
    }
    return mapped;
}

function canonicalizeAddonState(theme, extensions) {
    const normalizedTheme =
        !theme || String(theme.name || '').toLowerCase() === 'default'
            ? { name: 'default', css: '', script: '' }
            : {
                  name: String(theme.name || ''),
                  css: typeof theme.css === 'string' ? theme.css : '',
                  script: typeof theme.script === 'string' ? theme.script : '',
              };
    const normalizedExtensions = (Array.isArray(extensions) ? extensions : [])
        .map((extension) => ({
            addon: String(extension?.addon || ''),
            name: String(extension?.name || ''),
            directoryName: String(extension?.directoryName || ''),
            id: String(extension?.id || ''),
            css: typeof extension?.css === 'string' ? extension.css : '',
            script: typeof extension?.script === 'string' ? extension.script : '',
        }))
        .sort((left, right) => {
            const leftKey = JSON.stringify(left);
            const rightKey = JSON.stringify(right);
            return leftKey < rightKey ? -1 : leftKey > rightKey ? 1 : 0;
        });

    return { theme: normalizedTheme, extensions: normalizedExtensions };
}

function hashAddonState(theme, extensions) {
    return crypto
        .createHash('sha256')
        .update(JSON.stringify(canonicalizeAddonState(theme, extensions)))
        .digest('hex');
}

let singletonInstance = null;
const PULSE_SYNC_MANAGER_KEY = Symbol.for('pulsesync.manager.instance');
const CLIENT_STARTUP_CHECK_KEY = Symbol.for('pulsesync.manager.clientStartupChecked');

class PulseSyncManager extends EventEmitter {
    constructor(window) {
        super();
        this.window = window;
        this.webContents = window.webContents;
        this.logger = new Logger_js_1.Logger('PulseSyncManager');
        this.socket = null;
        this.wsUrl = 'http://localhost:2007';
        this.prevExtensions = [];
        this.sourceExtensions = [];
        this.currentTheme = null;
        this.cssContent = {};
        this.scriptContent = {};
        this.scriptMetadata = {};
        this.styleKeys = {};
        this.scriptKeys = {};
        this.isReloading = false;
        this.appLoaded = false;
        this.readySent = false;
        this._lastPlayerState = null;
        this.hasReloadedOnTheme = false;
        this._applyInFlight = null;
        this._applyAuthorizationRevision = null;
        this.authorizationRevision = 0;
        this.reconnectDelaysMs = [3000, 8000, 15000, 30000, 60000, 120000];
        this.maxReconnectDelayMs = 120000;
        this.reconnectAttempt = 0;
        this.reconnectTimer = null;
        this.isConnecting = false;
        this.clientAuthorizationKnown = false;
        this.clientAuthorized = false;
        this.validationContext = store_js_1.get(store_js_2.StoreKeys.USER_VALIDATION_TOKEN)?.validationContext;
        this.userValidationRequired = store_js_1.get(store_js_2.StoreKeys.USER_VALIDATION_TOKEN) !== undefined;
        this.userValidationTokenValidated = false;
        this.userValidationConnectionError = false;
        this.userValidationTokenTimer = null;
        this.userValidationRefreshTimer = null;
        this.userValidationRevision = 0;
        this.legacyPremiumTimer = null;
        this.legacyValidationTimer = null;
        this.isAuthorized = false;
        this.isPremium = false;
        this.subscription = null;
        this.subscriptionFallback = null;
        this.premiumAfterExpiry = false;
        this.subscriptionTimer = null;
        this._addonSettingsSnapshot = {};
        this._addonSettingsActions = new Map();
        this._allowedUrls = [];
        this._legacyAssetsRevision = 0;
        this._legacyAssetsFingerprint = null;
        this._webHostAddonsSnapshot = { runtime: 'isolated', hash: '', addons: [] };
        this._webHostAddonsSnapshotCache = null;
        this._addonRecoveryRetries = new Set();
        const storedRecoveryState = store_js_1.get(ADDON_RECOVERY_STORE_KEY);
        this._addonRecoveryState = normalizeAddonRecoveryState(storedRecoveryState);
        const obsoleteStallIds = Object.entries(this._addonRecoveryState.legacy.quarantine)
            .filter(([, entry]) => entry.reason === 'application-init-stall')
            .map(([id]) => id);
        const runtimeFailures = Object.entries(this._addonRecoveryState.webHost.quarantine)
            .filter(([, entry]) => entry.reason === 'addon-runtime-failed')
            .map(([id]) => id);
        if (obsoleteStallIds.length || runtimeFailures.length || storedRecoveryState?.legacy?.retryOnNextStart !== undefined) {
            for (const id of runtimeFailures) delete this._addonRecoveryState.webHost.quarantine[id];
            for (const id of obsoleteStallIds) delete this._addonRecoveryState.legacy.quarantine[id];
            if (this._addonRecoveryState.pendingNotice?.runtime === 'legacy' && obsoleteStallIds.includes(this._addonRecoveryState.pendingNotice.id)) {
                this._addonRecoveryState.pendingNotice = null;
            }
            this.persistAddonRecoveryState();
        }
        this.recoverInterruptedLegacyAddon();

        this.updatePlayerState = this.updatePlayerState.bind(this);
        this.updateDownloadInfo = this.updateDownloadInfo.bind(this);
        this.readyEvent = this.readyEvent.bind(this);
        this.getEnabledAddons = this.getEnabledAddons.bind(this);
        this.handlePulseSyncApi = this.handlePulseSyncApi.bind(this);
        this.clearUserValidationToken = this.clearUserValidationToken.bind(this);
        this.scheduleUserValidationTokenExpiration = this.scheduleUserValidationTokenExpiration.bind(this);
        this.scheduleUserValidationTokenRefresh = this.scheduleUserValidationTokenRefresh.bind(this);
        this.syncAuthorizationState = this.syncAuthorizationState.bind(this);
        this.validateStoredUserValidationToken = this.validateStoredUserValidationToken.bind(this);
        this.validatePremium = this.validatePremium.bind(this);
        this.validateUserValidationToken = this.validateUserValidationToken.bind(this);
        this.updateAuthorizationState = this.updateAuthorizationState.bind(this);
        this.updatePremiumState = this.updatePremiumState.bind(this);
        this.prevExtensions = mergeWithSystem([]);
    }

    cloneAddonSettingsValue(value) {
        try {
            return JSON.parse(JSON.stringify(value || {}));
        } catch {
            return value || {};
        }
    }

    persistAddonRecoveryState() {
        store_js_1.set(ADDON_RECOVERY_STORE_KEY, this.cloneAddonSettingsValue(this._addonRecoveryState));
        this.publishAddonRecoverySnapshot();
    }

    getAddonRecoverySnapshot() {
        const entries = [];
        for (const runtime of ['legacy', 'webhost']) {
            const quarantine = runtime === 'legacy' ? this._addonRecoveryState.legacy.quarantine : this._addonRecoveryState.webHost.quarantine;
            for (const [id, entry] of Object.entries(quarantine)) {
                const asset = runtime === 'legacy' ? this.getCurrentLegacyScriptAsset(id) : this.getCurrentWebHostAsset(id);
                if (!asset || asset.fingerprint !== entry.fingerprint || asset.isSystem) continue;
                entries.push({
                    runtime,
                    id,
                    directoryName: asset.directoryName || '',
                    fingerprint: entry.fingerprint,
                    name: entry.name,
                    reason: entry.reason,
                    details: entry.details || '',
                    failedAt: entry.failedAt,
                    status: this._addonRecoveryRetries.has(`${runtime}:${id}`) ? 'retrying' : 'quarantined',
                });
            }
        }
        return { version: 1, entries };
    }

    publishAddonRecoverySnapshot() {
        if (this.socket?.connected) this.socket.emit('ADDON_RECOVERY_SNAPSHOT', this.getAddonRecoverySnapshot());
    }

    finishAddonRecoveryRetry(runtime, id, failureReason) {
        if (!this._addonRecoveryRetries.delete(`${runtime}:${id}`)) return;
        const quarantine = runtime === 'legacy' ? this._addonRecoveryState.legacy.quarantine : this._addonRecoveryState.webHost.quarantine;
        if (!failureReason) delete quarantine[id];
        else if (quarantine[id]) {
            quarantine[id].reason = failureReason;
            quarantine[id].failedAt = Date.now();
        }
        this.persistAddonRecoveryState();
    }

    retryAddonRecovery(payload) {
        if (!this.isAuthorized) throw new Error('PulseSync addon recovery requires authorization');
        if (!this.webContents || this.webContents.isDestroyed() || this.isReloading) throw new Error('Yandex Music is not ready for addon recovery');
        const runtime = payload?.runtime;
        if (runtime !== 'legacy' && runtime !== 'webhost') throw new Error('Invalid addon recovery runtime');
        const current = runtime === 'legacy' ? this.getCurrentLegacyScriptAsset(payload.id) : this.getCurrentWebHostAsset(payload.id);
        const quarantine = runtime === 'legacy' ? this._addonRecoveryState.legacy.quarantine : this._addonRecoveryState.webHost.quarantine;
        if (!current || current.isSystem || current.fingerprint !== payload.fingerprint || quarantine[current.id]?.fingerprint !== current.fingerprint) {
            throw new Error('Addon recovery rejected a stale or unavailable addon');
        }
        const key = `${runtime}:${current.id}`;
        if (!this._addonRecoveryRetries.has(key)) {
            this._addonRecoveryRetries.add(key);
            if (this._addonRecoveryState.pendingNotice?.id === current.id) this._addonRecoveryState.pendingNotice = null;
            this.persistAddonRecoveryState();
            if (runtime === 'legacy') {
                setImmediate(() => {
                    try {
                        if (this.webContents.isDestroyed()) throw new Error('Renderer is unavailable');
                        this.safeReload('retry quarantined legacy addon');
                    } catch (error) {
                        this.logger.warn('Failed to reload legacy addon:', error);
                        this.finishAddonRecoveryRetry('legacy', current.id, 'renderer-unavailable');
                    }
                });
            } else if (!this.webContents.isDestroyed()) {
                this.webContents.send(Events.PULSESYNC_WEBHOST_ADDONS, this.getWebHostAddonsSnapshot());
            }
        }
        return runtime === 'webhost' ? { snapshot: this.getWebHostAddonsSnapshot() } : {};
    }

    getLegacyScriptFingerprint(id, code) {
        return hashRecoveryAsset({ runtime: 'legacy', id, code: String(code || '') });
    }

    getWebHostAssetFingerprint(addon) {
        return hashRecoveryAsset({
            runtime: 'isolated',
            type: addon?.type,
            id: addon?.id,
            version: addon?.version || '',
            css: addon?.css || '',
            code: addon?.type === 'web-addon' ? addon?.code || '' : '',
            ...(addon?.type === 'web-addon' ? { cssScope: addon.cssScope, requirements: addon.requirements } : {}),
            ...(addon?.securityManifest ? { securityManifest: addon.securityManifest, catalogAddonId: addon.catalogAddonId } : {}),
            ...(addon?.localModules ? { localModules: addon.localModules } : {}),
        });
    }

    getCurrentLegacyScriptAsset(scriptId) {
        const id = typeof scriptId === 'string' ? scriptId.trim() : '';
        const code = id ? this.scriptContent[id] : undefined;
        if (!id || typeof code !== 'string' || !code.trim()) return null;
        const metadata = this.scriptMetadata[id] || {};
        return {
            id,
            name: typeof metadata.name === 'string' && metadata.name.trim() ? metadata.name.trim() : id,
            directoryName: metadata.directoryName || '',
            kind: metadata.kind === 'theme' || id.startsWith('theme-script-') ? 'theme' : 'addon',
            isSystem: metadata.isSystem === true,
            fingerprint: this.getLegacyScriptFingerprint(id, code),
        };
    }

    isLegacyScriptQuarantined(scriptId) {
        const current = this.getCurrentLegacyScriptAsset(scriptId);
        if (!current) return false;
        return this._addonRecoveryState.legacy.quarantine[current.id]?.fingerprint === current.fingerprint;
    }

    getCurrentWebHostAsset(addonId) {
        const id = typeof addonId === 'string' ? addonId.trim() : '';
        if (!id) return null;
        const addon = Array.isArray(this._webHostAddonsSnapshot?.addons) ? this._webHostAddonsSnapshot.addons.find((item) => item?.id === id) : null;
        if (!addon) return null;
        return {
            ...addon,
            fingerprint: this.getWebHostAssetFingerprint(addon),
        };
    }

    quarantineLegacyAsset(asset, reason = 'unknown') {
        const normalized = normalizeRecoveryEntry(asset);
        if (!normalized || normalized.isSystem) return null;
        const quarantine = this._addonRecoveryState.legacy.quarantine;
        this._addonRecoveryRetries.delete(`legacy:${normalized.id}`);
        quarantine[normalized.id] = {
            fingerprint: normalized.fingerprint,
            name: normalized.name,
            reason,
            failedAt: Date.now(),
        };
        this._addonRecoveryState.legacy.active = null;
        this._addonRecoveryState.legacy.journal = [];
        this._addonRecoveryState.pendingNotice = {
            id: normalized.id,
            name: normalized.name,
            runtime: 'legacy',
            reason,
        };
        this.persistAddonRecoveryState();
        this.logger.error(`Legacy addon quarantined: ${normalized.name} (${normalized.id}), reason=${reason}`);
        return normalized;
    }

    quarantineWebHostAsset(asset, reason = 'unknown', details = '') {
        if (!asset || asset.type !== 'web-addon' || typeof asset.id !== 'string' || typeof asset.fingerprint !== 'string') return null;
        this._addonRecoveryRetries.delete(`webhost:${asset.id}`);
        this._addonRecoveryState.webHost.quarantine[asset.id] = {
            fingerprint: asset.fingerprint,
            name: typeof asset.name === 'string' && asset.name.trim() ? asset.name.trim() : asset.id,
            reason,
            details: typeof details === 'string' ? details.slice(0, 12000) : '',
            failedAt: Date.now(),
        };
        this.persistAddonRecoveryState();
        this.logger.error(`WebHost addon quarantined: ${asset.name || asset.id} (${asset.id}), reason=${reason}`);
        return asset;
    }

    recoverInterruptedLegacyAddon() {
        const active = this._addonRecoveryState.legacy.active;
        const hadJournal = this._addonRecoveryState.legacy.journal.length > 0;
        if (active && !active.isSystem) {
            this.quarantineLegacyAsset(active, 'renderer-exit-during-legacy-load');
            return;
        }
        if (active || hadJournal) {
            this._addonRecoveryState.legacy.active = null;
            this._addonRecoveryState.legacy.journal = [];
            this.persistAddonRecoveryState();
        }
    }

    markApplicationInitFinished() {
        if (!this._addonRecoveryState.legacy.active && this._addonRecoveryState.legacy.journal.length === 0) return;
        this._addonRecoveryState.legacy.active = null;
        this._addonRecoveryState.legacy.journal = [];
        this.persistAddonRecoveryState();
    }

    consumeAddonRecoveryNotice() {
        const notice = this._addonRecoveryState.pendingNotice;
        if (!notice) return null;
        this._addonRecoveryState.pendingNotice = null;
        this.persistAddonRecoveryState();
        return this.cloneAddonSettingsValue(notice);
    }

    getLegacyRecoveryCandidate() {
        const active = this._addonRecoveryState.legacy.active;
        const candidate = active || this._addonRecoveryState.legacy.journal.at(-1);
        if (!candidate || candidate.isSystem) return null;
        if (Date.now() - candidate.startedAt > LEGACY_RECOVERY_MAX_AGE_MS) return null;
        return candidate;
    }

    recoverFromRendererCrash(reason = 'renderer-crash') {
        this._addonRecoveryRetries.clear();
        const candidate = this.getLegacyRecoveryCandidate();
        if (!candidate) return null;
        return this.quarantineLegacyAsset(candidate, reason);
    }

    handleAddonRecoveryRequest(payload) {
        if (!payload || typeof payload !== 'object') throw new TypeError('PulseSync addon recovery payload is invalid');
        const runtime = payload.runtime;
        const action = payload.action;

        if (runtime === 'legacy') {
            if (action === 'begin' && !this.isAuthorized) return { allowed: false, quarantined: false };
            const requested = normalizeRecoveryEntry(payload.asset);
            if (!requested) throw new TypeError('PulseSync legacy recovery asset is invalid');
            const legacy = this._addonRecoveryState.legacy;
            const isActive = legacy.active?.id === requested.id && legacy.active.fingerprint === requested.fingerprint;
            if ((action === 'complete' && payload.reason === 'superseded') || (action === 'failure' && isActive && legacy.active.isSystem)) {
                if (isActive) {
                    legacy.active = null;
                    legacy.journal = legacy.journal.filter((entry) => entry.id !== requested.id || entry.fingerprint !== requested.fingerprint);
                    this.persistAddonRecoveryState();
                }
                return { allowed: false, quarantined: false };
            }
            const current = this.getCurrentLegacyScriptAsset(requested.id);
            if (!current || current.fingerprint !== requested.fingerprint || current.kind !== requested.kind) {
                throw new Error(`PulseSync legacy recovery rejected stale asset ${requested.id}`);
            }
            const quarantine = this._addonRecoveryState.legacy.quarantine[current.id];
            if (quarantine?.fingerprint === current.fingerprint && !this._addonRecoveryRetries.has(`legacy:${current.id}`)) {
                return { allowed: false, quarantined: true };
            }

            if (action === 'begin') {
                const entry = normalizeRecoveryEntry({ ...current, startedAt: Date.now() });
                this._addonRecoveryState.legacy.active = entry;
                this._addonRecoveryState.legacy.journal = this._addonRecoveryState.legacy.journal
                    .filter((item) => item.id !== entry.id || item.fingerprint !== entry.fingerprint)
                    .concat(entry)
                    .slice(-LEGACY_RECOVERY_MAX_JOURNAL);
                this.persistAddonRecoveryState();
                return { allowed: true, quarantined: false };
            }

            if (action === 'complete') {
                if (isActive) {
                    legacy.active = null;
                    this.persistAddonRecoveryState();
                }
                this.finishAddonRecoveryRetry('legacy', current.id);
                return { allowed: true, quarantined: false };
            }

            if (action === 'failure') {
                const quarantined = this.quarantineLegacyAsset(current, typeof payload.reason === 'string' ? payload.reason : 'legacy-execution-failed');
                if (quarantined) this.publishLegacyAssets({ force: true });
                return { allowed: false, quarantined: Boolean(quarantined) };
            }

            throw new Error(`PulseSync legacy recovery action is not supported: ${String(action)}`);
        }

        if (runtime === 'webhost') {
            if (!['quarantine', 'retry', 'complete'].includes(action)) throw new Error(`PulseSync WebHost recovery action is not supported: ${String(action)}`);
            const id = typeof payload.addonId === 'string' ? payload.addonId.trim() : '';
            const fingerprint = typeof payload.fingerprint === 'string' ? payload.fingerprint.trim() : '';
            const current = this.getCurrentWebHostAsset(id);
            if (!current || current.type !== 'web-addon' || current.fingerprint !== fingerprint) {
                throw new Error(`PulseSync WebHost recovery rejected stale asset ${id || '<empty>'}`);
            }
            if (action === 'retry') {
                if (!this._addonRecoveryState.webHost.quarantine[current.id]) {
                    if (!this.isAuthorized) throw new Error('PulseSync addon recovery requires authorization');
                    return { snapshot: this.getWebHostAddonsSnapshot() };
                }
                return this.retryAddonRecovery({ runtime: 'webhost', id: current.id, fingerprint: current.fingerprint });
            }
            if (action === 'complete') {
                this.finishAddonRecoveryRetry('webhost', current.id, typeof payload.reason === 'string' ? payload.reason : undefined);
                return {};
            }
            const quarantined = this.quarantineWebHostAsset(current, typeof payload.reason === 'string' ? payload.reason : 'webhost-runtime-failed', payload.details);
            return { quarantined: Boolean(quarantined) };
        }

        throw new Error(`PulseSync addon recovery runtime is not supported: ${String(runtime)}`);
    }

    async injectThemesAndAddons() {
        if (!this.isAuthorized) {
            this.logger.warn('Authorization required: skipping theme and addon injection');
            return;
        }
        const revision = this.authorizationRevision;
        setAllowedUrls(this._allowedUrls);
        await this.handleExtensions(this.sourceExtensions);
        if (!this.isAuthorized || revision !== this.authorizationRevision) return;
        if (this.currentTheme && this.currentTheme.name.toLowerCase() !== 'default') {
            await this.handleTheme(this.currentTheme);
        }
    }

    async _ensureSingleApply(fn) {
        const revision = this.authorizationRevision;
        if (this._applyInFlight) {
            if (this._applyAuthorizationRevision === revision) return this._applyInFlight;
            await this._applyInFlight;
            if (!this.isAuthorized || revision !== this.authorizationRevision) return;
            return this._ensureSingleApply(fn);
        }
        this._applyAuthorizationRevision = revision;
        this._applyInFlight = (async () => {
            try {
                await fn();
            } finally {
                this._applyInFlight = null;
                this._applyAuthorizationRevision = null;
            }
        })();
        return this._applyInFlight;
    }

    async readyEvent() {
        this.appLoaded = true;

        this.styleKeys = {};
        this.scriptKeys = {};

        try {
            await this._ensureSingleApply(async () => {
                await this.injectThemesAndAddons();
            });
        } finally {
            // Applying addons or themes can start another renderer reload.
            if (this.appLoaded) this.isReloading = false;
        }

        if (!this.readySent && this.socket?.connected && !this.isReloading) {
            this.sendReadyEvent();
        }
    }

    getSubscription() {
        this.expireSubscription();
        return this.subscription;
    }

    expireSubscription() {
        if (this.subscription?.expireAt && Date.parse(this.subscription.expireAt) <= Date.now()) {
            void this.updatePremiumState(this.premiumAfterExpiry, 'SUBSCRIPTION_EXPIRED', this.subscriptionFallback);
        }
    }

    updateSubscription(next) {
        const previous = this.subscription;
        if (previous?.type === next?.type && previous?.name === next?.name && previous?.expireAt === next?.expireAt) return;

        this.subscription = next;
        if (this.subscriptionTimer) clearTimeout(this.subscriptionTimer);
        this.subscriptionTimer = null;
        if (next?.expireAt) {
            const expiresAt = Date.parse(next.expireAt);
            const checkExpiry = () => {
                if (this.subscription !== next) return;
                const remaining = expiresAt - Date.now();
                if (remaining <= 0) {
                    this.expireSubscription();
                    return;
                }
                scheduleExpiry(remaining);
            };
            // Long plans can outlive the maximum Node.js timeout.
            const scheduleExpiry = (remaining) => {
                this.subscriptionTimer = setTimeout(checkExpiry, Math.min(remaining, 2_147_483_647));
                this.subscriptionTimer.unref();
            };
            scheduleExpiry(expiresAt - Date.now());
        }
        if (!this.webContents.isDestroyed()) this.webContents.send(Events.PULSESYNC_SUBSCRIPTION_CHANGED, this.subscription);
    }

    async updatePremiumState(isPremium, source = 'unknown', subscription = null) {
        const plan = normalizeSubscription(subscription);
        const fallback = plan?.expireAt && subscription.fallback?.expireAt === null ? normalizeSubscription(subscription.fallback) : null;
        const expired = plan?.expireAt && Date.parse(plan.expireAt) <= Date.now();
        const keepPremium = Boolean(isPremium && (fallback || subscription?.premiumAfterExpiry === true));
        const nextValue = expired ? keepPremium : Boolean(isPremium);
        const changed = this.isPremium !== nextValue;
        this.isPremium = nextValue;
        this.subscriptionFallback = expired ? null : fallback;
        this.premiumAfterExpiry = keepPremium;
        this.updateSubscription(expired ? fallback : plan);

        if (!changed) return;

        this.logger.info(`Premium state changed: ${this.isPremium} (${source})`);
        if (!this.webContents.isDestroyed()) {
            this.webContents.send(Events.PULSESYNC_PREMIUM_STATUS_CHANGED, this.isPremium);
        }

        if (!this.isPremium) return;
        if (!this.appLoaded) return;
        await this._ensureSingleApply(async () => {
            await this.handleExtensions(this.sourceExtensions);
        });
    }

    async updateAuthorizationState(isAuthorized, source = 'unknown') {
        const nextValue = Boolean(isAuthorized);
        const changed = this.isAuthorized !== nextValue;
        this.isAuthorized = nextValue;
        if (changed) this.authorizationRevision += 1;
        if (!nextValue) this.emit('module-context-changed');

        if (!changed) return;

        if (!nextValue) this._addonRecoveryRetries.clear();

        this.logger.info(`Authorization state changed: ${this.isAuthorized} (${source})`);

        if (this.isAuthorized) {
            setAllowedUrls(this._allowedUrls);
            if (!this.appLoaded) return;
            const revision = this.authorizationRevision;
            await this._ensureSingleApply(async () => {
                await this.injectThemesAndAddons();
            });
            if (!this.isAuthorized || revision !== this.authorizationRevision) return;
            if (!this.webContents.isDestroyed()) {
                this.webContents.send(Events.PULSESYNC_WEBHOST_ADDONS, this.getWebHostAddonsSnapshot());
            }
            return;
        }

        const hadActiveScripts = Object.keys(this.scriptContent).length > 0;
        this.prevExtensions = [];
        this.cssContent = {};
        this.scriptContent = {};
        this.scriptMetadata = {};
        this.styleKeys = {};
        this.scriptKeys = {};
        setAllowedUrls([]);
        this.publishLegacyAssets();
        if (!this.webContents.isDestroyed()) {
            this.webContents.send(Events.PULSESYNC_WEBHOST_ADDONS, { runtime: 'isolated', hash: '', addons: [] });
        }
        if (hadActiveScripts && this.appLoaded && !this.isReloading && !this.webContents.isDestroyed()) {
            this.safeReload('authorization lost');
        }
    }

    async syncAuthorizationState(source = 'unknown') {
        const isAuthorized = this.clientAuthorizationKnown ? this.clientAuthorized && this.userValidationTokenValidated : this.userValidationTokenValidated;
        await this.updateAuthorizationState(isAuthorized, source);
    }

    requireUserValidation() {
        if (this.legacyValidationTimer) {
            clearTimeout(this.legacyValidationTimer);
            this.legacyValidationTimer = null;
        }
        this.userValidationRequired = true;
        // Keep the modern authorization requirement across logout and restart.
        if (store_js_1.get(store_js_2.StoreKeys.USER_VALIDATION_TOKEN) === undefined) {
            store_js_1.set(store_js_2.StoreKeys.USER_VALIDATION_TOKEN, null);
        }
    }

    async revokeUserValidation(source, forgetStoredToken = true) {
        this.clearUserValidationToken(forgetStoredToken);
        await Promise.all([this.updatePremiumState(false, source), this.syncAuthorizationState(source)]);
    }

    clearUserValidationToken(forgetStoredToken = false) {
        this.requireUserValidation();
        this.userValidationRevision += 1;
        this.userValidationTokenValidated = false;
        if (this.userValidationTokenTimer) {
            clearTimeout(this.userValidationTokenTimer);
            this.userValidationTokenTimer = null;
        }
        if (this.userValidationRefreshTimer) {
            clearTimeout(this.userValidationRefreshTimer);
            this.userValidationRefreshTimer = null;
        }
        if (forgetStoredToken) {
            this.setUserValidationConnectionError(false);
            store_js_1.set(store_js_2.StoreKeys.USER_VALIDATION_TOKEN, null);
        }
    }

    setUserValidationConnectionError(hasError) {
        if (this.userValidationConnectionError === hasError) return;
        this.userValidationConnectionError = hasError;
        this.emit('user-validation-connection-error', hasError);
    }

    scheduleUserValidationTokenExpiration(expiresAt) {
        if (this.userValidationTokenTimer) clearTimeout(this.userValidationTokenTimer);
        const delay = Math.max(1, expiresAt - Date.now());
        this.userValidationTokenTimer = setTimeout(() => {
            this.userValidationTokenTimer = null;
            void this.revokeUserValidation('USER_VALIDATION_TOKEN_EXPIRED');
        }, delay);
    }

    scheduleUserValidationTokenRefresh(tokenData, delayMs = USER_VALIDATION_REFRESH_INTERVAL_MS) {
        if (this.userValidationRefreshTimer) clearTimeout(this.userValidationRefreshTimer);
        const expiresAt = Number(tokenData?.expiresAt);
        if (!tokenData?.token || !Number.isFinite(expiresAt) || expiresAt <= Date.now()) return;
        const delay = Math.max(1, Math.min(delayMs, expiresAt - Date.now()));
        this.userValidationRefreshTimer = setTimeout(() => {
            this.userValidationRefreshTimer = null;
            void this.validateUserValidationToken(tokenData, 'STORED_USER_VALIDATION_TOKEN');
        }, delay);
    }

    async validateUserValidationToken(payload, source = 'USER_VALIDATION_TOKEN') {
        if (this.clientAuthorizationKnown && !this.clientAuthorized) return;
        this.requireUserValidation();
        const token = typeof payload?.token === 'string' ? payload.token.trim() : '';
        if (!token) {
            await this.revokeUserValidation('USER_VALIDATION_TOKEN_MISSING');
            return;
        }

        if (this.userValidationRefreshTimer) {
            clearTimeout(this.userValidationRefreshTimer);
            this.userValidationRefreshTimer = null;
        }
        const revision = ++this.userValidationRevision;
        if (!this.userValidationTokenValidated) await this.syncAuthorizationState(`${source}_PENDING`);
        if (revision !== this.userValidationRevision) return;
        try {
            const response = await fetch('https://ru-node-1.pulsesync.dev/user/validation', {
                method: 'GET',
                headers: {
                    Accept: 'application/json',
                    Authorization: `Bearer ${token}`,
                },
                signal: AbortSignal.timeout(5000),
            });
            if (response.status === 408 || response.status === 429 || (response.status >= 500 && response.status < 600)) {
                throw new Error(`User validation temporarily unavailable (HTTP ${response.status})`);
            }
            const data = response.ok ? await response.json() : null;
            if (revision !== this.userValidationRevision) return;

            const expiresAt = Number(data?.expiresAt);
            if (!response.ok || data?.ok !== true || data?.authorized !== true || !Number.isFinite(expiresAt) || expiresAt <= Date.now()) {
                await this.revokeUserValidation('USER_VALIDATION_TOKEN_INVALID');
                return;
            }

            this.userValidationTokenValidated = true;
            this.setUserValidationConnectionError(false);
            store_js_1.set(store_js_2.StoreKeys.USER_VALIDATION_TOKEN, { token, expiresAt, validationContext: this.validationContext });
            this.scheduleUserValidationTokenExpiration(expiresAt);
            this.scheduleUserValidationTokenRefresh({ token, expiresAt });
            await this.updatePremiumState(data.isPremium === true, source, data.subscription);
            await this.syncAuthorizationState(`${source}_VALID`);
        } catch (error) {
            if (revision !== this.userValidationRevision) return;
            this.logger.warn(`USER_VALIDATION_TOKEN validation error (${error.message})`, {
                name: error.name,
                code: error.cause?.code ?? error.code,
                cause: error.cause?.message,
            });
            this.setUserValidationConnectionError(true);
            const tokenData = store_js_1.get(store_js_2.StoreKeys.USER_VALIDATION_TOKEN);
            const expiresAt = Number(tokenData?.expiresAt);
            if (this.userValidationTokenValidated && tokenData?.token === token && Number.isFinite(expiresAt) && expiresAt > Date.now()) {
                this.scheduleUserValidationTokenRefresh(tokenData, USER_VALIDATION_RETRY_DELAY_MS);
                return;
            }
            const revoked = this.revokeUserValidation('USER_VALIDATION_TOKEN_ERROR', Boolean(tokenData?.token && tokenData.token !== token));
            this.scheduleUserValidationTokenRefresh(payload, USER_VALIDATION_RETRY_DELAY_MS);
            await revoked;
        }
    }

    async validateStoredUserValidationToken() {
        const tokenData = store_js_1.get(store_js_2.StoreKeys.USER_VALIDATION_TOKEN);
        if (!tokenData?.token) return;
        if (!Number.isFinite(Number(tokenData.expiresAt)) || Number(tokenData.expiresAt) <= Date.now()) {
            await this.revokeUserValidation('STORED_USER_VALIDATION_TOKEN_EXPIRED');
            return;
        }
        await this.validateUserValidationToken(tokenData, 'STORED_USER_VALIDATION_TOKEN');
    }

    start() {
        const checkClientStartup = !globalThis[CLIENT_STARTUP_CHECK_KEY];
        globalThis[CLIENT_STARTUP_CHECK_KEY] = true;
        void this.validateStoredUserValidationToken();
        this.connectSocket();
        void this.tryConnect(checkClientStartup);
    }

    clearReconnectTimer() {
        if (this.reconnectTimer) {
            clearTimeout(this.reconnectTimer);
            this.reconnectTimer = null;
        }
    }

    getReconnectDelayMs(attempt) {
        if (attempt < this.reconnectDelaysMs.length) {
            return this.reconnectDelaysMs[attempt];
        }

        const lastBaseDelay = this.reconnectDelaysMs[this.reconnectDelaysMs.length - 1];
        const extraStep = attempt - this.reconnectDelaysMs.length + 1;
        const grownDelay = lastBaseDelay * 2 ** extraStep;

        return Math.min(grownDelay, this.maxReconnectDelayMs);
    }

    scheduleReconnect(reason = '') {
        if (this.reconnectTimer) {
            return;
        }

        const attemptNumber = this.reconnectAttempt + 1;
        const delayMs = this.getReconnectDelayMs(this.reconnectAttempt);
        this.reconnectAttempt += 1;

        const reasonSuffix = reason ? ` (${reason})` : '';
        this.logger.warn(`Socket reconnect attempt #${attemptNumber} scheduled in ${Math.round(delayMs / 1000)}s${reasonSuffix}`);

        this.reconnectTimer = setTimeout(() => {
            this.reconnectTimer = null;
            this.tryConnect();
        }, delayMs);
    }

    async isPulseSyncReachable() {
        try {
            const parsed = new URL(this.wsUrl);
            const host = parsed.hostname || 'localhost';
            const defaultPort = parsed.protocol === 'https:' || parsed.protocol === 'wss:' ? 443 : 80;
            const port = Number(parsed.port || defaultPort);

            if (!Number.isFinite(port) || port <= 0) {
                return false;
            }

            return await new Promise((resolve) => {
                const socket = net.createConnection({ host, port });

                const finish = (result) => {
                    socket.removeAllListeners();
                    socket.destroy();
                    resolve(result);
                };

                socket.setTimeout(1500);
                socket.once('connect', () => finish(true));
                socket.once('timeout', () => finish(false));
                socket.once('error', () => finish(false));
            });
        } catch (e) {
            this.logger.warn(`isPulseSyncReachable: invalid wsUrl (${e.message})`);
            return false;
        }
    }

    async tryConnect(checkClientStartup = false) {
        if (!this.socket || this.socket.connected || this.isConnecting) {
            return;
        }

        const reachable = await this.isPulseSyncReachable();
        if (!reachable) {
            this.scheduleReconnect('PulseSync is not running');
            if (checkClientStartup) {
                void startPulseSyncClient(this.logger).catch((error) => this.logger.warn('Failed to start PulseSync client:', error));
            }
            return;
        }

        this.isConnecting = true;
        this.logger.info('Trying to connect to PulseSync socket');
        this.socket.connect();
    }

    connectSocket() {
        if (this.socket) {
            return;
        }

        this.socket = io(this.wsUrl, {
            autoConnect: false,
            reconnection: false,
            path: '/socket.io',
            transports: ['websocket', 'polling'],
            query: { v: '1', type: 'yaMusic' },
        });

        bindListeningSocket(this, this.socket);
        this.socket.on('connect', () => {
            this.logger.info('Socket.IO connected');
            this.emit('connected');
            this.isConnecting = false;
            this.reconnectAttempt = 0;
            this.clearReconnectTimer();
            this.hasReloadedOnTheme = false;

            if (this.appLoaded && !this.isReloading) {
                this.sendReadyEvent();
            }
        });

        this.socket.on('disconnect', (reason) => {
            this.logger.warn(`Socket.IO disconnected: ${reason}`);
            for (const [requestId] of this._addonSettingsActions) this.completeAddonSettingsAction(requestId, false);
            this.isConnecting = false;
            this.readySent = false;
            this.clientAuthorizationKnown = false;
            this.clientAuthorized = false;
            if (this.legacyPremiumTimer) {
                clearTimeout(this.legacyPremiumTimer);
                this.legacyPremiumTimer = null;
            }
            void this.syncAuthorizationState('SOCKET_DISCONNECT');
            // Remove only cancelled activations from the renderer. The next canonical snapshot
            // must start them again even if the server sends exactly the same hash.
            const interrupted = new Set();
            this.emit('disconnected', reason, interrupted);
            if (interrupted.size) {
                this._webHostAddonsSnapshot = {
                    ...this._webHostAddonsSnapshot,
                    hash: '',
                    addons: this._webHostAddonsSnapshot.addons.filter((addon) => !interrupted.has(addon.id)),
                };
                if (this.isAuthorized && !this.webContents.isDestroyed()) {
                    this.webContents.send(Events.PULSESYNC_WEBHOST_ADDONS, this.getWebHostAddonsSnapshot());
                }
            }
            this.scheduleReconnect(reason);
        });

        this.socket.on('connect_error', (err) => {
            this.logger.warn(`Socket.IO connect_error: ${err.message}`);
            this.isConnecting = false;
            this.scheduleReconnect(err.message);
        });

        this.socket.on('GET_IDLE_UPDATE_STATUS', (acknowledge) => {
            if (typeof acknowledge === 'function') acknowledge(this.getIdleUpdateStatus?.());
        });

        this.socket.on('QUIT_FOR_IDLE_MOD_UPDATE', (pid, acknowledge) => {
            if (typeof acknowledge === 'function') acknowledge(this.quitForIdleModUpdate?.(pid) === true);
        });

        this.socket.on('PREMIUM_CHECK_TOKEN', async (args) => {
            if (this.userValidationRequired) return;
            if (!args?.token) {
                this.logger.warn('PREMIUM_CHECK_TOKEN: missing token in payload');
                return;
            }
            store_js_1.set(store_js_2.StoreKeys.PREMIUM_CHECK_TOKEN, {
                token: args.token,
                expiresAt: args.expiresAt,
            });
            await this.validatePremium(args.token, 'PREMIUM_CHECK_TOKEN');
        });

        this.socket.on('AUTH_STATUS', async (payload) => {
            if (payload?.pending === true) return;
            if (this.legacyPremiumTimer) {
                clearTimeout(this.legacyPremiumTimer);
                this.legacyPremiumTimer = null;
            }
            const context = typeof payload?.validationContext === 'string' && /^[a-f0-9]{64}$/.test(payload.validationContext) ? payload.validationContext : undefined;
            const switched = context && this.validationContext !== context;
            const legacy = !this.userValidationRequired;
            this.requireUserValidation();
            this.clientAuthorizationKnown = true;
            this.clientAuthorized = payload?.authorized === true;
            this.validationContext = this.clientAuthorized ? context : undefined;
            if (!this.clientAuthorized || switched || legacy) {
                await this.revokeUserValidation('CLIENT_AUTH_STATUS');
                return;
            }
            await this.syncAuthorizationState('CLIENT_AUTH_STATUS');
        });

        this.socket.on('USER_VALIDATION_TOKEN', async (payload) => {
            await this.validateUserValidationToken(payload);
        });

        this.socket.on('PING', () => {
            if (!this.readySent && this.socket.connected && !this.isReloading) {
                this.sendReadyEvent();
            }
        });

        this.socket.on('REFRESH_EXTENSIONS', async (data) => {
            const incoming = Array.isArray(data?.addons) ? data.addons : [];
            await this.handleExtensions(incoming);
        });

        this.socket.on('ADDON_MODULE_REVOKED', (payload) => {
            if (typeof payload?.activationId === 'string') this.emit('module-revoked', payload.activationId);
        });

        this.socket.on('ADDON_RECOVERY_GET', () => this.publishAddonRecoverySnapshot());
        this.socket.on('ADDON_RECOVERY_RETRY', (payload, acknowledge) => {
            if (typeof acknowledge !== 'function') return;
            try {
                this.retryAddonRecovery(payload);
                acknowledge({ ok: true });
            } catch (error) {
                acknowledge({ ok: false, error: error instanceof Error ? error.message : String(error) });
            }
        });

        this.socket.on('WEBHOST_ADDONS_SNAPSHOT', async (payload) => {
            let snapshot;
            try {
                snapshot = normalizeCanonicalSnapshot(payload, (error) => {
                    this.logger.warn(error instanceof Error ? error.message : String(error));
                });
            } catch (error) {
                this.logger.warn(error instanceof Error ? error.message : String(error));
                return;
            }
            if (Array.isArray(snapshot.allowedUrls)) {
                this._allowedUrls = snapshot.allowedUrls;
                if (this.isAuthorized) setAllowedUrls(this._allowedUrls);
            }
            if (snapshot.hash && snapshot.hash === this._webHostAddonsSnapshot.hash) return;

            this._webHostAddonsSnapshot = this.cloneAddonSettingsValue(snapshot);
            this.emit('module-context-changed');
            if (this.isAuthorized) {
                this.window.webContents.send(Events.PULSESYNC_WEBHOST_ADDONS, this.getWebHostAddonsSnapshot());
            }
            this.publishAddonRecoverySnapshot();
        });

        this.socket.on('UPDATE_CSS', async (data) => {
            if (!this.isAuthorized) return;
            await this.handleCss({ css: data.theme?.css || '', name: data.theme?.name || 'theme' });
        });

        this.socket.on('ALLOWED_URLS', async (payload) => {
            this._allowedUrls = Array.isArray(payload?.allowedUrls) ? payload.allowedUrls.filter((url) => typeof url === 'string' && url.trim()) : [];
            if (!this.isAuthorized) return;
            this.logger.warn(`Allowed: ${this._allowedUrls}`);
            setAllowedUrls(this._allowedUrls);
        });

        this.socket.on('THEME', async (data) => {
            if (!data?.theme) {
                this.logger.info('[WARN] THEME payload missing');
                return;
            }
            const newTheme = data.theme;
            const incoming = newTheme.name.toLowerCase();
            const prev = this.currentTheme?.name.toLowerCase() || null;
            const themeChanged = prev !== incoming;

            if (!this.isAuthorized) {
                this.currentTheme = incoming === 'default' ? null : newTheme;
                this.logger.warn('Authorization required: skipping theme update');
                return;
            }

            if (incoming === 'default' && prev && prev !== 'default') {
                this.cssContent = {};
                this.styleKeys = {};
                this.scriptContent = {};
                this.scriptMetadata = {};
                this.scriptKeys = {};
                this.currentTheme = null;
                this.safeReload('theme switched to default');
                return;
            }

            if (prev === incoming && this.currentTheme?.css === newTheme.css && this.currentTheme?.script === newTheme.script) {
                return;
            }

            if (themeChanged && prev && prev !== 'default') {
                const previousThemeName = this.currentTheme?.name || prev;
                const previousCssKey = `css-${sanitizeId(previousThemeName)}`;
                const previousScriptKey = `theme-script-${sanitizeId(previousThemeName)}`;
                delete this.cssContent[previousCssKey];
                delete this.styleKeys[previousCssKey];
                delete this.scriptContent[previousScriptKey];
                delete this.scriptMetadata[previousScriptKey];
                delete this.scriptKeys[previousScriptKey];
            }

            this.currentTheme = newTheme;
            await this.handleTheme(newTheme, themeChanged);
        });

        this.socket.on('GET_TRACK_INFO', async () => {
            await this.handleGetTrackInfo();
        });

        this.socket.on('PULSESYNC_API_CALL', (payload) => {
            this.handlePulseSyncApi(payload);
        });

        this.socket.on('ADDON_SETTINGS_ACTION', async (payload, acknowledge) => {
            if (typeof acknowledge !== 'function') return;
            let ok = false;
            try {
                ok = await this.runAddonSettingsAction(payload?.addonId, payload?.actionId);
            } catch (error) {
                this.logger.warn('Addon settings action could not be dispatched', error);
            }
            acknowledge(ok);
        });

        this.socket.on('ADDON_SETTINGS_SNAPSHOT', (payload) => {
            const settings = payload?.settings && typeof payload.settings === 'object' && !Array.isArray(payload.settings) ? payload.settings : {};
            this._addonSettingsSnapshot = this.cloneAddonSettingsValue(settings);
            this.window.webContents.send(Events.PULSESYNC_SETTINGS, {
                type: 'snapshot',
                settings,
            });
        });

        this.socket.on('ADDON_SETTINGS_UPDATE', (payload) => {
            if (!payload?.addon || typeof payload.addon !== 'string') {
                this.logger.warn('ADDON_SETTINGS_UPDATE: missing addon id');
                return;
            }

            const settings = payload.settings && typeof payload.settings === 'object' && !Array.isArray(payload.settings) ? payload.settings : {};
            this._addonSettingsSnapshot = {
                ...this._addonSettingsSnapshot,
                [payload.addon]: this.cloneAddonSettingsValue(settings),
            };
            this.window.webContents.send(Events.PULSESYNC_SETTINGS, {
                type: 'update',
                addon: payload.addon,
                settings,
            });
        });
    }

    safeReload(reason = 'unknown') {
        this.logger.info(`safeReload: ${reason}`);
        if (this.socket?.connected) {
            this.socket.emit('UPDATE_DATA', { type: 'refresh' });
        } else {
            this.logger.warn('safeReload: socket not connected, skipping UPDATE_DATA emit');
        }
        const wasLoaded = this.appLoaded;
        const wasReloading = this.isReloading;
        this.appLoaded = false;
        this.isReloading = true;
        try {
            this.webContents.reloadIgnoringCache();
        } catch (error) {
            this.appLoaded = wasLoaded;
            this.isReloading = wasReloading;
            throw error;
        }
        this.styleKeys = {};
        this.scriptKeys = {};
    }

    async handleExtensions(addons) {
        this.logger.info(process.argv);

        this.sourceExtensions = Array.isArray(addons) ? addons : [];

        if (!this.isAuthorized) {
            this.logger.warn('Authorization required: skipping addon injection');
            return;
        }
        const revision = this.authorizationRevision;

        const merged = mergeWithSystem(this.sourceExtensions);

        const unique = [];
        const seen = new Set();
        for (const ext of merged) {
            const id = sanitizeId(ext.addon || ext.name);
            if (!seen.has(id)) {
                seen.add(id);
                unique.push(ext);
            }
        }

        const filtered = unique;

        const prevMap = mapExtensionsById(this.prevExtensions);
        const nextMap = mapExtensionsById(filtered);
        let requiresReload = false;

        if (this.prevExtensions.length > 0) {
            for (const [id, prevExt] of prevMap) {
                const nextExt = nextMap.get(id);
                const prevHasScript = hasAddonScript(prevExt);
                const nextHasScript = hasAddonScript(nextExt);

                if (!nextExt) {
                    if (prevHasScript) {
                        requiresReload = true;
                        break;
                    }
                    continue;
                }

                if (prevHasScript !== nextHasScript) {
                    requiresReload = true;
                    break;
                }

                if (prevHasScript && String(prevExt.script) !== String(nextExt.script)) {
                    requiresReload = true;
                    break;
                }
            }

            if (!requiresReload) {
                for (const [id, nextExt] of nextMap) {
                    if (!prevMap.has(id) && hasAddonScript(nextExt)) {
                        requiresReload = true;
                        break;
                    }
                }
            }

            for (const [id] of prevMap) {
                if (nextMap.has(id)) continue;

                const cssKey = `css-${id}`;
                if (this.cssContent[cssKey]) {
                    delete this.cssContent[cssKey];
                    delete this.styleKeys[cssKey];
                }
            }
        }

        this.prevExtensions = filtered;

        for (const ext of filtered) {
            const base = sanitizeId(ext.addon || ext.name);

            await this.handleCss({ css: ext.css || '', name: base }, false);
            if (!this.isAuthorized || revision !== this.authorizationRevision) return;
        }

        for (const key of Object.keys(this.scriptContent)) {
            if (!key.startsWith('ext-script-')) continue;
            delete this.scriptContent[key];
            delete this.scriptMetadata[key];
            delete this.scriptKeys[key];
        }

        for (const ext of filtered) {
            const base = sanitizeId(ext.addon || ext.name);
            if (hasAddonScript(ext)) {
                const key = `ext-script-${base}`;
                this.logger.info(`Applying script: ${ext.name}${isSystemId(base) ? ' (system)' : ''}`);
                this.scriptContent[key] = String(ext.script);
                this.scriptMetadata[key] = {
                    name: ext.name || ext.addon || base,
                    directoryName: ext.directoryName || ext.addon || '',
                    kind: 'addon',
                    isSystem: isSystemId(base),
                };
                this.scriptKeys[key] = true;
            }
        }

        if (requiresReload) return this.safeReload('extension script set changed');
        this.publishLegacyAssets();
    }

    getEnabledAddons() {
        const scripts = [];

        for (const ext of Array.isArray(this.prevExtensions) ? this.prevExtensions : []) {
            const base = sanitizeId(ext.addon || ext.name);
            const cssKey = `css-${base}`;
            const scriptKey = `ext-script-${base}`;

            scripts.push({
                id: base,
                name: ext.name || ext.addon || base,
                cssApplied: !!this.styleKeys[cssKey] && !this.isLegacyScriptQuarantined(scriptKey),
                scriptApplied: !!this.scriptKeys[scriptKey] && !this.isLegacyScriptQuarantined(scriptKey),
                cssKey,
                scriptKey,
                isSystem: isSystemId(base),
            });
        }

        const theme = [];
        if (this.currentTheme && this.currentTheme.name) {
            const tName = this.currentTheme.name.replace(/\s+/g, '').toLowerCase();
            const cssKey = `css-${sanitizeId(tName)}`;
            const scriptKey = `theme-script-${sanitizeId(tName)}`;
            theme.push({
                name: tName,
                cssApplied: !!this.styleKeys[cssKey] && !this.isLegacyScriptQuarantined(scriptKey),
                scriptApplied: !!this.scriptKeys[scriptKey] && !this.isLegacyScriptQuarantined(scriptKey),
                cssKey,
                scriptKey,
            });
        }

        return { scripts, theme };
    }

    async runAddonSettingsAction(addonId, actionId) {
        if (!this.isAuthorized || !this.appLoaded || this.isReloading || this.webContents.isDestroyed()) return false;
        if (typeof actionId !== 'string' || !/^[a-zA-Z0-9_-]{1,128}$/.test(actionId)) return false;
        if (this._addonSettingsActions.size >= 32) return false;

        const addon = resolveCanonicalAddon(this.getWebHostAddonsSnapshot(), addonId);
        if ([...this._addonSettingsActions.values()].some((pending) => pending.addonId === addon.id)) return false;
        const requestId = crypto.randomUUID();

        return new Promise((resolve) => {
            const timer = setTimeout(() => this.completeAddonSettingsAction(requestId, false), 15_000);
            this._addonSettingsActions.set(requestId, { addonId: addon.id, resolve, timer });
            try {
                this.webContents.send(Events.PULSESYNC_ADDON_SETTINGS_ACTION, { requestId, addonId: addon.id, actionId });
            } catch {
                this.completeAddonSettingsAction(requestId, false);
            }
        });
    }

    completeAddonSettingsAction(requestId, ok) {
        const pending = this._addonSettingsActions.get(requestId);
        if (!pending) return;
        this._addonSettingsActions.delete(requestId);
        clearTimeout(pending.timer);
        pending.resolve(ok === true && this.isAuthorized && this.socket?.connected === true);
    }

    async getAddonSecret(addonId, key) {
        if (!this.isAuthorized || !this.socket?.connected) throw new Error('PulseSync desktop client is unavailable');
        if (typeof key !== 'string' || !/^[a-zA-Z0-9_.-]{1,128}$/.test(key)) throw new TypeError('Invalid addon secret');
        const result = await this.socket
            .timeout(5000)
            .emitWithAck('ADDON_SETTINGS_SECRET_GET', { addonId, key })
            .catch(() => {
                throw new Error('PulseSync desktop client did not acknowledge the secret request');
            });
        if (result?.ok !== true || (result.value !== null && (typeof result.value !== 'string' || result.value.length > 8192))) {
            throw new Error('Could not read addon secret');
        }
        return result.value;
    }

    async setAddonSetting(addonId, key, value) {
        if (!this.isAuthorized || !this.socket?.connected) throw new Error('PulseSync desktop client is unavailable');
        if (
            typeof key !== 'string' ||
            !key ||
            key.length > 128 ||
            !['boolean', 'number', 'string'].includes(typeof value) ||
            (typeof value === 'number' && !Number.isFinite(value)) ||
            (typeof value === 'string' && value.length > 8192)
        ) {
            throw new TypeError('Invalid addon setting');
        }

        const result = await this.socket
            .timeout(5000)
            .emitWithAck('ADDON_SETTINGS_SET', { addonId, key, value })
            .catch(() => {
                throw new Error('PulseSync desktop client did not acknowledge the settings write');
            });
        if (result?.ok !== true) throw new Error(result?.error || 'Could not save addon setting');
        return true;
    }

    getAddonSettingsSnapshot() {
        return this.cloneAddonSettingsValue(this._addonSettingsSnapshot);
    }

    getLegacyAssetsSnapshot() {
        if (!this.isAuthorized) {
            return { runtime: 'legacy', revision: this._legacyAssetsRevision, styles: [], scripts: [] };
        }

        const quarantinedStyleIds = new Set();
        const scripts = [];
        let recoveryChanged = false;

        for (const [id, code] of Object.entries(this.scriptContent)) {
            const asset = this.getCurrentLegacyScriptAsset(id);
            if (!asset) continue;
            const quarantine = this._addonRecoveryState.legacy.quarantine[id];
            if (quarantine?.fingerprint === asset.fingerprint && !this._addonRecoveryRetries.has(`legacy:${id}`)) {
                const styleId = legacyStyleIdForScriptId(id);
                if (styleId) quarantinedStyleIds.add(styleId);
                continue;
            }
            if (quarantine && quarantine.fingerprint !== asset.fingerprint) {
                delete this._addonRecoveryState.legacy.quarantine[id];
                recoveryChanged = true;
            }
            scripts.push({ ...asset, code, timerReceivers: this.scriptMetadata[id]?.timerReceivers });
        }

        if (recoveryChanged) this.persistAddonRecoveryState();

        return {
            runtime: 'legacy',
            revision: this._legacyAssetsRevision,
            styles: Object.entries(this.cssContent)
                .filter(([id]) => !quarantinedStyleIds.has(id))
                .map(([id, css]) => ({ id, css })),
            scripts,
        };
    }

    async requestModModuleLifecycle(operation, body) {
        const tokenData = store_js_1.get(store_js_2.StoreKeys.USER_VALIDATION_TOKEN);
        if (!this.userValidationTokenValidated || !tokenData?.token || tokenData.expiresAt <= Date.now()) return null;
        const revision = this.userValidationRevision;
        const response = await fetch(new URL(operation, MOD_MODULE_LIFECYCLE_URL), {
            method: 'POST',
            headers: { Authorization: `Bearer ${tokenData.token}`, 'Content-Type': 'application/json' },
            body: JSON.stringify(body),
            redirect: 'error',
            signal: AbortSignal.timeout(5000),
        });
        const data = response.ok ? await response.json() : null;
        if (revision !== this.userValidationRevision) return undefined;
        if ([401, 403, 404].includes(response.status)) return null;
        if (!response.ok || (operation === 'status' && !Array.isArray(data?.invalidatedActivationIds))) {
            throw new Error(`PulseSync module ${operation} failed (HTTP ${response.status})`);
        }
        return data;
    }

    async requestAddonModule(payload) {
        if (!this.isAuthorized || !this.socket?.connected) throw new Error('PulseSync modules: access-denied');
        let transportToken;
        try {
            transportToken = moduleTransportFs.readFileSync(moduleTransportPath.join(electronApp.getPath('appData'), 'PulseSync', 'addon-module-transport.key'), 'utf8');
        } catch {
            throw new Error('PulseSync modules: unsupported-host');
        }
        if (!/^[a-f0-9]{64}$/.test(transportToken)) throw new Error('PulseSync modules: access-denied');
        const socket = this.socket;
        const socketId = socket.id;
        const isCurrentConnection = () => this.socket === socket && socket.connected && socket.id === socketId;
        const deadline = Date.now() + 20000;
        // The resolver and loader handle their own failures while this connection is current.
        const canHandleFailure = payload.operation === 'resolve' || payload.operation === 'load' || payload.operation === 'load-local';
        const keepActivation = () => canHandleFailure && this.isAuthorized && isCurrentConnection();
        const response = await socket
            .timeout(Math.max(1, deadline - Date.now()))
            .emitWithAck('ADDON_MODULE_REQUEST', { ...payload, transportToken, deadline })
            .catch(() => {
                if (keepActivation()) {
                    throw new Error('PulseSync modules: unavailable');
                }
                if (payload.operation !== 'dispose' && (!payload.modManaged || isCurrentConnection())) this.emit('module-revoked', payload.activationId);
                if (payload.operation !== 'dispose' && isCurrentConnection()) {
                    void socket
                        .timeout(20000)
                        .emitWithAck('ADDON_MODULE_REQUEST', { operation: 'dispose', activationId: payload.activationId, transportToken, deadline: Date.now() + 20000 })
                        .catch(() => {});
                }
                throw new Error('PulseSync modules: unavailable');
            });
        if (!this.isAuthorized || !isCurrentConnection() || Date.now() >= deadline) {
            if (keepActivation()) throw new Error('PulseSync modules: unavailable');
            if (payload.operation !== 'dispose' && (!payload.modManaged || isCurrentConnection())) {
                this.emit('module-revoked', payload.activationId);
                void this.requestAddonModule({ operation: 'dispose', activationId: payload.activationId }).catch(() => {});
            }
            throw new Error('PulseSync modules: aborted');
        }
        if (!response?.ok) throw new Error(`PulseSync modules: ${response?.error || 'unavailable'}`);
        return response.value;
    }

    getWebHostAddonsSnapshot() {
        if (!this.isAuthorized) return { runtime: 'isolated', hash: '', addons: [] };
        const source = this._webHostAddonsSnapshot;
        const quarantine = this._addonRecoveryState.webHost.quarantine;
        const quarantineKey = JSON.stringify([quarantine, [...this._addonRecoveryRetries]]);
        let cached = this._webHostAddonsSnapshotCache;

        if (!cached || cached.source !== source || cached.quarantineKey !== quarantineKey) {
            const addons = [];
            let recoveryChanged = false;
            let filtered = false;

            for (const addon of Array.isArray(source?.addons) ? source.addons : []) {
                const fingerprint = this.getWebHostAssetFingerprint(addon);
                const entry = quarantine[addon.id];
                if (addon.type === 'web-addon' && entry?.fingerprint === fingerprint && !this._addonRecoveryRetries.has(`webhost:${addon.id}`)) {
                    filtered = true;
                    continue;
                }
                if (entry && entry.fingerprint !== fingerprint) {
                    delete quarantine[addon.id];
                    recoveryChanged = true;
                }
                addons.push(Object.freeze({ ...addon, ...(addon.type === 'web-addon' ? { fingerprint } : {}) }));
            }

            if (recoveryChanged) this.persistAddonRecoveryState();
            cached = {
                source,
                quarantineKey: recoveryChanged ? JSON.stringify([quarantine, [...this._addonRecoveryRetries]]) : quarantineKey,
                addons,
                hash: filtered ? hashRecoveryAsset({ runtime: 'isolated', addons }) : source.hash,
            };
            this._webHostAddonsSnapshotCache = cached;
        }

        return {
            runtime: 'isolated',
            hash: cached.hash,
            addons: [...cached.addons],
            clientCapabilities: source.clientCapabilities ?? [],
            ...(Array.isArray(source.allowedUrls) ? { allowedUrls: [...source.allowedUrls] } : {}),
        };
    }

    publishLegacyAssets({ force = false } = {}) {
        const currentSnapshot = this.getLegacyAssetsSnapshot();
        const fingerprint = JSON.stringify({
            styles: [...currentSnapshot.styles].sort((left, right) => left.id.localeCompare(right.id)),
            scripts: [...currentSnapshot.scripts].sort((left, right) => left.id.localeCompare(right.id)),
        });
        if (!force && fingerprint === this._legacyAssetsFingerprint) return currentSnapshot;

        this._legacyAssetsFingerprint = fingerprint;
        this._legacyAssetsRevision += 1;
        const snapshot = { ...currentSnapshot, revision: this._legacyAssetsRevision };
        this.publishAddonRecoverySnapshot();
        if (!this.webContents || this.webContents.isDestroyed()) return snapshot;
        this.webContents.send(Events.PULSESYNC_LEGACY_ASSETS, snapshot);
        return snapshot;
    }

    async handleCss({ css, name }, publish = true) {
        const key = `css-${sanitizeId(name)}`;
        const old = this.cssContent[key] || '';
        if (!css?.trim() || css.trim() === '{}') {
            if (old) {
                delete this.cssContent[key];
                delete this.styleKeys[key];
                if (publish) this.publishLegacyAssets();
                return true;
            }
            return false;
        }
        if (!this.styleKeys[key] || this.isReloading || css !== old) {
            this.cssContent[key] = css;
            this.styleKeys[key] = true;
            if (publish) this.publishLegacyAssets();
            return true;
        }
        return false;
    }

    async handleTheme({ css = '', name = 'theme', script = '', directoryName = '' }, themeChanged = false) {
        this.logger.info(process.argv);

        if (!this.isAuthorized) {
            this.logger.warn('Authorization required: skipping theme injection');
            return;
        }
        const revision = this.authorizationRevision;

        this.logger.info(`Applying theme: ${name}`);
        await this.handleCss({ css, name }, false);
        if (!this.isAuthorized || revision !== this.authorizationRevision) return;

        const keyScript = `theme-script-${sanitizeId(name)}`;
        const oldScript = this.scriptContent[keyScript] || '';
        let scriptChanged = false;

        if (!script.trim()) {
            if (oldScript) {
                delete this.scriptContent[keyScript];
                delete this.scriptMetadata[keyScript];
                delete this.scriptKeys[keyScript];
                this.safeReload(`theme script removed: ${name}`);
                return;
            }
        } else if (!this.scriptKeys[keyScript] || script !== oldScript) {
            this.scriptContent[keyScript] = script;
            this.scriptMetadata[keyScript] = {
                timerReceivers: findThemeTimerReceivers(script),
                name,
                directoryName,
                kind: 'theme',
                isSystem: false,
            };
            this.scriptKeys[keyScript] = true;
            scriptChanged = true;
        }

        if (!this.isReloading && name.toLowerCase() !== 'default' && (themeChanged || scriptChanged) && !this.hasReloadedOnTheme) {
            this.hasReloadedOnTheme = true;
            this.safeReload(`theme changed: ${name}`);
            return;
        }

        this.publishLegacyAssets();
    }

    async handleGetTrackInfo() {
        if (!this._lastPlayerState?.track || this._lastPlayerState.track.durationMs === 0) {
            this.logger.warn('handleGetTrackInfo: invalid or empty track');
            return;
        }
        if (this.socket?.connected) {
            this.logger.info('handleGetTrackInfo: sending current track info');
            this.window.webContents.send(Events.GET_CURRENT_TRACK);
        } else {
            this.logger.warn('handleGetTrackInfo: socket not connected');
        }
    }

    updatePlayerState(state) {
        if (!state?.track?.durationMs || !state.progress?.duration) {
            this.logger.warn('updatePlayerState: invalid state');
            return;
        }
        if (state?.track.sourceType !== 'undefined') {
            state.track.sourceType = '';
        }
        this._lastPlayerState = state;
        if (this.socket?.connected) {
            this.socket.emit('UPDATE_DATA', state);
        } else {
            this.logger.warn('updatePlayerState: socket not connected');
        }
    }

    updateTrackInfo(state) {
        if (this.socket?.connected) {
            this.socket.emit('SEND_TRACK', { data: state });
        } else {
            this.logger.warn('updateTrackInfo: socket not connected');
        }
    }

    updateDownloadInfo(downloadInfo) {
        if (!this._lastPlayerState?.track) {
            this.logger.warn('updateDownloadInfo: no track available');
            return;
        }
        if (this.socket?.connected) {
            this.socket.emit('UPDATE_DATA', {
                ...this._lastPlayerState,
                downloadInfo,
                url: downloadInfo.downloadURL || null,
            });
        } else {
            this.logger.warn('updateDownloadInfo: socket not connected');
        }
    }

    handlePulseSyncApi(payload) {
        if (!this.isAuthorized) {
            this.logger.warn('Authorization required: ignoring PulseSync API call');
            return;
        }
        if (!payload?.action) {
            this.logger.warn('handlePulseSyncApi: missing action');
            return;
        }
        this.window.webContents.send(Events.PULSESYNC_API, payload);
    }

    sendReadyEvent() {
        if (this.socket?.connected) {
            this.socket.emit('READY', {
                addonStateHashVersion: 1,
                addonStateHash: hashAddonState(this.currentTheme, this.sourceExtensions),
                webHostAddonProtocolVersion: 2,
                addonSettingsActionsVersion: 1,
                userValidationProtocolVersion: 1,
                addonRecoveryProtocolVersion: 1,
            });
            this.publishAddonRecoverySnapshot();
            if (this.legacyPremiumTimer) clearTimeout(this.legacyPremiumTimer);
            this.legacyPremiumTimer = setTimeout(() => {
                this.legacyPremiumTimer = null;
                if (this.clientAuthorizationKnown || this.userValidationRequired || !this.socket?.connected) return;
                void this.validatePremium();
                this.socket.emit('IS_PREMIUM_USER');
            }, 1000);
            this.readySent = true;
        } else {
            this.logger.warn('sendReadyEvent: socket not connected, skipping');
        }
    }

    async validatePremium(token, source = 'validatePremium') {
        if (this.userValidationRequired || this.userValidationTokenValidated) return;
        if (this.legacyValidationTimer) {
            clearTimeout(this.legacyValidationTimer);
            this.legacyValidationTimer = null;
        }
        const revision = ++this.userValidationRevision;
        const checkToken = token ?? store_js_1.get(store_js_2.StoreKeys.PREMIUM_CHECK_TOKEN)?.token;
        if (!checkToken) {
            this.logger.warn('validatePremium: no token available');
            await this.updatePremiumState(false, 'validatePremium_missing');
            return;
        }
        try {
            const res = await fetch('https://ru-node-1.pulsesync.dev/user/subscription/validate', {
                method: 'GET',
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${checkToken}`,
                },
                signal: AbortSignal.timeout(5000),
            });
            const data = res.ok ? await res.json() : null;
            if (this.userValidationRequired || revision !== this.userValidationRevision) return;
            const expiresAt = Number(data?.expiresAt);
            if (data?.ok === true && Number.isFinite(expiresAt) && expiresAt > Date.now()) {
                this.legacyValidationTimer = setTimeout(
                    () => {
                        this.legacyValidationTimer = null;
                        if (this.userValidationRequired || revision !== this.userValidationRevision) return;
                        if (Date.now() >= expiresAt) {
                            void this.updatePremiumState(false, 'PREMIUM_CHECK_TOKEN_EXPIRED');
                        } else {
                            void this.validatePremium(checkToken, 'PREMIUM_CHECK_TOKEN_REFRESH');
                        }
                    },
                    Math.min(USER_VALIDATION_REFRESH_INTERVAL_MS, expiresAt - Date.now()),
                );
                this.legacyValidationTimer.unref();
                await this.updatePremiumState(data.isPremium === true, source, data.subscription);
            } else {
                this.logger.warn(`${source}: validation failed (HTTP ${res.status})`);
                await this.updatePremiumState(false, `${source}_failed`);
            }
        } catch (e) {
            if (this.userValidationRequired || revision !== this.userValidationRevision) return;
            this.logger.warn(`${source}: error during validation (${e.message})`);
            await this.updatePremiumState(false, `${source}_error`);
        }
    }

    get isConnected() {
        return this.socket?.connected || false;
    }

    get isPremiumUser() {
        this.expireSubscription();
        return this.isPremium;
    }
}

function getPulseSyncManager(window) {
    const root = globalThis;
    if (!singletonInstance && root[PULSE_SYNC_MANAGER_KEY]) {
        singletonInstance = root[PULSE_SYNC_MANAGER_KEY];
    }

    if (!window) return singletonInstance;

    if (!singletonInstance) {
        singletonInstance = new PulseSyncManager(window);
        root[PULSE_SYNC_MANAGER_KEY] = singletonInstance;
    } else {
        singletonInstance.window = window;
        singletonInstance.webContents = window.webContents;
    }
    return singletonInstance;
}

module.exports = { getPulseSyncManager };
