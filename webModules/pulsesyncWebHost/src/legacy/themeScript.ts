const activeThemes = new Set<() => void>()
let previousClearAll: typeof window.clearAll

const clearActiveThemeTimers = () => {
    for (const clear of activeThemes) {
        clear()
    }
}

export function attachLegacyThemeTimers(script: HTMLScriptElement) {
    const pending = new Map<number, number | undefined>()
    let disposed = false

    const clear = (id?: number) => {
        if (id !== undefined) {
            const cleanup = pending.get(id)

            if (cleanup !== undefined) {
                window.clearTimeout(cleanup)
            }

            pending.delete(id)
        }

        window.clearTimeout(id)
    }
    const clearAll = () => {
        for (const id of pending.keys()) {
            clear(id)
        }
    }

    const timers = {
        setTimeout(handler: TimerHandler, delay?: number, ...args: unknown[]) {
            if (disposed) {
                return 0
            }

            if (typeof handler !== 'function') {
                // Let the browser execute string timers with its usual scope and CSP.
                const id = window.setTimeout(handler, delay, ...args)

                pending.set(
                    id,
                    window.setTimeout(() => pending.delete(id), delay),
                )

                return id
            }

            const id = window.setTimeout(() => {
                pending.delete(id)
                Reflect.apply(handler, window, args)
            }, delay)

            pending.set(id, undefined)

            return id
        },
        setInterval(handler: TimerHandler, delay?: number, ...args: unknown[]) {
            if (disposed) {
                return 0
            }

            const id = window.setInterval(handler, delay, ...args)

            pending.set(id, undefined)

            return id
        },
        clearTimeout: clear,
        clearInterval: clear,
        clearAll,
    }

    // Only explicit timer lookups use this view. Normal Window identity and DOM methods stay native.
    const timerReceiver = new Proxy(window, {
        get(target, key) {
            return Object.hasOwn(timers, key) ? Reflect.get(timers, key) : Reflect.get(target, key, target)
        },
    })

    Object.assign(script, {
        themeTimers: timers,
        themeTimerOwner: (owner: unknown) => (owner === window ? timerReceiver : owner),
    })

    if (!activeThemes.size) {
        previousClearAll = window.clearAll
        window.clearAll = clearActiveThemeTimers
    }

    activeThemes.add(clearAll)

    return () => {
        disposed = true
        clearAll()

        activeThemes.delete(clearAll)

        if (!activeThemes.size) {
            if (window.clearAll === clearActiveThemeTimers) {
                if (previousClearAll) {
                    window.clearAll = previousClearAll
                } else {
                    delete window.clearAll
                }
            }

            previousClearAll = undefined
        }
    }
}

export function wrapLegacyThemeScript(code: string, receivers: [number, number][] = []) {
    let owner = '__psThemeTimerOwner'

    while (code.includes(owner)) {
        owner += '_'
    }

    let start = 0
    const parts: string[] = []

    for (const [from, to] of receivers) {
        if (from < start || to <= from || to > code.length) {
            continue
        }

        parts.push(code.slice(start, from), owner, '(', code.slice(from, to), ')')
        start = to
    }

    parts.push(code.slice(start))

    return `(function({setTimeout,setInterval,clearTimeout,clearInterval,clearAll},${owner}){
        try {
            ${parts.join('')}
        } catch(e) { document.currentScript.themeError = { cause: e }; }
        finally { document.currentScript.themeFinished = true; }
    })(document.currentScript.themeTimers,document.currentScript.themeTimerOwner);`
}
