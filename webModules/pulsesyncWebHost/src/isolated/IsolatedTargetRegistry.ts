import type { Cleanup, PulseSyncAddonMountTarget, PulseSyncAddonDefinition } from '../contracts'
import { resolveStandardSlot } from '../slots'
import { resolveAddonMountTargets } from '../mountTargets'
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

        const slotAttributes = ['data-pulsesync-slot', 'data-pulsesync-slots', 'data-test-id', 'class', 'id']

        // Plain class/id selectors do not depend on inline animation styles. Custom resolvers and
        // complex selectors (including attribute and pseudo-class selectors) need the full observer.
        const needsAllAttributes = mounts.some(({ target, watchAttributes }) => {
            if (Array.isArray(watchAttributes)) {
                return false
            }

            if (typeof target === 'function') {
                return true
            }

            const selector = typeof target === 'string' ? target : 'selector' in target ? target.selector : ''

            return /[^a-zA-Z0-9_#.*>,+~\s-]/.test(selector)
        })
        const attributeFilter = needsAllAttributes
            ? undefined
            : [
                  ...new Set([
                      ...slotAttributes,
                      ...mounts.flatMap(({ watchAttributes }) =>
                          Array.isArray(watchAttributes)
                              ? watchAttributes.filter(
                                    name => typeof name === 'string' && /^[a-zA-Z_][\w:-]*$/.test(name),
                                )
                              : [],
                      ),
                  ]),
              ]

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
                    attributeFilter: slotAttributes,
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
