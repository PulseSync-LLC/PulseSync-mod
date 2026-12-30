// Only successful builds populate web caches. Native outputs have a separate, verified save step.
const misses = JSON.parse(process.env.STATE_web || '[]');
if (misses.length) {
    const { saveCache } = await import('@actions/cache');
    await Promise.all(
        misses.map(async ({ key, paths }) => {
            try {
                const id = await saveCache(paths, key);
                if (id < 0) console.warn(`::warning::Cache not saved for ${key}`);
            } catch {
                console.warn(`::warning::Could not save ${key}`);
            }
        }),
    );
}
