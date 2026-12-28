import { Fragment, useCallback, useEffect, useEffectEvent, useRef, useState } from 'react';
import { acceleratorParts, formatAccelerator } from './model';
import { ShortcutIcon } from './ShortcutIcon';
import styles from './KeybindRecorder.module.scss';

type KeybindRecorderProps = {
    recordInitially?: boolean;
    disabled?: boolean;
    onChange: (value: string) => void;
    onRecordingChange: (recording: boolean) => void;
    value: string;
};

const SHIFTED_SYMBOLS = new Set(['Plus', ...')!@#$%^&*(:<_>?~{|}"']);

const NAMED_KEYS: Record<string, string> = {
    ' ': 'Space',
    Spacebar: 'Space',
    Tab: 'Tab',
    Backspace: 'Backspace',
    Delete: 'Delete',
    Insert: 'Insert',
    Enter: 'Enter',
    Return: 'Return',
    Escape: 'Esc',
    Esc: 'Esc',
    ArrowUp: 'Up',
    ArrowDown: 'Down',
    ArrowLeft: 'Left',
    ArrowRight: 'Right',
    Home: 'Home',
    End: 'End',
    PageUp: 'PageUp',
    PageDown: 'PageDown',
    PrintScreen: 'PrintScreen',
    AudioVolumeUp: 'VolumeUp',
    AudioVolumeDown: 'VolumeDown',
    AudioVolumeMute: 'VolumeMute',
    MediaTrackNext: 'MediaNextTrack',
    MediaTrackPrevious: 'MediaPreviousTrack',
    MediaStop: 'MediaStop',
    MediaPlayPause: 'MediaPlayPause',
};

const CODE_KEYS: Record<string, string> = {
    Backquote: '`',
    Minus: '-',
    Equal: '=',
    BracketLeft: '[',
    BracketRight: ']',
    Backslash: '\\',
    IntlBackslash: '\\',
    Semicolon: ';',
    Quote: "'",
    Comma: ',',
    Period: '.',
    Slash: '/',
};

function getModifiers(event: KeyboardEvent) {
    const modifiers: string[] = [];

    if (event.ctrlKey) {
        modifiers.push('Ctrl');
    }

    if (event.altKey) {
        modifiers.push('Alt');
    }

    if (event.shiftKey) {
        modifiers.push('Shift');
    }

    if (event.metaKey) {
        modifiers.push('Super');
    }

    return modifiers;
}

function getKey(event: KeyboardEvent) {
    if (event.key === '+' || event.code === 'NumpadAdd') {
        return 'Plus';
    }

    if (NAMED_KEYS[event.key]) {
        return NAMED_KEYS[event.key];
    }

    if (/^Key[A-Z]$/.test(event.code)) {
        return event.code.slice(3);
    }

    if (/^Digit[0-9]$/.test(event.code)) {
        return event.code.slice(5);
    }

    if (event.key?.length === 1 && /^[\x20-\x7e]$/.test(event.key)) {
        return event.key.toUpperCase();
    }

    if (/^F([1-9]|1[0-9]|2[0-4])$/.test(event.code)) {
        return event.code;
    }

    return CODE_KEYS[event.code];
}

export function KeybindRecorder({
    disabled = false,
    recordInitially,
    onChange,
    onRecordingChange,
    value,
}: KeybindRecorderProps) {
    const [isRecording, setIsRecording] = useState(Boolean(recordInitially && !disabled));
    const [preview, setPreview] = useState('Нажмите клавиши…');
    const rootRef = useRef<HTMLButtonElement>(null);

    const stopRecording = useCallback(() => {
        setIsRecording(false);
        setPreview('Нажмите клавиши…');
    }, []);

    const notifyRecordingChange = useEffectEvent(onRecordingChange);

    useEffect(() => {
        if (!isRecording) {
            return;
        }

        rootRef.current?.focus({ preventScroll: true });
        notifyRecordingChange(true);

        return () => notifyRecordingChange(false);
    }, [isRecording]);

    useEffect(() => {
        if (!isRecording) {
            return;
        }

        const onKeyDown = (event: KeyboardEvent) => {
            event.preventDefault();
            event.stopPropagation();

            if (event.repeat) {
                return;
            }

            if (['Control', 'Shift', 'Alt', 'Meta'].includes(event.key)) {
                const modifiers = getModifiers(event);

                setPreview(modifiers.length ? `${modifiers.join(' + ')} + …` : 'Нажмите клавиши…');

                return;
            }

            const noModifiers = !event.ctrlKey && !event.altKey && !event.shiftKey && !event.metaKey;

            if (noModifiers && ['Escape', 'Esc'].includes(event.key)) {
                stopRecording();

                return;
            }

            if (noModifiers && ['Backspace', 'Delete'].includes(event.key)) {
                onRecordingChange(false);
                onChange('');
                stopRecording();

                return;
            }

            const key = getKey(event);

            if (!key) {
                return;
            }

            const modifiers = getModifiers(event);
            const shiftedSymbol = SHIFTED_SYMBOLS.has(key);
            const accelerator = [
                ...(shiftedSymbol ? modifiers.filter((modifier) => modifier !== 'Shift') : modifiers),
                key,
            ].join('+');

            onRecordingChange(false);
            onChange(accelerator);
            stopRecording();
        };
        const onOutsideClick = (event: MouseEvent) => {
            if (!rootRef.current?.contains(event.target as Node)) {
                onRecordingChange(false);
                stopRecording();
            }
        };
        const onBlur = () => stopRecording();

        document.addEventListener('keydown', onKeyDown, true);
        document.addEventListener('click', onOutsideClick, true);
        window.addEventListener('blur', onBlur);

        return () => {
            document.removeEventListener('keydown', onKeyDown, true);
            document.removeEventListener('click', onOutsideClick, true);
            window.removeEventListener('blur', onBlur);
        };
    }, [isRecording, onChange, onRecordingChange, stopRecording]);

    return (
        <>
            <button
                ref={rootRef}
                className={styles.recorder}
                data-recording={isRecording}
                data-empty={!value}
                aria-label={isRecording ? 'Отменить запись' : `Сменить сочетание. ${formatAccelerator(value)}`}
                type="button"
                disabled={disabled}
                onClick={() => setIsRecording((recording) => !recording)}
            >
                {isRecording
                    ? preview
                    : !value
                      ? 'Записать'
                      : acceleratorParts(value).map((part, index) => (
                            <Fragment key={`${index}-${part}`}>
                                {index > 0 && <span className={styles.separator}> + </span>}
                                <kbd>
                                    {['Up', 'Down', 'Left', 'Right'].includes(part) ? (
                                        <ShortcutIcon name={part} size={15} />
                                    ) : (
                                        part
                                    )}
                                </kbd>
                            </Fragment>
                        ))}
            </button>
            {isRecording && (
                <span className={styles.hint} role="status">
                    Esc отменяет запись. Backspace или Delete очищает сочетание.
                </span>
            )}
        </>
    );
}
