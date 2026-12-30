import { createSnapshotBridge } from '../snapshotBridge'
import { applyWebHostAddonsSnapshot, dispatchAddonSettingsAction } from './webHostAddonLoader'

export const startWebHostAddonsBridge = createSnapshotBridge(
    'addon',
    receive => {
        const desktop = window.musicDesktop?.pulsesync

        if (!desktop?.addons.onWebHostChange || !desktop.addons.getWebHostSnapshot) {
            return
        }

        desktop.addons.onWebHostChange(receive)
        desktop.settings.onAddonAction?.(async ({ requestId, addonId, actionId }) => {
            const ok = await dispatchAddonSettingsAction(addonId, actionId, requestId).catch(() => false)

            desktop.settings.completeAddonAction?.(requestId, ok)
        })

        return () => desktop.addons.getWebHostSnapshot()
    },
    applyWebHostAddonsSnapshot,
)
