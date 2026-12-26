import type { Cleanup, PulseSyncAddonFactory, PulseSyncApi, PulseSyncWebHostApi } from '../contracts'
import type { IsolatedModuleRuntime, ModuleTransport, ModuleInit } from './IsolatedModuleRuntime'
import type { DiagnosticError } from '../runtime/addonDiagnostics'

export type IsolatedAddonAsset = {
    id: string
    name: string
    directoryName: string
    version?: string
    cssScope?: 'addon' | 'global'
}

export type IsolatedInit = {
    addon: IsolatedAddonAsset
    initialSettings: unknown
    channelToken: string
    clientMethods: readonly string[]
    modules?: ModuleInit
    moduleCapability?: string
    secretCapability?: string
    capabilities?: readonly string[]
}

export type IsolatedEventKind =
    | 'request'
    | 'response'
    | 'settings'
    | 'subscription'
    | 'event'
    | 'dispose'
    | 'status'
    | 'resource-call'
    | 'resource-result'
    | 'resource-cancel'
    | 'diagnostics'
export type IsolatedLogLevel = 'info' | 'warn' | 'error'
export type IsolatedLog = (level: IsolatedLogLevel, args: unknown[]) => void

export type ApiResponse = {
    requestId: number
    ok: boolean
    value?: unknown
    message?: string
    error?: DiagnosticError
}

export type IsolatedWindow = Window & {
    __PULSESYNC_ISOLATED_INIT__?: IsolatedInit
    __PULSESYNC_ISOLATED_RUNTIME_READY__?: boolean
    __PULSESYNC_ISOLATED_DISPOSE__?: Cleanup
    __PULSESYNC_WEB_HOST__?: PulseSyncWebHostApi
    __PULSESYNC_ADDON_QUEUE__?: PulseSyncAddonFactory[]
    pulsesyncApi?: PulseSyncApi
    __PULSESYNC_MODULES__?: ModuleTransport
    __PULSESYNC_ADDON_SECRETS__?: {
        read: (capability: string, key: string) => Promise<string | null>
        dispose: (capability: string) => void
    }
    __PULSESYNC_MODULE_RUNTIME__?: Pick<IsolatedModuleRuntime, 'register' | 'load' | 'instantiateWasm'>
}
