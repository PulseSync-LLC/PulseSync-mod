import { useCallback, useEffect, useState } from 'react';
import type { ModSettingsApi } from '../../api/modSettings';
import { SettingsSection, type SettingsSchemaItem } from '../../components/settings/SettingsSection';
import { useModSetting } from '../../hooks/useModSetting';
import {
    useYnisonExperimentEnabled,
    YNISON_EXPERIMENT_DISABLED_DESCRIPTION,
} from '../../hooks/useYnisonExperimentEnabled';

type LastFmUser = { name: string };

const LASTFM_PREFIX = 'modSettings.scrobblers.lastfm.';

const lastFmText = {
    login: 'Авторизоваться в LastFM',
    logout: 'Выйти из LastFM',
    enable: 'Скробблинг в LastFM',
    separator: 'Разделитель между артистами при скробблинге треков с несколькими артистами',
    ynison: 'Использовать Ynison',
    ynisonDescription: 'Скробблить проигрывания даже с других устройств',
    restricted: 'Недоступно в вашем регионе или регионе VPN',
};

const separatorOptions = [
    { value: '0', label: 'Нет', description: 'Только первый артист' },
    { value: '1', label: '" & "', description: 'Артист & артист' },
    { value: '2', label: '" | "', description: 'Артист | артист' },
    { value: '3', label: '", "', description: 'Артист, артист' },
];

LastFmSettings.searchTerms = [
    'lastfm-account',
    ...Object.values(lastFmText),
    YNISON_EXPERIMENT_DISABLED_DESCRIPTION,
    ...['enable', 'separatorType', 'fromYnison'].map((key) => LASTFM_PREFIX + key),
    ...separatorOptions.flatMap(({ label, description }) => [label, description]),
];

function normalizeUserInfo(value: unknown): LastFmUser | null {
    if (!value || typeof value !== 'object') {
        return null;
    }

    const candidate = 'user' in value && value.user && typeof value.user === 'object' ? value.user : value;

    if (!('name' in candidate) || typeof candidate.name !== 'string') {
        return null;
    }

    return { name: candidate.name };
}

function getUserTitle(userInfo: LastFmUser | null) {
    return userInfo?.name || 'LastFM';
}

LastFmSettings.loadSearchTerms = async (api: ModSettingsApi) => {
    return [getUserTitle(normalizeUserInfo(await api.getLastFmUser()))];
};

export function LastFmSettings({ api }: { api: ModSettingsApi | undefined }) {
    const ynisonExperimentEnabled = useYnisonExperimentEnabled();
    const enabled = useModSetting<boolean>(api, `${LASTFM_PREFIX}enable`, false);
    const separator = useModSetting<number>(api, `${LASTFM_PREFIX}separatorType`, 0);
    const fromYnison = useModSetting<boolean>(api, `${LASTFM_PREFIX}fromYnison`, false);
    const [userInfo, setUserInfo] = useState<LastFmUser | null>(null);
    const [isYnisonAvailable, setIsYnisonAvailable] = useState(false);
    const [isAuthBusy, setIsAuthBusy] = useState(false);
    const [authError, setAuthError] = useState<string>();

    const refreshUser = useCallback(async () => {
        if (!api) {
            return;
        }

        setUserInfo(normalizeUserInfo(await api.getLastFmUser()));
    }, [api]);

    useEffect(() => {
        if (!api) {
            return;
        }

        let active = true;
        const unsubscribe = api.onLastFmUserInfoChange((value) => {
            if (active) {
                setUserInfo(normalizeUserInfo(value));
            }
        });

        void api
            .getLastFmUser()
            .then((value) => {
                if (active) {
                    setUserInfo(normalizeUserInfo(value));
                }
            })
            .catch((reason: unknown) => {
                if (active) {
                    setAuthError(reason instanceof Error ? reason.message : 'Не удалось получить профиль LastFM');
                }
            });
        void api.getLastFmYnisonAvailability().then((available) => {
            if (active) {
                setIsYnisonAvailable(available);
            }
        });

        return () => {
            active = false;
            unsubscribe();
        };
    }, [api]);

    const toggleAuth = useCallback(async () => {
        if (!api || isAuthBusy) {
            return;
        }

        setIsAuthBusy(true);
        setAuthError(undefined);

        try {
            if (userInfo) {
                await api.logoutLastFm();
            } else {
                await api.loginLastFm();
            }

            await refreshUser();
        } catch (reason) {
            setAuthError(
                userInfo
                    ? reason instanceof Error
                        ? reason.message
                        : 'Не удалось выйти из LastFM'
                    : 'Не удалось авторизоваться в LastFM\nУбедитесь, что домены ниже проксируются:\nlast.fm\nws.audioscrobbler.com',
            );
        } finally {
            setIsAuthBusy(false);
        }
    }, [api, isAuthBusy, refreshUser, userInfo]);

    const hasUser = Boolean(userInfo);
    const ynisonEnabled = hasUser && enabled.value && isYnisonAvailable && ynisonExperimentEnabled;
    const items: SettingsSchemaItem[] = [
        {
            id: 'lastfm-account',
            type: 'action',
            props: {
                title: getUserTitle(userInfo),
                description: userInfo ? lastFmText.logout : (authError ?? lastFmText.login),
                disabled: !api || isAuthBusy,
                onClick: () => void toggleAuth(),
            },
        },
        {
            id: `${LASTFM_PREFIX}enable`,
            type: 'toggle',
            props: {
                title: lastFmText.enable,
                checked: enabled.value,
                disabled: !hasUser || enabled.isLoading,
                onChange: (value) => void enabled.update(value),
            },
        },
        {
            id: `${LASTFM_PREFIX}separatorType`,
            type: 'select',
            props: {
                title: 'Разделитель',
                description: lastFmText.separator,
                value: String(separator.value),
                options: separatorOptions,
                disabled: !enabled.value || separator.isLoading,
                onChange: (value) => void separator.update(Number(value)),
            },
        },
        {
            id: `${LASTFM_PREFIX}fromYnison`,
            type: 'toggle',
            props: {
                title: lastFmText.ynison,
                description: !ynisonExperimentEnabled
                    ? YNISON_EXPERIMENT_DISABLED_DESCRIPTION
                    : isYnisonAvailable
                      ? lastFmText.ynisonDescription
                      : lastFmText.restricted,
                badge: { label: 'BETA', disabled: !ynisonEnabled },
                checked: fromYnison.value,
                disabled: !ynisonEnabled || fromYnison.isLoading,
                onChange: (value) => void fromYnison.update(value),
            },
        },
    ];

    return (
        <SettingsSection
            title="Скробблинг"
            items={items}
            error={enabled.error ?? separator.error ?? fromYnison.error}
        />
    );
}
