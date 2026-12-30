import type { PulseSyncAddonApi, PulseSyncAddonSlotComponent } from '../contracts'
import { getTrackContextMenuTrack } from '../trackContextMenu'
import { useCurrentTrack, usePageEntity } from '../useAddonSnapshot'

const PLAYER_BAR_BUTTON_SLOT = 'playerBarButton'
const TRACK_CONTEXT_MENU_ITEM_SLOT = 'trackContextMenuItem'
const PAGE_ENTITY_SLOTS = new Set(['entityHeaderTitleAccessory', 'entityHeaderMeta', 'entityHeaderControls'])

type AddonSlotProps = {
    addonId: string
    api: PulseSyncAddonApi
    component: PulseSyncAddonSlotComponent
    slotName: string
}

export function AddonSlot({ addonId, api, component: Component, slotName }: AddonSlotProps) {
    const pageEntity = usePageEntity(api, PAGE_ENTITY_SLOTS.has(slotName))
    const currentTrack = useCurrentTrack(
        api,
        slotName === PLAYER_BAR_BUTTON_SLOT || slotName === TRACK_CONTEXT_MENU_ITEM_SLOT,
    )

    const baseProps = { addonId, api, slot: slotName }

    if (slotName === PLAYER_BAR_BUTTON_SLOT) {
        return <Component {...baseProps} currentTrack={currentTrack} />
    }

    if (PAGE_ENTITY_SLOTS.has(slotName)) {
        return <Component {...baseProps} pageEntity={pageEntity} />
    }

    if (slotName === TRACK_CONTEXT_MENU_ITEM_SLOT) {
        const track = getTrackContextMenuTrack(currentTrack)

        return track ? <Component {...baseProps} track={track} /> : null
    }

    return <Component {...baseProps} />
}
