import type { IsolatedWindow } from './contracts'
import { IsolatedWebHostRuntime } from './IsolatedWebHostRuntime'

const isolatedWindow = window as IsolatedWindow

isolatedWindow.__PULSESYNC_ISOLATED_DISPOSE__?.()

const initialState = isolatedWindow.__PULSESYNC_ISOLATED_INIT__

if (!initialState) {
    throw new Error('PulseSync isolated addon init is missing')
}

delete isolatedWindow.__PULSESYNC_ISOLATED_INIT__

const runtime = new IsolatedWebHostRuntime(isolatedWindow, initialState)

try {
    runtime.start()
} catch (error) {
    runtime.dispose()
    throw error
}
