import { useState } from 'react';
import { SettingInput } from '../../components/controls/SettingInput';
import { SettingSelect, type SettingSelectOption } from '../../components/controls/SettingSelect';
import {
    ACTION_DEFAULT_VALUES,
    ACTION_VALUE_META,
    createCommand,
    normalizeActionValue,
    type ShortcutCommandDraft,
    type ShortcutDraft,
} from './model';
import { ShortcutIcon } from './ShortcutIcon';
import styles from './ShortcutEditor.module.scss';

type Props = {
    shortcut: ShortcutDraft;
    options: SettingSelectOption[];
    saving: boolean;
    canSave: boolean;
    onChange: (shortcut: ShortcutDraft) => void;
    onCancel: () => void;
    onSave: () => void;
    onDelete?: () => void;
};

export function ShortcutEditor({ shortcut, options, saving, canSave, onChange, onCancel, onSave, onDelete }: Props) {
    const [activeTools, setActiveTools] = useState<string>();
    const { commands } = shortcut;

    const changeCommands = (next: ShortcutCommandDraft[]) => {
        onChange({ ...shortcut, commands: next });
    };

    const replace = (next: ShortcutCommandDraft) => {
        changeCommands(commands.map((command) => (command.id === next.id ? next : command)));
    };

    const move = (from: number, to: number) => {
        const next = [...commands];

        next.splice(to, 0, ...next.splice(from, 1));
        changeCommands(next);
    };

    return (
        <div className={styles.editor} id={shortcut.id}>
            {commands.map((command, index) => {
                const meta = ACTION_VALUE_META[command.action];
                const toolsOpen = activeTools === command.id;

                return (
                    <div className={styles.step} key={command.id} data-value={Boolean(meta)}>
                        <span className={styles.index}>{index + 1}</span>
                        <SettingSelect
                            inline
                            title={`Действие ${index + 1}`}
                            value={command.action}
                            options={options}
                            disabled={saving}
                            onChange={(action) => {
                                if (action !== command.action) {
                                    const value = ACTION_VALUE_META[action]
                                        ? normalizeActionValue(action, command.value) || ACTION_DEFAULT_VALUES[action]
                                        : '';

                                    replace({ ...command, action, value });
                                }
                            }}
                        />
                        {meta && (
                            <div className={styles.value}>
                                <SettingInput
                                    inline
                                    title={`Значение действия ${index + 1}. ${meta.description}`}
                                    description={meta.description}
                                    disabled={saving}
                                    min={meta.min}
                                    max={meta.max}
                                    value={command.value}
                                    placeholder={meta.placeholder}
                                    onChange={(value) =>
                                        replace({ ...command, value: normalizeActionValue(command.action, value) })
                                    }
                                />
                                {command.action === 'SET_PROGRESS' ? 'с' : '%'}
                            </div>
                        )}
                        {commands.length > 1 && (
                            <>
                                <button
                                    type="button"
                                    className={styles.options}
                                    disabled={saving}
                                    aria-label={`Порядок и удаление шага ${index + 1}`}
                                    aria-expanded={toolsOpen}
                                    aria-controls={command.id}
                                    onClick={() => setActiveTools(toolsOpen ? undefined : command.id)}
                                >
                                    <ShortcutIcon name="more" />
                                </button>
                                <div className={styles.tools} id={command.id}>
                                    {[-1, 1].map((delta) => {
                                        const next = index + delta;
                                        const atEdge = next < 0 || next >= commands.length;
                                        const title = `Переместить шаг ${index + 1} ${delta < 0 ? 'выше' : 'ниже'}`;

                                        if (atEdge && commands.length === 2) {
                                            return null;
                                        }

                                        return (
                                            <button
                                                type="button"
                                                key={delta}
                                                title={title}
                                                aria-label={title}
                                                disabled={saving || atEdge}
                                                onClick={() => move(index, next)}
                                            >
                                                <ShortcutIcon name={delta < 0 ? 'Up' : 'Down'} size={16} />
                                            </button>
                                        );
                                    })}
                                    <button
                                        type="button"
                                        className={styles.remove}
                                        title="Убрать действие"
                                        aria-label={`Убрать действие ${index + 1}`}
                                        disabled={saving}
                                        onClick={() =>
                                            changeCommands(commands.filter((other) => other.id !== command.id))
                                        }
                                    >
                                        <ShortcutIcon name="close" size={16} />
                                    </button>
                                </div>
                            </>
                        )}
                    </div>
                );
            })}
            <div className={styles.footer}>
                <button type="button" disabled={saving} onClick={() => changeCommands([...commands, createCommand()])}>
                    <ShortcutIcon name="plus" size={16} />
                    Добавить действие
                </button>
                <div className={styles.controls}>
                    {onDelete && (
                        <button
                            type="button"
                            className={styles.remove}
                            title="Удалить сочетание"
                            aria-label="Удалить сочетание"
                            onClick={onDelete}
                            disabled={saving}
                        >
                            <ShortcutIcon name="trash" size={16} />
                        </button>
                    )}
                    <button type="button" disabled={saving} onClick={onCancel}>
                        Отмена
                    </button>
                    <button type="button" className={styles.done} disabled={saving || !canSave} onClick={onSave}>
                        Готово
                    </button>
                </div>
            </div>
        </div>
    );
}
