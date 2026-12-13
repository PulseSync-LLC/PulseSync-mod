import { useCallback, useEffect, useMemo, useRef, useState, type Dispatch, type SetStateAction } from 'react';
import type { ModSettingsApi } from '../../api/modSettings';
import { ShortcutsHelperSettings } from './ShortcutsHelperSettings';
import { SettingInput } from '../../components/controls/SettingInput';
import { SettingSelect } from '../../components/controls/SettingSelect';
import { SettingToggle } from '../../components/controls/SettingToggle';
import { SettingsItem } from '../../components/settings/SettingsItem';
import { KeybindRecorder } from './KeybindRecorder';
import {
    ACTION_DEFAULT_VALUES,
    ACTION_VALUE_META,
    actionNeedsValue,
    buildActionOptions,
    createCommand,
    createShortcut,
    normalizeActionValue,
    parseConfig,
    prepareConfig,
    type ShortcutSession,
    type ShortcutDraft,
} from './model';
import styles from './GlobalShortcutsSettings.module.scss';

const GLOBAL_SHORTCUTS_KEY = 'modSettings.globalShortcuts';
const SHORTCUT_TERMS = [
    'Глобальные горячие клавиши',
    'Сочетания клавиш',
    'Хоткеи',
    'Добавить хоткей',
    'Действие',
    'Команда',
];

GlobalShortcutsSettings.searchTerms = [GLOBAL_SHORTCUTS_KEY, ...SHORTCUT_TERMS, ...ShortcutsHelperSettings.searchTerms];

export type ShortcutSessionProps = {
    session?: ShortcutSession;
    setSession: Dispatch<SetStateAction<ShortcutSession | undefined>>;
};

type GlobalShortcutsSettingsProps = ShortcutSessionProps & {
    api: ModSettingsApi | undefined;
};

export function GlobalShortcutsSettings({ api, session, setSession }: GlobalShortcutsSettingsProps) {
    const [loadError, setLoadError] = useState<string>();
    const { enabled = true, items = [], error = loadError } = session ?? {};
    const isLoading = !session;
    const conflicts = useMemo(() => prepareConfig(enabled, items).conflicts, [enabled, items]);
    const recordingIdsRef = useRef(new Set<string>());
    const actionOptions = useMemo(() => buildActionOptions(items), [items]);

    useEffect(() => {
        if (!api || !isLoading) {
            return;
        }

        let active = true;

        void api
            .getModSetting(GLOBAL_SHORTCUTS_KEY)
            .then((value) => {
                if (active) {
                    const saved = parseConfig(value);

                    setSession({ ...saved, saved });
                }
            })
            .catch((reason: unknown) => {
                if (active) {
                    setLoadError(reason instanceof Error ? reason.message : 'Не удалось прочитать хоткеи');
                }
            });

        return () => {
            active = false;
        };
    }, [api, isLoading, setSession]);

    const update = (nextEnabled: boolean, nextItems: ShortcutDraft[]) => {
        if (!api || !session) {
            return;
        }

        const next = { enabled: nextEnabled, items: nextItems };
        const { config } = prepareConfig(nextEnabled, nextItems);

        setSession({ ...next, saved: session.saved });

        if (!config) {
            return;
        }

        void api.setModSetting(GLOBAL_SHORTCUTS_KEY, config).then(
            () => setSession((current) => current && { ...current, saved: next }),
            (reason: unknown) => {
                const message =
                    reason instanceof Error
                        ? reason.message.replace(/^Error invoking remote method '[^']+': (?:Error: )?/, '')
                        : 'Не удалось сохранить хоткеи';

                setSession((current) =>
                    current?.items === nextItems && current.enabled === nextEnabled
                        ? { ...current.saved, saved: current.saved, error: message }
                        : current,
                );
            },
        );
    };

    const updateItems = (change: (current: ShortcutDraft[]) => ShortcutDraft[]) => {
        update(enabled, change(items));
    };

    const setRecording = useCallback(
        (id: string, recording: boolean) => {
            if (!api) {
                return;
            }

            const recordingIds = recordingIdsRef.current;
            const wasRecording = recordingIds.size > 0;

            if (recording) {
                recordingIds.add(id);
            } else {
                recordingIds.delete(id);
            }

            const isRecording = recordingIds.size > 0;

            if (isRecording !== wasRecording) {
                api.setGlobalShortcutsRecording(isRecording);
            }
        },
        [api],
    );

    const updateAccelerator = (shortcutId: string, accelerator: string) => {
        updateItems((current) => current.map((item) => (item.id === shortcutId ? { ...item, accelerator } : item)));
    };

    const updateAction = (shortcutId: string, commandId: string, action: string) => {
        updateItems((current) =>
            current.map((item) =>
                item.id !== shortcutId
                    ? item
                    : {
                          ...item,
                          commands: item.commands.map((command) =>
                              command.id !== commandId
                                  ? command
                                  : {
                                        ...command,
                                        action,
                                        value: actionNeedsValue(action)
                                            ? command.value || ACTION_DEFAULT_VALUES[action] || ''
                                            : '',
                                    },
                          ),
                      },
            ),
        );
    };

    const updateActionValue = (shortcutId: string, commandId: string, value: string) => {
        updateItems((current) =>
            current.map((item) =>
                item.id !== shortcutId
                    ? item
                    : {
                          ...item,
                          commands: item.commands.map((command) =>
                              command.id === commandId
                                  ? {
                                        ...command,
                                        value: normalizeActionValue(command.action, value),
                                    }
                                  : command,
                          ),
                      },
            ),
        );
    };

    return (
        <section className={styles.section}>
            <h3>Горячие клавиши</h3>
            <SettingsItem id={GLOBAL_SHORTCUTS_KEY} searchText={SHORTCUT_TERMS}>
                <SettingToggle
                    title="Включить глобальные горячие клавиши"
                    description="Во время записи регистрация временно отключается, чтобы не было конфликтов с уже назначенными сочетаниями."
                    checked={enabled}
                    disabled={isLoading || !api || conflicts.size > 0}
                    onChange={(value) => update(value, items)}
                />
            </SettingsItem>
            <ShortcutsHelperSettings api={api} />
            <div className={styles.toolbar}>
                <button
                    className={styles.addButton}
                    type="button"
                    disabled={isLoading || !api}
                    onClick={() => session && setSession({ ...session, items: [createShortcut(), ...items] })}
                >
                    + Добавить хоткей
                </button>
            </div>
            {error || !api ? (
                <div className={styles.error} role="alert">
                    {error ?? 'API настроек недоступен'}
                </div>
            ) : null}
            <div className={styles.list}>
                {!items.length ? <div className={styles.empty}>Пока нет настроенных хоткеев.</div> : null}
                {items.map((item, shortcutIndex) => (
                    <article className={styles.card} key={item.id}>
                        <header className={styles.cardHeader}>
                            <strong>Хоткей {shortcutIndex + 1}</strong>
                            <button
                                className={styles.removeButton}
                                type="button"
                                onClick={() =>
                                    updateItems((current) => current.filter((shortcut) => shortcut.id !== item.id))
                                }
                            >
                                Удалить хоткей
                            </button>
                        </header>
                        {conflicts.has(item.id) && (
                            <div className={styles.error} role="alert">
                                Изменения не сохранены. Та же команда назначена в других карточках.
                                <button
                                    className={styles.commandButton}
                                    type="button"
                                    onClick={() =>
                                        updateItems((current) =>
                                            current.filter((other) => !conflicts.get(item.id)?.includes(other.id)),
                                        )
                                    }
                                >
                                    Оставить только это сочетание
                                </button>
                            </div>
                        )}
                        <KeybindRecorder
                            value={item.accelerator}
                            disabled={!enabled}
                            onChange={(value) => updateAccelerator(item.id, value)}
                            onRecordingChange={(recording) => setRecording(item.id, recording)}
                        />
                        {item.commands.map((command, commandIndex) => {
                            const valueMeta = ACTION_VALUE_META[command.action];

                            return (
                                <div className={styles.command} key={command.id}>
                                    <SettingSelect
                                        title={`Действие ${commandIndex + 1}`}
                                        description="Что должно произойти после нажатия."
                                        value={command.action}
                                        options={actionOptions}
                                        disabled={!enabled}
                                        onChange={(action) => updateAction(item.id, command.id, action)}
                                    />
                                    {valueMeta ? (
                                        <SettingInput
                                            title="Значение"
                                            description={valueMeta.description}
                                            value={command.value}
                                            min={valueMeta.min}
                                            max={valueMeta.max}
                                            placeholder={valueMeta.placeholder}
                                            onChange={(value) => updateActionValue(item.id, command.id, value)}
                                        />
                                    ) : null}
                                    {item.commands.length > 1 ? (
                                        <button
                                            className={styles.commandButton}
                                            type="button"
                                            onClick={() =>
                                                updateItems((current) =>
                                                    current.map((shortcut) =>
                                                        shortcut.id === item.id
                                                            ? {
                                                                  ...shortcut,
                                                                  commands: shortcut.commands.filter(
                                                                      (currentCommand) =>
                                                                          currentCommand.id !== command.id,
                                                                  ),
                                                              }
                                                            : shortcut,
                                                    ),
                                                )
                                            }
                                        >
                                            Удалить действие
                                        </button>
                                    ) : null}
                                </div>
                            );
                        })}
                        <button
                            className={styles.commandButton}
                            type="button"
                            disabled={!enabled}
                            onClick={() =>
                                updateItems((current) =>
                                    current.map((shortcut) =>
                                        shortcut.id === item.id
                                            ? {
                                                  ...shortcut,
                                                  commands: [...shortcut.commands, createCommand()],
                                              }
                                            : shortcut,
                                    ),
                                )
                            }
                        >
                            + Добавить действие
                        </button>
                    </article>
                ))}
            </div>
        </section>
    );
}
