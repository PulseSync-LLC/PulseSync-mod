import { useCallback, useEffect, useMemo, useState } from 'react';
import type { ModSettingsApi } from '../../api/modSettings';
import type { SettingSelectOption } from '../../components/controls/SettingSelect';
import { SettingsSection, type SettingsSchemaItem } from '../../components/settings/SettingsSection';
import { useBooleanModSetting } from '../../hooks/useBooleanModSetting';
import { usePlatform } from '../../hooks/usePlatform';

const R128_NORMALIZATION_KEY = 'modSettings.r128Normalization';
const SURROUND_AUDIO_KEY = 'modSettings.enableSurroundAudioCompatibility';
const YASP_TAP_KEY = 'modSettings.nativeAudioOutput.enableYaspChunkTap';
const WASAPI_ENABLED_KEY = 'modSettings.nativeAudioOutput.enableWasapiExclusiveOutput';
const WASAPI_FULL_VOLUME_KEY = 'modSettings.nativeAudioOutput.forceWasapiExclusiveFullVolume';

type WasapiFormat = {
    bitsPerSample?: number;
    channels?: number;
    containerBitsPerSample?: number;
    float?: boolean;
    sampleRate?: number;
};

type WasapiDevice = {
    id: string;
    isDefault?: boolean;
    isDefaultConsole?: boolean;
    name: string;
    state?: string;
    supportedFormats?: WasapiFormat[];
};

type WasapiStatus = {
    available?: boolean;
    supported?: boolean;
    outputState?: WasapiOutputState | null;
};

type WasapiOutputState = {
    active?: boolean;
    defaultDeviceChangedAt?: number;
    lastError?: string | null;
    lastSkipReason?: string | null;
    outputIssue?: 'unsupported-mp3' | 'playback-error' | null;
    playerState?: { isPlaying?: boolean } | null;
    session?: {
        state?: string;
        error?: string | null;
        format?: (WasapiFormat & { codec?: string | null }) | null;
        rendererOptions?: WasapiFormat | null;
        rendererState?: (WasapiFormat & { deviceName?: string; deviceId?: string }) | null;
        waitingForAudioParking?: boolean;
        waitingForFirstRenderedFrame?: boolean;
        waitingForPlayerHold?: boolean;
    } | null;
};

type AudioSettingsProps = {
    api: ModSettingsApi | undefined;
    onRestartRequired: () => void;
};

function getMaximumWasapiFormat(device: WasapiDevice | null) {
    let formats = Array.isArray(device?.supportedFormats)
        ? device.supportedFormats.filter(
              (format) =>
                  format.float !== true &&
                  Number(format.sampleRate) > 0 &&
                  Number(format.bitsPerSample) > 0 &&
                  Number(format.channels) > 0,
          )
        : [];
    const stereoFormats = formats.filter((format) => format.channels === 2);

    if (stereoFormats.length) {
        formats = stereoFormats;
    }

    return (
        formats
            .slice()
            .sort(
                (first, second) =>
                    Number(second.sampleRate) - Number(first.sampleRate) ||
                    Number(second.bitsPerSample) - Number(first.bitsPerSample) ||
                    Number(second.containerBitsPerSample ?? second.bitsPerSample) -
                        Number(first.containerBitsPerSample ?? first.bitsPerSample),
            )[0] ?? null
    );
}

function getWasapiDeviceDescription(device: WasapiDevice | null, isDefault = false) {
    if (!device) {
        return 'Системное устройство вывода будет определено автоматически.';
    }

    const format = getMaximumWasapiFormat(device);
    const formatDescription = format
        ? `До: ${format.bitsPerSample} бит${
              format.containerBitsPerSample && format.containerBitsPerSample !== format.bitsPerSample
                  ? ` (контейнер ${format.containerBitsPerSample} бит)`
                  : ''
          } / ${String(Number(format.sampleRate) / 1000).replace('.', ',')} кГц`
        : 'Поддерживаемые PCM-форматы не определены.';

    return `${isDefault ? `Сейчас: ${device.name}.\n` : ''}${formatDescription}`;
}

function describeWasapiPcm(format: WasapiFormat | null | undefined) {
    const parts: string[] = [];

    if (Number(format?.bitsPerSample) > 0) {
        const container = format?.containerBitsPerSample;
        const containerDescription =
            Number(container) > 0 && container !== format?.bitsPerSample ? ` (контейнер ${container} бит)` : '';

        parts.push(`${format?.bitsPerSample} бит${format?.float ? ' float' : ''}${containerDescription}`);
    }

    if (Number(format?.sampleRate) > 0) {
        parts.push(`${String(Number(format?.sampleRate) / 1000).replace('.', ',')} кГц`);
    }

    if (Number(format?.channels) > 0) {
        parts.push(`${format?.channels} кан.`);
    }

    return parts.length ? parts.join(' / ') : 'формат ещё не определён';
}

function describeWasapiFallback(state: WasapiOutputState | null | undefined) {
    const error = state?.lastError ?? state?.session?.error;
    const reason = state?.lastSkipReason ?? '';

    if (state?.outputIssue === 'unsupported-mp3') {
        return 'WASAPI Exclusive не поддерживает воспроизведение MP3.';
    }

    if (error) {
        if (/8889000a|device.*in.use|device.*busy/i.test(error)) {
            return 'Устройство занято другим приложением. Освободите его и повторите воспроизведение.';
        }

        if (/88890008|unsupported.*format|format.*unsupported/i.test(error)) {
            return 'Устройство не поддерживает выбранный PCM-формат.';
        }

        if (/88890004|device.*invalidated|device.*not.*available/i.test(error)) {
            return 'Устройство отключено или недоступно. Проверьте подключение и выбор устройства.';
        }

        return `Сбой эксклюзивного вывода. ${error}`;
    }

    if (/device.*unavailable|device.*not.*found|device.*no longer present|no.*device|not.*active/i.test(reason)) {
        return 'Выбранное устройство недоступно. Проверьте подключение и выбор устройства.';
    }

    if (/signature.*unsupported|missing renderer options/i.test(reason)) {
        return 'Для текущего источника не найден поддерживаемый PCM-формат.';
    }

    if (/signature failed|session unavailable/i.test(reason)) {
        return 'Не удалось подготовить эксклюзивный вывод для текущего источника.';
    }

    if (/seek|outside.*pcm|track changed/i.test(reason)) {
        return 'Ожидаем аудиоданные после смены трека или перемотки.';
    }

    if (state?.playerState?.isPlaying === false) {
        return 'Ожидаем начала воспроизведения.';
    }

    if (/mp4|missing format|invalid chunk/i.test(reason)) {
        return 'Ожидаем аудиоданные текущего трека.';
    }

    return 'Ожидаем подходящий аудиопоток для эксклюзивного вывода.';
}

function getWasapiLiveDescription(
    state: WasapiOutputState | null | undefined,
    enabled: boolean,
    yaspTapEnabled: boolean,
    supported: boolean,
) {
    if (!enabled) {
        return 'WASAPI Exclusive выключен. Используется обычный вывод плеера.';
    }

    if (!yaspTapEnabled) {
        return 'Для WASAPI Exclusive нужен YASP Tap. Используется обычный вывод плеера.';
    }

    if (!supported) {
        return 'WASAPI Exclusive недоступен. Используется обычный вывод плеера.';
    }

    const session = state?.session;
    const renderer = session?.rendererState;
    const starting = session?.state === 'starting';
    const active = state?.active === true && !starting;
    const lines: string[] = [];

    if (active) {
        lines.push(`Эксклюзивный вывод активен: ${renderer?.deviceName || 'название устройства не получено'}.`);

        if (state?.playerState?.isPlaying === false) {
            lines.push('Воспроизведение на паузе.');
        }
    } else if (starting) {
        lines.push(
            session.waitingForAudioParking
                ? 'Запускаем эксклюзивный вывод: освобождаем устройство.'
                : session.waitingForPlayerHold
                  ? 'Запускаем эксклюзивный вывод: синхронизируем плеер.'
                  : session.waitingForFirstRenderedFrame
                    ? 'Запускаем эксклюзивный вывод: ожидаем первые воспроизведённые аудиоданные.'
                    : 'Запускаем эксклюзивный вывод: подготавливаем аудиоданные и устройство.',
        );
        lines.push('Эксклюзивный вывод пока не активен.');
    } else {
        lines.push(describeWasapiFallback(state), 'Эксклюзивный вывод не активен. Используется обычный вывод плеера.');
    }

    if (session?.format) {
        const codec = session.format.codec?.toUpperCase() || 'кодек не определён';

        lines.push(`Источник: ${codec}, ${describeWasapiPcm(session.format)}.`);
    }

    if (renderer || session?.rendererOptions) {
        lines.push(
            `${active ? 'Вывод PCM' : 'Выбранный PCM'}: ${describeWasapiPcm(renderer ?? session?.rendererOptions)}.`,
        );
    }

    return lines.join('\n');
}

export function AudioSettings({ api, onRestartRequired }: AudioSettingsProps) {
    const r128Normalization = useBooleanModSetting(api, R128_NORMALIZATION_KEY, true);
    const surroundAudio = useBooleanModSetting(api, SURROUND_AUDIO_KEY, false);
    const yaspTap = useBooleanModSetting(api, YASP_TAP_KEY, true);
    const wasapiEnabled = useBooleanModSetting(api, WASAPI_ENABLED_KEY, false);
    const wasapiFullVolume = useBooleanModSetting(api, WASAPI_FULL_VOLUME_KEY, false);
    const [wasapiStatus, setWasapiStatus] = useState<WasapiStatus>();
    const [wasapiDevices, setWasapiDevices] = useState<WasapiDevice[]>([]);
    const [selectedWasapiDeviceId, setSelectedWasapiDeviceId] = useState('');
    const [wasapiError, setWasapiError] = useState<string>();
    const platform = usePlatform(api);
    const isWindows = platform === 'win32';

    const loadWasapiDevices = useCallback(async () => {
        if (!api || !isWindows) {
            return;
        }

        const devices = await api.listWasapiExclusiveDevices();

        setWasapiDevices(Array.isArray(devices) ? devices : []);
    }, [api, isWindows]);

    useEffect(() => {
        if (!api || !isWindows) {
            return;
        }

        let active = true;

        void Promise.all([
            api.getWasapiExclusiveStatus(),
            api.listWasapiExclusiveDevices(),
            api.getSelectedWasapiExclusiveDeviceId(),
        ])
            .then(([status, devices, selectedDeviceId]) => {
                if (!active) {
                    return;
                }

                setWasapiStatus((previous) => {
                    const snapshot = (status ?? {}) as WasapiStatus;

                    return { ...snapshot, outputState: previous?.outputState ?? snapshot.outputState };
                });
                setWasapiDevices(Array.isArray(devices) ? devices : []);
                setSelectedWasapiDeviceId(typeof selectedDeviceId === 'string' ? selectedDeviceId : '');
            })
            .catch((reason: unknown) => {
                if (!active) {
                    return;
                }

                setWasapiStatus({ available: false, supported: false });
                setWasapiDevices([]);
                setWasapiError(
                    reason instanceof Error ? reason.message : 'Не удалось получить настройки WASAPI Exclusive',
                );
            });

        return () => {
            active = false;
        };
    }, [api, isWindows]);

    useEffect(() => {
        if (!isWindows) {
            return;
        }

        let defaultDeviceChangedAt: number | undefined;
        const refreshDefaultDevice = (event: Event) => {
            const state = (event as CustomEvent<WasapiOutputState | null>).detail;

            setWasapiStatus((previous) => ({ ...previous, outputState: state }));

            const changedAt = Number(state?.defaultDeviceChangedAt);

            if (!Number.isFinite(changedAt) || changedAt === defaultDeviceChangedAt) {
                return;
            }

            defaultDeviceChangedAt = changedAt;
            void loadWasapiDevices().catch(() => undefined);
        };

        window.addEventListener('pulse-sync-wasapi-exclusive-output-state-change', refreshDefaultDevice);

        return () =>
            window.removeEventListener('pulse-sync-wasapi-exclusive-output-state-change', refreshDefaultDevice);
    }, [isWindows, loadWasapiDevices]);

    const activeWasapiDevices = wasapiDevices.filter((device) => device.state === 'active');
    const defaultWasapiDevice =
        activeWasapiDevices.find((device) => device.isDefault) ??
        activeWasapiDevices.find((device) => device.isDefaultConsole) ??
        null;
    const wasapiDeviceOptions = useMemo<readonly SettingSelectOption[]>(
        () => [
            {
                value: '',
                label: 'По умолчанию',
                description: getWasapiDeviceDescription(defaultWasapiDevice, true),
            },
            ...activeWasapiDevices.map((device) => ({
                value: device.id,
                label: device.name,
                description: getWasapiDeviceDescription(device),
            })),
        ],
        [activeWasapiDevices, defaultWasapiDevice],
    );
    const wasapiSupported = Boolean(isWindows && wasapiStatus?.available && wasapiStatus.supported);
    const wasapiSectionDisabled = !wasapiSupported || !yaspTap.value;
    const wasapiAvailabilityDescription = !wasapiStatus
        ? 'Проверяем поддержку WASAPI Exclusive...'
        : wasapiSupported
          ? 'Открывает выбранное устройство в эксклюзивном режиме.'
          : 'WASAPI Exclusive недоступен в этой системе.';

    const items: SettingsSchemaItem[] = [
        {
            id: R128_NORMALIZATION_KEY,
            type: 'toggle',
            props: {
                title: 'Нормализация громкости',
                description:
                    'Приводит громкость треков к единому уровню. Для ваших загруженных треков без данных громкости файл анализируется в фоне с уведомлением о прогрессе.',
                badge: { label: 'r128', tooltip: null },
                checked: r128Normalization.value,
                disabled: r128Normalization.isLoading || !api,
                onChange: (value) => {
                    void r128Normalization.update(value).then((updated) => {
                        if (updated) {
                            api?.applyR128Normalization(value);
                        }
                    });
                },
            },
        },
        {
            id: SURROUND_AUDIO_KEY,
            type: 'toggle',
            props: {
                title: 'Включить пространственный звук',
                description: 'Включает поддержку систем 5.1 / 7.1 (Учтите что звук останется в стерео)',
                badge: { label: 'BETA' },
                checked: surroundAudio.value,
                disabled: surroundAudio.isLoading || !api,
                onChange: (value) => {
                    void surroundAudio.update(value).then((updated) => {
                        if (updated) {
                            onRestartRequired();
                        }
                    });
                },
            },
        },
        { id: 'yasp-heading', type: 'heading', text: 'YASP' },
        {
            id: YASP_TAP_KEY,
            type: 'toggle',
            props: {
                title: 'YASP Tap',
                description: 'Перехватывает расшифрованные аудио сегменты для анализа качества и нативного вывода.',
                badge: { label: 'ALPHA' },
                checked: yaspTap.value,
                disabled: yaspTap.isLoading || !api,
                onChange: (value) => void yaspTap.update(value),
            },
        },
        ...(isWindows
            ? ([
                  {
                      id: 'wasapi-heading',
                      type: 'heading',
                      text: 'WASAPI Exclusive',
                  },
                  {
                      id: 'wasapi-note',
                      type: 'note',
                      text: 'WASAPI Exclusive открывает устройство без системного микшера Windows.\nПока эксклюзивный вывод активен, другие приложения не смогут выводить звук на это устройство.\nПлавные переходы недоступны при включённом WASAPI Exclusive. Нормализация громкости не применяется к эксклюзивному выводу.',
                  },
                  {
                      id: 'wasapi-live-status',
                      type: 'note',
                      text: !wasapiStatus
                          ? 'Проверяем фактический статус WASAPI Exclusive...'
                          : getWasapiLiveDescription(
                                wasapiStatus.outputState,
                                wasapiEnabled.value,
                                yaspTap.value,
                                wasapiSupported,
                            ),
                  },
                  {
                      id: WASAPI_ENABLED_KEY,
                      type: 'toggle',
                      props: {
                          title: 'Включить WASAPI Exclusive',
                          description: yaspTap.value ? wasapiAvailabilityDescription : 'Сначала включите YASP Tap.',
                          badge: { label: 'ALPHA', disabled: wasapiSectionDisabled },
                          checked: wasapiEnabled.value,
                          disabled: wasapiEnabled.isLoading || !api || wasapiSectionDisabled,
                          onChange: (value: boolean) => void wasapiEnabled.update(value),
                      },
                  },
                  {
                      id: WASAPI_FULL_VOLUME_KEY,
                      type: 'toggle',
                      props: {
                          title: 'Форсировать громкость 100%',
                          description:
                              'Отключает синхронизацию громкости с плеером и выводит WASAPI Exclusive с полной громкостью.',
                          checked: wasapiFullVolume.value,
                          disabled: wasapiFullVolume.isLoading || !api || wasapiSectionDisabled,
                          onChange: (value: boolean) => void wasapiFullVolume.update(value),
                      },
                  },
                  {
                      id: 'wasapi-device',
                      type: 'select',
                      props: {
                          title: 'Устройство вывода',
                          description: 'Устройство, которое будет открыто в эксклюзивном режиме.',
                          value: selectedWasapiDeviceId,
                          options: wasapiDeviceOptions,
                          disabled: !api || wasapiSectionDisabled,
                          onChange: (value: string) => {
                              void api
                                  ?.selectWasapiExclusiveDevice(value || null)
                                  .then((selectedDeviceId) => {
                                      setSelectedWasapiDeviceId(
                                          typeof selectedDeviceId === 'string' ? selectedDeviceId : '',
                                      );
                                      setWasapiError(undefined);
                                  })
                                  .catch((reason: unknown) => {
                                      setWasapiError(
                                          reason instanceof Error
                                              ? reason.message
                                              : 'Не удалось выбрать устройство WASAPI Exclusive',
                                      );
                                  });
                          },
                      },
                  },
              ] satisfies SettingsSchemaItem[])
            : []),
    ];

    const error =
        r128Normalization.error ??
        surroundAudio.error ??
        yaspTap.error ??
        wasapiEnabled.error ??
        wasapiFullVolume.error ??
        wasapiError;

    return <SettingsSection title="Настройки аудио" items={items} error={error} />;
}
