'use strict';

const crypto = require('node:crypto');
const { AddonModuleExecutionStore, MODULE_IPC, moduleError } = require('./addonModuleExecution.js');
const { verifyModuleToken, assertAddonBinding, sha256 } = require('./addonModuleTrust.js');
const { resolveCanonicalAddon, validateCanonicalAddonCode } = require('./isolatedAddonExecution.js');

const MODULE_STATUS_INTERVAL_MS = 30_000;
const localFingerprint = (addon) => sha256(JSON.stringify([addon.id, addon.catalogAddonId, addon.code, addon.securityManifest, addon.localModules]));

class AddonModuleHost {
    constructor(allocateWorld, { trustedKeys } = {}) {
        this.store = new AddonModuleExecutionStore({ allocateWorld });
        this.pending = new Map();
        this.worldDisposals = new Map();
        this.manager = null;
        this.webContents = null;
        this.statusTimer = null;
        this.checkingStatus = false;
        this.verifyToken = (token, type) => verifyModuleToken(token, type, trustedKeys);
    }

    attach(manager, webContents) {
        this.invalidateAll();
        this.detach?.();
        this.manager = manager;
        this.webContents = webContents;
        const senderId = webContents.id;
        const reconcile = () => this.reconcile();
        const invalidate = () => this.invalidateAll();
        const disconnected = (_reason, interrupted = new Set()) => {
            for (const pending of this.pending.values()) {
                interrupted.add(pending.addon.id);
                this.cancelPending(pending);
            }
            for (const activation of this.store.active.values()) {
                if (!activation.modManagedSessionKey && !activation.development) {
                    interrupted.add(activation.runtimeId);
                    this.invalidate(activation);
                }
            }
        };
        const revoked = (activationId) => {
            for (const pending of this.pending.values()) {
                if (pending.activationId === activationId) this.cancelPending(pending);
            }
            for (const activation of this.store.active.values()) {
                if (activation.activationId === activationId) this.invalidate(activation);
            }
        };
        const navigation = (_event, _url, inPlace, isMainFrame) => {
            if (isMainFrame && !inPlace) this.invalidateAll();
        };
        const reset = () => {
            this.store.resetDocument(senderId);
            for (const [worldId, disposal] of this.worldDisposals) {
                if (disposal.senderId === senderId) this.worldDisposals.delete(worldId);
            }
        };
        const destroyed = () => {
            this.invalidateAll();
            reset();
            detach();
        };
        const detach = () => {
            manager.off('module-context-changed', reconcile);
            manager.off('disconnected', disconnected);
            manager.off('module-revoked', revoked);
            webContents.off('did-start-navigation', navigation);
            webContents.off('did-navigate', reset);
            webContents.off('render-process-gone', invalidate);
            webContents.off('destroyed', destroyed);
        };
        manager.on('module-context-changed', reconcile);
        manager.on('disconnected', disconnected);
        manager.on('module-revoked', revoked);
        webContents.on('did-start-navigation', navigation);
        webContents.on('did-navigate', reset);
        webContents.on('render-process-gone', invalidate);
        webContents.once('destroyed', destroyed);
        this.detach = detach;
    }

    invalidate(activation) {
        if (this.store.capabilities.get(activation.capability) !== activation) return;
        this.store.invalidate(activation);
        if (activation.modManagedSessionKey) {
            void this.manager?.requestModModuleLifecycle('dispose', { activationId: activation.activationId }).catch(() => {});
        } else if (!activation.development) {
            void this.manager?.requestAddonModule({ operation: 'dispose', activationId: activation.activationId }).catch(() => {});
        }
        if (this.webContents && !this.webContents.isDestroyed() && !this.worldDisposals.has(activation.worldId)) {
            const worldId = activation.worldId;
            const webContents = this.webContents;
            const disposal = Promise.resolve().then(() =>
                webContents.executeJavaScriptInIsolatedWorld(worldId, [{ code: 'globalThis.__PULSESYNC_ISOLATED_DISPOSE__?.(); null;' }]),
            );
            this.worldDisposals.set(worldId, { senderId: activation.senderId, promise: disposal });
            void disposal.then(
                () => {
                    if (this.worldDisposals.get(worldId)?.promise === disposal) this.worldDisposals.delete(worldId);
                },
                () => {},
            );
        }
    }

    async waitForWorldDisposal(activation) {
        try {
            await this.worldDisposals.get(activation.worldId)?.promise;
        } catch {
            throw moduleError('reload-required');
        }
        this.assertCurrent(activation);
    }

    invalidateAll() {
        clearTimeout(this.statusTimer);
        this.statusTimer = null;
        for (const pending of this.pending.values()) this.cancelPending(pending);
        for (const activation of this.store.active.values()) this.invalidate(activation);
    }

    scheduleManagedStatusCheck() {
        if (this.statusTimer || this.checkingStatus || ![...this.store.active.values()].some((activation) => activation.modManagedSessionKey)) return;
        this.statusTimer = setTimeout(() => {
            this.statusTimer = null;
            void this.checkManagedStatus();
        }, MODULE_STATUS_INTERVAL_MS);
        this.statusTimer.unref();
    }

    async checkManagedStatus() {
        const manager = this.manager;
        const managed = [...this.store.active.values()].filter((activation) => activation.modManagedSessionKey);
        if (!managed.length) return;
        this.checkingStatus = true;
        try {
            const result = await manager.requestModModuleLifecycle('status', { activationIds: managed.map((activation) => activation.activationId) });
            if (manager !== this.manager || result === undefined) return;
            const invalidated = new Set(result?.invalidatedActivationIds);
            for (const activation of managed) {
                if ((!result || invalidated.has(activation.activationId)) && this.store.capabilities.get(activation.capability) === activation) {
                    this.invalidate(activation);
                }
            }
        } catch {
            // A temporary connection failure does not revoke a running module.
        } finally {
            this.checkingStatus = false;
            this.scheduleManagedStatusCheck();
        }
    }

    cancelPending(pending) {
        if (pending.cancelled) return;
        pending.cancelled = true;
        void pending.manager.requestAddonModule({ operation: 'dispose', activationId: pending.activationId }).catch(() => {});
    }

    current(runtimeId) {
        return resolveCanonicalAddon(this.manager.getWebHostAddonsSnapshot(), runtimeId);
    }

    reconcile() {
        for (const pending of this.pending.values()) {
            try {
                if (localFingerprint(this.current(pending.addon.id)) !== pending.fingerprint) this.cancelPending(pending);
            } catch {
                this.cancelPending(pending);
            }
        }
        for (const activation of this.store.active.values()) {
            try {
                this.assertCurrent(activation);
            } catch {
                this.invalidate(activation);
            }
        }
    }

    prepare(addon, senderId) {
        const key = `${senderId}:${addon.id}`;
        const fingerprint = localFingerprint(addon);
        const existing = this.pending.get(key);
        if (existing) this.cancelPending(existing);
        const pending = { addon, fingerprint, activationId: crypto.randomUUID(), manager: this.manager, cancelled: false };
        this.pending.set(key, pending);
        pending.promise = Promise.resolve()
            .then(() => this.prepareActivation(addon, senderId, pending))
            .finally(() => {
                if (this.pending.get(key) === pending) this.pending.delete(key);
            });
        return pending.promise;
    }

    async prepareActivation(addon, senderId, pending) {
        const { activationId, manager } = pending;
        const assertPending = () => {
            if (pending.cancelled || manager !== this.manager || localFingerprint(this.current(addon.id)) !== pending.fingerprint) throw moduleError('aborted');
        };
        const invalidatePrevious = () => {
            const previous = this.store.active.get(`${senderId}:${addon.id}`);
            if (previous) this.invalidate(previous);
        };
        assertPending();
        if (addon.localModules) {
            const binding = localFingerprint(addon);
            if (localFingerprint(this.current(addon.id)) !== binding) throw moduleError('aborted');
            invalidatePrevious();
            const activation = this.store.activate({
                senderId,
                runtimeId: addon.id,
                binding,
                worldScope: binding,
                descriptors: addon.localModules,
                activationId,
                development: true,
            });
            return { activation, init: { descriptors: activation.descriptors, errors: {}, development: true } };
        }
        let modManagedSessionKey;
        const unavailable = (errors) => {
            invalidatePrevious();
            return { init: { descriptors: {}, errors } };
        };
        const dispose = () =>
            modManagedSessionKey
                ? manager.requestModModuleLifecycle('dispose', { activationId }).catch(() => {})
                : manager.requestAddonModule({ operation: 'dispose', activationId }).catch(() => {});
        try {
            let response;
            try {
                response = await manager.requestAddonModule({ operation: 'resolve', addonId: addon.id, activationId, modManaged: true });
            } catch (error) {
                assertPending();
                const reason = /^PulseSync modules: (unavailable|unsupported-host|access-denied|aborted)$/.exec(error?.message ?? '')?.[1];
                if (!reason) throw error;
                void dispose();
                return unavailable(Object.fromEntries(Object.keys(addon.securityManifest.modules).map((alias) => [alias, reason])));
            }
            if (typeof response.modManagedSessionKey === 'string' && /^[a-f0-9]{64}$/.test(response.modManagedSessionKey)) {
                modManagedSessionKey = response.modManagedSessionKey;
            }
            assertPending();
            const binding = this.verifyToken(response.releaseBinding, 'ps-addon-release-binding+jwt');
            assertAddonBinding(addon, binding);
            assertAddonBinding(this.current(addon.id), binding);
            const resolution = this.verifyToken(response.resolution, 'ps-addon-module-resolution+jwt');
            assertAddonBinding(addon, resolution.binding);
            if (
                resolution.activationId !== activationId ||
                resolution.binding.releaseId !== binding.releaseId ||
                typeof binding.sub !== 'string' ||
                !binding.sub ||
                resolution.sub !== binding.sub
            )
                throw moduleError('integrity-mismatch');
            for (const [alias, ref] of Object.entries(addon.securityManifest.modules)) {
                const descriptor = resolution.descriptors?.[alias];
                if (descriptor && (descriptor.moduleId !== ref.moduleId || descriptor.apiMajor !== ref.apiMajor || (ref.version && descriptor.version !== ref.version)))
                    throw moduleError('incompatible-api');
            }
            if (Object.keys(resolution.descriptors).some((alias) => !Object.hasOwn(addon.securityManifest.modules, alias))) throw moduleError('undeclared-module');
            const errors = Object.fromEntries(
                Object.keys(addon.securityManifest.modules)
                    .filter((alias) => !resolution.descriptors[alias])
                    .map((alias) => [alias, resolution.errors?.[alias] || 'unavailable']),
            );
            if (!Object.keys(resolution.descriptors).length) {
                void dispose();
                return unavailable(errors);
            }

            invalidatePrevious();
            const activation = this.store.activate({
                senderId,
                runtimeId: addon.id,
                binding: response.releaseBinding,
                worldScope: sha256(JSON.stringify([pending.fingerprint, binding.releaseId, binding.sub])),
                descriptors: resolution.descriptors,
                activationId,
                modManagedSessionKey,
            });
            this.scheduleManagedStatusCheck();
            return {
                activation,
                init: {
                    descriptors: activation.descriptors,
                    errors,
                },
            };
        } catch (error) {
            void dispose();
            throw error;
        }
    }

    assertCurrent(activation) {
        this.store.assertActive(activation);
        const addon = this.current(activation.runtimeId);
        if (activation.development) {
            if (!addon.localModules || localFingerprint(addon) !== activation.binding) throw moduleError('aborted');
            return;
        }
        const bindingParts = activation.binding.split('.');
        const binding = JSON.parse(Buffer.from(bindingParts[1], 'base64url').toString('utf8'));
        assertAddonBinding(addon, binding);
    }

    register(ipcMain) {
        const assertSender = (event) => {
            if (event.sender !== this.webContents || event.senderFrame !== event.sender.mainFrame) throw moduleError('access-denied');
        };
        ipcMain.handle(MODULE_IPC.dispose, (event, payload) => {
            assertSender(event);
            const activation = this.store.capabilities.get(payload?.capability);
            if (!activation || activation.senderId !== event.sender.id || activation.worldId !== payload?.worldId) return false;
            this.invalidate(activation);
            return true;
        });
        ipcMain.handle(MODULE_IPC.request, async (event, payload) => {
            assertSender(event);
            const { activation, descriptor } = this.store.resolve(event.sender.id, payload?.worldId, payload?.capability, payload?.alias);
            this.assertCurrent(activation);
            if (payload?.operation !== 'load') throw moduleError('access-denied');
            let bytes;
            if (activation.development) {
                const response = await this.manager.requestAddonModule({
                    operation: 'load-local',
                    addonId: activation.runtimeId,
                    activationId: activation.activationId,
                    alias: payload.alias,
                    sha256: descriptor.sha256,
                });
                if (typeof response.bytes !== 'string' || response.bytes.length > Math.ceil(descriptor.size / 3) * 4) throw moduleError('integrity-mismatch');
                bytes = Buffer.from(response.bytes, 'base64');
                this.assertCurrent(activation);
            } else {
                if (!(payload.bytes instanceof Uint8Array)) throw moduleError('integrity-mismatch');
                bytes = Buffer.from(payload.bytes);
            }
            if (bytes.byteLength !== descriptor.size) throw moduleError('integrity-mismatch');
            if (sha256(bytes) !== descriptor.sha256) throw moduleError('integrity-mismatch');
            if (!activation.development) {
                const response = await this.manager.requestAddonModule({
                    operation: payload.operation,
                    activationId: activation.activationId,
                    alias: payload.alias,
                    ...(activation.modManagedSessionKey
                        ? {
                              modManaged: true,
                              modManagedSessionKey: activation.modManagedSessionKey,
                              addonId: activation.runtimeId,
                              versionId: descriptor.versionId,
                              sha256: descriptor.sha256,
                          }
                        : {}),
                });
                this.assertCurrent(activation);
                const approval = this.verifyToken(response.approval, 'ps-addon-module-approval+jwt');
                assertAddonBinding(this.current(activation.runtimeId), approval);
                if (
                    approval.activationId !== activation.activationId ||
                    approval.alias !== payload.alias ||
                    Object.keys(descriptor).some((key) => descriptor[key] !== approval.descriptor?.[key])
                )
                    throw moduleError('integrity-mismatch');
            }
            if (descriptor.kind === 'wasm') return { kind: 'wasm', bytes: new Uint8Array(bytes) };
            const code = validateCanonicalAddonCode(activation.runtimeId, bytes.toString('utf8'));
            if (sha256(code) !== descriptor.sha256) throw moduleError('integrity-mismatch');
            await event.sender.executeJavaScriptInIsolatedWorld(activation.worldId, [
                { code, url: `pulsesync-module://${descriptor.moduleId}/${descriptor.versionId}.js` },
            ]);
            this.assertCurrent(activation);
            return { kind: 'javascript' };
        });
    }
}

module.exports = { AddonModuleHost };
