'use strict';
Object.defineProperty(exports, '__esModule', { value: true });
const electron_1 = require('electron');

const events_js_1 = require('../../events');
const config_js_1 = require('../../config');
const store_js_1 = require('../store.js');
const playerActions_js_1 = require('../../types/playerActions.js');
const fs = require('node:fs');
const path = require('node:path');
const { performance } = require('node:perf_hooks');
const { release } = require('node:os');
const { pulseSyncDevConfig } = require('../pulsesyncDevConfig.js');
const Logger_js_1 = require('../../packages/logger/Logger.js');
const thumbnailDrawner = require('./thumbnailDrawner.js');
const { durations: reactionDurations, dislikeSkipDelay, getReaction } = require('./thumbnailReactions.js');
const taskBarExtensionLogger = new Logger_js_1.Logger('TaskBarExtension');

const sharp = require('./sharp.js');
const WM_DWMSENDICONICLIVEPREVIEWBITMAP = 0x0326;
let taskbarSupport;
let ownsLivePreviewHook = false;
let taskbarWindow;
let thumbnail;
let failedThumbnailMode = null;
let playerState;
let assets = { dark: {}, light: {} };
let systemTheme = electron_1.nativeTheme.shouldUseDarkColorsForSystemIntegratedUI ? 'dark' : 'light';

const THUMBNAIL_TRANSITION_DURATION_MS = 300;
const THUMBNAIL_PLAY_STATE_TRANSITION_DURATION_MS = 100;
const TASKBAR_PLAY_STATE_SETTLE_MS = 50;
const THUMBNAIL_TRANSITION_FPS = 60;
const THUMBNAIL_ANIMATION_GRACE_MS = 5000;
const usesModernWindowsTaskbar = process.platform === 'win32' && Number(release().split('.')[2]) >= 26100;
const COVER_REQUEST_TIMEOUT_MS = 10000;

let thumbnailRenderRequestId = 0;
let thumbnailAnimationToken = 0;
let lastThumbnailRenderState = null;
let lastThumbnailPresentationMode = null;
let lastThumbnailRequestStateKey = null;
let activeThumbnailAnimation = null;
let pendingDislike = null;
let pendingTaskbarPlayState = null;
let nativeThemeListener = null;
let lastThumbarStateKey = null;
const defaultTrackCoverBufferCache = new Map();
let defaultTrackCoverTemplate = null;
const DEFAULT_TRACK_COVER_SIZE = 200;

let transitionAnimationDeadline = 0;

const pushTransitionAnimationDeadline = (value = THUMBNAIL_ANIMATION_GRACE_MS) => {
    transitionAnimationDeadline = Date.now() + value;
};

const isInTransitionAnimationDeadline = () => {
    return transitionAnimationDeadline >= Date.now();
};

/**
 * Простой LRU-кэш на Map.
 * Самый старый элемент всегда первый в map.keys().
 */
class LRUCache {
    constructor(limit = 100) {
        if (!Number.isInteger(limit) || limit <= 0) {
            throw new Error('limit must be a positive integer');
        }

        this.limit = limit;
        this.map = new Map();
    }

    get size() {
        return this.map.size;
    }

    get(key) {
        if (!this.map.has(key)) {
            return undefined;
        }

        const value = this.map.get(key);

        // Обновляем "свежесть"
        this.map.delete(key);
        this.map.set(key, value);

        return value;
    }

    set(key, value) {
        if (this.map.has(key)) {
            this.map.delete(key);
            this.map.set(key, value);
            return;
        }

        if (this.map.size >= this.limit) {
            const oldestKey = this.map.keys().next().value;
            this.map.delete(oldestKey);
        }

        this.map.set(key, value);
    }

    has(key) {
        return this.map.has(key);
    }

    delete(key) {
        return this.map.delete(key);
    }

    clear() {
        this.map.clear();
    }
}

/**
 * Кэш уже загруженных изображений.
 * key = image url
 * value = Buffer
 */
const imageBufferCache = new LRUCache(100);
const renderedThumbnailBufferCache = new LRUCache(24);

/**
 * Хранилище активных запросов.
 * Нужен для дедупликации: если один и тот же URL уже качается,
 * второй запрос просто ждёт тот же Promise.
 */
const pendingImageRequests = new Map();

/**
 * Загружает картинку по URL с LRU-кэшированием и дедупликацией in-flight запросов.
 * @param {string | undefined} url
 * @returns {Promise<Buffer | undefined>}
 */
const getImageBufferCached = async (url) => {
    if (!url) {
        return undefined;
    }

    const cachedBuffer = imageBufferCache.get(url);
    if (cachedBuffer) {
        taskBarExtensionLogger.log(`Image cache hit: ${url}`);
        return cachedBuffer;
    }

    if (pendingImageRequests.has(url)) {
        taskBarExtensionLogger.log(`Image request joined pending: ${url}`);
        return pendingImageRequests.get(url);
    }

    const requestPromise = (async () => {
        taskBarExtensionLogger.log(`Image cache miss, fetching: ${url}`);

        const response = await fetch(url, { signal: AbortSignal.timeout(COVER_REQUEST_TIMEOUT_MS) });

        if (!response.ok) {
            throw new Error(`Failed to fetch image ${url}: HTTP ${response.status}`);
        }

        const arrayBuffer = await response.arrayBuffer();
        const imageBuffer = Buffer.from(arrayBuffer);

        imageBufferCache.set(url, imageBuffer);

        taskBarExtensionLogger.log(`Image cached: ${url}. Cache size: ${imageBufferCache.size}`);

        return imageBuffer;
    })();

    pendingImageRequests.set(url, requestPromise);

    try {
        return await requestPromise;
    } finally {
        pendingImageRequests.delete(url);
    }
};

const waitForThumbnailFrame = async (presentAt) => {
    const delayMs = presentAt - performance.now();
    if (delayMs <= 0) return;
    if (taskbarSupport) return taskbarSupport.waitForFrame(delayMs);
    await new Promise((resolve) => setTimeout(resolve, delayMs));
};

const getThumbnailTransitionDurationMs = (transitionDirection) => {
    if (transitionDirection === 'play-state') {
        return THUMBNAIL_PLAY_STATE_TRANSITION_DURATION_MS;
    }

    return reactionDurations[transitionDirection] ?? THUMBNAIL_TRANSITION_DURATION_MS;
};

const getThumbnailTransitionFrameCount = (transitionDurationMs) => {
    return Math.max(1, Math.round((transitionDurationMs / 1000) * THUMBNAIL_TRANSITION_FPS));
};

const getDefaultTrackCoverTemplate = () => {
    if (defaultTrackCoverTemplate) {
        return defaultTrackCoverTemplate;
    }

    defaultTrackCoverTemplate = fs.readFileSync(path.join(__dirname, 'assets/defaultTrackCover.svg'), 'utf8');
    return defaultTrackCoverTemplate;
};

const getDefaultTrackCoverBuffer = async (variant = systemTheme, size = DEFAULT_TRACK_COVER_SIZE) => {
    const cacheKey = `${variant}:${size}`;
    const cachedBuffer = defaultTrackCoverBufferCache.get(cacheKey);
    if (cachedBuffer) {
        return cachedBuffer;
    }

    const palette = variant === 'light' ? { background: '#dadada', icon: '#666666' } : { background: '#202020', icon: '#ffffff80' };

    const svg = getDefaultTrackCoverTemplate()
        .replace('width="200"', `width="${size}"`)
        .replace('height="200"', `height="${size}"`)
        .replace('__BACKGROUND__', palette.background)
        .replace('__ICON__', palette.icon);

    let buffer;

    if (sharp) {
        buffer = await sharp(Buffer.from(svg)).resize(size, size).png().toBuffer();
    } else {
        buffer = electron_1.nativeImage
            .createFromDataURL(`data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`)
            .resize({ width: size, height: size })
            .toPNG();
    }

    defaultTrackCoverBufferCache.set(cacheKey, buffer);
    return buffer;
};

const getTrackCoverUrl = (track) => {
    if (!track) {
        return undefined;
    }

    const trackId = typeof track.id === 'string' ? track.id : '';
    const isGenerative = trackId.startsWith('generative');
    const source = (isGenerative ? track.imageUrl : track.coverUri) || track.coverUri || track.imageUrl;
    if (!source) {
        return undefined;
    }

    return `https://${source}`.replace('%%', '200x200');
};

const getTrackImageBuffer = async (track) => {
    if (!track) {
        return undefined;
    }

    const coverUrl = getTrackCoverUrl(track);
    if (!coverUrl) {
        return getDefaultTrackCoverBuffer();
    }

    try {
        return await getImageBufferCached(coverUrl);
    } catch (error) {
        taskBarExtensionLogger.warn(`Failed to load cover for track ${track.id ?? 'unknown'}, using default cover.`, error);
        return getDefaultTrackCoverBuffer();
    }
};

const createThumbnailRenderState = (playerState, currentTrackBuffer, previousTrackBuffer, nextTrackBuffer, isRepeatOne) => {
    const previousTrack = isRepeatOne ? currentTrackBuffer : previousTrackBuffer;
    const nextTrack = isRepeatOne ? currentTrackBuffer : nextTrackBuffer;
    return {
        previousTrack,
        currentTrack: currentTrackBuffer,
        nextTrack,
        rating: playerState.rating,
        previousDisliked: isRepeatOne ? playerState.rating === 'disliked' : playerState.previousDisliked,
        nextDisliked: isRepeatOne ? playerState.rating === 'disliked' : playerState.nextDisliked,
        isPlaying: !playerState.isPaused,
        isRepeatOne,
        isShuffled: !!playerState.actionsStore?.shuffle,
        trackId: playerState.track?.id ?? null,
        previousTrackId: previousTrack ? (isRepeatOne ? (playerState.track?.id ?? null) : (playerState.previousTrack?.id ?? null)) : null,
        nextTrackId: nextTrack ? (isRepeatOne ? (playerState.track?.id ?? null) : (playerState.nextTrack?.id ?? null)) : null,
        trackImageKey: getTrackCoverUrl(playerState.track) ?? null,
        previousTrackImageKey: previousTrack
            ? isRepeatOne
                ? (getTrackCoverUrl(playerState.track) ?? null)
                : (getTrackCoverUrl(playerState.previousTrack) ?? null)
            : null,
        nextTrackImageKey: nextTrack ? (isRepeatOne ? (getTrackCoverUrl(playerState.track) ?? null) : (getTrackCoverUrl(playerState.nextTrack) ?? null)) : null,
    };
};

const getThumbnailRenderStateKey = (renderState) => {
    if (!renderState) {
        return null;
    }

    return [
        renderState.trackId ?? '',
        renderState.trackImageKey ?? '',
        renderState.previousTrackId ?? '',
        renderState.previousTrackImageKey ?? '',
        renderState.nextTrackId ?? '',
        renderState.nextTrackImageKey ?? '',
        renderState.rating === 'disliked' ? '1' : '0',
        renderState.previousDisliked ? '1' : '0',
        renderState.nextDisliked ? '1' : '0',
        renderState.isPlaying ? '1' : '0',
        renderState.isRepeatOne ? '1' : '0',
        renderState.isShuffled ? '1' : '0',
    ].join(':');
};

const getRenderedThumbnailCacheKey = ({ width, height, contentWidth }, renderState) => {
    return `${systemTheme}:${width}x${height}:${contentWidth}:${getThumbnailRenderStateKey(renderState)}`;
};

const hasFullThumbar = (actions) => Boolean(actions?.shuffle || actions?.repeat);

const getThumbnailFrame = (size, actions) => {
    const { width, height } = size ?? {};
    // Keep the full bitmap for the seven-button toolbar and reserve 8 transparent pixels on the right.
    const contentWidth = usesModernWindowsTaskbar && width === 200 && height === 109 && hasFullThumbar(actions) ? 192 : width;
    return { width, height, contentWidth };
};

const getThumbnailRequestStateKey = (playerState) => {
    if (!playerState?.track) {
        return null;
    }

    const store = getActionsStoreObject(playerState.actionsStore);
    const isRepeatOne = store.repeat === 'one';

    return [
        systemTheme,
        hasFullThumbar(playerState.availableActions) ? '7' : '5',
        playerState.track?.id ?? '',
        getTrackCoverUrl(playerState.track) ?? '',
        isRepeatOne ? (playerState.track?.id ?? '') : (playerState.previousTrack?.id ?? ''),
        isRepeatOne ? (getTrackCoverUrl(playerState.track) ?? '') : (getTrackCoverUrl(playerState.previousTrack) ?? ''),
        isRepeatOne ? (playerState.track?.id ?? '') : (playerState.nextTrack?.id ?? ''),
        isRepeatOne ? (getTrackCoverUrl(playerState.track) ?? '') : (getTrackCoverUrl(playerState.nextTrack) ?? ''),
        playerState.isPaused ? '0' : '1',
        playerState.rating ?? '',
        playerState.previousDisliked ? '1' : '0',
        playerState.nextDisliked ? '1' : '0',
        isRepeatOne ? '1' : '0',
        store.shuffle ? '1' : '0',
    ].join(':');
};

const createFallbackThumbnailRenderState = (renderState) => {
    if (!renderState) {
        return null;
    }

    return {
        previousTrack: null,
        currentTrack: renderState.currentTrack,
        rating: renderState.rating,
        nextTrack: null,
        isPlaying: renderState.isPlaying,
        isRepeatOne: renderState.isRepeatOne,
        isShuffled: renderState.isShuffled,
        trackId: renderState.trackId,
        previousTrackId: null,
        nextTrackId: null,
        trackImageKey: renderState.trackImageKey,
        previousTrackImageKey: null,
        nextTrackImageKey: null,
    };
};

const getThumbnailTransitionDirection = (fromRenderState, toRenderState) => {
    if (!fromRenderState?.trackId || !toRenderState?.trackId) {
        return null;
    }

    const isSameTrack = fromRenderState.trackId === toRenderState.trackId;
    if (isSameTrack && !!fromRenderState.isRepeatOne !== !!toRenderState.isRepeatOne) {
        return 'adjacent-replace';
    }

    if (!isSameTrack && fromRenderState.nextTrackId && fromRenderState.nextTrackId === toRenderState.trackId) {
        return 'forward';
    }

    if (!isSameTrack && fromRenderState.previousTrackId && fromRenderState.previousTrackId === toRenderState.trackId) {
        return 'backward';
    }

    if (
        fromRenderState.trackId === toRenderState.trackId &&
        fromRenderState.previousTrackId === toRenderState.previousTrackId &&
        !fromRenderState.nextTrackId &&
        !!toRenderState.nextTrackId
    ) {
        return 'next-appear';
    }

    if (
        isSameTrack &&
        (fromRenderState.previousTrackId !== toRenderState.previousTrackId ||
            fromRenderState.previousTrackImageKey !== toRenderState.previousTrackImageKey ||
            fromRenderState.nextTrackId !== toRenderState.nextTrackId ||
            fromRenderState.nextTrackImageKey !== toRenderState.nextTrackImageKey)
    ) {
        return 'adjacent-replace';
    }

    if (
        fromRenderState.trackId === toRenderState.trackId &&
        fromRenderState.previousTrackId === toRenderState.previousTrackId &&
        fromRenderState.nextTrackId === toRenderState.nextTrackId &&
        fromRenderState.isPlaying !== toRenderState.isPlaying
    ) {
        return 'play-state';
    }

    return null;
};

const renderThumbnailState = async (iconicThumbnail, frame, renderState, isCurrent, presentAt = null) => {
    const { width, height, contentWidth } = frame;
    const cacheKey = getRenderedThumbnailCacheKey(frame, renderState);
    let thumbnailBufferPromise = renderedThumbnailBufferCache.get(cacheKey);

    if (!thumbnailBufferPromise) {
        thumbnailBufferPromise = thumbnailDrawner
            .drawThumbnail(
                width,
                height,
                renderState.previousTrack,
                renderState.currentTrack,
                renderState.nextTrack,
                renderState.isPlaying,
                undefined,
                contentWidth,
                renderState,
            )
            .catch((error) => {
                renderedThumbnailBufferCache.delete(cacheKey);
                throw error;
            });
        renderedThumbnailBufferCache.set(cacheKey, thumbnailBufferPromise);
    }

    const thumbnailBuffer = await thumbnailBufferPromise;
    if (!isCurrent()) return null;
    if (presentAt !== null) {
        await waitForThumbnailFrame(presentAt);
        if (!isCurrent()) return null;
    }

    if (!thumbnailBuffer) {
        iconicThumbnail.setImage(renderState.currentTrack);
        return 'fallback';
    }
    iconicThumbnail.setRaw(thumbnailBuffer, { width, height, format: 'rgba' });
    return 'drawn';
};

const attachLivePreview = (window, controller) => {
    if (!taskbarSupport || window.isWindowMessageHooked(WM_DWMSENDICONICLIVEPREVIEWBITMAP)) return;
    // Peek uses the full window. Never send this capture to the thumbnail renderer.
    window.hookWindowMessage(WM_DWMSENDICONICLIVEPREVIEWBITMAP, async () => {
        try {
            const image = await window.capturePage();
            if (controller !== thumbnail || window.isDestroyed() || image.isEmpty()) return;
            const { width, height } = image.getSize();
            taskbarSupport.setLivePreview(window.getNativeWindowHandle(), image.toBitmap({ scaleFactor: 1 }), width, height);
        } catch (error) {
            if (controller === thumbnail) taskBarExtensionLogger.warn('Windows Peek failed:', error);
        }
    });
    ownsLivePreviewHook = true;
};

const attachThumbnail = (window, mode) => {
    const { TaskbarThumbnail } = require('@pulsesync/electron-taskbar-thumbnail');
    const tabIcon = path.join(pulseSyncDevConfig.resourcesPath ?? process.resourcesPath, 'assets', 'icon.ico');
    const controller = new TaskbarThumbnail(window, { mode, tabIcon });
    let requestedSize;
    try {
        controller.on('error', (error) => taskBarExtensionLogger.error('Thumbnail request failed:', error));
        controller.on('request', ({ width, height }) => {
            if (controller !== thumbnail) return;
            pushTransitionAnimationDeadline();
            const needsTransition = lastThumbnailPresentationMode === 'fallback' && !activeThumbnailAnimation;
            if (requestedSize?.width === width && requestedSize.height === height && !needsTransition) return;
            requestedSize = { width, height };
            // A transition captures its dimensions. Never present an old-size frame after a resize.
            cancelThumbnailAnimation();
            if (sharp) refreshIconicThumbnail();
        });
    } catch (error) {
        controller.dispose();
        throw error;
    }
    if (mode === 'direct') {
        try {
            attachLivePreview(window, controller);
        } catch (error) {
            taskBarExtensionLogger.warn('Windows Peek is unavailable:', error);
        }
    }
    taskBarExtensionLogger.log('Thumbnail mode:', mode);
    return controller;
};

const taskBarExtension = (window) => {
    if (taskbarWindow === window) return;
    cancelPendingDislike();
    cancelPendingTaskbarPlayState();
    clearIconicThumbnail();
    taskbarWindow = window;
    failedThumbnailMode = null;
    try {
        taskbarSupport = require('../../native_modules/taskbar_support/taskbar_support.node');
    } catch (error) {
        taskbarSupport = null;
        taskBarExtensionLogger.warn('Using standard frame timers. Direct mode Peek is unavailable:', error);
    }
    lastThumbarStateKey = null;
    loadAssets('dark');
    loadAssets('light');

    if (nativeThemeListener) {
        electron_1.nativeTheme.removeListener('updated', nativeThemeListener);
    }

    nativeThemeListener = () => {
        systemTheme = electron_1.nativeTheme.shouldUseDarkColorsForSystemIntegratedUI ? 'dark' : 'light';
        updateTaskbarExtension(window);
    };

    electron_1.nativeTheme.on('updated', nativeThemeListener);

    window.once('closed', () => {
        if (window !== taskbarWindow) return;
        cancelPendingDislike();
        cancelPendingTaskbarPlayState();
        clearIconicThumbnail();
        electron_1.nativeTheme.removeListener('updated', nativeThemeListener);
        nativeThemeListener = null;
        taskbarWindow = null;
        playerState = null;
        lastThumbarStateKey = null;
    });
};
exports.taskBarExtension = taskBarExtension;

const cancelPendingTaskbarPlayState = () => {
    if (pendingTaskbarPlayState) {
        clearTimeout(pendingTaskbarPlayState.timer);
        pendingTaskbarPlayState = null;
    }
};

const updateTaskbarPlayerState = (window, nextPlayerState) => {
    const nextState = createTaskbarPlayerStateSnapshot(nextPlayerState);
    const nextIsPaused = nextState.isPaused;

    if (!playerState?.track || !nextState.track || playerState.isPaused === nextIsPaused) {
        cancelPendingTaskbarPlayState();
        playerState = nextState;
        return;
    }

    // Track changes can briefly report paused. Settle only the taskbar presentation.
    nextState.isPaused = playerState.isPaused;
    playerState = nextState;
    if (pendingTaskbarPlayState?.isPaused === nextIsPaused && pendingTaskbarPlayState.window === window) return;

    cancelPendingTaskbarPlayState();
    const pending = { isPaused: nextIsPaused, window, timer: null };
    pendingTaskbarPlayState = pending;
    pending.timer = setTimeout(() => {
        if (pendingTaskbarPlayState !== pending) return;
        pendingTaskbarPlayState = null;
        if (window.isDestroyed() || !playerState?.track) return;
        playerState = { ...playerState, isPaused: nextIsPaused };
        updateTaskbarExtension(window);
    }, TASKBAR_PLAY_STATE_SETTLE_MS);
};

const cancelPendingDislike = () => {
    if (pendingDislike) clearTimeout(pendingDislike.timer);
    pendingDislike = null;
};

// Only a dislike initiated by this toolbar owns a skip. The player can publish the rating asynchronously.
const syncPendingDislike = (window) => {
    const pending = pendingDislike;
    if (!pending) return;
    if (pending.trackId !== playerState.track?.id || (pending.confirmed && playerState.rating !== 'disliked')) {
        cancelPendingDislike();
        return;
    }
    if (pending.confirmed || playerState.rating !== 'disliked') return;
    clearTimeout(pending.timer);
    pending.confirmed = true;
    pending.timer = setTimeout(() => {
        if (pending !== pendingDislike) return;
        pendingDislike = null;
        if (taskbarWindow !== window || window.isDestroyed() || playerState?.track?.id !== pending.trackId || playerState.rating !== 'disliked') return;
        events_js_1.sendPlayerAction(window, playerActions_js_1.PlayerActions.MOVE_FORWARD);
    }, dislikeSkipDelay);
};

const onPlayerStateChange = (window, newPlayerState) => {
    if (window !== taskbarWindow || window.isDestroyed()) return;

    if (typeof newPlayerState !== 'undefined') {
        const previous = playerState;
        updateTaskbarPlayerState(window, newPlayerState);
        syncPendingDislike(window);
        if (previous?.track?.id && previous.track.id === playerState.track?.id) {
            if (playerState.rating === 'disliked') {
                playerState.dislikedAt = getReaction(previous.rating, playerState.rating) === 'dislike' ? performance.now() : previous.dislikedAt;
            }
            // Queue details may arrive in several reports while Sharp is waiting for the new cover.
            playerState.dislikeFromId = previous.dislikeFromId;
        } else if (
            previous?.dislikedAt != null &&
            performance.now() - previous.dislikedAt < reactionDurations.dislike &&
            (previous.nextTrack?.id === playerState.track?.id || (!previous.nextTrack && playerState.previousTrack?.id === previous.track.id))
        ) {
            playerState.dislikeFromId = previous.track.id;
        }
    }

    updateTaskbarExtension(window);
};
exports.onPlayerStateChange = onPlayerStateChange;

const loadAssets = (variant) => {
    taskBarExtensionLogger.log(`Loading ${variant} assets...`);
    loadAsset('previous', variant, 'Previous');
    loadAsset('next', variant, 'Next');
    loadAsset('play', variant, 'Playing');
    loadAsset('pause', variant, 'Paused');
    loadAsset('like', variant, 'Like');
    loadAsset('liked', variant, 'Liked');
    loadAsset('dislike', variant, 'Dislike');
    loadAsset('disliked', variant, 'Disliked');
    loadAsset('shuffle', variant, 'Shuffle');
    loadAsset('shuffled', variant, 'Shuffled');
    loadAsset('repeat', variant, 'Repeat');
    loadAsset('repeated', variant, 'Repeated');
    loadAsset('one_repeated', variant, 'One repeated');
    taskBarExtensionLogger.log('Assets loaded: ' + variant);
};

const loadAsset = (name, variant, fileName) => {
    assets[variant][name] = electron_1.nativeImage.createFromPath(path.join(__dirname, `assets/${variant}/${fileName}.png`));
};

const getActionsAvailabilityObject = (availableActions) => {
    return {
        previousUnavailable: !availableActions?.moveBackward,
        nextUnavailable: !availableActions?.moveForward,
        repeatUnavailable: !availableActions?.repeat,
        shuffleUnavailable: !availableActions?.shuffle,
    };
};

const getActionsStoreObject = (actionsStore) => {
    return {
        repeat: actionsStore?.repeat,
        shuffle: actionsStore?.shuffle,
        liked: actionsStore?.isLiked,
        disliked: actionsStore?.isDisliked,
    };
};

const createTaskbarTrackSnapshot = (track) => {
    if (!track) return undefined;

    return {
        id: track.id,
        title: track.title,
        version: track.version,
        coverUri: track.coverUri,
        imageUrl: track.imageUrl,
        artists: track.artists?.map((artist) => ({ name: artist.name })),
    };
};

// The bridge reports ratings only for the current song. Carry known neighbours by ID, never by cover URL.
const wasDisliked = (id) => {
    if (!id || !playerState) return false;
    if (id === playerState.track?.id) return playerState.rating === 'disliked';
    if (id === playerState.previousTrack?.id) return playerState.previousDisliked;
    if (id === playerState.nextTrack?.id) return playerState.nextDisliked;
    return false;
};

const getTrackRating = (actions) => {
    if (actions?.isDisliked === true) return 'disliked';
    if (actions?.isLiked === true) return 'liked';
    // The player omits isLiked until the library has loaded.
    return actions?.isLiked === false && actions.isDisliked === false ? 'none' : null;
};

const createTaskbarPlayerStateSnapshot = (nextPlayerState) => {
    return {
        status: nextPlayerState?.status,
        rating: getTrackRating(nextPlayerState?.actionsStore),
        previousDisliked: wasDisliked(nextPlayerState?.previousTrack?.id),
        nextDisliked: wasDisliked(nextPlayerState?.nextTrack?.id),
        isPaused: !(typeof nextPlayerState?.isPlaying === 'boolean' ? nextPlayerState.isPlaying : nextPlayerState?.status === 'playing'),
        track: createTaskbarTrackSnapshot(nextPlayerState?.track),
        previousTrack: createTaskbarTrackSnapshot(nextPlayerState?.previousTrack),
        nextTrack: createTaskbarTrackSnapshot(nextPlayerState?.nextTrack),
        availableActions: nextPlayerState?.availableActions
            ? {
                  moveBackward: nextPlayerState.availableActions.moveBackward,
                  moveForward: nextPlayerState.availableActions.moveForward,
                  repeat: nextPlayerState.availableActions.repeat,
                  shuffle: nextPlayerState.availableActions.shuffle,
              }
            : undefined,
        actionsStore: {
            repeat: nextPlayerState?.actionsStore?.repeat,
            shuffle: nextPlayerState?.actionsStore?.shuffle,
            isLiked: nextPlayerState?.actionsStore?.isLiked,
            isDisliked: nextPlayerState?.actionsStore?.isDisliked,
        },
    };
};

const getThumbarStateKey = (state) => {
    const availability = getActionsAvailabilityObject(state?.availableActions);
    const store = getActionsStoreObject(state?.actionsStore);
    const artists = state?.track?.artists?.map((artist) => artist.name).join(',') ?? '';
    const dislikeButtonPosition = store_js_1.getModSettings()?.playerBarEnhancement?.changeDislikeButtonPos ? 'changed' : 'default';

    return [
        thumbnail?.mode ?? 'system',
        systemTheme,
        state?.track?.id ?? '',
        state?.track?.title ?? '',
        state?.track?.version ?? '',
        artists,
        state?.isPaused ? 'paused' : 'playing',
        availability?.previousUnavailable ? '0' : '1',
        availability?.nextUnavailable ? '0' : '1',
        availability?.repeatUnavailable ? '0' : '1',
        availability?.shuffleUnavailable ? '0' : '1',
        store?.repeat ?? '',
        store?.shuffle ? '1' : '0',
        store?.liked ? '1' : '0',
        store?.disliked ? '1' : '0',
        dislikeButtonPosition,
    ].join(':');
};

const clearTaskbarExtension = (window) => {
    lastThumbarStateKey = null;
    window.setThumbnailToolTip('');
    taskBarExtensionLogger.log(window.setThumbarButtons([]));
};

const getTooltipString = () => {
    let title = playerState.track?.title;
    if (playerState?.track?.version) {
        title = playerState.track.title + ` (${playerState.track.version})`;
    }

    return title + ' | ' + getArtist() + ' ― ' + config_js_1.config.meta.PRODUCT_NAME_LOCALIZED;
};

const getArtist = () => {
    const artistsArray = [...(playerState.track?.artists || [])];
    if (!artistsArray[0]) return 'loading';

    let artistsLabel = artistsArray[0].name;
    artistsArray.shift();

    artistsArray.forEach((artist) => {
        artistsLabel += ', ' + artist.name;
    });

    return artistsLabel;
};

const setIconicThumbnail = async (playerState, { force = false, adjacentImageBuffers, currentImageBuffer } = {}) => {
    const nextThumbnailRequestStateKey = getThumbnailRequestStateKey(playerState);

    const iconicThumbnail = thumbnail;
    if (!iconicThumbnail || !playerState?.track) return;

    if (!force && nextThumbnailRequestStateKey && nextThumbnailRequestStateKey === lastThumbnailRequestStateKey) {
        taskBarExtensionLogger.log('Skipping thumbnail update because visual state is unchanged.');
        return;
    }

    const renderRequestId = ++thumbnailRenderRequestId;
    lastThumbnailRequestStateKey = nextThumbnailRequestStateKey;
    let pendingAdjacentImages;
    let displayedAdjacentImages;
    let displayedCurrentImage;
    let animationToken;

    try {
        taskBarExtensionLogger.log('Setting thumbnail for track:', playerState.track.id ?? 'unknown');

        const currentImage = currentImageBuffer ?? getTrackImageBuffer(playerState.track);
        const store = getActionsStoreObject(playerState.actionsStore);
        const isRepeatOne = store.repeat === 'one';
        let readyAdjacentImages = adjacentImageBuffers;
        if (!adjacentImageBuffers && !isRepeatOne) {
            pendingAdjacentImages = Promise.all([getTrackImageBuffer(playerState.nextTrack), getTrackImageBuffer(playerState.previousTrack)])
                .then((buffers) => {
                    readyAdjacentImages = buffers;
                    return buffers;
                })
                .catch((error) => {
                    taskBarExtensionLogger.warn('Failed to load adjacent track covers:', error);
                    return [undefined, undefined];
                });
        }
        const imageBuffer = await currentImage;

        if (renderRequestId !== thumbnailRenderRequestId) return;

        if (!imageBuffer) {
            taskBarExtensionLogger.warn('Main cover image buffer is empty, clearing thumbnail.');
            clearIconicThumbnail();
            if (taskbarWindow && !taskbarWindow.isDestroyed()) updateThumbarButtons(taskbarWindow);
            return;
        }
        displayedCurrentImage = imageBuffer;

        const presentedState = activeThumbnailAnimation?.renderState ?? lastThumbnailRenderState;
        const sideTracksReplaced =
            (presentedState?.previousTrackId && presentedState.previousTrackId !== playerState.previousTrack?.id) ||
            (presentedState?.nextTrackId && presentedState.nextTrackId !== playerState.nextTrack?.id);
        if (
            pendingAdjacentImages &&
            presentedState?.trackId === playerState.track.id &&
            (presentedState.isRepeatOne || !!presentedState.isShuffled !== !!store.shuffle || sideTracksReplaced)
        ) {
            readyAdjacentImages = await pendingAdjacentImages;
            if (renderRequestId !== thumbnailRenderRequestId) return;
        }

        const [nextImageBuffer, previousImageBuffer] = readyAdjacentImages ?? [
            imageBufferCache.get(getTrackCoverUrl(playerState.nextTrack)),
            imageBufferCache.get(getTrackCoverUrl(playerState.previousTrack)),
        ];
        displayedAdjacentImages = [nextImageBuffer, previousImageBuffer];

        const nextRenderState = createThumbnailRenderState(playerState, imageBuffer, previousImageBuffer, nextImageBuffer, isRepeatOne);
        const frame = getThumbnailFrame(iconicThumbnail.size, playerState.availableActions);
        const { width, height, contentWidth } = frame;
        if (!width || !height || !sharp) {
            cancelThumbnailAnimation();
            iconicThumbnail.setImage(imageBuffer);
            lastThumbnailPresentationMode = 'fallback';
            lastThumbnailRenderState = nextRenderState;
            return;
        }

        taskBarExtensionLogger.log(
            `thumbnail draw call: ${width}x${height}, contentWidth: ${contentWidth}, isRepeatOne: ${isRepeatOne}, hasPrevious: ${!!previousImageBuffer}, hasNext: ${!!nextImageBuffer}`,
        );

        const nextRenderStateKey = getThumbnailRenderStateKey(nextRenderState);

        const previousState = activeThumbnailAnimation?.renderState ?? lastThumbnailRenderState;
        const sameTrack = previousState?.trackId && previousState.trackId === nextRenderState.trackId;
        const reaction = !force && sameTrack ? getReaction(previousState.rating, nextRenderState.rating) : null;
        if (activeThumbnailAnimation) {
            if (
                !reaction &&
                activeThumbnailAnimation.contentWidth === contentWidth &&
                (activeThumbnailAnimation.targetRenderStateKey === nextRenderStateKey || activeThumbnailAnimation.targetTrackId === nextRenderState.trackId)
            ) {
                activeThumbnailAnimation.targetRenderStateKey = nextRenderStateKey;
                activeThumbnailAnimation.finalRenderState = nextRenderState;
                if (
                    activeThumbnailAnimation.renderState.isRepeatOne === nextRenderState.isRepeatOne &&
                    activeThumbnailAnimation.renderState.isShuffled === nextRenderState.isShuffled
                ) {
                    activeThumbnailAnimation.renderState = nextRenderState;
                }
                return;
            }

            cancelThumbnailAnimation();
        }

        let transitionFromState = previousState;
        let transitionDirection = reaction ?? getThumbnailTransitionDirection(transitionFromState, nextRenderState);
        if (!sameTrack && playerState.dislikeFromId && previousState?.trackId === playerState.dislikeFromId) {
            transitionDirection = 'dislike-forward';
        }

        if (lastThumbnailPresentationMode === 'fallback' && nextRenderState.currentTrack) {
            transitionFromState = createFallbackThumbnailRenderState(nextRenderState);
            transitionDirection = nextRenderState.previousTrack || nextRenderState.nextTrack ? 'adjacent-appear' : null;
        }

        if (transitionDirection === 'adjacent-appear') pushTransitionAnimationDeadline();

        const shouldAnimateTransition = transitionFromState?.currentTrack && nextRenderState.currentTrack && transitionDirection && isInTransitionAnimationDeadline();

        if (shouldAnimateTransition) {
            animationToken = ++thumbnailAnimationToken;
            const transitionDurationMs = getThumbnailTransitionDurationMs(transitionDirection);
            const frameCount = getThumbnailTransitionFrameCount(transitionDurationMs);
            const frameDelayMs = transitionDurationMs / frameCount;
            const animationStartedAt = performance.now();
            const animationIsPlaying = nextRenderState.isPlaying;

            activeThumbnailAnimation = {
                token: animationToken,
                contentWidth,
                targetTrackId: nextRenderState.trackId,
                targetRenderStateKey: nextRenderStateKey,
                finalRenderState: nextRenderState,
                renderState: nextRenderState,
            };

            taskBarExtensionLogger.log(
                `Animating thumbnail transition: ${transitionFromState.trackId} -> ${nextRenderState.trackId} (${transitionDirection}, ${transitionDurationMs}ms)`,
            );

            const renderFrame = (frameIndex) => {
                const frameState = { ...activeThumbnailAnimation.renderState, isPlaying: animationIsPlaying };
                return thumbnailDrawner.drawThumbnailTransition(
                    width,
                    height,
                    transitionFromState,
                    frameState,
                    frameIndex / frameCount,
                    transitionDirection,
                    animationIsPlaying,
                    undefined,
                    contentWidth,
                );
            };

            let renderedFinalStateKey = null;
            let finalFramePresentationMode = null;
            let frameIndex = 1;
            while (frameIndex <= frameCount) {
                if (animationToken !== thumbnailAnimationToken) {
                    return;
                }

                const presentAt = animationStartedAt + frameIndex * frameDelayMs;

                if (frameIndex === frameCount) {
                    const finalFrameState = { ...activeThumbnailAnimation.renderState, isPlaying: animationIsPlaying };
                    const finalFrameStateKey = getThumbnailRenderStateKey(finalFrameState);
                    const isCurrent = () => animationToken === thumbnailAnimationToken;
                    finalFramePresentationMode = await renderThumbnailState(iconicThumbnail, frame, finalFrameState, isCurrent, presentAt);
                    if (!isCurrent()) return;
                    renderedFinalStateKey = finalFrameStateKey;
                } else {
                    const frameBuffer = await renderFrame(frameIndex);

                    if (animationToken !== thumbnailAnimationToken) {
                        return;
                    }

                    await waitForThumbnailFrame(presentAt);
                    if (animationToken !== thumbnailAnimationToken) return;

                    if (frameBuffer) {
                        iconicThumbnail.setRaw(frameBuffer, { width, height, format: 'rgba' });
                    }
                }

                if (frameIndex < frameCount) {
                    const elapsedMs = performance.now() - animationStartedAt;
                    frameIndex = Math.min(frameCount, Math.max(frameIndex + 1, Math.floor(elapsedMs / frameDelayMs) + 1));
                } else {
                    break;
                }
            }

            if (animationToken !== thumbnailAnimationToken) {
                return;
            }

            const finalRenderState = activeThumbnailAnimation?.token === animationToken ? activeThumbnailAnimation.finalRenderState : nextRenderState;
            const presentedRenderState = { ...(activeThumbnailAnimation?.renderState ?? nextRenderState), isPlaying: animationIsPlaying };

            activeThumbnailAnimation = null;

            const finalRenderRequestId = thumbnailRenderRequestId;
            const isCurrent = () => animationToken === thumbnailAnimationToken && finalRenderRequestId === thumbnailRenderRequestId;
            const presentationMode =
                renderedFinalStateKey === getThumbnailRenderStateKey(presentedRenderState)
                    ? finalFramePresentationMode
                    : await renderThumbnailState(iconicThumbnail, frame, presentedRenderState, isCurrent);
            if (!isCurrent()) return;
            lastThumbnailPresentationMode = presentationMode;

            lastThumbnailRenderState = presentedRenderState;
            if (getThumbnailRenderStateKey(presentedRenderState) !== getThumbnailRenderStateKey(finalRenderState)) refreshIconicThumbnail();

            return;
        }

        if (renderRequestId !== thumbnailRenderRequestId) {
            return;
        }

        const isCurrent = () => renderRequestId === thumbnailRenderRequestId;
        const presentationMode = await renderThumbnailState(iconicThumbnail, frame, nextRenderState, isCurrent);
        if (!isCurrent()) return;
        lastThumbnailPresentationMode = presentationMode;
        lastThumbnailRenderState = nextRenderState;
    } catch (error) {
        if (animationToken === thumbnailAnimationToken) activeThumbnailAnimation = null;
        if (renderRequestId === thumbnailRenderRequestId && lastThumbnailRequestStateKey === nextThumbnailRequestStateKey) {
            lastThumbnailRequestStateKey = null;
        }
        taskBarExtensionLogger.error('Error setting thumbnail:', error);
    } finally {
        if (pendingAdjacentImages && displayedAdjacentImages) {
            void pendingAdjacentImages.then((buffers) => {
                if (renderRequestId !== thumbnailRenderRequestId) return;
                if (buffers[0] === displayedAdjacentImages[0] && buffers[1] === displayedAdjacentImages[1]) return;
                void setIconicThumbnail(playerState, { force: true, adjacentImageBuffers: buffers, currentImageBuffer: displayedCurrentImage });
            });
        }
    }
};

const refreshIconicThumbnail = () => {
    if (playerState?.track) void setIconicThumbnail(playerState, { force: true });
};

const cancelThumbnailAnimation = () => {
    thumbnailAnimationToken++;
    activeThumbnailAnimation = null;
};

const clearIconicThumbnail = () => {
    if (!thumbnail) return;
    const controller = thumbnail;
    thumbnailRenderRequestId++;
    cancelThumbnailAnimation();
    transitionAnimationDeadline = 0;
    lastThumbnailRenderState = null;
    lastThumbnailPresentationMode = null;
    lastThumbnailRequestStateKey = null;
    if (ownsLivePreviewHook) {
        ownsLivePreviewHook = false;
        try {
            if (!taskbarWindow.isDestroyed()) taskbarWindow.unhookWindowMessage(WM_DWMSENDICONICLIVEPREVIEWBITMAP);
        } catch (error) {
            taskBarExtensionLogger.warn('Could not detach Windows Peek:', error);
        }
    }
    try {
        controller.dispose();
    } catch (error) {
        taskBarExtensionLogger.error('Error clearing thumbnail:', error);
    } finally {
        if (controller.disposed && thumbnail === controller) thumbnail = null;
    }
};

const updateTaskbarExtension = (window) => {
    const settings = store_js_1.getModSettings()?.taskBarExtensions;
    const enabled = settings?.enable ?? true;
    const mode = settings?.thumbnailMode === 'direct' ? 'direct' : 'tab';
    if (!enabled || !(settings?.coverAsThumbnail ?? true) || !playerState?.track) {
        clearIconicThumbnail();
        failedThumbnailMode = null;
    } else if (failedThumbnailMode !== mode) {
        // A mode change also replaces the Peek hook and cancels in-flight Sharp frames.
        if (thumbnail && thumbnail.mode !== mode) {
            clearIconicThumbnail();
            if (thumbnail) return;
        }
        try {
            thumbnail ??= attachThumbnail(window, mode);
            failedThumbnailMode = null;
            void setIconicThumbnail(playerState);
        } catch (error) {
            failedThumbnailMode = mode;
            taskBarExtensionLogger.error('Taskbar thumbnails are unavailable:', error);
        }
    }

    if (!enabled || !playerState?.track) {
        cancelPendingDislike();
        if (lastThumbarStateKey) clearTaskbarExtension(window);
        return;
    }
    updateThumbarButtons(window);
};

const updateThumbarButtons = (window) => {
    if (!playerState.availableActions) return;
    const nextThumbarStateKey = getThumbarStateKey(playerState);
    if (nextThumbarStateKey === lastThumbarStateKey) return;
    const availability = getActionsAvailabilityObject(playerState.availableActions);
    const store = getActionsStoreObject(playerState.actionsStore);

    let repeatAsset = assets[systemTheme].repeat;

    switch (store.repeat) {
        case 'none':
            repeatAsset = assets[systemTheme].repeat;
            break;
        case 'context':
            repeatAsset = assets[systemTheme].repeated;
            break;
        case 'one':
            repeatAsset = assets[systemTheme].one_repeated;
            break;
    }

    const isGenerative = playerState.track?.id.startsWith('generative');
    const swapRatings = store_js_1.getModSettings()?.playerBarEnhancement?.changeDislikeButtonPos;
    const likeButton = {
        tooltip: 'Like',
        icon: store.liked ? assets[systemTheme].liked : assets[systemTheme].like,
        flags: isGenerative ? ['disabled'] : undefined,
        click() {
            cancelPendingDislike();
            pushTransitionAnimationDeadline();
            taskBarExtensionLogger.log('Like Toggled');
            events_js_1.sendPlayerAction(window, playerActions_js_1.PlayerActions.TOGGLE_LIKE);
        },
    };
    const dislikeButton = {
        tooltip: 'Dislike',
        icon: store.disliked ? assets[systemTheme].disliked : assets[systemTheme].dislike,
        flags: isGenerative ? ['disabled'] : undefined,
        click() {
            pushTransitionAnimationDeadline();
            taskBarExtensionLogger.log('Dislike Toggled');
            const shouldSkip = !pendingDislike && !playerState?.actionsStore?.isDisliked;
            cancelPendingDislike();
            if (shouldSkip && playerState?.track?.id) {
                pendingDislike = {
                    trackId: playerState.track.id,
                    confirmed: false,
                    timer: setTimeout(cancelPendingDislike, THUMBNAIL_ANIMATION_GRACE_MS),
                };
            }
            events_js_1.sendPlayerAction(window, playerActions_js_1.PlayerActions.TOGGLE_DISLIKE);
        },
    };

    let buttons = [
        {
            tooltip: 'Shuffle',
            icon: store.shuffle ? assets[systemTheme].shuffled : assets[systemTheme].shuffle,
            flags: availability.shuffleUnavailable ? ['disabled'] : undefined,
            click() {
                pushTransitionAnimationDeadline();
                taskBarExtensionLogger.log('Shuffle Toggled');
                events_js_1.sendPlayerAction(window, playerActions_js_1.PlayerActions.TOGGLE_SHUFFLE);
            },
        },
        swapRatings ? dislikeButton : likeButton,
        {
            tooltip: 'Previous',
            icon: assets[systemTheme].previous,
            flags: availability.previousUnavailable ? ['disabled'] : undefined,
            click() {
                cancelPendingDislike();
                pushTransitionAnimationDeadline();
                taskBarExtensionLogger.log('Previous');
                events_js_1.sendPlayerAction(window, playerActions_js_1.PlayerActions.MOVE_BACKWARD);
            },
        },
        {
            tooltip: !playerState.isPaused ? 'Pause' : 'Play',
            icon: !playerState.isPaused ? assets[systemTheme].pause : assets[systemTheme].play,
            click() {
                pushTransitionAnimationDeadline();
                taskBarExtensionLogger.log('Play Toggled');
                events_js_1.sendPlayerAction(window, playerActions_js_1.PlayerActions.TOGGLE_PLAY);
            },
        },
        {
            tooltip: 'Next',
            icon: assets[systemTheme].next,
            flags: availability.nextUnavailable ? ['disabled'] : undefined,
            click() {
                cancelPendingDislike();
                pushTransitionAnimationDeadline();
                taskBarExtensionLogger.log('Next Toggled');
                events_js_1.sendPlayerAction(window, playerActions_js_1.PlayerActions.MOVE_FORWARD);
            },
        },
        swapRatings ? likeButton : dislikeButton,
        {
            tooltip: 'Repeat',
            icon: repeatAsset,
            flags: availability.repeatUnavailable ? ['disabled'] : undefined,
            click() {
                pushTransitionAnimationDeadline();
                taskBarExtensionLogger.log('Repeat Toggled');
                events_js_1.sendPlayerAction(window, playerActions_js_1.PlayerActions.TOGGLE_REPEAT);
            },
        },
    ];

    if (!hasFullThumbar(playerState.availableActions)) {
        buttons.shift();
        buttons.pop();
    }

    const target = thumbnail ?? window;
    const taskButtonStatus = target.setThumbarButtons(buttons);
    if (taskButtonStatus) lastThumbarStateKey = nextThumbarStateKey;
    target.setThumbnailToolTip(getTooltipString());

    taskBarExtensionLogger.log('ThumbarButtons set:', taskButtonStatus ? 'success' : 'failed');
};
