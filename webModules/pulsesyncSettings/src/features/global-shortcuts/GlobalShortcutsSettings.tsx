import { useCallback, useEffect, useMemo, useRef, useState, type Dispatch, type SetStateAction } from 'react';
import type { ModSettingsApi } from '../../api/modSettings';
import { ShortcutsHelperSettings } from './ShortcutsHelperSettings';
import { SettingToggle } from '../../components/controls/SettingToggle';
import { SettingsItem } from '../../components/settings/SettingsItem';
import { KeybindRecorder } from './KeybindRecorder';
import { ShortcutEditor } from './ShortcutEditor';
import { ShortcutIcon } from './ShortcutIcon';
import { ShortcutSummary } from './ShortcutSummary';
import {
    actionNeedsValue,
    buildActionOptions,
    createShortcut,
    formatAccelerator,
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
    'Добавить сочетание',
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
    const { enabled = true, items = [], draft, removed, saving = false, error = loadError } = session ?? {};
    const isLoading = !session;
    const original = items.find((item) => item.id === draft?.id);
    const visibleItems = !draft
        ? items
        : original
          ? items.map((item) => (item.id === draft.id ? draft : item))
          : [draft, ...items];
    const complete = Boolean(
        draft?.accelerator &&
        draft.commands.every(
            (command) => command.action && (!actionNeedsValue(command.action) || command.value !== ''),
        ),
    );
    const { conflicts } = prepareConfig(enabled, complete ? visibleItems : items);
    const disabled = isLoading || !api || saving;
    const recordingIdsRef = useRef(new Set<string>());
    const [recordInitially, setRecordInitially] = useState<string>();
    const actionOptions = useMemo(
        () => buildActionOptions(items).map((option) => ({ ...option, icon: <ShortcutIcon name={option.value} /> })),
        [items],
    );

    useEffect(() => {
        if (!api || !isLoading) {
            return;
        }

        let active = true;

        void api
            .getModSetting(GLOBAL_SHORTCUTS_KEY)
            .then((value) => {
                if (active) {
                    setSession(parseConfig(value));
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

    const setRecording = useCallback(
        (id: string, recording: boolean) => {
            const ids = recordingIdsRef.current;
            const wasRecording = ids.size > 0;

            if (recording) {
                ids.add(id);
            } else {
                ids.delete(id);
            }

            const isRecording = ids.size > 0;

            if (isRecording !== wasRecording) {
                api?.setGlobalShortcutsRecording(isRecording);
            }
        },
        [api],
    );

    const save = async (next: ShortcutSession) => {
        if (!api || !session || saving) {
            return;
        }

        const { config } = prepareConfig(next.enabled, next.items);

        if (!config) {
            setSession({ ...next, error: 'Разрешите оставшиеся конфликты, чтобы сохранить сочетания.' });

            return;
        }

        const pending = { ...session, saving: true, error: undefined };

        setSession(pending);

        try {
            await api.setModSetting(GLOBAL_SHORTCUTS_KEY, config);
            setSession((current) => (current === pending ? next : current));
        } catch (reason) {
            const message =
                reason instanceof Error
                    ? reason.message.replace(/^Error invoking remote method '[^']+': (?:Error: )?/, '')
                    : 'Не удалось сохранить хоткеи';

            setSession((current) => (current === pending ? { ...session, error: message } : current));
        }
    };

    const edit = (next?: ShortcutDraft) => setSession({ enabled, items, draft: next });
    const switchEditor = (next?: ShortcutDraft) => {
        if (!draft || draft === original) {
            edit(next);
        } else if (complete && !conflicts.size) {
            void save({ enabled, items: visibleItems, draft: next });
        } else {
            setSession({ enabled, items, draft, error: 'Завершите настройку сочетания или отмените правки.' });
        }
    };

    const changeAccelerator = (item: ShortcutDraft, accelerator: string) => {
        const updated = { ...item, accelerator };

        if (draft?.id === item.id) {
            edit(updated);
        } else if (!accelerator) {
            switchEditor(updated);
        } else {
            void save({ enabled, items: items.map((other) => (other.id === item.id ? updated : other)), draft });
        }
    };

    return (
        <section
            className={styles.section}
            aria-label="Горячие клавиши"
            onKeyDown={(event) => {
                if (
                    event.key === 'Escape' &&
                    draft &&
                    enabled &&
                    !saving &&
                    !event.defaultPrevented &&
                    !event.nativeEvent.isComposing
                ) {
                    event.preventDefault();
                    event.stopPropagation();
                    edit();
                }
            }}
        >
            <div className={styles.preferences}>
                <SettingsItem id={GLOBAL_SHORTCUTS_KEY} searchText={SHORTCUT_TERMS}>
                    <SettingToggle
                        title="Глобальные горячие клавиши"
                        description={
                            enabled
                                ? 'Работают, даже когда плеер свёрнут.'
                                : 'Сочетания сохранены и временно отключены.'
                        }
                        checked={enabled}
                        disabled={disabled || conflicts.size > 0}
                        onChange={(value) => void save({ enabled: value, items, draft })}
                    />
                </SettingsItem>
                <ShortcutsHelperSettings api={api} />
            </div>
            <div className={styles.toolbar}>
                <h3>
                    Сочетания <span>{items.length}</span>
                </h3>
                <button
                    className={styles.addButton}
                    type="button"
                    disabled={disabled || !enabled || Boolean(draft && !original)}
                    onClick={() => {
                        const shortcut = createShortcut();

                        setRecordInitially(shortcut.id);
                        switchEditor(shortcut);
                    }}
                >
                    <span aria-hidden="true">+</span> Добавить<span className={styles.visuallyHidden}> хоткей</span>
                </button>
            </div>
            {error || !api ? (
                <div className={styles.error} role="alert">
                    {error ?? 'API настроек недоступен'}
                </div>
            ) : null}
            {removed && (
                <div className={styles.removed} role="status">
                    Сочетание {formatAccelerator(removed.item.accelerator)} удалено
                    <button
                        type="button"
                        disabled={saving}
                        onClick={() => {
                            const restored = [...items];

                            restored.splice(removed.index, 0, removed.item);
                            void save({ enabled, items: restored });
                        }}
                    >
                        Вернуть
                    </button>
                </div>
            )}
            <div className={styles.list}>
                {!visibleItems.length && (
                    <div className={styles.empty}>
                        {isLoading && !error && api ? 'Загрузка…' : 'Пока нет сочетаний'}
                    </div>
                )}
                {visibleItems.map((item) => {
                    const expanded = item.id === draft?.id && enabled;
                    const duplicates = conflicts.get(item.id);
                    const keepSaved = draft && duplicates?.includes(draft.id);

                    return (
                        <article className={styles.card} key={item.id}>
                            <header className={styles.header}>
                                <KeybindRecorder
                                    recordInitially={expanded && !original && recordInitially === item.id}
                                    value={item.accelerator}
                                    disabled={disabled || !enabled}
                                    onChange={(value) => changeAccelerator(item, value)}
                                    onRecordingChange={(recording) => setRecording(item.id, recording)}
                                />
                                <ShortcutSummary
                                    shortcut={item}
                                    expanded={expanded}
                                    disabled={disabled || !enabled}
                                    onClick={() => switchEditor(expanded ? undefined : item)}
                                />
                            </header>
                            {duplicates && (
                                <div className={styles.error} role="alert">
                                    Эти действия уже назначены другому сочетанию. Изменения не сохранены.
                                    <button
                                        type="button"
                                        disabled={disabled}
                                        onClick={() => {
                                            if (keepSaved) {
                                                edit();

                                                return;
                                            }

                                            void save({
                                                enabled,
                                                items: (complete ? visibleItems : items).filter(
                                                    (other) => !duplicates.includes(other.id),
                                                ),
                                            });
                                        }}
                                    >
                                        {keepSaved ? 'Оставить как было' : 'Оставить только это сочетание'}
                                    </button>
                                </div>
                            )}
                            {expanded && (
                                <ShortcutEditor
                                    shortcut={item}
                                    options={actionOptions}
                                    saving={saving}
                                    canSave={complete && !conflicts.size}
                                    onChange={edit}
                                    onSave={() => switchEditor()}
                                    onCancel={() => edit()}
                                    onDelete={
                                        original
                                            ? () =>
                                                  void save({
                                                      enabled,
                                                      items: items.filter((other) => other.id !== item.id),
                                                      removed: { item: original, index: items.indexOf(original) },
                                                  })
                                            : undefined
                                    }
                                />
                            )}
                        </article>
                    );
                })}
            </div>
        </section>
    );
}
