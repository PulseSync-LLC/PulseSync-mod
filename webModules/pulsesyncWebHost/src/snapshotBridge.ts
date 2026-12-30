type SnapshotReader = () => Promise<unknown>

export function createSnapshotBridge(
    name: string,
    connect: (receive: (value: unknown) => void) => SnapshotReader | undefined,
    apply: (value: unknown, isCurrent: () => boolean) => boolean | Promise<boolean>,
) {
    let read: SnapshotReader | undefined
    let generation = 0
    let retryDelay = 500
    let retryTimer: number | undefined
    let queue = Promise.resolve()

    function retry() {
        if (retryTimer !== undefined) {
            return
        }

        retryTimer = window.setTimeout(() => {
            retryTimer = undefined
            void refresh()
        }, retryDelay)
        retryDelay = Math.min(retryDelay * 2, 15_000)
    }

    function receive(value: unknown) {
        const current = ++generation

        window.clearTimeout(retryTimer)
        retryTimer = undefined
        queue = queue.then(async () => {
            if (current !== generation) {
                return
            }

            try {
                await apply(value, () => current === generation)
                retryDelay = 500
            } catch (error) {
                console.error(`[PulseSync WebHost] Failed to apply ${name} snapshot:`, error)

                if (current === generation) {
                    retry()
                }
            }
        })
    }

    async function refresh() {
        const current = generation

        try {
            read ??= connect(receive)

            if (!read) {
                retry()

                return
            }

            const snapshot = await read()

            if (current === generation) {
                receive(snapshot)
            }
        } catch (error) {
            if (current === generation) {
                console.warn(`[PulseSync WebHost] Failed to request ${name} snapshot:`, error)
                retry()
            }
        }
    }

    return () => {
        if (!read && retryTimer === undefined) {
            void refresh()
        }
    }
}
