const { pathToFileURL } = require('node:url');

const WEB_HOST_PORT = 5173;
const MINIPLAYER_PORT = 5174;
const DEV_HOST = '127.0.0.1';

function createDevUtils(runtime, { appControlUtils }) {
    const { fs, path, execSync, spawn } = runtime.deps;
    const { REPO_ROOT, SRC_PATH } = runtime.constants;

    const webModulesDir = path.join(REPO_ROOT, 'webModules');
    const webHostDir = path.join(webModulesDir, 'pulsesyncWebHost');
    const runtimeDir = path.join(webModulesDir, 'pulsesyncRuntime');
    const settingsDir = path.join(webModulesDir, 'pulsesyncSettings');
    const miniPlayerDir = path.join(webModulesDir, 'miniplayer');
    const webHostUrl = `http://${DEV_HOST}:${WEB_HOST_PORT}`;
    const miniPlayerUrl = `http://${DEV_HOST}:${MINIPLAYER_PORT}`;

    function ensureProjectDependencies(projectDir) {
        const vitePackagePath = path.join(projectDir, 'node_modules', 'vite', 'package.json');
        if (fs.existsSync(vitePackagePath)) return;

        console.log(`[dev] Установка зависимостей ${path.relative(REPO_ROOT, projectDir)}...`);
        execSync('corepack yarn install --immutable', {
            cwd: projectDir,
            env: process.env,
            stdio: 'inherit',
        });
    }

    async function importProjectVite(projectDir) {
        const viteEntryPath = path.join(projectDir, 'node_modules', 'vite', 'dist', 'node', 'index.js');
        return import(pathToFileURL(viteEntryPath).href);
    }

    async function startViteServer(projectDir, port, configFileName, { resources, signal }) {
        const vite = await importProjectVite(projectDir);
        const server = await vite.createServer({
            configFile: path.join(projectDir, configFileName),
            root: projectDir,
            server: {
                host: DEV_HOST,
                port,
                strictPort: true,
            },
        });

        resources.push(server);
        if (signal.aborted) return;
        await server.listen();
        server.printUrls();
    }

    function waitForInitialBuild(watcher, displayName, signal) {
        return new Promise((resolve, reject) => {
            const cleanup = () => {
                watcher.off('event', handleEvent);
                watcher.off('close', handleClose);
                signal.removeEventListener('abort', handleAbort);
            };
            const handleAbort = () => {
                cleanup();
                resolve();
            };
            const handleClose = () => {
                cleanup();
                reject(new Error(`${displayName}: watcher остановлен до завершения начальной сборки`));
            };
            const handleEvent = (event) => {
                if (event.code === 'END') {
                    cleanup();
                    console.log(`[dev] ${displayName}: начальная сборка готова`);
                    resolve();
                } else if (event.code === 'ERROR') {
                    cleanup();
                    reject(event.error);
                }
            };

            watcher.on('event', handleEvent);
            watcher.on('close', handleClose);
            signal.addEventListener('abort', handleAbort);
        });
    }

    async function startWatchBuild(projectDir, configFileName, outDir, displayName, { resources, signal }) {
        const vite = await importProjectVite(projectDir);
        const watcher = await vite.build({
            configFile: path.join(projectDir, configFileName),
            root: projectDir,
            build: {
                emptyOutDir: false,
                outDir,
                watch: {},
            },
        });

        resources.push(watcher);
        if (signal.aborted) return;
        if (!watcher || typeof watcher.on !== 'function') {
            throw new Error(`${displayName}: Vite не вернул build watcher`);
        }

        await waitForInitialBuild(watcher, displayName, signal);
    }

    function resolveElectronExecutable() {
        const electronModulePath = require.resolve('electron', { paths: [REPO_ROOT] });
        return require(electronModulePath);
    }

    async function start() {
        [webHostDir, runtimeDir, settingsDir, miniPlayerDir].forEach(ensureProjectDependencies);

        await appControlUtils.closeYandexMusic();

        const controller = new AbortController();
        const { signal } = controller;
        const startup = { resources: [], signal };
        let startupTasks = [];
        let electronProcess;
        let mainWatcher;
        let restartTimer;
        let restartRequested = false;
        let resolveFinished;
        const finished = new Promise((resolve) => {
            resolveFinished = resolve;
        });

        const closeResource = async (resource) => {
            try {
                await resource?.close?.();
            } catch (error) {
                console.warn('[dev] Не удалось корректно остановить ресурс:', error.message);
            }
        };

        const shutdown = async () => {
            if (signal.aborted) return finished;
            controller.abort();
            clearTimeout(restartTimer);
            mainWatcher?.close();
            mainWatcher = undefined;

            if (electronProcess && !electronProcess.killed) electronProcess.kill();
            electronProcess = undefined;

            // Vite может открыть порт уже после вызова close(), если listen() ещё выполняется.
            await Promise.allSettled(startupTasks);
            await Promise.all(startup.resources.reverse().map(closeResource));
            resolveFinished();
        };

        const spawnElectron = () => {
            if (signal.aborted) return;

            console.log('[dev] Запуск Electron из src...');
            electronProcess = spawn(resolveElectronExecutable(), [SRC_PATH], {
                cwd: REPO_ROOT,
                env: {
                    ...process.env,
                    PULSESYNC_DEV: '1',
                    PULSESYNC_WEB_HOST_DEV_URL: webHostUrl,
                    PULSESYNC_MINIPLAYER_DEV_URL: miniPlayerUrl,
                    PULSESYNC_DEV_RESOURCES_PATH: path.dirname(runtime.constants.DIRECT_DIST_PATH),
                },
                stdio: 'inherit',
            });

            electronProcess.once('exit', (code, exitSignal) => {
                electronProcess = undefined;
                if (signal.aborted) return;
                if (restartRequested) {
                    restartRequested = false;
                    spawnElectron();
                    return;
                }

                console.log(`[dev] Electron завершён${exitSignal ? ` (${exitSignal})` : ` с кодом ${code ?? 0}`}`);
                void shutdown();
            });
        };

        const scheduleElectronRestart = (fileName) => {
            if (signal.aborted || restartRequested) return;
            clearTimeout(restartTimer);
            restartTimer = setTimeout(() => {
                if (signal.aborted) return;
                console.log(`[dev] Изменён src/main/${fileName}. Перезапуск Electron...`);
                restartRequested = true;
                if (electronProcess) {
                    if (!electronProcess.killed) electronProcess.kill();
                } else {
                    restartRequested = false;
                    spawnElectron();
                }
            }, 250);
        };

        const handleSignal = () => void shutdown();
        process.once('SIGINT', handleSignal);
        process.once('SIGTERM', handleSignal);

        try {
            console.log('[dev] Запуск Vite HMR для PulseSync WebHost и настроек...');
            console.log('[dev] Запуск Vite HMR для миниплеера...');
            console.log('[dev] Запуск watch-сборок PulseSync Runtime и isolated runtime...');
            startupTasks = [
                startViteServer(webHostDir, WEB_HOST_PORT, 'vite.config.ts', startup),
                startViteServer(miniPlayerDir, MINIPLAYER_PORT, 'vite.config.js', startup),
                startWatchBuild(runtimeDir, 'vite.config.ts', path.join(SRC_PATH, 'app', 'pulsesync-runtime'), 'PulseSync Runtime', startup),
                startWatchBuild(webHostDir, 'vite.isolated.config.ts', path.join(SRC_PATH, 'app', 'pulsesync-web'), 'PulseSync isolated runtime', startup),
            ];
            await Promise.all(startupTasks);
            if (signal.aborted) return await finished;

            mainWatcher = fs.watch(path.join(SRC_PATH, 'main'), { recursive: true }, (_eventType, fileName) => {
                const normalizedFileName = String(fileName ?? '').replaceAll('\\', '/');
                if (!normalizedFileName || normalizedFileName.startsWith('lib/miniplayer/renderer/')) return;
                scheduleElectronRestart(normalizedFileName);
            });

            spawnElectron();
            console.log('[dev] Dev-режим запущен. Нажмите Ctrl+C для остановки.');
            await finished;
        } catch (error) {
            await shutdown();
            throw error;
        } finally {
            process.off('SIGINT', handleSignal);
            process.off('SIGTERM', handleSignal);
        }
    }

    return {
        start,
    };
}

module.exports = {
    createDevUtils,
};
