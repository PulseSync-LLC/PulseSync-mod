'use strict';

const dislikeSkipDelay = 200;
const durations = { like: 1050, unlike: 340, dislike: 500, undislike: 400, 'dislike-forward': 300 };
const dislikedGray = 0.78;
const clamp = (t) => Math.min(1, Math.max(0, t));
const smooth = (t) => {
    const p = clamp(t);
    return p * p * (3 - 2 * p);
};

function getReaction(from, to) {
    if (from == null || to == null || from === to) return null;
    if (to === 'liked') return 'like';
    if (to === 'disliked') return 'dislike';
    return from === 'liked' ? 'unlike' : 'undislike';
}

// Sample the three vReact channels at the original 25 fps, independently of taskbar frame pacing.
const ramp = [0];
for (let ms = 40; ms <= 600; ms += 40) {
    const previous = ramp[ramp.length - 1];
    ramp.push(previous + ((1 - previous) * ms) / 600);
}

function response(ms) {
    const position = clamp(ms / 600) * (ramp.length - 1);
    const start = Math.floor(position);
    return ramp[start] + (ramp[Math.ceil(position)] - ramp[start]) * (position - start);
}

function likePulse(progress) {
    const ms = progress * durations.like;
    const time = ms < 360 ? (ms * 750) / 360 : 750 + ((ms - 360) * 900) / (durations.like - 360);
    const sum = response(time) - response(time - 850) + response(time - 100) - response(time - 950) + response(time - 150) - response(time - 1050);
    return clamp(sum / 3);
}

function transform(slot, size, dx = 0, dy = 0) {
    const offset = (slot.size - size) / 2;
    return { left: slot.left + offset + dx, top: slot.top + offset + dy, size };
}

function getReactionLayer(slot, direction, progress, wasDisliked, height) {
    const unit = height / 109;
    switch (direction) {
        case 'like': {
            const pulse = likePulse(progress);
            return {
                ...transform(slot, slot.size + 6 * unit * pulse),
                light: 0.78 * 0.7 * pulse,
                gray: wasDisliked ? dislikedGray * (1 - smooth((progress * durations.like) / 180)) : 0,
            };
        }
        case 'unlike': {
            const dip = progress < 0.36 ? smooth(progress / 0.36) : 1 - smooth((progress - 0.36) / 0.64);
            return { ...transform(slot, slot.size - 5 * unit * dip), light: -0.24 * dip };
        }
        case 'undislike':
            return {
                ...transform(slot, slot.size, 0, -2.5 * unit * Math.sin(Math.PI * progress)),
                gray: dislikedGray * (1 - smooth((progress - 0.04) / 0.86)),
            };
        case 'dislike':
        case 'dislike-forward': {
            // Hold the pose at 200 ms until playback moves. If it stays here, ease back to a grey sleeve.
            const moving = direction === 'dislike-forward';
            const split = dislikeSkipDelay / durations.dislike;
            const t = moving ? split + (1 - split) * progress : Math.min(progress, split);
            const hold = moving ? 1 : 1 - smooth((progress - 0.7) / 0.3);
            const k = clamp(t / split);
            const shake = Math.sin(k * Math.PI * 4) * Math.sin(Math.PI * k);
            const drop = clamp((t - 0.28) / 0.56);
            const size = slot.size * (1 - (0.07 * k + 0.21 * drop) * hold);
            return {
                ...transform(slot, size, 8 * unit * shake, 145 * unit * drop * drop * hold),
                angle: 0.076 * shake,
                opacity: 1 - smooth((t - 0.61) / 0.26),
                gray: (dislikedGray + (0.95 - dislikedGray) * hold) * smooth(t / 0.3),
            };
        }
    }
}

// Operate on a private RGBA layer so the source shared by repeat-one and the cover cache stays intact.
function tintLayer(pixels, { gray = 0, light = 0, opacity = 1 }) {
    if (!gray && !light && opacity === 1) return pixels;
    const result = Buffer.allocUnsafe(pixels.length);
    for (let i = 0; i < pixels.length; i += 4) {
        const luma = gray ? 0.2126 * pixels[i] + 0.7152 * pixels[i + 1] + 0.0722 * pixels[i + 2] : 0;
        for (let channel = 0; channel < 3; channel++) {
            const source = pixels[i + channel];
            const value = source + (luma - source) * gray;
            const delta = light >= 0 ? value * (1 - value / 255) : value - (channel === 0 ? 16 : channel === 1 ? 13 : 28);
            result[i + channel] = Math.round(value + light * delta);
        }
        result[i + 3] = Math.round(pixels[i + 3] * opacity);
    }
    return result;
}

module.exports = { durations, dislikeSkipDelay, dislikedGray, getReaction, getReactionLayer, tintLayer };
