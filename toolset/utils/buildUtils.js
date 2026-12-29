const { stageRebuildAsar } = require('./incrementalAsar.js');
const { minifyTree } = require('./minifyTree.js');
const { validateAsarUnpacked } = require('./asarUnpacked.js');

function createBuildUtils(runtime, { packageUtils, extractUtils, integrityUtils, appControlUtils, zstdUtils }) {
    const { asar, fs, fsp, path, semver, crypto, execSync, execFileSync, execFileAsync, execAsync } = runtime.deps;
    const { REPO_ROOT, SRC_PATH, EXTRACTED_DIR_PATH, DEFAULT_DIST_PATH, MINIFIED_SRC_PATH, DIRECT_DIST_PATH, OXFMT_CONFIG_PATH } = runtime.constants;

    let dependencyInstallation = Promise.resolve();

    function installModuleDependencies(directory, environment = process.env, installations) {
        if (installations?.has(directory)) return installations.get(directory);
        // Yarn installations share a cache; serialize them while module builds run in parallel.
        const installation = dependencyInstallation.then(() => execAsync('yarn install --immutable', { cwd: directory, env: environment, windowsHide: true }));
        installations?.set(directory, installation);
        dependencyInstallation = installation.catch(() => installations?.delete(directory));
        return installation;
    }

    function hashDirFiltered(dir, ignore = ['node_modules', 'dist', 'build', '.build-meta.json', '.git', '.yarn', '.DS_Store']) {
        const hash = crypto.createHash('sha256');

        function walk(currentPath) {
            const entries = fs.readdirSync(currentPath, { withFileTypes: true });
            for (const entry of entries) {
                if (ignore.includes(entry.name)) {
                    continue;
                }

                const fullPath = path.join(currentPath, entry.name);
                if (entry.isDirectory()) {
                    walk(fullPath);
                } else {
                    const contents = fs.readFileSync(fullPath);
                    hash.update(JSON.stringify([path.relative(dir, fullPath), contents.length]));
                    hash.update(contents);
                }
            }
        }

        walk(dir);
        return hash.digest('hex');
    }

    function getNativeBuildKey(nativeDir, backend, rustBuild) {
        return crypto
            .createHash('sha256')
            .update(
                JSON.stringify({
                    sourcesHash: hashDirFiltered(nativeDir, ['node_modules', 'dist', 'build', 'target', '.build-meta.json', '.git', '.DS_Store']),
                    backend,
                    rustBuild,
                    abi: process.versions.modules,
                    platform: process.platform,
                    arch: process.arch,
                }),
            )
            .digest('hex');
    }

    function getNativeModuleBuildInfo(moduleName) {
        const nativeDir = path.join(REPO_ROOT, 'native', moduleName);
        const configPath = path.join(nativeDir, 'native-build.json');
        const config = fs.existsSync(configPath) ? JSON.parse(fs.readFileSync(configPath, 'utf8')) : null;
        const backend = config?.backend;
        if (backend !== 'rust') {
            throw new Error(`Неизвестный backend ${backend} для ${moduleName}`);
        }
        const rustBuild = require(path.join(nativeDir, 'build-rust.js')).getRustBuildInfo();
        const targetName = config.targetName;
        if (!targetName) {
            throw new Error('Не указан targetName нативного модуля');
        }

        const destDir = path.join(REPO_ROOT, 'src', 'main', 'native_modules', targetName);
        const destArtifact = path.join(destDir, rustBuild.artifactName);
        const metaPath = path.join(destDir, '.build-meta.json');
        const buildKey = getNativeBuildKey(nativeDir, backend, rustBuild);
        const jsDir = path.join(nativeDir, 'js');
        const wrappersPresent = !fs.existsSync(jsDir) || fs.readdirSync(jsDir).every((file) => fs.existsSync(path.join(destDir, file)));
        const upToDate = wrappersPresent && fs.existsSync(destArtifact) && fs.existsSync(metaPath) && JSON.parse(fs.readFileSync(metaPath, 'utf8')).buildKey === buildKey;

        return {
            backend,
            builtArtifact: rustBuild.builtArtifact,
            buildKey,
            destDir,
            destArtifact,
            metaPath,
            moduleName,
            nativeDir,
            targetName,
            upToDate,
        };
    }

    async function getNativeModuleBuildInfos() {
        if (process.platform !== 'win32') return [];
        const nativeDir = path.join(REPO_ROOT, 'native');
        const modules = (await fsp.readdir(nativeDir, { withFileTypes: true }))
            .filter((entry) => entry.isDirectory() && fs.existsSync(path.join(nativeDir, entry.name, 'native-build.json')))
            .map((entry) => entry.name);
        return modules.map(getNativeModuleBuildInfo);
    }

    async function buildNativeModule(moduleName, info = getNativeModuleBuildInfo(moduleName)) {
        if (info.upToDate) {
            console.log(`Нативный модуль ${info.targetName} актуален, сборка пропущена`);
            return;
        }

        console.log(`Сборка нативного модуля: ${info.targetName} (${info.backend})`);
        await execFileAsync(process.execPath, [path.join(info.nativeDir, 'build-rust.js')], {
            cwd: info.nativeDir,
            windowsHide: true,
            maxBuffer: 16 * 1024 * 1024,
        });

        await stageNativeModule(info.nativeDir, info.destArtifact, info.builtArtifact);

        fs.writeFileSync(
            info.metaPath,
            JSON.stringify(
                {
                    buildKey: info.buildKey,
                    backend: info.backend,
                    builtAt: new Date().toISOString(),
                },
                null,
                2,
            ),
        );

        console.log(`Модуль ${info.targetName} собран`);
    }

    async function stageNativeModule(nativeDir, destArtifact, binary) {
        const destDir = path.dirname(destArtifact);
        await fsp.mkdir(destDir, { recursive: true });
        if (Buffer.isBuffer(binary)) await fsp.writeFile(destArtifact, binary);
        else await fsp.copyFile(binary, destArtifact);
        const jsDir = path.join(nativeDir, 'js');
        if (fs.existsSync(jsDir)) {
            for (const file of await fsp.readdir(jsDir)) {
                await fsp.copyFile(path.join(jsDir, file), path.join(destDir, file));
            }
        }
    }

    async function buildNativeModules(modules) {
        console.log('Собираю нативные модули');
        modules ??= await getNativeModuleBuildInfos();

        const moduleBuilds = await Promise.allSettled(modules.map((moduleInfo) => buildNativeModule(moduleInfo.moduleName, moduleInfo)));
        const buildErrors = moduleBuilds.filter((result) => result.status === 'rejected').map((result) => result.reason);
        if (buildErrors.length) {
            throw new AggregateError(buildErrors, `Не удалось собрать нативные модули: ${buildErrors.map((error) => error.message).join('; ')}`);
        }
    }

    function readWebBuildMeta(metaPath) {
        try {
            return JSON.parse(fs.readFileSync(metaPath, 'utf8'));
        } catch (error) {
            if (error.code === 'ENOENT' || error instanceof SyntaxError) return null;
            throw error;
        }
    }

    function webOutputHash(outputDir, outputPaths) {
        for (const file of outputPaths) {
            const stat = fs.lstatSync(file, { throwIfNoEntry: false });
            if (!stat?.isFile() || !stat.size) return null;
        }
        return hashDirFiltered(outputDir, []);
    }

    function isWebBuildCurrent(metaPath, buildKey, outputDir, outputPaths) {
        const meta = readWebBuildMeta(metaPath);
        return meta?.buildKey === buildKey && !!meta.outputHash && meta.outputHash === webOutputHash(outputDir, outputPaths);
    }

    function saveWebBuildMeta({ metaPath, buildKey, outputDir, outputPaths }) {
        const outputHash = webOutputHash(outputDir, outputPaths);
        if (!outputHash) throw new Error(`Отсутствуют обязательные файлы сборки в ${outputDir}`);
        fs.writeFileSync(metaPath, JSON.stringify({ buildKey, outputHash, builtAt: new Date().toISOString() }, null, 2));
    }

    function webYarnConfigHash() {
        const hash = crypto.createHash('sha256');
        for (const dir of [REPO_ROOT, path.join(REPO_ROOT, 'webModules')]) {
            const file = path.join(dir, '.yarnrc.yml');
            hash.update(fs.existsSync(file) ? fs.readFileSync(file) : '').update('\0');
        }
        return hash.digest('hex');
    }

    function getMiniPlayerBuildInfo(force = false) {
        const miniPlayerDir = path.join(REPO_ROOT, 'webModules', 'miniplayer');
        const metaPath = path.join(miniPlayerDir, '.build-meta.json');

        if (!fs.existsSync(miniPlayerDir)) {
            return {
                exists: false,
                force,
                metaPath,
                miniPlayerDir,
                upToDate: false,
            };
        }

        const buildKey = crypto
            .createHash('sha256')
            .update(
                JSON.stringify({
                    sourcesHash: hashDirFiltered(miniPlayerDir),
                    yarnConfig: webYarnConfigHash(),
                    node: process.version,
                    platform: process.platform,
                    arch: process.arch,
                }),
            )
            .digest('hex');

        const outputDir = path.join(SRC_PATH, 'main', 'lib', 'miniplayer', 'renderer');
        const outputPaths = ['index.html', 'renderer.js'].map((name) => path.join(outputDir, name));

        return {
            buildKey,
            exists: true,
            force,
            metaPath,
            miniPlayerDir,
            outputDir,
            outputPaths,
            upToDate: !force && isWebBuildCurrent(metaPath, buildKey, outputDir, outputPaths),
        };
    }

    async function buildMiniPlayer(force = false) {
        const info = getMiniPlayerBuildInfo(force);

        if (!info.exists) {
            console.log('Миниплеер не найден, сборка пропущена');
            return;
        }

        if (info.upToDate) {
            console.log('Миниплеер актуален, сборка пропущена');
            return;
        }

        console.log('Сборка миниплеера...');
        console.time('Миниплеер собран');

        await installModuleDependencies(info.miniPlayerDir);

        await execAsync('yarn run build', {
            cwd: info.miniPlayerDir,
            windowsHide: true,
        });

        console.timeEnd('Миниплеер собран');

        saveWebBuildMeta(info);

        console.log('Миниплеер успешно собран');
    }

    const rendererWebModules = {
        runtime: {
            destinationDirName: 'pulsesync-runtime',
            displayName: 'PulseSync Runtime',
            outputFileName: 'runtime.js',
            projectDirName: 'pulsesyncRuntime',
        },
        webHost: {
            destinationDirName: 'pulsesync-web',
            displayName: 'PulseSync WebHost',
            outputFileName: 'host.js',
            requiredOutputFileNames: ['host.js', 'host.css', 'isolated.js'],
            projectDirName: 'pulsesyncWebHost',
            sourceProjectDirNames: ['pulsesyncSettings', 'pulsesyncRuntime'],
        },
    };

    function getRendererWebModuleBuildInfo(moduleConfig, force = false) {
        const moduleDir = path.join(REPO_ROOT, 'webModules', moduleConfig.projectDirName);
        const outputDir = path.join(moduleDir, 'dist');
        const outputPath = path.join(outputDir, moduleConfig.outputFileName);
        const outputPaths = (moduleConfig.requiredOutputFileNames ?? [moduleConfig.outputFileName]).map((fileName) => path.join(outputDir, fileName));
        const metaPath = path.join(moduleDir, '.build-meta.json');

        if (!fs.existsSync(moduleDir)) {
            return {
                exists: false,
                force,
                metaPath,
                moduleConfig,
                moduleDir,
                outputDir,
                outputPath,
                upToDate: false,
            };
        }

        const buildKey = crypto
            .createHash('sha256')
            .update(
                JSON.stringify({
                    sourcesHash: hashDirFiltered(moduleDir),
                    yarnConfig: webYarnConfigHash(),
                    sharedHash: hashDirFiltered(path.join(REPO_ROOT, 'webModules', 'shared')),
                    sourceProjectsHash: (moduleConfig.sourceProjectDirNames ?? []).map((projectDirName) => ({
                        projectDirName,
                        hash: hashDirFiltered(path.join(REPO_ROOT, 'webModules', projectDirName)),
                    })),
                    node: process.version,
                    platform: process.platform,
                    arch: process.arch,
                }),
            )
            .digest('hex');

        return {
            buildKey,
            exists: true,
            force,
            metaPath,
            moduleConfig,
            moduleDir,
            outputDir,
            outputPath,
            outputPaths,
            upToDate: !force && isWebBuildCurrent(metaPath, buildKey, outputDir, outputPaths),
        };
    }

    async function buildRendererWebModule(moduleConfig, force, installations) {
        const info = getRendererWebModuleBuildInfo(moduleConfig, force);

        if (!info.exists) {
            throw new Error(`${moduleConfig.displayName} не найден`);
        }

        if (info.upToDate) {
            console.log(`${moduleConfig.displayName} актуален, сборка пропущена`);
            return info;
        }

        console.log(`Сборка ${moduleConfig.displayName}...`);
        console.time(`${moduleConfig.displayName} собран`);

        const environment = { ...process.env };
        const inheritedPath = Object.entries(environment).find(([key]) => key.toLowerCase() === 'path')?.[1] ?? '';
        for (const key of Object.keys(environment)) {
            if (key.toLowerCase() === 'path') delete environment[key];
        }
        environment[process.platform === 'win32' ? 'Path' : 'PATH'] = `${path.join(info.moduleDir, 'node_modules', '.bin')}${path.delimiter}${inheritedPath}`;

        const installDirectories = [
            ...(moduleConfig.sourceProjectDirNames ?? []).map((projectDirName) => path.join(REPO_ROOT, 'webModules', projectDirName)),
            info.moduleDir,
        ];

        for (const installDirectory of installDirectories) {
            await installModuleDependencies(installDirectory, environment, installations);
        }

        await execAsync('yarn run build', {
            cwd: info.moduleDir,
            windowsHide: true,
            env: environment,
        });

        console.timeEnd(`${moduleConfig.displayName} собран`);

        saveWebBuildMeta(info);

        console.log(`${moduleConfig.displayName} успешно собран`);
        return { ...info, force: false, upToDate: true };
    }

    function rendererOutputMatches(source, destination) {
        if (!fs.lstatSync(destination, { throwIfNoEntry: false })?.isDirectory()) return false;

        const entries = fs.readdirSync(source, { withFileTypes: true });
        const installedNames = new Set(fs.readdirSync(destination));
        if (entries.length !== installedNames.size) return false;

        return entries.every((entry) => {
            if (!installedNames.has(entry.name)) return false;
            const from = path.join(source, entry.name);
            const to = path.join(destination, entry.name);
            if (entry.isDirectory()) return rendererOutputMatches(from, to);
            if (!entry.isFile()) return false;

            const installed = fs.lstatSync(to, { throwIfNoEntry: false });
            if (!installed?.isFile()) return false;
            const original = fs.statSync(from);
            return original.size === installed.size && original.mode === installed.mode && fs.readFileSync(from).equals(fs.readFileSync(to));
        });
    }

    async function installRendererWebModuleBuild(moduleConfig, sourcePath, info = getRendererWebModuleBuildInfo(moduleConfig, false)) {
        if (!info.exists || !info.outputPaths.every((requiredOutputPath) => fs.existsSync(requiredOutputPath))) {
            throw new Error(`Не найден собранный ${moduleConfig.displayName}`);
        }

        const destination = path.join(sourcePath, 'app', moduleConfig.destinationDirName);
        try {
            if (rendererOutputMatches(info.outputDir, destination)) return null;
        } catch (error) {
            if (error.code !== 'ENOENT' && error.code !== 'ENOTDIR') throw error;
        }

        await fsp.rm(destination, { recursive: true, force: true });
        await fsp.mkdir(path.dirname(destination), { recursive: true });
        await fsp.cp(info.outputDir, destination, { recursive: true, force: true });
        return destination;
    }

    const getWebHostBuildInfo = (force = false) => getRendererWebModuleBuildInfo(rendererWebModules.webHost, force);
    const buildWebHost = (force = false, installations) => buildRendererWebModule(rendererWebModules.webHost, force, installations);
    const installWebHostBuild = (sourcePath, info) => installRendererWebModuleBuild(rendererWebModules.webHost, sourcePath, info);
    const getRuntimeBuildInfo = (force = false) => getRendererWebModuleBuildInfo(rendererWebModules.runtime, force);
    const buildRuntime = (force = false, installations) => buildRendererWebModule(rendererWebModules.runtime, force, installations);
    const installRuntimeBuild = (sourcePath, info) => installRendererWebModuleBuild(rendererWebModules.runtime, sourcePath, info);

    async function resolveBuildSource(srcPath = SRC_PATH) {
        const workPath = await extractUtils.resolvePathShortcut(srcPath);

        if (!workPath) {
            console.error('Прервано. Не удалось резолвнуть --src');
            return undefined;
        }

        return workPath;
    }

    function installSourceDependencies(workPath) {
        const extractedRelativePath = path.relative(EXTRACTED_DIR_PATH, workPath);
        if (extractedRelativePath && extractedRelativePath !== '..' && !extractedRelativePath.startsWith(`..${path.sep}`) && !path.isAbsolute(extractedRelativePath)) {
            const packageJson = JSON.parse(fs.readFileSync(path.join(workPath, 'package.json'), 'utf8'));
            for (const [name, versionRange] of Object.entries(packageJson.dependencies ?? {})) {
                const dependencyPackagePath = path.join(workPath, 'node_modules', name, 'package.json');
                if (!fs.existsSync(dependencyPackagePath)) {
                    throw new Error(`В извлечённом билде отсутствует зависимость ${name}. Повторно извлеките полный app.asar: ${workPath}`);
                }

                const dependencyPackage = JSON.parse(fs.readFileSync(dependencyPackagePath, 'utf8'));
                if (dependencyPackage.name !== name || !semver.satisfies(dependencyPackage.version, versionRange)) {
                    throw new Error(
                        `В извлечённом билде зависимость ${name}@${dependencyPackage.version} не соответствует ${versionRange}. Повторно извлеките app.asar: ${workPath}`,
                    );
                }
            }

            console.log('Используются встроенные зависимости из извлечённого app.asar');
            return;
        }

        if (workPath.includes('@pretty')) return;
        // CI installs the package before signing. Re-linking it here could overwrite the signed prebuild.
        if (process.env.GITHUB_ACTIONS === 'true' && process.env.PULSESYNC_SIGNED_SOURCE === path.resolve(workPath)) return;
        const manifest = JSON.parse(fs.readFileSync(path.join(workPath, 'package.json'), 'utf8'));
        const installCommand = manifest.packageManager?.startsWith('yarn@4.') ? 'yarn install --immutable' : 'corepack yarn@1.22.22 install --frozen-lockfile';
        execSync(installCommand, {
            cwd: workPath,
            stdio: 'pipe',
        });
    }

    async function prepareMinifiedBuildSource(workPath) {
        await fsp.rm(MINIFIED_SRC_PATH, { recursive: true, force: true });
        const source = path.resolve(workPath);
        await minifyTree(source, MINIFIED_SRC_PATH, new Set(getArchiveExclusions(source)), path.join(runtime.constants.TEMP_DIR, 'oxc-cache.json'));
        return MINIFIED_SRC_PATH;
    }

    function getDevelopmentDependencyPaths(workPath) {
        const root = path.resolve(workPath);
        const manifestPath = path.join(root, 'package.json');
        if (!fs.existsSync(manifestPath)) return [];
        const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));
        const developmentNames = Object.keys(manifest.devDependencies ?? {});
        if (!developmentNames.length) return [];

        const packages = new Map();
        function resolvePackage(name, fromDirectory) {
            let directory = fromDirectory;
            while (true) {
                if (path.basename(directory) !== 'node_modules') {
                    const modulesDirectory = path.join(directory, 'node_modules');
                    const packageDirectory = path.join(modulesDirectory, name);
                    const packagePath = path.join(packageDirectory, 'package.json');
                    if (fs.existsSync(packagePath)) {
                        if (!packages.has(packagePath)) {
                            packages.set(packagePath, { directory: packageDirectory, modulesDirectory, manifest: JSON.parse(fs.readFileSync(packagePath, 'utf8')) });
                        }
                        return packages.get(packagePath);
                    }
                }
                if (directory === root) return null;
                directory = path.dirname(directory);
            }
        }

        function collect(names) {
            const found = new Map();
            const pending = names.map((name) => resolvePackage(name, root)).filter(Boolean);
            while (pending.length) {
                const dependency = pending.pop();
                if (found.has(dependency.directory)) continue;
                found.set(dependency.directory, dependency);
                const dependencies = { ...dependency.manifest.dependencies, ...dependency.manifest.optionalDependencies, ...dependency.manifest.peerDependencies };
                for (const name of Object.keys(dependencies)) {
                    const child = resolvePackage(name, dependency.directory);
                    if (child) pending.push(child);
                }
            }
            return found;
        }

        function binPaths(dependency) {
            const bin = dependency.manifest.bin;
            const names = typeof bin === 'string' ? [dependency.manifest.name.split('/').pop()] : Object.keys(bin ?? {});
            return names.flatMap((name) => ['', '.cmd', '.ps1'].map((suffix) => path.join(dependency.modulesDirectory, '.bin', `${name}${suffix}`)));
        }

        const production = collect(Object.keys({ ...manifest.dependencies, ...manifest.optionalDependencies, ...manifest.peerDependencies }));
        const development = collect(developmentNames);
        const productionBins = new Set([...production.values()].flatMap(binPaths));
        const excluded = new Set();
        for (const dependency of development.values()) {
            if (production.has(dependency.directory)) continue;
            excluded.add(dependency.directory);
            for (const binPath of binPaths(dependency)) {
                if (!productionBins.has(binPath)) excluded.add(binPath);
            }
        }
        const scopes = new Set([...development.keys()].map((directory) => path.dirname(directory)).filter((directory) => path.basename(directory).startsWith('@')));
        for (const scope of scopes) {
            if (fs.readdirSync(scope).every((name) => excluded.has(path.join(scope, name)))) excluded.add(scope);
        }
        return [...excluded];
    }

    function getArchiveExclusions(workPath) {
        return [
            ...getDevelopmentDependencyPaths(workPath),
            path.join(workPath, 'main', 'native_modules', 'set_iconic_thumbnail'),
            ...['.yarn', '.yarnrc.yml', 'yarn.lock', '.oxfmtrc.json', 'vendor'].map((name) => path.join(workPath, name)),
            ...(process.platform === 'win32' && process.arch === 'x64' ? [] : [path.join(workPath, 'main', 'native_modules', 'pulsesync_hotkeys')]),
        ];
    }

    async function archiveAsar(workPath, destDir, { beforeReplace, incremental = false } = {}) {
        workPath = path.resolve(workPath);
        const excludedPaths = getArchiveExclusions(workPath);
        const ignoredPaths = excludedPaths.flatMap((directory) => {
            const pattern = directory.split(path.sep).join('/');
            return [pattern, `${pattern}/**`];
        });
        let stagingDirectory;
        try {
            if (beforeReplace || incremental) {
                const destinationDirectory = path.dirname(path.resolve(destDir));
                await fsp.mkdir(destinationDirectory, { recursive: true });
                stagingDirectory = await fsp.mkdtemp(path.join(destinationDirectory, '.pulsesync-build-'));
            }

            const archivePath = stagingDirectory ? path.join(stagingDirectory, 'app.asar') : destDir;
            await fsp.rm(`${archivePath}.unpacked`, { recursive: true, force: true });
            const unpackDir = '{**/node_modules/{sharp,@img,@pulsesync/electron-taskbar-thumbnail/prebuilds},main/native_modules/pulsesync_hotkeys}';
            const pack = () => asar.createPackageWithOptions(workPath, archivePath, { unpackDir, globOptions: { ignore: ignoredPaths } });
            let rebuild;
            if (incremental) {
                rebuild = await stageRebuildAsar({
                    asar,
                    source: workPath,
                    destination: path.resolve(destDir),
                    staged: archivePath,
                    cachePath: path.join(runtime.constants.TEMP_DIR, 'rebuild-asar.json'),
                    excludedPaths,
                    unpackDir,
                    pack,
                });
            } else {
                await pack();
            }

            if (stagingDirectory) {
                await beforeReplace?.();
                await fsp.rm(`${destDir}.unpacked`, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
                if (fs.existsSync(`${archivePath}.unpacked`)) {
                    await fsp.rename(`${archivePath}.unpacked`, `${destDir}.unpacked`);
                }
                await fsp.rename(archivePath, destDir);
            }
            await rebuild?.saveCache?.();
            return rebuild?.mode ?? 'full';
        } finally {
            if (stagingDirectory) {
                await fsp.rm(stagingDirectory, { recursive: true, force: true });
            }
        }
    }

    async function installReadyAsar(source, { beforeReplace, afterReplace }) {
        const destination = DIRECT_DIST_PATH;
        const installedUnpacked = `${destination}.unpacked`;
        // Keep rollback files outside the macOS bundle while it is being signed.
        const stagingParent = path.dirname(process.platform === 'darwin' ? runtime.constants.MAC_APP_PATH : destination);
        const stagingDirectory = await fsp.mkdtemp(path.join(stagingParent, '.pulsesync-install-'));
        const stagedArchive = path.join(stagingDirectory, 'app.asar');
        const stagedUnpacked = `${stagedArchive}.unpacked`;
        const rollbackMoves = [];
        let rollbackFailed = false;

        async function move(from, to) {
            await fsp.rename(from, to);
            rollbackMoves.unshift([to, from]);
        }

        try {
            await fsp.copyFile(source, stagedArchive);
            const sourceUnpacked = `${source}.unpacked`;
            const unpackedStat = fs.statSync(sourceUnpacked, { throwIfNoEntry: false });
            if (unpackedStat && !unpackedStat.isDirectory()) {
                throw new Error(`Ожидалась папка ${sourceUnpacked}`);
            }
            if (unpackedStat) {
                await fsp.cp(sourceUnpacked, stagedUnpacked, { recursive: true, verbatimSymlinks: true });
            }
            let unpackedCount;
            try {
                unpackedCount = await validateAsarUnpacked(asar, stagedArchive, unpackedStat ? stagedUnpacked : installedUnpacked);
            } catch (error) {
                throw new Error(`Не удалось проверить ASAR и app.asar.unpacked для ${source}: ${error.message}`, { cause: error });
            }

            await beforeReplace();
            await move(destination, path.join(stagingDirectory, 'previous.asar'));
            if ((unpackedStat || unpackedCount === 0) && fs.existsSync(installedUnpacked)) {
                await move(installedUnpacked, path.join(stagingDirectory, 'previous.asar.unpacked'));
            }
            if (unpackedStat) {
                await move(stagedUnpacked, installedUnpacked);
            }
            await move(stagedArchive, destination);
            await afterReplace();
        } catch (error) {
            try {
                for (const [from, to] of rollbackMoves) {
                    await fsp.rename(from, to);
                }
            } catch (rollbackError) {
                rollbackFailed = true;
                throw new AggregateError([error, rollbackError], `Не удалось восстановить прежний ASAR. Временные файлы сохранены в ${stagingDirectory}`);
            }
            throw error;
        } finally {
            if (!rollbackFailed) {
                await fsp.rm(stagingDirectory, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
            }
        }
    }

    async function cleanupBuildArtifacts(cleanupPaths) {
        for (const cleanupPath of cleanupPaths.reverse()) {
            await fsp.rm(cleanupPath, { recursive: true, force: true });
        }
    }

    async function build(
        { srcPath = SRC_PATH, destDir = DEFAULT_DIST_PATH, noMinify = false, noNativeModules = false, beforeReplace } = {
            srcPath: SRC_PATH,
            destDir: DEFAULT_DIST_PATH,
            noMinify: false,
            noNativeModules: false,
        },
    ) {
        let workPath = await resolveBuildSource(srcPath);

        if (!workPath) {
            return false;
        }

        const cleanupPaths = [];
        const versionSync = await packageUtils.syncModVersion(workPath);

        if (versionSync.changed) {
            console.log(`Версия мода синхронизирована: ${versionSync.oldVersion ?? 'не задана'} -> ${versionSync.newVersion}`);
        }

        installSourceDependencies(workPath);
        const installations = new Map();
        const moduleBuilds = await Promise.allSettled([
            buildMiniPlayer(),
            buildWebHost(false, installations).then((info) => installWebHostBuild(workPath, info)),
            buildRuntime(false, installations).then((info) => installRuntimeBuild(workPath, info)),
            ...(!noNativeModules && process.platform !== 'darwin' ? [buildNativeModules()] : []),
        ]);
        const buildErrors = moduleBuilds.filter((result) => result.status === 'rejected').map((result) => result.reason);
        if (buildErrors.length) {
            throw new AggregateError(buildErrors, `Не удалось собрать модули: ${buildErrors.map((error) => error.message).join('; ')}`);
        }

        try {
            if (!noMinify) {
                console.log('Минификация...');
                console.time('Минификация завершена');
                await prepareMinifiedBuildSource(workPath);
                console.timeEnd('Минификация завершена');
                workPath = MINIFIED_SRC_PATH;
                cleanupPaths.push(MINIFIED_SRC_PATH);
            }

            console.log(`Архивация из ${workPath} в ${destDir}`);
            console.time('Архивация завершена');
            await archiveAsar(workPath, destDir, { beforeReplace });
            console.timeEnd('Архивация завершена');
        } finally {
            await cleanupBuildArtifacts(cleanupPaths);

            if (cleanupPaths.includes(MINIFIED_SRC_PATH)) {
                console.log('Временный минифицированный код удалён');
            }
        }
    }

    async function prepareReleaseAsarArtifact(asarPath = DEFAULT_DIST_PATH) {
        console.log(`Подготовка zstd-артефакта для релиза: ${asarPath}.zst`);
        console.time('Подготовка zstd-артефакта завершена');
        const artifactPath = await zstdUtils.ensureCompressedAsarArtifact(asarPath);
        console.timeEnd('Подготовка zstd-артефакта завершена');
        return artifactPath;
    }

    async function buildDirectly(src, noMinify = false, noNativeModules = false, forceOpen = false) {
        if (process.platform === 'darwin' && integrityUtils.checkIfSystemIntegrityProtectionEnabled()) {
            console.log('System Integrity Protection включён. Отключите SIP для File System и попробуйте снова.');
            return false;
        }

        let shouldReopen = false;

        await build({
            srcPath: src,
            destDir: DIRECT_DIST_PATH,
            noMinify,
            noNativeModules,
            beforeReplace: async () => {
                integrityUtils.rememberCurrentAsarHash(DIRECT_DIST_PATH);
                shouldReopen = await appControlUtils.closeYandexMusic();
            },
        });

        await new Promise((resolve) => setTimeout(resolve, 1000));
        await integrityUtils.bypassAsarIntegrity();

        if (shouldReopen || forceOpen) {
            console.log('Запуск Яндекс Музыки...');
            await appControlUtils.launchYandexMusic();
            console.log('Яндекс Музыка запущена');
        }
    }

    async function spoof(type = 'extracted', targetVersion = undefined) {
        console.log('Спуфинг версии package...');
        console.time('Спуфинг завершён');
        const versions = await extractUtils.getLatestYMVersion(type);
        console.log('Последняя версия YM', versions);
        const version = targetVersion ?? versions.version;
        const result = await packageUtils.modifyPackage({ version, buildInfo: { ...versions.buildInfo, VERSION: version } });

        console.timeEnd('Спуфинг завершён');
        console.log('Спуфнуто с', result.oldVersion, 'до', result.newVersion);
        return result;
    }

    async function prettifySource({ srcPath, destDir } = {}) {
        const resolvedSrc = srcPath ?? (await extractUtils.getLatestExtractedSrcDir());
        if (!resolvedSrc) {
            return undefined;
        }

        const resolvedDest = destDir ?? path.join(path.dirname(resolvedSrc), `${path.basename(resolvedSrc, '@pure')}@pretty`);
        console.log('Форматирование через Oxfmt');
        console.time('Форматирование завершено');

        await fsp.rm(resolvedDest, { recursive: true, force: true });
        await fsp.cp(resolvedSrc, resolvedDest, { recursive: true, force: true });

        const files = require('fast-glob').sync('**/*.{js,jsx,mjs,cjs,ts,tsx,mts,cts,json,jsonc,json5,css,scss,less,html,htm,md,mdx,yml,yaml,vue,svelte,graphql,gql}', {
            cwd: resolvedDest,
            absolute: true,
            dot: true,
            onlyFiles: true,
            followSymbolicLinks: false,
            ignore: ['**/node_modules/**', '**/.webpack/**', '**/.idea/**', '**/out/**', '**/ReactDevTools/**', '**/temp_build/**'],
        });
        const oxfmt = path.join(REPO_ROOT, 'node_modules/oxfmt/bin/oxfmt');
        for (let i = 0; i < files.length; i += 50) {
            execFileSync(process.execPath, [oxfmt, '--config', OXFMT_CONFIG_PATH, ...files.slice(i, i + 50)], { stdio: 'inherit' });
        }
        console.timeEnd('Форматирование завершено');
        console.log(`Результат pretty: ${resolvedDest}`);

        return {
            srcPath: resolvedSrc,
            destDir: resolvedDest,
        };
    }

    async function prettifyLatestPure(options = {}) {
        return prettifySource(options);
    }

    return {
        build,
        archiveAsar,
        buildMiniPlayer,
        buildRuntime,
        buildWebHost,
        buildNativeModule,
        stageNativeModule,
        buildNativeModules,
        cleanupBuildArtifacts,
        getMiniPlayerBuildInfo,
        getRuntimeBuildInfo,
        getWebHostBuildInfo,
        getNativeModuleBuildInfos,
        installRuntimeBuild,
        installReadyAsar,
        installSourceDependencies,
        installWebHostBuild,
        prepareReleaseAsarArtifact,
        prepareMinifiedBuildSource,
        resolveBuildSource,
        buildDirectly,
        spoof,
        prettifySource,
        prettifyLatestPure,
    };
}

module.exports = {
    createBuildUtils,
};
