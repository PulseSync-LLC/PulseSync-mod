type AddonFailure = {
    addonId: string
    error: Error
    description?: string
    retry?: () => Promise<void>
    retrying?: boolean
}

const failures = new Map<string, AddonFailure>()
const subscribers = new Set<() => void>()

export function subscribeAddonFailures(subscriber: () => void) {
    subscribers.add(subscriber)

    return () => {
        subscribers.delete(subscriber)
    }
}

export function getNextAddonFailure(): AddonFailure | undefined {
    for (const failure of failures.values()) {
        if (!failure.retrying) {
            return failure
        }
    }
}

export function reportAddonFailure(failure: AddonFailure) {
    failures.set(failure.addonId, failure)
    subscribers.forEach(subscriber => subscriber())
}

export async function retryAddonFailure(addonId: string) {
    const failure = failures.get(addonId)

    if (!failure?.retry || failure.retrying) {
        return
    }

    const pending = { ...failure, retrying: true }

    failures.set(addonId, pending)
    subscribers.forEach(subscriber => subscriber())

    try {
        await failure.retry()

        if (failures.get(addonId) === pending) {
            dismissAddonFailure(addonId)
        }
    } catch (error) {
        if (failures.get(addonId) === pending) {
            reportAddonFailure({
                addonId,
                error: error instanceof Error ? error : new Error(String(error)),
                retry: failure.retry,
            })
        }
    }
}

export function dismissAddonFailure(addonId: string) {
    if (!failures.delete(addonId)) {
        return
    }

    subscribers.forEach(subscriber => subscriber())
}
