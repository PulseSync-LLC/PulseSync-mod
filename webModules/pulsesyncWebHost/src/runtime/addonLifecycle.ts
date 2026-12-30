import type { Cleanup, PulseSyncAddonApi } from '../contracts'

type AddonLifecycle = Pick<PulseSyncAddonApi, 'signal' | 'onCleanup' | 'setTimeout' | 'setInterval' | 'listen'>

function invokeAddonCallback(callback: () => unknown, report: (error: unknown) => void) {
    try {
        const result = callback()

        if (result !== undefined) {
            void Promise.resolve(result).catch(report)
        }
    } catch (error) {
        report(error)
    }
}

export function runAddonCleanup(
    cleanup: () => unknown,
    report: (error: unknown) => void = error => console.error('[PulseSync] Addon cleanup failed', error),
) {
    invokeAddonCallback(cleanup, report)
}

export function subscribeAddonListener<T extends unknown[]>(
    signal: AbortSignal,
    label: string,
    subscribe: (callback: (...args: T) => void) => unknown,
    listener: (...args: T) => unknown,
): Cleanup {
    signal.throwIfAborted()

    if (typeof listener !== 'function') {
        return () => {}
    }

    let registering = true
    let failure: { error: unknown } | undefined
    const report = (error: unknown) => {
        if (registering) {
            failure = { error }
        } else {
            console.error(`[PulseSync] Addon listener failed: ${label}`, error)
        }
    }
    const cleanup = subscribe((...args) => {
        if (!signal.aborted && !failure) {
            invokeAddonCallback(() => listener(...args), report)
        }
    })

    registering = false

    const unsubscribe = typeof cleanup === 'function' ? (cleanup as Cleanup) : () => {}

    if (failure) {
        runAddonCleanup(unsubscribe)
        throw failure.error
    }

    return unsubscribe
}

export function createAddonLifecycle(signal: AbortSignal): AddonLifecycle {
    const cleanups = new Set<() => void>()
    const onCleanup = (cleanup: () => void) => {
        let active = true
        const dispose = () => {
            if (!active) {
                return
            }

            active = false
            cleanups.delete(dispose)
            runAddonCleanup(cleanup)
        }

        if (signal.aborted) {
            dispose()
        } else {
            cleanups.add(dispose)
        }

        return dispose
    }

    signal.addEventListener(
        'abort',
        () => {
            for (const cleanup of [...cleanups]) {
                cleanup()
            }
        },
        { once: true },
    )

    return Object.freeze({
        signal,
        onCleanup,
        setTimeout(callback, delayMs) {
            signal.throwIfAborted()

            const timer = window.setTimeout(() => {
                dispose()
                callback()
            }, delayMs)
            const dispose = onCleanup(() => window.clearTimeout(timer))

            return dispose
        },
        setInterval(callback, delayMs) {
            signal.throwIfAborted()

            const timer = window.setInterval(callback, delayMs)

            return onCleanup(() => window.clearInterval(timer))
        },
        listen(target, type, listener, options) {
            signal.throwIfAborted()
            target.addEventListener(type, listener, options)

            return onCleanup(() => target.removeEventListener(type, listener, options))
        },
    } satisfies AddonLifecycle)
}
