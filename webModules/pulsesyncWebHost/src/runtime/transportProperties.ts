export function copyTransportProperties(value: object, limit: number, convert: (item: unknown) => unknown) {
    let keys: string[]

    try {
        keys = Object.keys(value)
    } catch {
        return null
    }

    const result: Record<string, unknown> = Object.create(null)

    for (let index = 0; index < keys.length && index < limit; index++) {
        const key = keys[index]

        try {
            const item = convert(Reflect.get(value, key))

            if (item !== undefined) {
                result[key] = item
            }
        } catch {
            // A failing getter should not drop the rest of the snapshot.
        }
    }

    return result
}
