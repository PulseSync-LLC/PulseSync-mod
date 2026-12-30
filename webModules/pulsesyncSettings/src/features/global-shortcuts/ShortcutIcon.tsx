const play = 'M6 4.5a1 1 0 0 1 1.5-.86l13 7.5a1 1 0 0 1 0 1.72l-13 7.5A1 1 0 0 1 6 19.5Z';
const heart = 'M20.5 5.5a5.5 5.5 0 0 0-7.8 0L12 6.2l-.7-.7a5.5 5.5 0 0 0-7.8 7.8L12 21l8.5-7.7a5.5 5.5 0 0 0 0-7.8Z';
const dislike = 'M18 3v11h3V3Zm-3 11-4 7c-2 .2-3-1-2.6-3l1-4H5c-1.6 0-2.6-1.2-2.2-2.9l1.5-6C4.6 3.8 5.3 3 6.8 3H15Z';
const repeat = 'm16 2 4 4-4 4M4 11V9a3 3 0 0 1 3-3h13M8 22l-4-4 4-4m12-1v2a3 3 0 0 1-3 3H4';
const shuffle = 'M3 5h2c5 0 9 14 14 14h2l-3-3m3 3-3 3M3 19h2c2 0 4-2 5-4m4-6c2-3 3-4 5-4h2l-3-3m3 3-3 3';
const speaker = 'M11 4 5 9H2v6h3l6 5ZM15 9q3 3 0 6';
const off = ' M3 3l18 18';
const paths: Record<string, string> = {
    TOGGLE_PLAY: play,
    PLAY: 'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0ZM10 8l6 4-6 4Z',
    PAUSE: 'M5 4h4v16H5Zm10 0h4v16h-4Z',
    MOVE_FORWARD: 'M4 4.5a1 1 0 0 1 1.5-.8L17 12 5.5 20.3a1 1 0 0 1-1.5-.8ZM20 5v14',
    MOVE_BACKWARD: 'M20 4.5a1 1 0 0 0-1.5-.8L7 12l11.5 8.3a1 1 0 0 0 1.5-.8ZM4 5v14',
    LIKE: heart,
    LIKE_NONE: heart + off,
    TOGGLE_LIKE: heart + ' M8.5 11h7',
    DISLIKE: dislike,
    DISLIKE_NONE: dislike + off,
    TOGGLE_DISLIKE: dislike + ' M7 9h5',
    REPEAT_CONTEXT: repeat,
    REPEAT_ONE: repeat + ' M11 11l2-1v4',
    TOGGLE_REPEAT: repeat + ' M11 12h2',
    REPEAT_NONE: repeat + off,
    SHUFFLE: shuffle,
    SHUFFLE_NONE: shuffle + off,
    TOGGLE_SHUFFLE: shuffle,
    INCREASE_VOLUME: speaker + ' M19 5q6 7 0 14',
    DECREASE_VOLUME: speaker,
    SET_VOLUME: speaker + ' M19 5q6 7 0 14',
    SET_PROGRESS: 'M20 14a8 8 0 1 1-16 0 8 8 0 0 1 16 0ZM10 2h4m-2 12 3-3',
    Up: 'M12 20V4m-7 7 7-7 7 7',
    Down: 'M12 4v16m-7-7 7 7 7-7',
    Right: 'M4 12h16m-7-7 7 7-7 7',
    Left: 'M20 12H4m7-7-7 7 7 7',
    expand: 'm6 9 6 6 6-6',
    fold: 'm6 15 6-6 6 6',
    plus: 'M4 12h16M12 4v16',
    close: 'M6 6l12 12M6 18 18 6',
    trash: 'M3 6h18M9 6V3h6v3m-10 0 1 15h12l1-15m-9 4v7m4-7v7',
    more: 'M5 12h.2M12 12h.2M19 12h.2',
    '': 'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0ZM7 12h10M12 7v10',
};

export function ShortcutIcon({ name, size = 18 }: { name: string; size?: number }) {
    return (
        <svg
            width={size}
            height={size}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={name === 'more' ? 3 : 1.8}
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
            style={{ flex: 'none' }}
        >
            <path
                d={paths[name] ?? 'M9 18V5l11-2v13M9 18a3 3 0 1 1-6 0 3 3 0 1 1 6 0Zm11-2a3 3 0 1 1-6 0 3 3 0 1 1 6 0Z'}
            />
        </svg>
    );
}
