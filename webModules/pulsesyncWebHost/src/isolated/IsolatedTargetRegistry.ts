import type { Cleanup, PulseSyncAddonMountTarget, PulseSyncAddonDefinition } from '../contracts'
import { resolveStandardSlot } from '../slots'
import { getMountAttributeFilter, resolveAddonMountTargets } from '../mountTargets'
import type { IsolatedLog } from './contracts'

export class IsolatedTargetRegistry {
    private readonly slots = new Map<string, WeakRef<Element>>()
    revision = 0
    private readonly onChange: () => void
    private readonly log: IsolatedLog

    constructor(onChange: () => void, log: IsolatedLog) {
        this.onChange = onChange
        this.log = log
    }

    registerSlot(slotName: string, element: Element): Cleanup {
        const normalizedName = String(slotName ?? '').trim()

        if (!normalizedName || !(element instanceof Element)) {
            throw new Error('PulseSync isolated slot requires a name and DOM element')
        }

        const registration = new WeakRef(element)

        this.slots.set(normalizedName, registration)
        this.revision += 1
        this.onChange()

        return () => {
            if (this.slots.get(normalizedName) !== registration) {
                return
            }

            this.slots.delete(normalizedName)
            this.revision += 1
            this.onChange()
        }
    }

    resolveSlot(slotName: string): Element | null {
        const registration = this.slots.get(slotName)
        const registered = registration?.deref()

        if (registered?.isConnected) {
            return registered
        }

        if (registration && !registered) {
            this.slots.delete(slotName)
        }

        const declared = document.querySelector(`[data-pulsesync-slot="${CSS.escape(slotName)}"]`)

        if (declared) {
            return declared
        }

        const registeredMarker = document.querySelector(`[data-pulsesync-slots~="${CSS.escape(slotName)}"]`)

        if (registeredMarker) {
            return registeredMarker
        }

        return resolveStandardSlot(slotName)
    }

    resolveMountTargets(target: PulseSyncAddonMountTarget): Element[] {
        return resolveAddonMountTargets(
            target,
            slot => this.resolveSlot(slot),
            error => {
                this.log('warn', [
                    'Failed to resolve addon mount target',
                    error instanceof Error ? error.message : String(error),
                ])
            },
        )
    }

    resolveMountTarget(target: PulseSyncAddonMountTarget): Element | null {
        return this.resolveMountTargets(target)[0] ?? null
    }

    clear() {
        this.slots.clear()
    }

    watch(definition?: PulseSyncAddonDefinition): Cleanup {
        const slots = Object.keys(definition?.slots ?? {})
        const mounts = definition?.mounts ?? []

        if (!slots.length && !mounts.length) {
            return () => {}
        }

        const resolve = () => [
            ...slots.map(slot => this.resolveSlot(slot)),
            ...mounts.flatMap(mount => [...this.resolveMountTargets(mount.target), null]),
        ]

        const attributeFilter = getMountAttributeFilter(mounts)

        let previous = resolve()
        let frame = 0
        let moved = false
        const ancestors = new Set<Element>()
        const observer = new MutationObserver(records => {
            if (ancestors.size && !moved) {
                moved = records.some(
                    record =>
                        record.removedNodes.length > 0 &&
                        Array.from(record.removedNodes).some(node => node instanceof Element && ancestors.has(node)),
                )
            }

            if (
                !moved &&
                records.every(
                    record => record.target instanceof Element && record.target.closest('[data-pulsesync-addon-scope]'),
                )
            ) {
                return
            }

            if (frame) {
                return
            }

            frame = requestAnimationFrame(() => {
                frame = 0

                const current = resolve()

                if (current.length !== previous.length || current.some((target, index) => target !== previous[index])) {
                    previous = current
                    observe()
                    this.onChange()
                } else if (moved) {
                    observe()
                }
            })
        })
        const observe = () => {
            observer.disconnect()
            ancestors.clear()
            moved = false

            if (mounts.length || previous.some(target => !target)) {
                observer.observe(document.body, {
                    childList: true,
                    subtree: true,
                    attributes: true,
                    ...(attributeFilter ? { attributeFilter } : {}),
                })

                return
            }

            for (const target of previous) {
                let ancestor = target

                while (ancestor) {
                    ancestors.add(ancestor)
                    ancestor = ancestor.parentElement
                }
            }

            for (const ancestor of ancestors) {
                observer.observe(ancestor, {
                    childList: true,
                    attributes: true,
                    attributeFilter,
                })
            }
        }

        observe()

        return () => {
            observer.disconnect()
            cancelAnimationFrame(frame)
        }
    }
}
