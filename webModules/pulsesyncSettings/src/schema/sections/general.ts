import { defineSettingsSection, type SettingsSchemaContext } from '../types';

const DOWNLOADER_PREFIX = 'modSettings.downloader.';
const CONCURRENCY_PRESET_KEY = `${DOWNLOADER_PREFIX}concurrencyPreset`;
const USE_MP3_KEY = `${DOWNLOADER_PREFIX}useMP3`;
const USE_SYNC_LYRICS_KEY = `${DOWNLOADER_PREFIX}useSyncLyrics`;
const ADD_M3U_KEY = `${DOWNLOADER_PREFIX}addM3UToPlaylists`;
const USE_DEFAULT_PATH_KEY = `${DOWNLOADER_PREFIX}useDefaultPath`;
const USE_CUSTOM_CACHE_PATH_KEY = `${DOWNLOADER_PREFIX}useCustomPathForSessionStorage`;

const hideManualDownloadSettings = (context: SettingsSchemaContext) =>
    context.getString(CONCURRENCY_PRESET_KEY) !== 'custom';

export const playlistSchema = defineSettingsSection({
    title: 'Плейлисты',
    items: [
        {
            type: 'toggle',
            key: 'modSettings.playlist.addTracksToEndFromContextMenu',
            defaultValue: false,
            title: 'Добавлять треки в конец плейлиста',
            description: 'При добавлении из контекстного меню трек будет вставляться в конец, а не в начало',
        },
    ],
});

export const downloaderSchema = defineSettingsSection({
    title: 'Скачивание и кеш',
    items: [
        {
            type: 'select',
            key: CONCURRENCY_PRESET_KEY,
            defaultValue: 'adaptive',
            title: 'Режим скачивания',
            options: [
                {
                    value: 'minimal',
                    label: 'Минимальный',
                    description: 'Скачивает до 4 треков одновременно, чтобы снизить нагрузку.',
                },
                {
                    value: 'adaptive',
                    label: 'Адаптивный',
                    description:
                        'Начинает с 24 загрузок, затем подбирает и запоминает оптимальное число для вашей сети.',
                },
                {
                    value: 'maximum',
                    label: 'Максимальный',
                    description: 'Запускает больше загрузок сразу и снижает их число при ограничениях.',
                },
                {
                    value: 'custom',
                    label: 'Ручной',
                    description: 'Вы задаёте число одновременных загрузок и общий лимит скорости.',
                },
            ],
        },
        {
            type: 'slider',
            key: `${DOWNLOADER_PREFIX}downloadConcurrency`,
            defaultValue: 24,
            title: 'Одновременные загрузки',
            description: 'Фиксированный лимит треков, которые можно скачивать одновременно.',
            min: 1,
            max: 96,
            step: 1,
            hiddenWhen: hideManualDownloadSettings,
        },
        {
            type: 'slider',
            key: `${DOWNLOADER_PREFIX}speedLimitMbps`,
            defaultValue: 0,
            title: 'Ограничение скорости скачивания',
            description: 'Все загружаемые аудиофайлы делят этот лимит между собой.',
            min: 0,
            max: 2500,
            step: 5,
            valueLabel: (value) => (value === 0 ? 'Без ограничений' : `${value} Мбит/с`),
            hiddenWhen: hideManualDownloadSettings,
        },
        {
            type: 'toggle',
            key: USE_MP3_KEY,
            defaultValue: false,
            title: 'Скачивать в MP3',
            description: (context) =>
                context.getBoolean(USE_MP3_KEY)
                    ? 'Треки скачиваются в MP3'
                    : 'Треки скачиваются в оригинальном формате',
        },
        {
            type: 'toggle',
            key: USE_SYNC_LYRICS_KEY,
            defaultValue: true,
            title: 'Скачивать текстомузыку',
            description: 'Если возможно, записывать синхронный текст трека в метаданные файла',
        },
        {
            type: 'toggle',
            key: ADD_M3U_KEY,
            defaultValue: false,
            title: 'Создавать M3U для плейлистов',
            description: (context) =>
                context.getBoolean(ADD_M3U_KEY)
                    ? 'После скачивания плейлиста будет создан .m3u файл'
                    : 'Плейлисты будут скачиваться без .m3u файла',
        },
        {
            type: 'path',
            key: `${DOWNLOADER_PREFIX}defaultPath`,
            defaultValue: '',
            enabledKey: USE_DEFAULT_PATH_KEY,
            enabledDefaultValue: false,
            title: 'Путь для файлов по умолчанию',
            description: (context) =>
                context.getBoolean(USE_DEFAULT_PATH_KEY)
                    ? 'Использовать путь по умолчанию для скачивания треков в файл'
                    : 'Спрашивать путь при каждом скачивании трека',
        },
        {
            type: 'path',
            key: `${DOWNLOADER_PREFIX}customPathForSessionStorage`,
            defaultValue: '',
            enabledKey: USE_CUSTOM_CACHE_PATH_KEY,
            enabledDefaultValue: false,
            title: 'Путь для кеша',
            description: (context) =>
                context.getBoolean(USE_CUSTOM_CACHE_PATH_KEY)
                    ? 'Использовать путь ниже для кеша (в т.ч. ванильного скачивания треков)'
                    : 'Использовать путь по умолчанию для кеша (в т.ч. ванильного скачивания треков)',
            restartRequired: true,
        },
    ],
});

export const appSectionsSchema = defineSettingsSection({
    title: 'Разделы приложения',
    items: [
        {
            type: 'toggle',
            key: 'modSettings.showNonMusicPage',
            defaultValue: true,
            title: 'Показывать раздел «Подкасты и книги»',
            restartRequired: true,
        },
        {
            type: 'toggle',
            key: 'modSettings.showConcertsTab',
            defaultValue: true,
            title: 'Показывать раздел «Концерты»',
            restartRequired: true,
        },
    ],
});

export const appUpdatesSchema = defineSettingsSection({
    title: 'Обновления',
    items: [
        {
            type: 'toggle',
            key: 'modSettings.appAutoUpdates.enableAppAutoUpdate',
            defaultValue: true,
            title: 'Автообновлять приложение',
            description: 'Обновлять ли приложение автоматически',
            restartRequired: true,
        },
        {
            type: 'toggle',
            key: 'modSettings.appAutoUpdates.enableAppAutoUpdateByProbability',
            defaultValue: false,
            invert: true,
            title: 'Получать обновления приложения сразу же',
            description: 'Выключает участие в получении обновлений волнами',
            restartRequired: true,
        },
        {
            type: 'toggle',
            key: 'modSettings.appAutoUpdates.enableModAutoUpdate',
            defaultValue: true,
            title: 'Проверять обновления модификации',
            description: 'Проверять ли наличие обновлений мода автоматически',
            hiddenWhen: (context) => context.platform !== 'win32',
            restartRequired: true,
        },
    ],
});
