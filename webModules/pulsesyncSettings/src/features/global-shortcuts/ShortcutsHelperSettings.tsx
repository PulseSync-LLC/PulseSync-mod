import { useEffect, useState } from 'react';
import type { ShortcutsHelperAction, ShortcutsHelperStatus } from '../../../../shared/musicDesktop';
import type { ModSettingsApi } from '../../api/modSettings';
import { SettingAction } from '../../components/controls/SettingAction';
import { SettingsItem } from '../../components/settings/SettingsItem';
import styles from './GlobalShortcutsSettings.module.scss';

const TITLE = 'Системный помощник PulseSync';
const DESCRIPTION = 'Для игр и приложений с правами администратора.';
const SEARCH_TERMS = [TITLE, DESCRIPTION, 'в играх', 'от имени администратора', 'горячие клавиши Яндекс Музыки'];

ShortcutsHelperSettings.searchTerms = ['shortcuts-helper', ...SEARCH_TERMS];

export function ShortcutsHelperSettings({ api }: { api: ModSettingsApi | undefined }) {
    const [supportedApi, setSupportedApi] = useState<ModSettingsApi>();
    const [status, setStatus] = useState<ShortcutsHelperStatus>();
    const [pendingAction, setPendingAction] = useState<Exclude<ShortcutsHelperAction, 'status'>>();
    const [error, setError] = useState<string>();
    const [statusRequest, setStatusRequest] = useState(0);

    useEffect(() => {
        const supportsHelper = api?.supportsShortcutsHelper;
        const configureHelper = api?.configureShortcutsHelper;

        if (!supportsHelper || !configureHelper) {
            return;
        }

        let active = true;

        const readStatus = async () => {
            try {
                const isSupported = await supportsHelper();

                if (!active) {
                    return;
                }

                setSupportedApi(isSupported ? api : undefined);

                if (!isSupported) {
                    return;
                }

                setStatus(undefined);

                const result = await configureHelper('status');

                if (!active) {
                    return;
                }

                if (!result || 'error' in result) {
                    throw new Error('Helper status is unavailable');
                }

                setStatus(result);
            } catch {
                if (active) {
                    setError('Не удалось проверить состояние системного помощника.');
                }
            }
        };

        void readStatus();

        return () => {
            active = false;
        };
    }, [api, statusRequest]);

    const configure = api?.configureShortcutsHelper;

    if (!configure || supportedApi !== api) {
        return null;
    }

    let actionLabel = error ? 'Повторить' : 'Проверка…';

    if (status) {
        actionLabel = status.available ? (status.installed ? 'Удалить' : 'Установить') : 'Недоступен';
    }

    if (pendingAction) {
        actionLabel = pendingAction === 'uninstall' ? 'Удаление…' : 'Установка…';
    }

    const changeInstallation = async () => {
        if (!status) {
            setError(undefined);
            setStatusRequest((request) => request + 1);

            return;
        }

        const action = status.installed ? 'uninstall' : 'install';

        setPendingAction(action);
        setError(undefined);

        try {
            const result = await configure(action);

            if (result && 'error' in result) {
                setError(result.error);
            } else if (result) {
                setStatus(result);
            }
        } catch {
            setError('Не удалось изменить установку системного помощника.');
        } finally {
            setPendingAction(undefined);
        }
    };

    return (
        <>
            <SettingsItem id="shortcuts-helper" searchText={SEARCH_TERMS}>
                <SettingAction
                    title={TITLE}
                    description={DESCRIPTION}
                    actionLabel={actionLabel}
                    disabled={Boolean(pendingAction) || (status ? !status.available : !error)}
                    onClick={() => void changeInstallation()}
                />
            </SettingsItem>
            {error && (
                <p className={styles.error} role="alert">
                    {error}
                </p>
            )}
        </>
    );
}
