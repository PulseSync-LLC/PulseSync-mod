import { useEffect, useState } from 'react'
import type { PulseSyncPageEntity, PulseSyncTrackMeta } from '@pulsesync/yamusic-types'
import type { PulseSyncAddonApi } from './contracts'

type SnapshotSource<T> = {
    label: string
    subscribe: (api: PulseSyncAddonApi, listener: (value: T | null) => void) => () => void
    read: (api: PulseSyncAddonApi) => Promise<T | null>
}

const currentTrack: SnapshotSource<PulseSyncTrackMeta> = {
    label: 'current track',
    subscribe: (api, listener) => api.player.onTrackChange(listener),
    read: async api => (await api.player.getSnapshot()).track,
}

const pageEntity: SnapshotSource<PulseSyncPageEntity> = {
    label: 'page entity',
    subscribe: (api, listener) => api.page.onChange(listener),
    read: async api => api.page.getSnapshot(),
}

function useAddonSnapshot<T>(api: PulseSyncAddonApi, source: SnapshotSource<T>, enabled: boolean) {
    const [snapshot, setSnapshot] = useState<T | null>(null)

    useEffect(() => {
        if (!enabled) {
            return
        }

        let active = true
        let received = false
        const unsubscribe = source.subscribe(api, value => {
            received = true

            if (active) {
                setSnapshot(value)
            }
        })

        if (!received) {
            void source.read(api).then(
                value => {
                    if (active && !received) {
                        setSnapshot(value)
                    }
                },
                error => {
                    if (active && !received) {
                        api.logger.warn(`Failed to load ${source.label}`, error)
                    }
                },
            )
        }

        return () => {
            active = false
            unsubscribe()
        }
    }, [api, enabled, source])

    return enabled ? snapshot : null
}

export function useCurrentTrack(api: PulseSyncAddonApi, enabled = true) {
    return useAddonSnapshot(api, currentTrack, enabled)
}

export function usePageEntity(api: PulseSyncAddonApi, enabled = true) {
    return useAddonSnapshot(api, pageEntity, enabled)
}
