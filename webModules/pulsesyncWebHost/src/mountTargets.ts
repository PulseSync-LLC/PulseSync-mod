import type { PulseSyncAddonMount, PulseSyncAddonMountTarget } from './contracts'

const targetKeys = new WeakMap<Element, number>()
let nextTargetKey = 0

export function createMountScheduler(check: () => void) {
    let frame: number | undefined
    let timeout: number
    const cancel = () => {
        if (frame !== undefined) {
            cancelAnimationFrame(frame)
            window.clearTimeout(timeout)
            frame = undefined
        }
    }
    const flush = () => {
        cancel()
        check()
    }

    return {
        cancel,
        schedule() {
            if (frame === undefined) {
                frame = requestAnimationFrame(flush)
                // Electron can suspend frames while the player is in the tray.
                timeout = window.setTimeout(flush, 500)
            }
        },
    }
}

export function getMountAttributeFilter(mounts: readonly PulseSyncAddonMount[]) {
    const attributes = new Set([
        'data-pulsesync-slot',
        'data-pulsesync-slots',
        'data-pulsesync-standard-slot',
        'data-test-id',
        'class',
        'id',
    ])

    for (const { target, watchAttributes } of mounts) {
        if (Array.isArray(watchAttributes)) {
            for (const name of watchAttributes) {
                if (typeof name === 'string' && /^[a-zA-Z_][\w:-]*$/.test(name)) {
                    attributes.add(name)
                }
            }

            continue
        }

        if (typeof target === 'function') {
            return undefined
        }

        const selector =
            typeof target === 'string'
                ? target
                : target && typeof target === 'object' && 'selector' in target
                  ? target.selector
                  : ''

        if (/[^a-zA-Z0-9_#.*>,+~\s-]/.test(selector)) {
            return undefined
        }
    }

    return [...attributes]
}

export function mountTargetKey(target: Element) {
    let key = targetKeys.get(target)

    if (key === undefined) {
        key = ++nextTargetKey
        targetKeys.set(target, key)
    }

    return key
}

export function resolveAddonMountTargets(
    target: PulseSyncAddonMountTarget,
    resolveSlot: (slot: string) => Element | null,
    onError: (error: unknown) => void,
): Element[] {
    try {
        if (target instanceof Element) {
            return target.isConnected ? [target] : []
        }

        if (typeof target === 'string') {
            const element = document.querySelector(target)

            return element ? [element] : []
        }

        if (typeof target === 'function') {
            const element = target()

            return element instanceof Element && element.isConnected ? [element] : []
        }

        if (!target || typeof target !== 'object') {
            return []
        }

        if ('selector' in target) {
            if (target.all) {
                return Array.from(document.querySelectorAll(target.selector))
            }

            const element = document.querySelector(target.selector)

            return element ? [element] : []
        }

        if ('slot' in target) {
            const element = resolveSlot(target.slot)

            return element ? [element] : []
        }
    } catch (error) {
        onError(error)
    }

    return []
}
