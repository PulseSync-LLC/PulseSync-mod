import { normalizeSettingsSearch } from '../settingsNavigation';
import type { SettingsSchemaContext, SettingsSectionSchema } from './types';

// Index both variants of conditional descriptions. SettingsItem still checks the
// actual platform, saved values and available options once a candidate mounts.
function searchContext(enabled: boolean): SettingsSchemaContext {
    return {
        api: undefined,
        displayMaxFps: 60,
        platform: enabled ? 'win32' : undefined,
        ynisonExperimentEnabled: enabled,
        get: () => (enabled ? 'auto' : undefined),
        getBoolean: () => enabled,
        getNumber: () => 0,
        getString: () => (enabled ? 'custom' : ''),
        premium: { value: enabled, isLoading: false },
    };
}

const contexts = [searchContext(false), searchContext(true)];

export function schemaSearchTerms(schema: SettingsSectionSchema) {
    const terms: (string | undefined)[] = [];

    for (const item of schema.items) {
        if (item.type === 'heading' || item.type === 'note') {
            continue;
        }

        if (item.type === 'custom') {
            terms.push(item.id, ...item.searchText);
            continue;
        }

        terms.push(item.key, item.title);

        if (item.type === 'input') {
            terms.push(item.placeholder);
        }

        for (const context of contexts) {
            terms.push(typeof item.description === 'function' ? item.description(context) : item.description);

            if (item.type === 'select') {
                const options = typeof item.options === 'function' ? item.options(context) : item.options;

                for (const option of options) {
                    terms.push(option.label, option.description);
                }
            }
        }
    }

    return terms;
}

export function createSectionIndex(terms: readonly (string | undefined)[]) {
    return [...new Set(terms.filter((term): term is string => Boolean(term)).map(normalizeSettingsSearch))];
}
