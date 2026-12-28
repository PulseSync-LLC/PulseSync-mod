import type { SettingSelectOption } from '../../components/controls/SettingSelect';

export type ShortcutCommandDraft = {
    action: string;
    id: string;
    value: string;
};

export type ShortcutDraft = {
    accelerator: string;
    commands: ShortcutCommandDraft[];
    id: string;
};

export type GlobalShortcutsConfig = Record<string, unknown> & {
    enable?: boolean;
};

export const ACTIONS_WITH_VALUE = ['SET_VOLUME', 'INCREASE_VOLUME', 'DECREASE_VOLUME', 'SET_PROGRESS'];

export const ACTION_DEFAULT_VALUES: Record<string, string> = {
    SET_VOLUME: '50',
    INCREASE_VOLUME: '5',
    DECREASE_VOLUME: '5',
    SET_PROGRESS: '0',
};

export const ACTION_VALUE_META: Record<
    string,
    { description: string; max?: number; min: number; placeholder: string }
> = {
    SET_VOLUME: {
        description: 'Процент громкости от 0 до 100.',
        min: 0,
        max: 100,
        placeholder: '50',
    },
    INCREASE_VOLUME: {
        description: 'Шаг увеличения громкости в процентах от 0 до 100.',
        min: 0,
        max: 100,
        placeholder: '5',
    },
    DECREASE_VOLUME: {
        description: 'Шаг уменьшения громкости в процентах от 0 до 100.',
        min: 0,
        max: 100,
        placeholder: '5',
    },
    SET_PROGRESS: {
        description: 'Позиция трека в секундах.',
        min: 0,
        placeholder: '0',
    },
};

const ACTIONS = [
    'TOGGLE_PLAY',
    'PLAY',
    'PAUSE',
    'MOVE_FORWARD',
    'MOVE_BACKWARD',
    'TOGGLE_REPEAT',
    'REPEAT_NONE',
    'REPEAT_CONTEXT',
    'REPEAT_ONE',
    'TOGGLE_SHUFFLE',
    'SHUFFLE',
    'SHUFFLE_NONE',
    'TOGGLE_LIKE',
    'LIKE',
    'LIKE_NONE',
    'TOGGLE_DISLIKE',
    'DISLIKE',
    'DISLIKE_NONE',
    'INCREASE_VOLUME',
    'DECREASE_VOLUME',
    'SET_VOLUME',
    'SET_PROGRESS',
];

export const ACTION_LABELS: Record<string, string> = {
    PLAY: 'Воспроизвести',
    PAUSE: 'Пауза',
    TOGGLE_PLAY: 'Плей/Пауза',
    MOVE_FORWARD: 'Следующий трек',
    MOVE_BACKWARD: 'Предыдущий трек',
    TOGGLE_LIKE: 'Переключить лайк',
    LIKE: 'Поставить лайк',
    LIKE_NONE: 'Снять лайк',
    TOGGLE_DISLIKE: 'Переключить дизлайк',
    DISLIKE: 'Поставить дизлайк',
    DISLIKE_NONE: 'Снять дизлайк',
    TOGGLE_REPEAT: 'Переключить повтор',
    REPEAT_NONE: 'Повтор выкл.',
    REPEAT_CONTEXT: 'Повтор плейлиста',
    REPEAT_ONE: 'Повтор трека',
    TOGGLE_SHUFFLE: 'Переключить перемешивание',
    SHUFFLE: 'Перемешать',
    SHUFFLE_NONE: 'Выключить перемешивание',
    INCREASE_VOLUME: 'Громче на',
    DECREASE_VOLUME: 'Тише на',
    SET_VOLUME: 'Громкость',
    SET_PROGRESS: 'Перейти на',
};

const ACTION_DESCRIPTIONS: Record<string, string> = {
    PLAY: 'Запускает воспроизведение.',
    PAUSE: 'Ставит воспроизведение на паузу.',
    TOGGLE_PLAY: 'Переключает воспроизведение и паузу.',
    MOVE_FORWARD: 'Переключает на следующий трек.',
    MOVE_BACKWARD: 'Переключает на предыдущий трек.',
    TOGGLE_LIKE: 'Переключает состояние лайка.',
    LIKE: 'Ставит лайк текущему треку.',
    LIKE_NONE: 'Снимает лайк с текущего трека.',
    TOGGLE_DISLIKE: 'Переключает дизлайк.',
    DISLIKE: 'Ставит дизлайк текущему треку.',
    DISLIKE_NONE: 'Снимает дизлайк с текущего трека.',
    TOGGLE_REPEAT: 'Переключает режим повтора.',
    REPEAT_NONE: 'Выключает повтор.',
    REPEAT_CONTEXT: 'Включает повтор текущего списка.',
    REPEAT_ONE: 'Включает повтор текущего трека.',
    TOGGLE_SHUFFLE: 'Переключает шафл.',
    SHUFFLE: 'Включает шафл.',
    SHUFFLE_NONE: 'Выключает шафл.',
    INCREASE_VOLUME: 'Увеличивает громкость на заданное количество процентов.',
    DECREASE_VOLUME: 'Уменьшает громкость на заданное количество процентов.',
    SET_VOLUME: 'Устанавливает громкость от 0 до 100%.',
    SET_PROGRESS: 'Перематывает трек на заданную позицию в секундах.',
};

export function commandLabel({ action, value }: ShortcutCommandDraft) {
    if (!action) {
        return 'Выберите действие';
    }

    const label = ACTION_LABELS[action] ?? action;

    if (!actionNeedsValue(action)) {
        return label;
    }

    return `${label} ${value.replace('.', ',') || '…'}${action === 'SET_PROGRESS' ? ' с' : '%'}`;
}

function createId(prefix: string) {
    return `${prefix}_${Date.now()}_${Math.random().toString(36).slice(2, 9)}`;
}

export function actionNeedsValue(action: string) {
    return ACTIONS_WITH_VALUE.includes(action);
}

export function createCommand(action = '', value?: string): ShortcutCommandDraft {
    return {
        id: createId('action'),
        action,
        value: value ?? (actionNeedsValue(action) ? (ACTION_DEFAULT_VALUES[action] ?? '') : ''),
    };
}

export function createShortcut(): ShortcutDraft {
    return { id: createId('shortcut'), accelerator: '', commands: [createCommand()] };
}

export function buildActionOptions(items: ShortcutDraft[]): SettingSelectOption[] {
    const savedActions = items.flatMap((item) => item.commands.map((command) => command.action));
    const actions = Array.from(new Set([...ACTIONS, ...savedActions])).filter(Boolean);

    return [
        {
            value: '',
            label: 'Выберите действие',
            description: 'Хоткей не сохранится, пока действие не выбрано.',
        },
        ...actions.map((action) => ({
            value: action,
            label: ACTION_LABELS[action] ?? action,
            description: ACTION_DESCRIPTIONS[action],
        })),
    ];
}

export function parseConfig(value: unknown): {
    enabled: boolean;
    items: ShortcutDraft[];
} {
    if (!value || typeof value !== 'object') {
        return { enabled: false, items: [] };
    }

    const config = value as GlobalShortcutsConfig;
    const items = Object.entries(config).flatMap(([commands, accelerator]) => {
        if (commands === 'enable' || typeof accelerator !== 'string') {
            return [];
        }

        const parsedCommands = commands
            .split(' ')
            .map((token) => {
                const separator = token.indexOf('|');
                const action = (separator === -1 ? token : token.slice(0, separator)).trim();
                const commandValue = separator === -1 ? '' : token.slice(separator + 1).trim();

                return action ? createCommand(action, commandValue) : undefined;
            })
            .filter((command): command is ShortcutCommandDraft => Boolean(command));

        return [
            {
                id: createId('shortcut'),
                accelerator,
                commands: parsedCommands.length ? parsedCommands : [createCommand()],
            },
        ];
    });

    return { enabled: Boolean(config.enable), items };
}

export function normalizeActionValue(action: string, value: string) {
    if (!actionNeedsValue(action)) {
        return value;
    }

    const normalized = value.trim().replace(',', '.');

    if (!normalized) {
        return '';
    }

    const number = Number(normalized);

    if (!Number.isFinite(number)) {
        return '';
    }

    return ACTIONS_WITH_VALUE.slice(0, 3).includes(action)
        ? String(Math.min(Math.max(number, 0), 100))
        : String(Math.max(number, 0));
}

function commandKey(item: ShortcutDraft) {
    return item.commands
        .flatMap((command) => {
            const action = command.action.trim();

            if (!action) {
                return [];
            }

            if (!actionNeedsValue(action)) {
                return [action];
            }

            const value = normalizeActionValue(action, command.value) || ACTION_DEFAULT_VALUES[action] || '0';

            return [`${action}|${value}`];
        })
        .join(' ');
}

export function prepareConfig(enabled: boolean, items: ShortcutDraft[]) {
    const config: GlobalShortcutsConfig = { enable: enabled };
    const byCommand = new Map<string, string[]>();

    for (const item of items) {
        const accelerator = item.accelerator.trim();
        const key = commandKey(item);

        if (!accelerator || !key) {
            continue;
        }

        const ids = byCommand.get(key) ?? [];

        ids.push(item.id);
        byCommand.set(key, ids);

        if (ids.length === 1) {
            config[key] = accelerator;
        }
    }

    const conflicts = new Map<string, string[]>();

    for (const ids of byCommand.values()) {
        if (ids.length > 1) {
            for (const id of ids) {
                conflicts.set(
                    id,
                    ids.filter((other) => other !== id),
                );
            }
        }
    }

    return { conflicts, config: conflicts.size ? undefined : config };
}

type ShortcutList = ReturnType<typeof parseConfig>;

export type ShortcutSession = ShortcutList & {
    draft?: ShortcutDraft;
    removed?: { item: ShortcutDraft; index: number };
    saving?: boolean;
    error?: string;
};

const DISPLAY_PARTS: Record<string, string> = {
    Plus: '+',
    CommandOrControl: 'Ctrl',
    CmdOrCtrl: 'Ctrl',
    Control: 'Ctrl',
    Command: 'Cmd',
    Option: 'Alt',
    Super: 'Win',
    Escape: 'Esc',
};

export function acceleratorParts(value: string) {
    return value.split('+').map((part) => DISPLAY_PARTS[part] ?? part);
}

export function formatAccelerator(value: string) {
    return value ? acceleratorParts(value).join(' + ') : 'Не задано';
}
