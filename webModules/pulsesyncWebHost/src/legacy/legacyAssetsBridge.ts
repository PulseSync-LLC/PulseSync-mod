import { createSnapshotBridge } from '../snapshotBridge'
import { applyLegacyAssetsSnapshot } from './legacyAssetLoader'

export const startLegacyAssetsBridge = createSnapshotBridge(
    'legacy assets',
    receive => {
        const addons = window.musicDesktop?.pulsesync.addons

        if (!addons?.onLegacyChange || !addons.getLegacySnapshot) {
            return
        }

        addons.onLegacyChange(receive)

        return () => addons.getLegacySnapshot()
    },
    applyLegacyAssetsSnapshot,
)
