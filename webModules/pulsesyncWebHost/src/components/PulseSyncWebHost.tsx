import { getMountAttributeFilter, mountTargetKey } from '../mountTargets'
import { useEffect, useLayoutEffect, useRef, useState, useSyncExternalStore, type ReactNode } from 'react'
import { createPortal } from 'react-dom'
import { installNativeSlotTooltips } from '../runtime/pulsesyncApi'
import {
    getRegisteredAddons,
    getRegistryRevision,
    resolveMountTargets,
    resolveSlot,
    subscribeRegistry,
    type RegisteredAddon,
} from '../runtime/registry'
import { installTrackContextMenuTracking } from '../trackContextMenu'
import { AddonErrorBoundary } from './AddonErrorBoundary'
import { AddonFailureDialog } from './AddonFailureDialog'
import { AddonSlot } from './AddonSlot'
import { HeaderItems } from './HeaderItems'
import { AlbumMenuItems, HeaderActions, PlayerBarButtons, PlaylistMenuItems } from './NativeActions'
import { TrackMenuItems } from './TrackMenuItems'
import { AddonModals } from './AddonModals'

type PortalTargets = ReadonlyMap<string, readonly Element[]>

function resolvePortalTargets(addons: ReadonlyMap<string, RegisteredAddon>): PortalTargets {
    const targets = new Map<string, readonly Element[]>()

    addons.forEach(({ definition, generation, pending }) => {
        if (pending) {
            return
        }

        Object.entries(definition.slots ?? {}).forEach(([name, component]) => {
            if (component) {
                const element = resolveSlot(name)

                targets.set(`${generation}:slot:${name}`, element ? [element] : [])
            }
        })

        definition.mounts?.forEach((mount, index) => {
            if (mount.component) {
                targets.set(`${generation}:mount:${index}`, resolveMountTargets(mount.target))
            }
        })
    })

    return targets
}

function samePortalTargets(previous: PortalTargets, current: PortalTargets) {
    if (previous.size !== current.size) {
        return false
    }

    for (const [key, elements] of current) {
        const previousElements = previous.get(key)

        if (
            previousElements?.length !== elements.length ||
            elements.some((element, index) => element !== previousElements[index])
        ) {
            return false
        }
    }

    return true
}

export function PulseSyncWebHost() {
    const registryRevision = useSyncExternalStore(subscribeRegistry, getRegistryRevision, getRegistryRevision)

    const [, setDomRevision] = useState(0)
    const addons = getRegisteredAddons()
    const portalTargets = resolvePortalTargets(addons)
    const hasPortals = portalTargets.size > 0
    const committedTargets = useRef(portalTargets)
    const trackMenu = [...addons.values()].some(addon => !addon.pending && addon.definition.slots?.trackContextMenuItem)

    useEffect(() => installNativeSlotTooltips(), [])
    useEffect(() => (trackMenu ? installTrackContextMenuTracking() : undefined), [trackMenu])

    useLayoutEffect(() => {
        committedTargets.current = portalTargets
    }, [portalTargets])

    useEffect(() => {
        if (!hasPortals) {
            return
        }

        let animationFrame = 0
        const checkTargets = () => {
            const targets = resolvePortalTargets(getRegisteredAddons())

            if (!samePortalTargets(committedTargets.current, targets)) {
                setDomRevision(revision => revision + 1)
            }
        }
        const observer = new MutationObserver(records => {
            if (
                records.every(
                    record => record.target instanceof Element && record.target.closest('[data-pulsesync-addon-scope]'),
                )
            ) {
                return
            }

            if (animationFrame) {
                return
            }

            animationFrame = requestAnimationFrame(() => {
                animationFrame = 0
                checkTargets()
            })
        })

        const mounts = [...getRegisteredAddons().values()].flatMap(({ definition, pending }) =>
            pending ? [] : (definition.mounts ?? []),
        )

        observer.observe(document.body, {
            childList: true,
            subtree: true,
            attributes: true,
            attributeFilter: getMountAttributeFilter(mounts),
        })
        checkTargets()

        return () => {
            cancelAnimationFrame(animationFrame)
            observer.disconnect()
        }
    }, [hasPortals, registryRevision])

    const content: ReactNode[] = []

    addons.forEach((addon, addonId) => {
        content.push(
            <AddonModals key={`${addonId}:modals:${addon.generation}`} modals={addon.api.modals} addonId={addonId} />,
        )

        if (addon.pending) {
            return
        }

        const AddonComponent = addon.definition.component

        if (AddonComponent) {
            content.push(
                <AddonErrorBoundary key={`${addonId}:component:${addon.generation}`} addonId={addonId}>
                    <AddonComponent addonId={addonId} api={addon.api} />
                </AddonErrorBoundary>,
            )
        }

        Object.entries(addon.definition.slots ?? {}).forEach(([slotName, AddonComponent]) => {
            const target = portalTargets.get(`${addon.generation}:slot:${slotName}`)?.[0]

            if (!target || !AddonComponent) {
                return
            }

            content.push(
                createPortal(
                    <AddonErrorBoundary addonId={addonId}>
                        <AddonSlot addonId={addonId} api={addon.api} component={AddonComponent} slotName={slotName} />
                    </AddonErrorBoundary>,
                    target,
                    `${addonId}:${slotName}:${addon.generation}`,
                ),
            )
        })

        if (addon.definition.trackMenuItems?.length) {
            content.push(
                <AddonErrorBoundary key={`${addonId}:track-menu-items:${addon.generation}`} addonId={addonId}>
                    <TrackMenuItems api={addon.api} items={addon.definition.trackMenuItems} />
                </AddonErrorBoundary>,
            )
        }

        if (addon.definition.albumMenuItems?.length) {
            content.push(
                <AddonErrorBoundary key={`${addonId}:album-menu-items:${addon.generation}`} addonId={addonId}>
                    <AlbumMenuItems api={addon.api} items={addon.definition.albumMenuItems} />
                </AddonErrorBoundary>,
            )
        }

        if (addon.definition.playlistMenuItems?.length) {
            content.push(
                <AddonErrorBoundary key={`${addonId}:playlist-menu-items:${addon.generation}`} addonId={addonId}>
                    <PlaylistMenuItems api={addon.api} items={addon.definition.playlistMenuItems} />
                </AddonErrorBoundary>,
            )
        }

        if (addon.definition.playerBarButtons?.length) {
            content.push(
                <AddonErrorBoundary key={`${addonId}:player-bar-buttons:${addon.generation}`} addonId={addonId}>
                    <PlayerBarButtons api={addon.api} items={addon.definition.playerBarButtons} />
                </AddonErrorBoundary>,
            )
        }

        if (addon.definition.headerActions?.length) {
            content.push(
                <AddonErrorBoundary key={`${addonId}:header-actions:${addon.generation}`} addonId={addonId}>
                    <HeaderActions api={addon.api} items={addon.definition.headerActions} />
                </AddonErrorBoundary>,
            )
        }

        if (addon.definition.headerItems?.length) {
            content.push(
                <AddonErrorBoundary key={`${addonId}:header-items:${addon.generation}`} addonId={addonId}>
                    <HeaderItems api={addon.api} items={addon.definition.headerItems} />
                </AddonErrorBoundary>,
            )
        }

        addon.definition.mounts?.forEach((mount, mountIndex) => {
            const mountTargets = portalTargets.get(`${addon.generation}:mount:${mountIndex}`)
            const MountComponent = mount.component

            if (!MountComponent || !mountTargets) {
                return
            }

            mountTargets.forEach(target =>
                content.push(
                    createPortal(
                        <AddonErrorBoundary addonId={addonId}>
                            <MountComponent addonId={addonId} api={addon.api} />
                        </AddonErrorBoundary>,
                        target,
                        `${addonId}:mount:${mountIndex}:${addon.generation}:${mountTargetKey(target)}`,
                    ),
                ),
            )
        })
    })

    return (
        <>
            {content}
            <AddonFailureDialog />
        </>
    )
}
