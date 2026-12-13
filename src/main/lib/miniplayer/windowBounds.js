'use strict';

// BrowserWindow and screen.workArea both use device-independent pixels.
function getMiniPlayerBounds(settings, screen) {
    const saved = settings?.window;
    const dimensions = settings?.saveDimensions ? saved : undefined;
    const position = settings?.savePosition && Number.isSafeInteger(saved?.x) && Number.isSafeInteger(saved?.y) ? saved : undefined;
    const display =
        position &&
        screen
            .getAllDisplays()
            .find(({ workArea: area }) => position.x >= area.x && position.y >= area.y && position.x < area.x + area.width && position.y < area.y + area.height);
    const area = (display || screen.getPrimaryDisplay()).workArea;
    const minWidth = Math.min(275, area.width);
    const minHeight = Math.min(200, area.height);
    const width = Math.min(area.width, Math.max(minWidth, Number.isFinite(dimensions?.width) ? Math.round(dimensions.width) : 380));
    const height = Math.min(area.height, Math.max(minHeight, Number.isFinite(dimensions?.height) ? Math.round(dimensions.height) : 590));
    return {
        width,
        height,
        minWidth,
        minHeight,
        ...(display ? { x: Math.min(position.x, area.x + area.width - width), y: Math.min(position.y, area.y + area.height - height) } : { center: true }),
    };
}

module.exports = { getMiniPlayerBounds };
