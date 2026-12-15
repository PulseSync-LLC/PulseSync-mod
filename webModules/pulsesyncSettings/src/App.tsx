import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { normalizeSettingsSearch } from './settingsNavigation';
import { createSectionIndex } from './schema/search';
import type { ShortcutSession } from './features/global-shortcuts/model';
import type { PulseSyncAddonApi } from '../../pulsesyncWebHost/src/contracts';
import styles from './App.module.scss';
import { getModSettingsApi } from './api/modSettings';
import { PULSESYNC_OPEN_SETTINGS_EVENT } from './events';
import { useModSetting } from './hooks/useModSetting';
import { useModalPresence } from './hooks/useModalPresence';
import { SETTINGS_GROUPS, SETTINGS_SECTIONS, type SettingsSectionId } from './schema/registry';
import type { ConfirmSettingChange } from './schema/types';
import { SettingsNavigationProvider } from './SettingsNavigationProvider';

type AppProps = {
    api?: PulseSyncAddonApi;
};

const MY_VIBE_SECTION_IDS = new Set<string>(
    SETTINGS_GROUPS.find((group) => group.label === 'Моя Волна')?.sections.map((section) => section.id),
);
const SWAP_VIBE_ANIMATION_AND_WHEEL_KEY = 'modSettings.vibeAnimationEnhancement.swapVibeAnimationAndWheel';
const MAIN_PAGE_URL = 'music-application://desktop/';

type SettingsDeeplink = {
    categoryId: SettingsSectionId;
    settingId: string;
};

function parseSettingsDeeplink(value: unknown): SettingsDeeplink | null {
    if (typeof value !== 'string') {
        return null;
    }

    const [prefix, encodedCategoryId, encodedSettingId, ...rest] = value.split(/[?#]/, 1)[0].split('/').filter(Boolean);

    if (prefix !== 'mod-settings' || !encodedCategoryId || !encodedSettingId || rest.length) {
        return null;
    }

    try {
        const categoryId = decodeURIComponent(encodedCategoryId);
        const settingId = decodeURIComponent(encodedSettingId);
        const section = SETTINGS_SECTIONS.find((item) => item.id === categoryId);

        if (!section || !settingId) {
            return null;
        }

        return { categoryId: section.id as SettingsSectionId, settingId };
    } catch {
        return null;
    }
}

function SearchResultsHeading({ content }: { content: React.RefObject<HTMLDivElement | null> }) {
    const [count, setCount] = useState(0);

    useLayoutEffect(() => {
        const container = content.current;

        if (!container) {
            return;
        }

        const countItems = () => setCount(container.querySelectorAll('[data-pulsesync-setting-id]').length);
        const observer = new MutationObserver(countItems);

        observer.observe(container, { childList: true, subtree: true });
        countItems();

        return () => observer.disconnect();
    }, [content]);

    return (
        <div className={styles.results}>
            <h3>Результаты поиска</h3>
            <span role="status" aria-live="polite" aria-atomic="true">
                {count ? `Найдено настроек: ${count}` : 'Настройки не найдены'}
            </span>
        </div>
    );
}

function App({ api }: AppProps = {}) {
    const [activeSection, setActiveSection] = useState<SettingsSectionId>('playlists');
    const [highlightedSettingId, setHighlightedSettingId] = useState<string>();
    const [searchQuery, setSearchQuery] = useState('');
    const [session, setSession] = useState<ShortcutSession>();
    const [dynamicTerms, setDynamicTerms] = useState<Record<string, string[]>>();
    const previousScroll = useRef(0);
    const searchInputRef = useRef<HTMLInputElement>(null);
    const contentRef = useRef<HTMLDivElement>(null);
    const modSettingsApi = getModSettingsApi(api);
    const [displayMaxFps, setDisplayMaxFps] = useState(60);
    const [isConfirming, setIsConfirming] = useState(false);
    const { close, isMounted, isVisible, open } = useModalPresence(import.meta.env.DEV);
    const { value: swapVibeAnimationAndWheel } = useModSetting(
        modSettingsApi,
        SWAP_VIBE_ANIMATION_AND_WHEEL_KEY,
        false,
    );
    const confirmChange = useCallback<ConfirmSettingChange>(
        async (options) => {
            if (!api || isConfirming) {
                return false;
            }

            setIsConfirming(true);

            try {
                return await api.modals.confirm(options);
            } catch (error) {
                api.logger.error('Не удалось показать подтверждение изменения настройки', error);

                return false;
            } finally {
                setIsConfirming(false);
            }
        },
        [api, isConfirming],
    );
    const notifyRestartRequired = useCallback(() => {
        if (!api) {
            console.warn('[PulseSync Settings] API уведомлений недоступен');

            return;
        }

        // The native settings page may not be mounted when the mod settings are open.
        void api.notifications
            .info('Для применения этой настройки требуется перезапуск приложения')
            .catch((error: unknown) => {
                api.logger.error('Не удалось показать уведомление о перезапуске', error);
            });
    }, [api]);
    const isInMyVibeCategory = MY_VIBE_SECTION_IDS.has(activeSection);
    const query = normalizeSettingsSearch(searchQuery);
    const isSearching = Boolean(query);
    const shouldRevealMyVibe = !isSearching && isInMyVibeCategory && activeSection !== 'vibe-behavior';
    const shouldOffsetModal = shouldRevealMyVibe && window.location.href === MAIN_PAGE_URL;

    if (!isMounted && (session || dynamicTerms)) {
        setSession(undefined);
        setDynamicTerms(undefined);
    }

    useEffect(() => {
        if (!modSettingsApi || !isMounted || !isSearching || dynamicTerms) {
            return;
        }

        // Keep personal names and device formats searchable without mounting
        // their entire sections or starting subscriptions on every keystroke.
        let active = true;
        const timer = window.setTimeout(() => {
            const requests = SETTINGS_SECTIONS.flatMap(({ id, loadTerms }) =>
                loadTerms ? [loadTerms(modSettingsApi).then((terms) => [id, createSectionIndex(terms)] as const)] : [],
            );

            void Promise.allSettled(requests).then((results) => {
                if (active) {
                    setDynamicTerms(
                        Object.fromEntries(
                            results.flatMap((result) => (result.status === 'fulfilled' ? [result.value] : [])),
                        ),
                    );
                }
            });
        }, 300);

        return () => {
            active = false;
            window.clearTimeout(timer);
        };
    }, [isMounted, isSearching, modSettingsApi, dynamicTerms]);

    useLayoutEffect(() => {
        if (!isMounted) {
            return;
        }

        const opener = document.activeElement;

        searchInputRef.current?.focus({ preventScroll: true });

        return () => {
            if (opener instanceof HTMLElement && opener.isConnected) {
                opener.focus({ preventScroll: true });
            }
        };
    }, [isMounted]);

    useLayoutEffect(() => {
        if (contentRef.current) {
            contentRef.current.scrollTop = isSearching ? 0 : previousScroll.current;
        }
    }, [activeSection, query, isSearching]);

    useEffect(() => {
        let active = true;
        const readDisplayMaxFps = async () => {
            let value = 60;

            try {
                const result = await modSettingsApi?.getDisplayMaxFps();

                if (typeof result === 'number' && Number.isFinite(result) && result > 0) {
                    value = result;
                }
            } catch {
                // Keep the default while display information is unavailable.
            }

            if (active) {
                setDisplayMaxFps(value);
            }
        };

        void readDisplayMaxFps();

        return () => {
            active = false;
        };
    }, [modSettingsApi]);

    useEffect(() => {
        const openSettings = () => {
            setSearchQuery('');
            open();
        };

        window.addEventListener(PULSESYNC_OPEN_SETTINGS_EVENT, openSettings);

        return () => window.removeEventListener(PULSESYNC_OPEN_SETTINGS_EVENT, openSettings);
    }, [open]);

    useEffect(() => {
        const unsubscribe = window.musicDesktop?.pulsesync.settings.onOpenDeeplink?.((pathname) => {
            const deeplink = parseSettingsDeeplink(pathname);

            if (!deeplink) {
                return;
            }

            setSearchQuery('');
            setActiveSection(deeplink.categoryId);
            setHighlightedSettingId(deeplink.settingId);
            open();
        });

        return typeof unsubscribe === 'function' ? unsubscribe : undefined;
    }, [open]);

    useEffect(() => {
        const content = contentRef.current;

        if (!isVisible || !highlightedSettingId || !content) {
            return;
        }

        const scrollToTarget = () => {
            const items = content.querySelectorAll<HTMLElement>(
                `.${styles.sectionPane}:not([hidden]) [data-pulsesync-setting-id]`,
            );
            const target = Array.from(items).find((item) => item.dataset.pulsesyncSettingId === highlightedSettingId);

            if (target) {
                observer.disconnect();
                target.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }
        };
        const observer = new MutationObserver(scrollToTarget);
        const frame = window.requestAnimationFrame(() => {
            observer.observe(content, { childList: true, subtree: true });
            scrollToTarget();
        });
        const timeout = window.setTimeout(() => setHighlightedSettingId(undefined), 3600);

        return () => {
            observer.disconnect();
            window.cancelAnimationFrame(frame);
            window.clearTimeout(timeout);
        };
    }, [activeSection, highlightedSettingId, isVisible]);

    useEffect(() => {
        if (!isMounted || isConfirming) {
            return;
        }

        const closeOnEscape = (event: KeyboardEvent) => {
            if (event.key === 'Escape' && !event.defaultPrevented && !event.repeat && !event.isComposing) {
                event.preventDefault();
                close();
            }
        };

        window.addEventListener('keydown', closeOnEscape);

        return () => window.removeEventListener('keydown', closeOnEscape);
    }, [close, isConfirming, isMounted]);

    useEffect(() => {
        if (!isMounted) {
            return;
        }

        const scrollSettings = (event: WheelEvent) => {
            const target =
                event.target instanceof Element
                    ? event.target.closest<HTMLElement>('[data-pulsesync-scroll-region]')
                    : null;

            if (!target) {
                return;
            }

            event.stopImmediatePropagation();
        };

        window.addEventListener('wheel', scrollSettings, {
            capture: true,
            passive: true,
        });

        return () => window.removeEventListener('wheel', scrollSettings, { capture: true });
    }, [isMounted]);

    if (!isMounted) {
        return null;
    }

    const sections = SETTINGS_SECTIONS.filter((section) => {
        if (!query) {
            return activeSection === section.id;
        }

        return (
            section.index.some((term) => term.includes(query)) ||
            dynamicTerms?.[section.id]?.some((term) => term.includes(query)) ||
            section.pathKeys?.some((key) =>
                normalizeSettingsSearch(String(modSettingsApi?.getModSettingSnapshot(key) ?? '')).includes(query),
            )
        );
    });

    return (
        <div
            className={`${styles.backdrop}${shouldOffsetModal ? ` ${styles.dimmed}` : ''}`}
            data-confirming={isConfirming}
            data-visible={isVisible}
            role="presentation"
            onMouseDown={(event) => {
                if (!isConfirming && event.target === event.currentTarget) {
                    close();
                }
            }}
        >
            <section
                className={`${styles.modal}${shouldOffsetModal ? ` ${swapVibeAnimationAndWheel ? styles.withRightOffset : styles.withLeftOffset}` : ''}`}
                role="dialog"
                aria-modal="true"
                aria-labelledby="PulseSyncSettings_title"
            >
                <header className={styles.header}>
                    <h2 id="PulseSyncSettings_title">Настройки мода</h2>
                    <div className={styles.headerActions}>
                        <div className={styles.search} role="search">
                            <svg viewBox="0 0 24 24" aria-hidden="true">
                                <circle cx="11" cy="11" r="6.5" />
                                <path d="m16 16 4 4" />
                            </svg>
                            <input
                                ref={searchInputRef}
                                type="search"
                                value={searchQuery}
                                aria-label="Поиск по настройкам"
                                placeholder="Поиск по настройкам"
                                onChange={(event) => {
                                    if (!isSearching) {
                                        previousScroll.current = contentRef.current?.scrollTop ?? 0;
                                    }

                                    setSearchQuery(event.target.value);
                                    setHighlightedSettingId(undefined);
                                }}
                            />
                            {searchQuery && (
                                <button
                                    className={styles.clearSearchButton}
                                    type="button"
                                    aria-label="Очистить поиск"
                                    onClick={() => {
                                        setSearchQuery('');
                                        setHighlightedSettingId(undefined);
                                        searchInputRef.current?.focus();
                                    }}
                                >
                                    <svg viewBox="0 0 24 24" aria-hidden="true">
                                        <path d="m6 6 12 12M18 6 6 18" />
                                    </svg>
                                </button>
                            )}
                        </div>
                        <button className={styles.closeButton} type="button" aria-label="Закрыть" onClick={close}>
                            ×
                        </button>
                    </div>
                </header>
                <div className={styles.body}>
                    <nav className={styles.navigation} aria-label="Разделы настроек" data-pulsesync-scroll-region>
                        {SETTINGS_GROUPS.map((group) => (
                            <div className={styles.navigationGroup} key={group.label}>
                                <div className={styles.navigationLabel}>{group.label}</div>
                                {group.sections.map((section) => (
                                    <button
                                        className={styles.navigationButton}
                                        data-active={!isSearching && activeSection === section.id}
                                        key={section.id}
                                        type="button"
                                        aria-current={!isSearching && activeSection === section.id ? 'page' : undefined}
                                        onClick={() => {
                                            setSearchQuery('');
                                            setHighlightedSettingId(undefined);
                                            previousScroll.current = 0;
                                            setActiveSection(section.id);
                                        }}
                                    >
                                        {section.label}
                                    </button>
                                ))}
                            </div>
                        ))}
                    </nav>
                    <div
                        className={styles.content}
                        data-searching={isSearching}
                        data-pulsesync-settings-content
                        data-pulsesync-scroll-region
                        ref={contentRef}
                    >
                        {isSearching && <SearchResultsHeading content={contentRef} />}
                        {sections.map((section) => (
                            <div className={styles.sectionPane} key={section.id}>
                                <SettingsNavigationProvider
                                    categoryId={section.id}
                                    categoryLabel={section.label}
                                    highlightedSettingId={
                                        activeSection === section.id ? highlightedSettingId : undefined
                                    }
                                    searchQuery={searchQuery}
                                >
                                    {section.render({
                                        api: modSettingsApi,
                                        confirmChange,
                                        displayMaxFps,
                                        onRestartRequired: notifyRestartRequired,
                                        shortcuts: { session, setSession },
                                    })}
                                </SettingsNavigationProvider>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
}

export default App;
