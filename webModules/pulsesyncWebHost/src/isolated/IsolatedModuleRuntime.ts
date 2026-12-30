import type { PulseSyncAddonApi } from '../contracts'
import { ModuleExportsGuard } from './ModuleExportsGuard'
import type { AddonDiagnostics } from '../runtime/addonDiagnostics'
import { runAddonCleanup } from '../runtime/addonLifecycle'
import { withAddonClientCleanup } from '../runtime/addonClientPolicy'

type Descriptor = Readonly<{
    formatVersion: 1
    moduleId: string
    versionId: string
    version: string
    apiMajor: number
    kind: 'javascript' | 'wasm'
    access: 'public' | 'protected'
    sha256: string
    size: number
}>
type Definition = {
    apiMajor: number
    create: (ctx: {
        api: PulseSyncAddonApi
        signal: AbortSignal
    }) => { exports: unknown; dispose?: () => void } | Promise<{ exports: unknown; dispose?: () => void }>
}
type Options = { fetch: (context: { descriptor: Descriptor; signal: AbortSignal }) => Promise<Uint8Array> }
type CreateModuleApi = (alias: string, signal: AbortSignal) => PulseSyncAddonApi
export type ModuleBridge = {
    load: (alias: string, bytes?: Uint8Array) => Promise<{ kind: 'javascript' | 'wasm'; bytes?: Uint8Array }>
    dispose: () => Promise<unknown>
}
export type ModuleTransport = {
    load: (capability: string, alias: string, bytes?: Uint8Array) => ReturnType<ModuleBridge['load']>
    dispose: (capability: string) => ReturnType<ModuleBridge['dispose']>
}
export type ModuleInit = {
    descriptors: Record<string, Descriptor>
    errors: Record<string, string>
    development?: boolean
}

export class IsolatedModuleRuntime {
    private readonly abort = new AbortController()
    private readonly loads = new Map<string, Promise<unknown>>()
    private readonly cleanups = new Set<() => void>()
    private readonly exportsGuard: ModuleExportsGuard
    private registration?: { alias: string; definition?: Definition }
    private queue = Promise.resolve()

    private readonly bridge: ModuleBridge | undefined
    private readonly init: ModuleInit
    private readonly createApi: CreateModuleApi
    private readonly diagnostics: AddonDiagnostics

    constructor(
        bridge: ModuleBridge | undefined,
        init: ModuleInit,
        createApi: CreateModuleApi,
        diagnostics: AddonDiagnostics,
    ) {
        this.bridge = bridge
        this.init = init
        this.createApi = createApi
        this.diagnostics = diagnostics
        this.exportsGuard = new ModuleExportsGuard(
            () => this.assertActive(),
            (run, name) => this.diagnostics.invoke(`modules.exports.${name}`, 'module', run),
        )
    }

    readonly register = (definition: Definition) => {
        this.assertActive()

        const pending = this.registration

        if (
            !pending ||
            pending.definition ||
            !definition ||
            typeof definition.create !== 'function' ||
            definition.apiMajor !== this.init.descriptors[pending.alias]?.apiMajor
        ) {
            throw new Error('PulseSync modules: incompatible-api')
        }

        pending.definition = definition
    }

    private assertActive() {
        if (this.abort.signal.aborted) {
            throw new Error('PulseSync modules: aborted')
        }
    }

    private get(alias: string, kind: Descriptor['kind'], options: Options): Promise<unknown> {
        this.assertActive()

        if (!Object.hasOwn(this.init.descriptors, alias)) {
            return Promise.reject(new Error(`PulseSync modules: ${this.init.errors[alias] ?? 'undeclared-module'}`))
        }

        if (this.init.descriptors[alias].kind !== kind) {
            return Promise.reject(new Error('PulseSync modules: incompatible-api'))
        }

        const existing = this.loads.get(alias)

        if (existing) {
            return existing
        }

        const promise = new Promise<unknown>((resolve, reject) => {
            const aborted = () => reject(new Error('PulseSync modules: aborted'))

            this.abort.signal.addEventListener('abort', aborted, { once: true })
            void Promise.resolve()
                .then(() => this.initialize(alias, kind, options))
                .then(resolve, reject)
                .finally(() => this.abort.signal.removeEventListener('abort', aborted))
        })

        this.loads.set(alias, promise)
        void promise.catch(() => {
            if (this.loads.get(alias) === promise) {
                this.loads.delete(alias)
            }
        })

        return promise
    }

    private async initialize(alias: string, kind: Descriptor['kind'], options: Options) {
        this.assertActive()

        const bridge = this.bridge

        if (!bridge) {
            throw new Error('PulseSync modules: unsupported-host')
        }

        const descriptor = Object.freeze({ ...this.init.descriptors[alias] })
        let bytes: Uint8Array | undefined

        if (!this.init.development) {
            if (typeof options?.fetch !== 'function') {
                throw new Error('PulseSync modules: access-denied')
            }

            bytes = await this.diagnostics.invoke(`modules.${alias}.fetch`, 'module', () =>
                options.fetch({ descriptor, signal: this.abort.signal }),
            )
            this.assertActive()

            if (!(bytes instanceof Uint8Array) || bytes.byteLength !== descriptor.size) {
                throw new Error('PulseSync modules: integrity-mismatch')
            }
        }

        const pending: { alias: string; definition?: Definition } = { alias }
        const execution = this.queue.then(async () => {
            this.assertActive()
            this.registration = pending

            try {
                return await this.diagnostics.invoke(`modules.${alias}.bridge`, 'module', () =>
                    bridge.load(alias, bytes),
                )
            } finally {
                if (this.registration === pending) {
                    this.registration = undefined
                }
            }
        })

        this.queue = execution.then(
            () => {},
            () => {},
        )

        const result = await execution

        this.assertActive()

        if (result.kind !== kind) {
            throw new Error('PulseSync modules: incompatible-api')
        }

        if (kind === 'wasm') {
            if (!result.bytes) {
                throw new Error('PulseSync modules: integrity-mismatch')
            }

            const module = await WebAssembly.compile(new Uint8Array(result.bytes).buffer)

            this.assertActive()

            if (WebAssembly.Module.imports(module).length) {
                throw new Error('PulseSync modules: incompatible-api')
            }

            const instance = await WebAssembly.instantiate(module)

            this.assertActive()

            const facade = Object.create(null) as Record<string, (...args: unknown[]) => unknown>

            for (const [name, value] of Object.entries(instance.exports)) {
                if (typeof value === 'function') {
                    facade[name] = (...args) => {
                        this.assertActive()

                        return this.diagnostics.invoke(`modules.${alias}.exports.${name}`, 'module', () =>
                            value(...args),
                        )
                    }
                }
            }

            return Object.freeze(facade)
        }

        if (!pending.definition) {
            throw new Error('PulseSync modules: initialization-failed')
        }

        return this.createInstance(alias, pending.definition)
    }

    private async createInstance(alias: string, definition: Definition) {
        const attempt = new AbortController()
        const { signal } = attempt
        let cleanup: (() => void) | undefined
        const release = () => {
            this.cleanups.delete(release)
            withAddonClientCleanup(signal, () => {
                attempt.abort()

                const dispose = cleanup

                cleanup = undefined

                if (dispose) {
                    runAddonCleanup(() => this.diagnostics.invoke('modules.cleanup', 'module', dispose))
                }
            })
        }

        this.cleanups.add(release)

        try {
            const api = this.createApi(alias, signal)
            const instance = await this.diagnostics.invoke(`modules.${alias}.create`, 'module', () =>
                definition.create({ api, signal }),
            )
            const dispose = instance?.dispose

            if (!instance || (dispose !== undefined && typeof dispose !== 'function')) {
                throw new Error('PulseSync modules: initialization-failed')
            }

            cleanup = dispose?.bind(instance)
            this.assertActive()

            if (!Object.hasOwn(instance, 'exports')) {
                throw new Error('PulseSync modules: initialization-failed')
            }

            const exports = await this.exportsGuard.wrap(instance.exports)

            this.assertActive()

            return exports
        } catch (error) {
            release()
            throw error
        }
    }

    readonly load = <T = unknown>(alias: string, options: Options): Promise<T> =>
        this.diagnostics.invoke(`modules.${alias}.load`, 'module', () =>
            this.get(alias, 'javascript', options),
        ) as Promise<T>
    readonly instantiateWasm = <T = unknown>(alias: string, options: Options): Promise<T> =>
        this.diagnostics.invoke(`modules.${alias}.instantiateWasm`, 'module', () =>
            this.get(alias, 'wasm', options),
        ) as Promise<T>

    readonly dispose = () => {
        if (this.abort.signal.aborted) {
            return
        }

        this.abort.abort()
        this.registration = undefined

        for (const release of this.cleanups) {
            release()
        }

        const bridge = this.bridge

        if (bridge) {
            runAddonCleanup(() => this.diagnostics.invoke('modules.dispose', 'module', () => bridge.dispose()))
        }

        this.loads.clear()
    }
}
