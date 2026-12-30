import { useEffectEvent, useLayoutEffect, useRef } from 'react'

const ACTIVATE_EVENT = 'pulsesync:native-slot-activate'
const CHANGE_EVENT = 'pulsesync:native-slot-change'
const pendingChanges = new Set<string>()

function notifySlotChange(slotName: string) {
    if (pendingChanges.has(slotName)) {
        return
    }

    pendingChanges.add(slotName)
    queueMicrotask(() => {
        pendingChanges.delete(slotName)
        document.dispatchEvent(new CustomEvent(CHANGE_EVENT, { detail: slotName }))
    })
}

export type NativeSlotRegistration = {
    readonly id: string
    readonly payload: unknown
    readonly position?: number | 'start' | 'end'
    readonly onActivate?: (detail: unknown) => void
}

type NativeSlotRegistrationElementProps = {
    addonId: string
    index: number
    item: NativeSlotRegistration
    slotName: string
}

function parseActivationDetail(event: Event) {
    const detail = (event as CustomEvent<unknown>).detail

    if (typeof detail !== 'string') {
        return undefined
    }

    try {
        return JSON.parse(detail) as unknown
    } catch {
        return undefined
    }
}

function NativeSlotRegistrationElement({ addonId, index, item, slotName }: NativeSlotRegistrationElementProps) {
    const registrationRef = useRef<HTMLSpanElement>(null)
    const activate = useEffectEvent((event: Event) => item.onActivate?.(parseActivationDetail(event)))
    const interactive = Boolean(item.onActivate)
    const payload = JSON.stringify(item.payload)
    const position = item.position ?? 'end'

    useLayoutEffect(() => {
        const registration = registrationRef.current

        if (!registration || !interactive) {
            return
        }

        const onActivate = (event: Event) => activate(event)

        registration.addEventListener(ACTIVATE_EVENT, onActivate)

        return () => registration.removeEventListener(ACTIVATE_EVENT, onActivate)
    }, [interactive])

    useLayoutEffect(() => {
        notifySlotChange(slotName)

        return () => notifySlotChange(slotName)
    }, [addonId, index, item.id, payload, position, slotName])

    return (
        <span
            ref={registrationRef}
            hidden
            data-pulsesync-native-slot={slotName}
            data-pulsesync-addon-id={addonId}
            data-pulsesync-native-slot-item-id={item.id}
            data-pulsesync-native-slot-payload={payload}
            data-pulsesync-native-slot-position={position}
        />
    )
}

export function NativeSlotRegistrations({
    addonId,
    items,
    slotName,
}: {
    addonId: string
    items: readonly NativeSlotRegistration[]
    slotName: string
}) {
    return items.map((item, index) => (
        <NativeSlotRegistrationElement key={item.id} addonId={addonId} index={index} item={item} slotName={slotName} />
    ))
}
