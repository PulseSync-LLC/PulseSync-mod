import React from 'react'
import { createRoot, type Root } from 'react-dom/client'
import * as jsxDevRuntime from 'react/jsx-dev-runtime'
import * as jsxRuntime from 'react/jsx-runtime'
import { WEB_HOST_API_VERSION } from '../constants'
import type { Cleanup, PulseSyncAddonDefinition, PulseSyncAddonFactory, PulseSyncWebHostApi } from '../contracts'
import { clearAddonModalSessions } from '../runtime/addonModals'
import { createAddonLifecycle, runAddonCleanup } from '../runtime/addonLifecycle'
import { createAddonAssets, createAddonNamespaces } from '../runtime/addonResources'
import { createAddonNet } from '../runtime/addonNet'
import { IsolatedAddonHost } from './IsolatedAddonHost'
import { IsolatedBridge } from './IsolatedBridge'
import { IsolatedTargetRegistry } from './IsolatedTargetRegistry'
import { IsolatedModuleRuntime } from './IsolatedModuleRuntime'
import type { IsolatedInit, IsolatedWindow } from './contracts'
import { installIsolatedDomExecutionPolicy } from './domExecutionPolicy'

const REGISTRATION_STABILIZATION_MS = 500
const ACTIVATION_PENDING_NOTICE_MS = 10_000

export class IsolatedWebHostRuntime {
    private readonly isolatedWindow: IsolatedWindow
    private readonly init: IsolatedInit
    private readonly bridge: IsolatedBridge
    private readonly targets: IsolatedTargetRegistry
    private readonly hostApi: PulseSyncWebHostApi
    private readonly addonQueue: PulseSyncAddonFactory[]
    private addonCleanup?: Cleanup
    private activation?: AbortController
    private activationApi?: typeof this.bridge.addonApi
    private currentDefinition?: PulseSyncAddonDefinition
    private definitionGeneration = 0
    private reactRoot?: Root
    private rootContainer?: HTMLDivElement
    private started = false
    private disposed = false
    private registrationReported = false
    private registrationFailed = false
    private registrationTimer = 0
    private activationTimer = 0
    private modules?: IsolatedModuleRuntime

    constructor(isolatedWindow: IsolatedWindow, init: IsolatedInit) {
        this.isolatedWindow = isolatedWindow
        this.init = init
        this.bridge = new IsolatedBridge(init)
        this.targets = new IsolatedTargetRegistry(
            () => this.renderDefinition(),
            (level, args) => this.bridge.log(level, args),
        )
        this.hostApi = this.createHostApi()
        this.addonQueue = this.createAddonQueue()
    }

    start() {
        if (this.started || this.disposed) {
            return
        }

        installIsolatedDomExecutionPolicy()
        this.bridge.start()

        if (this.init.modules) {
            const transport = this.isolatedWindow.__PULSESYNC_MODULES__
            const capability = this.init.moduleCapability
            const moduleBridge =
                transport && capability
                    ? {
                          load: (alias: string, bytes?: Uint8Array) => transport.load(capability, alias, bytes),
                          dispose: () => transport.dispose(capability),
                      }
                    : undefined

            if (!moduleBridge && Object.keys(this.init.modules.descriptors).length) {
                throw new Error('PulseSync modules: unsupported-host')
            }

            this.modules = new IsolatedModuleRuntime(
                moduleBridge,
                this.init.modules,
                this.bridge.addonApi,
                this.bridge.diagnostics,
            )
            this.defineGlobal(
                '__PULSESYNC_MODULE_RUNTIME__',
                Object.freeze({
                    register: this.modules.register,
                    load: this.modules.load,
                    instantiateWasm: this.modules.instantiateWasm,
                }),
            )
        }

        this.defineGlobal('pulsesyncApi', this.bridge.pulsesyncApi)
        this.defineGlobal('__PULSESYNC_WEB_HOST__', this.hostApi)
        this.defineGlobal('__PULSESYNC_ADDON_QUEUE__', this.addonQueue)
        this.defineGlobal('__PULSESYNC_ISOLATED_DISPOSE__', this.dispose)
        document.addEventListener(this.bridge.eventName('dispose'), this.dispose)
        this.defineGlobal('__PULSESYNC_ISOLATED_RUNTIME_READY__', true)
        this.started = true
    }

    private defineGlobal(name: keyof IsolatedWindow, value: unknown) {
        Object.defineProperty(this.isolatedWindow, name, {
            value,
            configurable: true,
            enumerable: false,
            writable: false,
        })
    }

    private createHostApi(): PulseSyncWebHostApi {
        let hostApi: PulseSyncWebHostApi

        hostApi = Object.freeze({
            apiVersion: WEB_HOST_API_VERSION,
            capabilities: this.init.capabilities ?? [],
            React,
            jsxRuntime,
            jsxDevRuntime,
            registerAddon: definition => this.registerAddon(definition),
            unregisterAddon: addonId => String(addonId) === this.init.addon.id && this.unregisterCurrentAddon(),
            registerSlot: (slotName, element) => this.targets.registerSlot(slotName, element),
            getPulseSyncApi: () => this.bridge.pulsesyncApi,
            installAddon: async factory => {
                if (typeof factory !== 'function') {
                    throw new TypeError('PulseSync addon factory must be a function')
                }

                const definition = await factory(hostApi)

                return definition ? this.registerAddon(definition) : undefined
            },
        })

        return hostApi
    }

    private createAddonQueue(): PulseSyncAddonFactory[] {
        const queue: PulseSyncAddonFactory[] = []

        Object.defineProperty(queue, 'push', {
            value: (...factories: PulseSyncAddonFactory[]) => {
                factories.forEach(factory => {
                    void this.hostApi
                        .installAddon(factory)
                        .catch(error => this.reportRuntimeError('addon-registration-failed', error))
                })

                return factories.length
            },
            configurable: false,
            enumerable: false,
            writable: false,
        })

        return queue
    }

    private ensureReactRoot(): Root {
        if (this.reactRoot) {
            return this.reactRoot
        }

        this.rootContainer = document.createElement('div')
        this.rootContainer.dataset.pulsesyncIsolatedRoot = this.init.addon.id
        this.rootContainer.dataset.pulsesyncAddonScope = this.init.addon.id
        this.rootContainer.style.display = 'contents'
        ;(document.body || document.documentElement).append(this.rootContainer)
        this.reactRoot = createRoot(this.rootContainer)

        return this.reactRoot
    }

    private renderDefinition() {
        if (this.disposed) {
            return
        }

        this.bridge.diagnostics.record({
            operation: 'ui.render.request',
            stage: 'render',
            status: 'info',
            data: { generation: this.definitionGeneration },
        })

        this.ensureReactRoot().render(
            <IsolatedAddonHost
                addonId={this.init.addon.id}
                addonApi={this.activationApi ?? this.bridge.addonApi}
                definition={this.currentDefinition}
                generation={this.definitionGeneration}
                reportError={this.reportRuntimeError}
                targets={this.targets}
            />,
        )
    }

    private clearRegistrationTimer() {
        if (!this.registrationTimer) {
            return
        }

        window.clearTimeout(this.registrationTimer)
        this.registrationTimer = 0
    }

    private clearActivationTimer() {
        if (!this.activationTimer) {
            return
        }

        window.clearTimeout(this.activationTimer)
        this.activationTimer = 0
    }

    private scheduleRegistrationReady() {
        if (this.registrationReported || this.registrationFailed || this.disposed) {
            return
        }

        this.clearRegistrationTimer()
        this.registrationTimer = window.setTimeout(() => {
            this.registrationTimer = 0

            if (this.registrationReported || this.registrationFailed || this.disposed || !this.currentDefinition) {
                return
            }

            this.registrationReported = true
            this.bridge.reportReady()
        }, REGISTRATION_STABILIZATION_MS)
    }

    private readonly reportRuntimeError = (category: string, error: unknown) => {
        if (category !== 'addon-render-failed' && !this.registrationReported) {
            this.registrationFailed = true
            this.clearRegistrationTimer()
        }

        this.bridge.reportError(category, error)
    }

    private registerAddon(definition: PulseSyncAddonDefinition): Cleanup {
        if (this.disposed) {
            throw new Error('PulseSync isolated addon disposed')
        }

        const addonId = String(definition?.id ?? '').trim()

        if (addonId !== this.init.addon.id) {
            throw new Error(`PulseSync isolated addon id mismatch: ${addonId || '<empty>'}`)
        }

        const apiVersion = definition.apiVersion ?? WEB_HOST_API_VERSION

        if (apiVersion !== WEB_HOST_API_VERSION) {
            throw new Error(`PulseSync isolated runtime does not support addon API ${definition.apiVersion}`)
        }

        this.unregisterCurrentAddon()

        const activation = new AbortController()

        this.activation = activation

        const generation = ++this.definitionGeneration
        const signal = AbortSignal.any([activation.signal, this.bridge.addonApi.signal])
        const lifecycle = createAddonLifecycle(signal)
        const client = this.bridge.createActivationClient(lifecycle)
        const api = Object.freeze({
            ...this.bridge.addonApi,
            client,
            pulsesyncApi: client,
            ...this.bridge.diagnostics.instrument(lifecycle, 'lifecycle', 'lifecycle'),
            ...createAddonNamespaces(client, undefined, signal, this.bridge.diagnostics),
            assets: this.bridge.diagnostics.instrument(createAddonAssets(addonId, signal), 'assets'),
            net: this.bridge.diagnostics.instrument(createAddonNet(signal), 'net'),
        })

        this.activationApi = api

        let cleanup: void | Cleanup | Promise<void | Cleanup>

        try {
            cleanup = this.bridge.diagnostics.invoke('addon.activate', 'lifecycle', () => definition.activate?.(api), {
                generation,
            })
        } catch (error) {
            activation.abort()
            clearAddonModalSessions(api.modals)
            this.activation = undefined
            this.activationApi = undefined
            throw error
        }

        this.bridge.reportRegistered()

        const complete = (result: void | Cleanup) => {
            if (this.disposed || signal.aborted || generation !== this.definitionGeneration) {
                this.bridge.diagnostics.record({
                    operation: 'addon.activation.accept',
                    stage: 'lifecycle',
                    status: 'cancelled',
                    data: { generation, reason: 'activation-superseded' },
                })

                if (typeof result === 'function') {
                    runAddonCleanup(() =>
                        this.bridge.diagnostics.invoke('addon.activation.lateCleanup', 'lifecycle', result),
                    )
                }

                return
            }

            this.clearActivationTimer()
            this.addonCleanup = typeof result === 'function' ? result : undefined

            const observed = { ...definition, id: addonId }

            for (const [key, items] of Object.entries(observed)) {
                if (!Array.isArray(items)) {
                    continue
                }

                Reflect.set(
                    observed,
                    key,
                    items.map((item, index) => {
                        if (!item || typeof item.onClick !== 'function') {
                            return item
                        }

                        return {
                            ...item,
                            onClick: (...args: unknown[]) =>
                                this.bridge.diagnostics.invoke(
                                    `ui.${key}.${item.id ?? index}.onClick`,
                                    'callback',
                                    () => Reflect.apply(item.onClick, item, args),
                                ),
                        }
                    }),
                )
            }

            this.currentDefinition = Object.freeze(observed)
            this.bridge.diagnostics.record({
                operation: 'addon.activation.accept',
                stage: 'lifecycle',
                status: 'completed',
                data: { generation },
            })
            this.renderDefinition()
            this.scheduleRegistrationReady()
        }

        if (cleanup && typeof cleanup !== 'function') {
            this.activationTimer = window.setTimeout(() => {
                this.activationTimer = 0

                if (!signal.aborted && generation === this.definitionGeneration) {
                    this.bridge.log('warn', ['Addon activation is still pending'])
                }
            }, ACTIVATION_PENDING_NOTICE_MS)
            void Promise.resolve(cleanup)
                .then(complete)
                .catch(error => {
                    if (signal.aborted || generation !== this.definitionGeneration) {
                        return
                    }

                    this.unregisterCurrentAddon()
                    this.reportRuntimeError('addon-registration-failed', error)
                })
        } else {
            complete(cleanup)
        }

        let active = true

        return () => {
            if (!active) {
                return
            }

            active = false

            if (generation === this.definitionGeneration) {
                this.unregisterCurrentAddon()
            }
        }
    }

    private unregisterCurrentAddon(): boolean {
        this.clearActivationTimer()

        const activation = this.activation
        const api = this.activationApi
        const cleanup = this.addonCleanup
        const hadDefinition = Boolean(this.currentDefinition || cleanup || activation)

        this.activation = undefined
        this.activationApi = undefined
        this.addonCleanup = undefined
        this.currentDefinition = undefined
        this.definitionGeneration += 1

        if (!this.registrationReported) {
            this.clearRegistrationTimer()
        }

        activation?.abort(new DOMException('Addon disabled', 'AbortError'))

        if (api) {
            runAddonCleanup(() => clearAddonModalSessions(api.modals))
        }

        runAddonCleanup(() => clearAddonModalSessions(this.bridge.addonApi.modals))

        if (cleanup) {
            runAddonCleanup(
                () => this.bridge.diagnostics.invoke('addon.cleanup', 'lifecycle', cleanup),
                error => this.bridge.log('error', ['Addon cleanup failed', error]),
            )
        }

        if (this.reactRoot && !this.disposed) {
            this.renderDefinition()
        }

        return hadDefinition
    }

    readonly dispose = () => {
        if (this.disposed) {
            return
        }

        this.disposed = true
        this.clearRegistrationTimer()

        document.removeEventListener(this.bridge.eventName('dispose'), this.dispose)
        runAddonCleanup(() => this.modules?.dispose())
        runAddonCleanup(() => this.unregisterCurrentAddon())
        runAddonCleanup(() => this.reactRoot?.unmount())
        this.reactRoot = undefined
        runAddonCleanup(() => this.rootContainer?.remove())
        this.rootContainer = undefined
        runAddonCleanup(() => this.targets.clear())
        runAddonCleanup(() => this.bridge.dispose())

        for (const key of [
            '__PULSESYNC_WEB_HOST__',
            '__PULSESYNC_MODULE_RUNTIME__',
            '__PULSESYNC_ADDON_QUEUE__',
            'pulsesyncApi',
            '__PULSESYNC_ISOLATED_RUNTIME_READY__',
            '__PULSESYNC_ISOLATED_DISPOSE__',
        ]) {
            Reflect.deleteProperty(this.isolatedWindow, key)
        }

        if (this.started) {
            this.bridge.reportDisposed()
        }
    }
}
