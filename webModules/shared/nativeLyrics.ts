export type NativeLyricsOverride = {
    trackId: string;
    lines: readonly {
        text: string;
        startMs: number;
        endMs?: number | null;
        words?: readonly { text: string; startMs: number; endMs?: number | null }[];
    }[];
};
