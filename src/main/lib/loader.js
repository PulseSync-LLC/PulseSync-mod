'use strict';
var __importDefault =
    (this && this.__importDefault) ||
    function (mod) {
        return mod && mod.__esModule ? mod : { default: mod };
    };
Object.defineProperty(exports, '__esModule', { value: true });
exports.loader = void 0;
const promises_1 = __importDefault(require('node:fs/promises'));
const node_path_1 = __importDefault(require('node:path'));
const electron_1 = require('electron');
const { pathToFileURL } = require('node:url');
const { serveRendererDocument } = require('./rendererDocument.js');
const path = node_path_1.default;
const fs = promises_1.default;
const { isSafeDecodedPathname } = require('./desktopPolicy.js');
function isPathInsideDirectory(directoryPath, filePath) {
    const normalizedDirectoryPath = path.resolve(directoryPath);
    const normalizedFilePath = path.resolve(filePath);
    const relativePath = path.relative(normalizedDirectoryPath, normalizedFilePath);
    return relativePath === '' || (relativePath !== '..' && !relativePath.startsWith(`..${path.sep}`) && !path.isAbsolute(relativePath));
}
const notFound = () => new Response(null, { status: 404 });
function createArchiveLookup(buildPath) {
    const archive = path.dirname(buildPath);
    if (path.extname(archive) !== '.asar' || !require('original-fs').statSync(archive, { throwIfNoEntry: false })?.isFile()) return;

    // Electron 38 constructs deprecated fs.Stats for both stat and lstat inside ASAR.
    // Dirents retain link types. Share each immutable directory listing across concurrent requests.
    const directories = new Map();
    return async (filePath) => {
        const directory = path.dirname(filePath);
        let entries = directories.get(directory);
        if (!entries) {
            entries = fs
                .readdir(directory, { withFileTypes: true })
                .then((items) => new Map(items.map((item) => [item.name, item])))
                .catch((error) => {
                    directories.delete(directory);
                    throw error;
                });
            directories.set(directory, entries);
        }
        return (await entries).get(path.basename(filePath));
    };
}
const isSafeFileProtocolPathToServe = async (buildPath, filePath, lstat = fs.lstat) => {
    const normalizedBuildPath = path.resolve(buildPath);
    const normalizedFilePath = path.resolve(filePath);
    if (!isPathInsideDirectory(normalizedBuildPath, normalizedFilePath)) {
        return false;
    }
    try {
        const [realBuildPath, realFilePath] = await Promise.all([fs.realpath(normalizedBuildPath), fs.realpath(normalizedFilePath)]);
        if (!isPathInsideDirectory(realBuildPath, realFilePath)) return false;
        const relativeSegments = path.relative(normalizedBuildPath, normalizedFilePath).split(path.sep).filter(Boolean);
        let currentPath = normalizedBuildPath;
        const segmentPaths = relativeSegments.map((segment) => {
            currentPath = path.join(currentPath, segment);
            return currentPath;
        });
        const results = await Promise.all(segmentPaths.map((segmentPath) => lstat(segmentPath)));
        if (results.some((result) => !result || result.isSymbolicLink())) {
            return false;
        }
    } catch (error) {
        return false;
    }
    return true;
};
const resolveFileProtocolPath = (buildPath, pathname) => {
    const normalizedBuildPath = path.resolve(buildPath);
    let decodedPathname;
    try {
        decodedPathname = decodeURIComponent(pathname);
    } catch (error) {
        return null;
    }
    if (!isSafeDecodedPathname(decodedPathname)) {
        return null;
    }
    const filePath = path.resolve(normalizedBuildPath, `.${decodedPathname}`);
    if (!isPathInsideDirectory(normalizedBuildPath, filePath)) {
        return null;
    }
    return filePath;
};
const resolvePath = async (filePath, stat = fs.stat) => {
    try {
        const extension = path.extname(filePath);
        const normalizedFilePath = filePath && extension ? filePath : `${filePath}.html`;
        const result = await stat(normalizedFilePath);
        if (!result) return null;
        if (result.isFile()) {
            return normalizedFilePath;
        }
        if (result.isDirectory()) {
            return await resolvePath(path.join(normalizedFilePath, 'index.html'), stat);
        }
    } catch (error) {}
    return null;
};
const loader = (options) => {
    const serveOptions = {
        ...options,
    };
    serveOptions.buildPath = node_path_1.default.resolve(electron_1.app.getAppPath(), options.buildPath);
    const archiveLookup = createArchiveLookup(serveOptions.buildPath);
    const fileProtocolHandler = async (request) => {
        let url;
        try {
            url = new URL(request.url);
        } catch {
            return notFound();
        }
        if (url.protocol !== `${serveOptions.protocol}:` || url.hostname !== serveOptions.hostname || url.port || url.username || url.password) {
            return notFound();
        }
        const pathname = url.pathname;
        const filePath = resolveFileProtocolPath(serveOptions.buildPath, pathname);
        if (!filePath) {
            return notFound();
        }
        const resolvedIndexPath = await resolvePath(filePath, archiveLookup);
        const fileExtension = node_path_1.default.extname(filePath);
        if (!resolvedIndexPath && fileExtension && !['.html', '.asar'].includes(fileExtension)) return notFound();
        const responsePath = resolvedIndexPath || path.join(serveOptions.buildPath, pathname === '/' ? 'index.html' : 'not-found.html');
        if (!(await isSafeFileProtocolPathToServe(serveOptions.buildPath, responsePath, archiveLookup))) return notFound();
        if (path.extname(responsePath).toLowerCase() === '.html') {
            return serveRendererDocument(responsePath);
        }
        const range = request.headers.get('range');
        return electron_1.net.fetch(pathToFileURL(responsePath).href, { headers: range ? { Range: range } : {} });
    };
    electron_1.protocol.registerSchemesAsPrivileged([
        {
            scheme: serveOptions.protocol,
            privileges: {
                standard: true,
                secure: true,
                allowServiceWorkers: true,
                supportFetchAPI: true,
                bypassCSP: serveOptions.bypassCSP,
                corsEnabled: serveOptions.isCorsEnabled,
            },
        },
    ]);
    electron_1.app.on('ready', () => {
        electron_1.session.defaultSession.protocol.handle(serveOptions.protocol, fileProtocolHandler);
    });
    return async (window, path) => {
        const pathname = path ? `/${path}` : '';
        await window.loadURL(`${serveOptions.protocol}://${serveOptions.hostname}${pathname}`);
    };
};
exports.loader = loader;

exports.resolveFileProtocolPath = resolveFileProtocolPath;
exports.isSafeFileProtocolPathToServe = isSafeFileProtocolPathToServe;
