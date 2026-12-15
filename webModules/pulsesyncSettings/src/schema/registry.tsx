import type { ReactNode } from 'react';
import type { ModSettingsApi } from '../api/modSettings';
import { AudioSettings } from '../features/audio/AudioSettings';
import {
    GlobalShortcutsSettings,
    type ShortcutSessionProps,
} from '../features/global-shortcuts/GlobalShortcutsSettings';
import { LastFmSettings } from '../features/lastfm/LastFmSettings';
import { createSectionIndex, schemaSearchTerms } from './search';
import { SchemaSettingsSection } from './SchemaSettingsSection';
import { appSectionsSchema, appUpdatesSchema, downloaderSchema, playlistSchema } from './sections/general';
import { crossfadeSchema } from './sections/crossfade';
import { discordRpcSchema, lrclibSchema } from './sections/integrations';
import { miniplayerSchema, playerBarSchema, windowSchema } from './sections/interface';
import { systemSchema, ynisonSchema } from './sections/system';
import { vibeAppearanceSchema, vibeBehaviorSchema, vibePerformanceSchema } from './sections/vibe';
import type { ConfirmSettingChange, SettingsSectionSchema } from './types';

type SettingsRenderProps = {
    api: ModSettingsApi | undefined;
    confirmChange: ConfirmSettingChange;
    displayMaxFps: number;
    onRestartRequired: () => void;
    shortcuts: ShortcutSessionProps;
};

type SettingsSectionDefinition = {
    id: string;
    label: string;
    index: string[];
    pathKeys?: string[];
    loadTerms?: (api: ModSettingsApi) => Promise<(string | undefined)[]>;
    render: (props: SettingsRenderProps) => ReactNode;
};

function schemaSection(id: string, label: string, schema: SettingsSectionSchema): SettingsSectionDefinition {
    return {
        id,
        label,
        index: createSectionIndex([id, label, ...schemaSearchTerms(schema)]),
        pathKeys: schema.items.flatMap((item) => (item.type === 'path' ? [item.key] : [])),
        render: ({ api, confirmChange, displayMaxFps, onRestartRequired }) => (
            <SchemaSettingsSection
                api={api}
                confirmChange={confirmChange}
                displayMaxFps={displayMaxFps}
                schema={schema}
                onRestartRequired={onRestartRequired}
            />
        ),
    };
}

function customSection(
    id: string,
    label: string,
    component: { searchTerms: readonly string[]; loadSearchTerms?: SettingsSectionDefinition['loadTerms'] },
    render: SettingsSectionDefinition['render'],
): SettingsSectionDefinition {
    return {
        id,
        label,
        index: createSectionIndex([id, label, ...component.searchTerms]),
        render,
        loadTerms: component.loadSearchTerms,
    };
}

export const SETTINGS_GROUPS = [
    {
        label: 'Общие',
        sections: [
            schemaSection('playlists', 'Плейлисты', playlistSchema),
            schemaSection('downloader', 'Скачивание', downloaderSchema),
            schemaSection('application', 'Разделы приложения', appSectionsSchema),
            customSection('shortcuts', 'Горячие клавиши', GlobalShortcutsSettings, ({ api, shortcuts }) => (
                <GlobalShortcutsSettings api={api} {...shortcuts} />
            )),
        ],
    },
    {
        label: 'Интерфейс',
        sections: [
            schemaSection('window', 'Окно', windowSchema),
            schemaSection('player', 'Плеер', playerBarSchema),
            schemaSection('miniplayer', 'Миниплеер', miniplayerSchema),
        ],
    },
    {
        label: 'Моя Волна',
        sections: [
            schemaSection('vibe-performance', 'Производительность', vibePerformanceSchema),
            schemaSection('vibe-appearance', 'Вид анимации', vibeAppearanceSchema),
            schemaSection('vibe-behavior', 'Поведение', vibeBehaviorSchema),
        ],
    },
    {
        label: 'Интеграции',
        sections: [
            schemaSection('discord-rpc', 'Discord RPC', discordRpcSchema),
            schemaSection('lrclib', 'LRCLib', lrclibSchema),
            customSection('lastfm', 'Скробблинг', LastFmSettings, ({ api }) => <LastFmSettings api={api} />),
        ],
    },
    {
        label: 'Система и ynison',
        sections: [
            schemaSection('system', 'Системные настройки', systemSchema),
            customSection('audio', 'Настройки аудио', AudioSettings, ({ api, onRestartRequired }) => (
                <AudioSettings api={api} onRestartRequired={onRestartRequired} />
            )),
            schemaSection('crossfade', 'Кроссфейд', crossfadeSchema),
            schemaSection('ynison', 'Ynison Remote', ynisonSchema),
            schemaSection('updates', 'Обновления', appUpdatesSchema),
        ],
    },
] as const;

export const SETTINGS_SECTIONS: readonly SettingsSectionDefinition[] = SETTINGS_GROUPS.flatMap(
    (group) => group.sections,
);

export type SettingsSectionId = (typeof SETTINGS_GROUPS)[number]['sections'][number]['id'];
