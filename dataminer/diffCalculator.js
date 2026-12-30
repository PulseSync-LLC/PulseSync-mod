const fs = require('fs');
const path = require('path');
const { setTimeout: sleep } = require('node:timers/promises');
const minimist = require('minimist');
const dotenv = require('dotenv');
const semver = require('semver');
const axios = require('axios');
const FormData = require('form-data');
const sharp = require('sharp');
const { calculateCssClassesDiff, getCssPropertyChanges, formatCssChangeContext } = require('./cssClasses');
const { compareDependencies } = require('./dependencies');
dotenv.config({ quiet: true });

const webhookUrl = process.env.DISCORD_DATAMINER_WEBHOOK_URL ?? process.env.DISCORD_WEBHOOK_URL;
const OUTPUT = path.join(__dirname, 'output');
const DISCORD_EMBED_DESCRIPTION_LIMIT = 2000;
const DISCORD_MAX_FILES_PER_MESSAGE = 10;
const DISCORD_RATE_LIMIT_RETRIES = 5;
const DISCORD_RATE_LIMIT_WAIT_BUDGET_MS = 5 * 60 * 1000;
const DISCORD_RATE_LIMIT_BUFFER_MS = 100;
const MOBX_DIFF_CONTEXT_LINES = 3;
const MOBX_MIN_SIMILARITY = 0.7;
const ICON_SIZE_PRIORITY = ['default', 'xxxl', 'xxl', 'xl', 'l', 'm', 's', 'xs', 'xxs', 'xxxs'];
const DISCORD_ICON_SIZE = 256;
const DISCORD_ICON_COLOR = '#ffffff';
const DISCORD_ICON_BACKGROUND = 'rgb(0 0 0 / 0)';
let discordWebhookReadyAt = 0;

function calculateArrayDiff(oldList, newList) {
    const oldSet = new Set(oldList);
    const newSet = new Set(newList);

    const added = newList.filter((item) => !oldSet.has(item));
    const removed = oldList.filter((item) => !newSet.has(item));

    return { added, removed };
}

function calculateObjectDiff(oldObj, newObj) {
    const added = [];
    const removed = [];
    const changed = [];

    for (const key in newObj) {
        const newVal = typeof newObj[key] === 'object' && newObj[key] !== null ? JSON.stringify(newObj[key], null, 2) : newObj[key];
        const oldVal = typeof oldObj[key] === 'object' && oldObj[key] !== null ? JSON.stringify(oldObj[key], null, 2) : oldObj[key];

        if (!(key in oldObj)) {
            added.push({ key, value: newVal });
        } else if (oldVal !== newVal) {
            changed.push({ key, oldValue: oldVal, newValue: newVal });
        }
    }

    for (const key in oldObj) {
        if (!(key in newObj)) {
            const oldVal = typeof oldObj[key] === 'object' && oldObj[key] !== null ? JSON.stringify(oldObj[key], null, 2) : oldObj[key];
            removed.push({ key, value: oldVal });
        }
    }

    return { added, changed, removed };
}

function isSingleLetterName(value) {
    if (typeof value !== 'string') return false;

    const baseName = value.replace(/\s+\(\d+\)$/, '');
    return /^[A-Za-zА-Яа-яЁё_$]$/.test(baseName);
}

function isMinifiedMobxName(value) {
    if (typeof value !== 'string') return false;
    return /^[A-Za-z_$][A-Za-z0-9_$]?$/.test(value.replace(/\s+\(\d+\)$/, ''));
}

function filterDiffItems(diff, predicate) {
    return {
        added: diff.added.filter(predicate),
        changed: (diff.changed ?? []).filter(predicate),
        removed: diff.removed.filter(predicate),
    };
}

function wrapDiffMarkdown(diff) {
    return `\`\`\`diff\n${diff}\n\`\`\`\n`;
}

function formatDiffSection(title, diff) {
    return `## ${title}\n${wrapDiffMarkdown(diff)}`;
}

function formatDependencies(diff, details) {
    if (!diff) return null;
    const lines = [];
    for (const item of diff.changed) {
        const notes = [];
        if (item.majorChanged) notes.push('смена основной версии');
        if (item.outsideRange) notes.push(`вне ${item.range}`);
        if (item.vendor) notes.push('vendor');
        lines.push(`! ${item.name}  ${item.vanilla} → ${item.mod}${notes.length ? '  (' + notes.join(', ') + ')' : ''}`);
    }
    for (const item of diff.onlyVanilla) lines.push(`- ${item.name}  ${item.vanilla}  (только ЯМ)`);
    if (details) {
        for (const item of diff.onlyMod) lines.push(`+ ${item.name}  ${item.mod}  (только мод)`);
        for (const item of diff.same) lines.push(`  ${item.name}  ${item.mod}${item.vendor ? '  (vendor)' : ''}`);
    }
    lines.push(`  Совпадают ${diff.same.length} · отличаются ${diff.changed.length} · только ЯМ ${diff.onlyVanilla.length} · только мод ${diff.onlyMod.length}`);
    return formatDiffSection(`Прямые зависимости ЯМ ${diff.musicVersion} → PulseSync ${diff.modVersion}`, lines.join('\n'));
}

function formatDiff(diff) {
    let message = '';

    if (diff.added.length > 0) {
        message += formatDiffSection(
            'Добавлено',
            diff.added.map((item) => `+ ${item.key ?? item}${item.value ? `: ${item.value.replace(/(?<!\\)\n/g, '\n+ ')}` : ''}`).join('\n'),
        );
    }
    if (diff.changed && diff.changed.length > 0) {
        message += formatDiffSection(
            'Изменено',
            diff.changed
                .map((item) => `- ${item.key}: ${item.oldValue.replace(/(?<!\\)\n/g, '\n- ')}\n+ ${item.key}: ${item.newValue.replace(/(?<!\\)\n/g, '\n+ ')}`)
                .join('\n\n'),
        );
    }
    if (diff.removed.length > 0) {
        message += formatDiffSection(
            'Удалено',
            diff.removed.map((item) => `- ${item.key ?? item}${item.value ? `: ${item.value.replace(/(?<!\\)\n/g, '\n- ')}` : ''}`).join('\n'),
        );
    }
    return message || undefined;
}

function formatIconDiff(diff) {
    let message = '';

    if (diff.added.length > 0) {
        message += formatDiffSection(
            'Добавлено',
            diff.added
                .map((item) => {
                    const sizes = parseIconSizes(item.value);
                    return `+ ${item.key}${sizes.length ? `: ${sizes.join(', ')}` : ''}`;
                })
                .join('\n'),
        );
    }
    if (diff.changed && diff.changed.length > 0) {
        message += formatDiffSection('Изменено', diff.changed.map((item) => `! ${item.key}`).join('\n'));
    }
    if (diff.removed.length > 0) {
        message += formatDiffSection('Удалено', diff.removed.map((item) => `- ${item.key}`).join('\n'));
    }

    return message || undefined;
}

function formatCssClassesDiff(diff, details = false) {
    let message = '';
    const classNames = (names) => names.map((name) => `.${name}`).join(', ');

    if (diff.added.length) {
        message += formatDiffSection('Добавлено', diff.added.map((item) => `+ ${classNames(item.value.names)}`).join('\n'));
    }
    if (diff.changed.length) {
        const changedMessage = diff.changed
            .map((item) => {
                const namesChanged = JSON.stringify(item.oldValue.names) !== JSON.stringify(item.newValue.names);
                const names = namesChanged ? `- ${classNames(item.oldValue.names)}\n+ ${classNames(item.newValue.names)}` : ` ${classNames(item.newValue.names)}`;
                if (details) {
                    return `${names}\n${formatCompactTextDiff(item.oldValue.rules.join('\n'), item.newValue.rules.join('\n')).join('\n')}`;
                }

                const changes = getCssPropertyChanges(item.oldValue, item.newValue);
                if (!changes.length) {
                    return namesChanged ? names : undefined;
                }
                const lines = [];
                const formatValues = (groups) => groups.map((values) => values.join(' / ')).join(' | ');
                let previousContext;
                for (const change of changes) {
                    const context = formatCssChangeContext(change.context, item.key);
                    if (context !== previousContext && context) lines.push(`  [${context}]`);
                    previousContext = context;
                    const oldValue = formatValues(change.oldValues);
                    const newValue = formatValues(change.newValues);
                    if (!change.oldValues.length) lines.push(`+   ${change.property}: ${newValue}`);
                    else if (!change.newValues.length) lines.push(`-   ${change.property}: ${oldValue}`);
                    else lines.push(`-   ${change.property}: ${oldValue}`, `+   ${change.property}: ${newValue}`);
                }
                return `${names}\n${lines.join('\n')}`;
            })
            .filter(Boolean)
            .join('\n\n');
        if (changedMessage) message += formatDiffSection('Изменены CSS-правила', changedMessage);
    }
    if (diff.rehashed.length) {
        message += formatDiffSection(
            'Изменился только хеш (CSS-правила без изменений)',
            diff.rehashed.map((item) => `- ${classNames(item.oldNames)}\n+ ${classNames(item.newNames)}`).join('\n\n'),
        );
    }
    if (diff.removed.length) {
        message += formatDiffSection('Удалено', diff.removed.map((item) => `- ${classNames(item.value.names)}`).join('\n'));
    }

    return message || undefined;
}

function getLcsLineDiff(oldLines, newLines) {
    const table = Array.from({ length: oldLines.length + 1 }, () => Array(newLines.length + 1).fill(0));

    for (let i = oldLines.length - 1; i >= 0; i--) {
        for (let j = newLines.length - 1; j >= 0; j--) {
            table[i][j] = oldLines[i] === newLines[j] ? table[i + 1][j + 1] + 1 : Math.max(table[i + 1][j], table[i][j + 1]);
        }
    }

    const result = [];
    let i = 0;
    let j = 0;

    while (i < oldLines.length && j < newLines.length) {
        if (oldLines[i] === newLines[j]) {
            result.push({ type: 'context', line: oldLines[i] });
            i++;
            j++;
        } else if (table[i + 1][j] >= table[i][j + 1]) {
            result.push({ type: 'removed', line: oldLines[i] });
            i++;
        } else {
            result.push({ type: 'added', line: newLines[j] });
            j++;
        }
    }

    while (i < oldLines.length) {
        result.push({ type: 'removed', line: oldLines[i] });
        i++;
    }

    while (j < newLines.length) {
        result.push({ type: 'added', line: newLines[j] });
        j++;
    }

    return result;
}

function formatOneSidedObjectDiff(item) {
    const oldLines = `${item.key}: ${item.oldValue}`.split('\n');
    const newLines = `${item.key}: ${item.newValue}`.split('\n');

    return getLcsLineDiff(oldLines, newLines)
        .map((line) => {
            if (line.type === 'added') return `+ ${line.line}`;
            if (line.type === 'removed') return `- ${line.line}`;
            return `  ${line.line}`;
        })
        .join('\n');
}

function parseJsonValue(value) {
    try {
        return JSON.parse(value);
    } catch (e) {
        return null;
    }
}

function hasDiffMarker(line) {
    return line.startsWith('+') || line.startsWith('-');
}

function collapseDiffContext(lines, radius = MOBX_DIFF_CONTEXT_LINES) {
    const changedIndexes = [];

    lines.forEach((line, index) => {
        if (hasDiffMarker(line)) changedIndexes.push(index);
    });

    if (!changedIndexes.length) return lines;

    const keep = new Set();

    for (const index of changedIndexes) {
        for (let i = Math.max(0, index - radius); i <= Math.min(lines.length - 1, index + radius); i++) {
            keep.add(i);
        }
    }

    const result = [];
    let hasEllipsis = false;

    for (let i = 0; i < lines.length; i++) {
        if (!keep.has(i)) {
            if (!hasEllipsis) {
                result.push('      ...');
                hasEllipsis = true;
            }
            continue;
        }

        result.push(lines[i]);
        hasEllipsis = false;
    }

    return result;
}

function formatJsonArrayDiff(oldItems, newItems) {
    const oldLines = oldItems.map((item) => JSON.stringify(item));
    const newLines = newItems.map((item) => JSON.stringify(item));
    const diffLines = getLcsLineDiff(oldLines, newLines).map((line) => {
        const prefix = line.type === 'added' ? '+' : line.type === 'removed' ? '-' : ' ';
        return `${prefix}     ${line.line},`;
    });

    return collapseDiffContext(diffLines);
}

function formatCompactTextDiff(oldText, newText) {
    const oldLines = String(oldText).split('\n');
    const newLines = String(newText).split('\n');
    const diffLines = getLcsLineDiff(oldLines, newLines).map((line) => {
        if (line.type === 'added') return `+     ${line.line}`;
        if (line.type === 'removed') return `-     ${line.line}`;
        return `      ${line.line}`;
    });

    return collapseDiffContext(diffLines, 2);
}

function formatMobxChangedSection(key, oldValue, newValue, isLast) {
    const suffix = isLast ? '' : ',';

    if (Array.isArray(oldValue) && Array.isArray(newValue)) {
        return [`  "${key}": [`, ...formatJsonArrayDiff(oldValue, newValue), `  ]${suffix}`].join('\n');
    }

    return [`  "${key}":`, ...formatCompactTextDiff(JSON.stringify(oldValue, null, 2), JSON.stringify(newValue, null, 2)), suffix ? `  ${suffix}` : '']
        .filter(Boolean)
        .join('\n');
}

function formatMobxConstructDiff(item) {
    const oldValue = parseJsonValue(item.oldValue);
    const newValue = parseJsonValue(item.newValue);

    if (!oldValue || !newValue || typeof oldValue !== 'object' || typeof newValue !== 'object') {
        return formatOneSidedObjectDiff(item);
    }

    const changedKeys = [...new Set([...Object.keys(oldValue), ...Object.keys(newValue)])].filter(
        (key) => JSON.stringify(oldValue[key]) !== JSON.stringify(newValue[key]),
    );

    if (!changedKeys.length) return `  ${item.key}: без структурных изменений`;

    const sections = changedKeys.map((key, index) => formatMobxChangedSection(key, oldValue[key], newValue[key], index === changedKeys.length - 1));

    return [`  ${item.key}: {`, ...sections, '  }'].join('\n');
}

function formatMobxDiff(diff) {
    let message = '';

    if (diff.added.length > 0) {
        message += formatDiffSection('Добавлено', diff.added.map((item) => `+ ${item.key}`).join('\n'));
    }
    if (diff.changed && diff.changed.length > 0) {
        message += formatDiffSection('Изменено', diff.changed.map(formatMobxConstructDiff).join('\n\n'));
    }
    if (diff.removed.length > 0) {
        message += formatDiffSection('Удалено', diff.removed.map((item) => `- ${item.key}`).join('\n'));
    }

    return message || undefined;
}

function splitLongLine(line, maxLength) {
    const chunks = [];

    for (let i = 0; i < line.length; i += maxLength) {
        chunks.push(line.slice(i, i + maxLength));
    }

    return chunks;
}

function splitDiffTextByLines(text, maxLength) {
    const chunks = [];
    let current = '';

    for (const line of text.split('\n')) {
        const lines = line.length > maxLength ? splitLongLine(line, maxLength) : [line];

        for (const part of lines) {
            const candidate = current ? `${current}\n${part}` : part;

            if (candidate.length > maxLength && current) {
                chunks.push(current);
                current = part;
            } else {
                current = candidate;
            }
        }
    }

    if (current) chunks.push(current);

    return chunks;
}

function splitDiffTextByUnits(text, maxLength) {
    const units = text.split(/\n{2,}/).filter(Boolean);

    if (units.length <= 1) return splitDiffTextByLines(text, maxLength);

    const chunks = [];
    let current = '';

    for (const unit of units) {
        if (unit.length > maxLength) {
            if (current) {
                chunks.push(current);
                current = '';
            }
            chunks.push(...splitDiffTextByLines(unit, maxLength));
            continue;
        }

        const candidate = current ? `${current}\n\n${unit}` : unit;

        if (candidate.length > maxLength && current) {
            chunks.push(current);
            current = unit;
        } else {
            current = candidate;
        }
    }

    if (current) chunks.push(current);

    return chunks;
}

function splitDiffSection(title, diffText, maxLength = DISCORD_EMBED_DESCRIPTION_LIMIT) {
    const maxDiffLength = Math.max(1, maxLength - formatDiffSection(`${title} (999/999)`, '').length);

    if (formatDiffSection(title, diffText).length <= maxLength) return [formatDiffSection(title, diffText)];

    const diffChunks = splitDiffTextByUnits(diffText, maxDiffLength);

    return diffChunks.map((chunk, index) => formatDiffSection(diffChunks.length > 1 ? `${title} (${index + 1}/${diffChunks.length})` : title, chunk));
}

function splitFormattedDiffMessage(message, maxLength = DISCORD_EMBED_DESCRIPTION_LIMIT) {
    if (!message || message.length <= maxLength) return message ? [message] : [];

    const sectionRegex = /## ([^\n]+)\n```diff\n([\s\S]*?)\n```\n?/g;
    const sections = [];
    let match;

    while ((match = sectionRegex.exec(message))) {
        sections.push({ title: match[1], diffText: match[2] });
    }

    if (!sections.length) return splitDiffTextByLines(message, maxLength);

    return sections.flatMap((section) => splitDiffSection(section.title, section.diffText, maxLength));
}

async function sendDiscordDiffMessages(title, description, color = 0x378584) {
    const chunks = splitFormattedDiffMessage(description);

    for (let i = 0; i < chunks.length; i++) {
        const suffix = chunks.length > 1 ? ` (${i + 1}/${chunks.length})` : '';
        await sendDiscordMessage(getDiffTemplate(`${title}${suffix}`, chunks[i], color));
    }
}

function parseDiscordDelayMs(value) {
    if (typeof value !== 'number' && !(typeof value === 'string' && value.trim())) return undefined;
    const seconds = Number(value);
    return Number.isFinite(seconds) && seconds >= 0 ? seconds * 1000 : undefined;
}

function getDiscordResetDelayMs(headers) {
    const resetAfter = parseDiscordDelayMs(headers.get('x-ratelimit-reset-after'));
    if (resetAfter !== undefined) return resetAfter;

    const resetAt = parseDiscordDelayMs(headers.get('x-ratelimit-reset'));
    if (resetAt === undefined) return undefined;

    const serverTime = Date.parse(headers.get('date'));
    return Math.max(0, resetAt - (Number.isFinite(serverTime) ? serverTime : Date.now()));
}

function deferDiscordWebhook(delayMs) {
    discordWebhookReadyAt = Math.max(discordWebhookReadyAt, performance.now() + Math.ceil(delayMs) + DISCORD_RATE_LIMIT_BUFFER_MS);
}

async function sendDiscordMessage(message, withComponents = true, files = []) {
    let waitedMs = 0;
    for (let attempt = 0; ; attempt++) {
        const delayMs = Math.ceil(discordWebhookReadyAt - performance.now());
        if (delayMs > 0) {
            if (delayMs > DISCORD_RATE_LIMIT_WAIT_BUDGET_MS - waitedMs) {
                throw new Error('Не удалось отправить webhook: превышен лимит ожидания Discord');
            }
            waitedMs += delayMs;
            if (attempt > 0) {
                console.warn(`Discord 429: повтор ${attempt}/${DISCORD_RATE_LIMIT_RETRIES} через ${delayMs} мс`);
            } else {
                console.log(`Лимит Discord исчерпан, следующая отправка через ${delayMs} мс`);
            }
            await sleep(delayMs);
        }

        let response;
        if (files.length) {
            const formData = new FormData();
            formData.append('payload_json', JSON.stringify(message));

            files.forEach((file, index) => {
                formData.append(`files[${index}]`, file.data ?? fs.createReadStream(file.path), {
                    filename: file.name,
                    contentType: file.contentType ?? 'application/octet-stream',
                });
            });

            response = await axios.post(`${webhookUrl}?with_components=${!!withComponents}`, formData, {
                headers: formData.getHeaders(),
                maxBodyLength: Infinity,
                validateStatus: () => true,
            });
        } else {
            response = await fetch(`${webhookUrl}?with_components=${!!withComponents}`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(message),
            });
        }

        const resetDelayMs = getDiscordResetDelayMs(response.headers);
        if (String(response.headers.get('x-ratelimit-remaining')) === '0' && resetDelayMs !== undefined) {
            deferDiscordWebhook(resetDelayMs);
        }

        if (response.status >= 200 && response.status < 300) {
            console.log('Diff отправлен в Discord');
            return;
        }
        if (response.status !== 429 || attempt >= DISCORD_RATE_LIMIT_RETRIES) {
            throw new Error(`Не удалось отправить webhook: ${response.status} ${response.statusText}`);
        }

        const data = files.length ? response.data : await response.json().catch(() => null);
        const retryAfter = parseDiscordDelayMs(response.headers.get('retry-after'));
        const retryAfterBody = parseDiscordDelayMs(data?.retry_after);
        const retryDelayMs = retryAfter === undefined && retryAfterBody === undefined ? (resetDelayMs ?? 1000) : Math.max(retryAfter ?? 0, retryAfterBody ?? 0);
        deferDiscordWebhook(retryDelayMs);
    }
}

function readJson(filePath) {
    return JSON.parse(fs.readFileSync(filePath, 'utf-8'));
}

function readJsonOrDefault(filePath, defaultValue) {
    try {
        return readJson(filePath);
    } catch (e) {
        console.warn(`⚠️  Не удалось прочитать ${filePath}: ${e.message}`);
        return defaultValue;
    }
}

function getExperimentsDiff(oldFolder, newFolder) {
    const oldData = readJson(path.join(oldFolder, 'experiments.json'));
    const newData = readJson(path.join(newFolder, 'experiments.json'));

    return calculateArrayDiff(oldData, newData);
}

function normalizeRouteForComparison(route) {
    if (typeof route !== 'string') return route;

    // Compare only minified path parameters by position. Keep repeated references, query keys and bodies distinct.
    const names = new Map();
    return route.replace(/^[A-Z]+ [^?#\s]+/, (path) =>
        path.replace(/\/:([A-Za-z_$])(?=\/|$)/g, (_, name) => {
            if (!names.has(name)) names.set(name, names.size);
            return `/:{${names.get(name)}}`;
        }),
    );
}

function getRoutesDiff(oldFolder, newFolder) {
    const oldData = readJson(path.join(oldFolder, 'simpleRoutes.json'));
    const newData = readJson(path.join(newFolder, 'simpleRoutes.json'));

    const diff = calculateObjectDiff(oldData, newData);
    diff.changed = diff.changed.filter(({ oldValue, newValue }) => normalizeRouteForComparison(oldValue) !== normalizeRouteForComparison(newValue));
    return diff;
}

function getPagesDiff(oldFolder, newFolder) {
    const oldData = readJsonOrDefault(path.join(oldFolder, 'simplePages.json'), {});
    const newData = readJsonOrDefault(path.join(newFolder, 'simplePages.json'), {});

    return calculateObjectDiff(oldData, newData);
}

function getRuLocalizationDiff(oldFolder, newFolder) {
    try {
        const oldData = readJson(path.join(oldFolder, 'formatted_ru.json'));
        const newData = readJson(path.join(newFolder, 'formatted_ru.json'));

        return calculateObjectDiff(oldData, newData);
    } catch (e) {
        return { added: [], changed: [], removed: [] };
    }
}

function getIconsDiff(oldFolder, newFolder) {
    const oldData = readJsonOrDefault(path.join(oldFolder, 'icons.json'), {});
    const newData = readJsonOrDefault(path.join(newFolder, 'icons.json'), {});

    return calculateObjectDiff(oldData, newData);
}

function getMobxConstructsDiff(oldFolder, newFolder) {
    const oldData = readJsonOrDefault(path.join(oldFolder, 'mobxConstructs.json'), {});
    const newData = readJsonOrDefault(path.join(newFolder, 'mobxConstructs.json'), {});

    return filterDiffItems(calculateMobxConstructsDiff(oldData, newData), (item) => !isSingleLetterName(item.key));
}

function getCssClassesDiff(oldFolder, newFolder) {
    const folders = [oldFolder, newFolder];
    const snapshots = [];

    for (const folder of folders) {
        const file = path.join(folder, 'cssClasses.json');
        if (!fs.existsSync(file)) {
            console.warn(`⚠️  CSS-дифф пропущен: нет ${file}. Повторите сбор датамайнером для обеих версий.`);
            return { added: [], changed: [], removed: [], rehashed: [] };
        }
        const snapshot = readJson(file);
        if (snapshot.schemaVersion !== 1 || !snapshot.classes || typeof snapshot.classes !== 'object' || Array.isArray(snapshot.classes)) {
            throw new Error(`Неподдерживаемый формат CSS-снимка: ${file}. Повторите сбор датамайнером.`);
        }
        snapshots.push(snapshot.classes);
    }

    return calculateCssClassesDiff(...snapshots);
}

function getMobxConstructTokens(construct) {
    return new Set(
        ['props', 'views', 'actions', 'chains'].flatMap((section) =>
            (Array.isArray(construct?.[section]) ? construct[section] : []).map((value) => `${section}:${value}`),
        ),
    );
}

function getMobxConstructSimilarity(oldConstruct, newConstruct) {
    const oldTokens = getMobxConstructTokens(oldConstruct);
    const newTokens = getMobxConstructTokens(newConstruct);
    if (!oldTokens.size || !newTokens.size) return 0;

    let intersectionSize = 0;
    for (const token of oldTokens) {
        if (newTokens.has(token)) intersectionSize++;
    }

    return (2 * intersectionSize) / (oldTokens.size + newTokens.size);
}

function createMobxDiffItem(oldEntry, newEntry) {
    return {
        key: oldEntry.key === newEntry.key ? newEntry.key : `${oldEntry.key} → ${newEntry.key}`,
        oldValue: JSON.stringify(oldEntry.value, null, 2),
        newValue: JSON.stringify(newEntry.value, null, 2),
    };
}

function getMobxDiffEntries(constructs) {
    const entries = new Map();
    for (const [key, value] of Object.entries(constructs)) {
        // A named model can be bundled in multiple chunks. Keep distinct variants of the same model.
        const name = isMinifiedMobxName(key) ? key : key.replace(/\s+\(\d+\)$/, '');
        const signature = JSON.stringify([name, value]);
        if (!entries.has(signature)) entries.set(signature, { key, name, value });
    }
    return entries;
}

function calculateMobxConstructsDiff(oldObj, newObj) {
    const oldEntries = getMobxDiffEntries(oldObj);
    const newEntries = getMobxDiffEntries(newObj);
    const unmatchedOld = new Set(oldEntries.values());
    const unmatchedNew = new Set(newEntries.values());
    const matched = [];

    const match = (oldEntry, newEntry) => {
        unmatchedOld.delete(oldEntry);
        unmatchedNew.delete(newEntry);
        matched.push([oldEntry, newEntry]);
    };

    // Chunk order and the numeric suffix of a variant can change between builds.
    for (const [signature, oldEntry] of oldEntries) {
        const newEntry = newEntries.get(signature);
        if (newEntry) match(oldEntry, newEntry);
    }

    // Semantic names are stable enough to survive structural changes; short minified names are not.
    for (const oldEntry of [...unmatchedOld]) {
        if (isMinifiedMobxName(oldEntry.key)) continue;
        const newEntry = [...unmatchedNew].find((entry) => entry.name === oldEntry.name);
        if (newEntry) match(oldEntry, newEntry);
    }

    // Chunk rebuilds can rename and reorder minified constructs without changing their structure.
    const newEntriesByValue = new Map();
    for (const entry of unmatchedNew) {
        const signature = JSON.stringify(entry.value);
        if (!newEntriesByValue.has(signature)) newEntriesByValue.set(signature, []);
        newEntriesByValue.get(signature).push(entry);
    }

    for (const oldEntry of [...unmatchedOld]) {
        const candidate = newEntriesByValue.get(JSON.stringify(oldEntry.value))?.find((entry) => unmatchedNew.has(entry));
        if (candidate) match(oldEntry, candidate);
    }

    // Match renamed constructs with small real changes only when their structure remains strongly similar.
    const similarityCandidates = [];
    for (const oldEntry of unmatchedOld) {
        for (const newEntry of unmatchedNew) {
            const similarity = getMobxConstructSimilarity(oldEntry.value, newEntry.value);
            if (similarity >= MOBX_MIN_SIMILARITY) similarityCandidates.push({ oldEntry, newEntry, similarity });
        }
    }

    similarityCandidates.sort((a, b) => b.similarity - a.similarity || a.oldEntry.key.localeCompare(b.oldEntry.key) || a.newEntry.key.localeCompare(b.newEntry.key));

    for (const candidate of similarityCandidates) {
        if (unmatchedOld.has(candidate.oldEntry) && unmatchedNew.has(candidate.newEntry)) match(candidate.oldEntry, candidate.newEntry);
    }

    return {
        added: [...unmatchedNew].map((entry) => ({ key: entry.key, value: JSON.stringify(entry.value, null, 2) })),
        changed: matched
            .filter(([oldEntry, newEntry]) => JSON.stringify(oldEntry.value) !== JSON.stringify(newEntry.value))
            .map(([oldEntry, newEntry]) => createMobxDiffItem(oldEntry, newEntry)),
        removed: [...unmatchedOld].map((entry) => ({ key: entry.key, value: JSON.stringify(entry.value, null, 2) })),
    };
}

function getDiffTemplate(title, description, color = 0x378584) {
    return {
        flags: 32768,
        components: [
            {
                type: 17, // ComponentType.CONTAINER
                accent_color: color,
                components: [
                    {
                        type: 10, // ComponentType.TEXT_DISPLAY
                        content: `## ${title}`,
                    },
                    {
                        type: 14, // ComponentType.SEPARATOR
                        divider: true,
                        spacing: 2,
                    },
                    {
                        type: 10, // ComponentType.TEXT_DISPLAY
                        content: description,
                    },
                ],
            },
        ],
    };
}

function getIconImagesTemplate(title, files, color = 0x378584) {
    return {
        flags: 32768,
        components: [
            {
                type: 17, // ComponentType.CONTAINER
                accent_color: color,
                components: [
                    {
                        type: 10, // ComponentType.TEXT_DISPLAY
                        content: `## ${title}`,
                    },
                    {
                        type: 14, // ComponentType.SEPARATOR
                        divider: true,
                        spacing: 2,
                    },
                    {
                        type: 12, // ComponentType.MEDIA_GALLERY
                        items: files.map((file) => ({
                            media: {
                                url: `attachment://${file.name}`,
                            },
                            description: file.description,
                        })),
                    },
                ],
            },
        ],
    };
}

function parseIconSizes(value) {
    try {
        const parsed = JSON.parse(value);
        return Array.isArray(parsed) ? parsed : [];
    } catch (e) {
        return [];
    }
}

function getIconSvgFileName(iconName, size) {
    return `${size === 'default' ? iconName : `${iconName}_${size}`}.svg`;
}

function selectIconSize(sizes) {
    return ICON_SIZE_PRIORITY.find((size) => sizes.includes(size)) ?? sizes[0];
}

function getDiscordIconFileName(iconName, index) {
    const safeIconName = iconName.replace(/[^A-Za-z0-9_.-]/g, '_');
    return `${index + 1}-${safeIconName}.png`;
}

async function getAddedIconFiles(iconsDiff, newFolder) {
    const iconsFolder = path.join(newFolder, 'icons');
    const files = [];

    for (const item of iconsDiff.added) {
        const sizes = parseIconSizes(item.value);
        const size = selectIconSize(sizes);
        if (!size) continue;
        const fileName = getIconSvgFileName(item.key, size);
        const filePath = path.join(iconsFolder, fileName);

        if (!fs.existsSync(filePath)) {
            console.warn(`⚠️  SVG для новой иконки не найден: ${filePath}`);
            continue;
        }

        const svg = fs.readFileSync(filePath, 'utf8').replaceAll('currentColor', DISCORD_ICON_COLOR);
        const data = await sharp(Buffer.from(svg))
            .resize(DISCORD_ICON_SIZE, DISCORD_ICON_SIZE, { fit: 'contain' })
            .flatten({ background: DISCORD_ICON_BACKGROUND })
            .png()
            .toBuffer();
        files.push({
            name: getDiscordIconFileName(item.key, files.length),
            data,
            contentType: 'image/png',
            description: item.key,
        });
    }

    return files;
}

function chunkArray(items, chunkSize) {
    const chunks = [];

    for (let i = 0; i < items.length; i += chunkSize) {
        chunks.push(items.slice(i, i + chunkSize));
    }

    return chunks;
}

async function sendAddedIconImages(iconsDiff, newFolder, versionsString) {
    const iconFiles = await getAddedIconFiles(iconsDiff, newFolder);
    if (!iconFiles.length) return;

    const chunks = chunkArray(iconFiles, DISCORD_MAX_FILES_PER_MESSAGE);

    for (let i = 0; i < chunks.length; i++) {
        const chunk = chunks[i];
        const pageSuffix = chunks.length > 1 ? ` (${i + 1}/${chunks.length})` : '';
        await sendDiscordMessage(getIconImagesTemplate(`Новые иконки ${versionsString}${pageSuffix}`, chunk), true, chunk);
    }
}

function getSortedVersionList() {
    const versions = fs.readdirSync(OUTPUT).filter((f) => fs.statSync(path.join(OUTPUT, f)).isDirectory() && f !== 'src');
    return versions
        .map((value) => value.replaceAll('_', '.'))
        .sort((a, b) => semver.rcompare(a, b))
        .map((value) => value.replaceAll('.', '_'));
}

async function run(command, options) {
    if (command && command !== 'deps') console.time(`${command} исполнен за`);

    const shouldSend = options.send ?? options.s ?? false;
    const shouldShowRaw = options.raw ?? options.r ?? false;
    const shouldShowDetails = options.details ?? false;
    if (shouldSend && !shouldShowRaw) {
        if (!webhookUrl) throw new Error('DISCORD_DATAMINER_WEBHOOK_URL и DISCORD_WEBHOOK_URL не установлена в .env файле');
        if (!process.env.DISCORD_DATAMINER_WEBHOOK_URL) console.warn('DISCORD_DATAMINER_WEBHOOK_URL не установлена, используется DISCORD_WEBHOOK_URL');
    }
    let oldVersion = (options.old ?? options._[1])?.replaceAll('.', '_');
    let newVersion = (options.new ?? options._[2])?.replaceAll('.', '_');

    if (command === 'deps') {
        const target = newVersion ?? getSortedVersionList()[0];
        const version = target?.replaceAll('_', '.');
        if (!semver.valid(version)) throw new Error('Укажите версию ЯМ через --new');
        const diff = compareDependencies(path.join(OUTPUT, target), version);
        if (!diff) throw new Error(`Для ЯМ ${version} нужен снимок dependencies.json или извлечённый оригинал @pure`);
        const message = formatDependencies(diff, true);
        console.log(shouldShowRaw ? JSON.stringify(diff, null, 2) : message);
        if (shouldSend && !shouldShowRaw) await sendDiscordDiffMessages('Зависимости Яндекс Музыки и мода', message);
        return;
    }

    if (!oldVersion || !newVersion) {
        const sortedVersions = getSortedVersionList();
        if (sortedVersions.length < 2) throw new Error('Недостаточно версий для сравнения. Необходимо минимум 2 папки с версиями в папке output.');
        oldVersion = sortedVersions[1];
        newVersion = sortedVersions[0];
    }

    function getVersionsString() {
        return `${oldVersion.replaceAll('_', '.')} → ${newVersion.replaceAll('_', '.')}`;
    }

    const oldFolder = path.join(OUTPUT, oldVersion);
    const newFolder = path.join(OUTPUT, newVersion);

    if (!fs.existsSync(oldFolder)) throw new Error(`Папка с данными для старой версии не найдена: ${oldFolder}`);
    if (!fs.existsSync(newFolder)) throw new Error(`Папка с данными для новой версии не найдена: ${newFolder}`);

    switch (command) {
        case 'css': {
            console.log(`Вычисление CSS-диффа ${getVersionsString()}...`);
            const diff = getCssClassesDiff(oldFolder, newFolder);
            if (shouldShowRaw) {
                console.log('CSS Classes Diff:', JSON.stringify(diff, null, 2));
                break;
            }

            const message = formatCssClassesDiff(diff, shouldShowDetails);
            console.log(message ?? 'Изменений CSS-классов не обнаружено.');
            if (shouldSend && message) {
                await sendDiscordDiffMessages(`CSS-классы изменились ${getVersionsString()}`, message);
            }
            break;
        }
        case 'diff':
            console.log(`Вычисление diff между версиями ${oldVersion.replaceAll('_', '.')} и ${newVersion.replaceAll('_', '.')}...`);
            console.log(`oldFolder ${oldFolder}\nnewFolder ${newFolder}...`);

            const routesDiff = getRoutesDiff(oldFolder, newFolder);
            const pagesDiff = getPagesDiff(oldFolder, newFolder);
            const experimentsDiff = getExperimentsDiff(oldFolder, newFolder);
            const ruLocalizationDiff = getRuLocalizationDiff(oldFolder, newFolder);
            const iconsDiff = getIconsDiff(oldFolder, newFolder);
            const mobxConstructsDiff = getMobxConstructsDiff(oldFolder, newFolder);
            const cssClassesDiff = getCssClassesDiff(oldFolder, newFolder);
            const dependencies = compareDependencies(newFolder, newVersion.replaceAll('_', '.'));

            if (shouldShowRaw) {
                console.log('Routes Diff:', JSON.stringify(routesDiff, null, 2));
                console.log('Pages Diff:', JSON.stringify(pagesDiff, null, 2));
                console.log('Experiments Diff:', JSON.stringify(experimentsDiff, null, 2));
                console.log('Ru Localization Diff:', JSON.stringify(ruLocalizationDiff, null, 2));
                console.log('Icons Diff:', JSON.stringify(iconsDiff, null, 2));
                console.log('MobX Constructs Diff:', JSON.stringify(mobxConstructsDiff, null, 2));
                console.log('CSS Classes Diff:', JSON.stringify(cssClassesDiff, null, 2));
                if (dependencies) console.log('Dependencies:', JSON.stringify(dependencies, null, 2));
                break;
            }

            const routesDiffMessage = formatDiff(routesDiff);
            const pagesDiffMessage = formatDiff(pagesDiff);
            const experimentsDiffMessage = formatDiff(experimentsDiff);
            const ruLocalizationDiffMessage = formatDiff(ruLocalizationDiff);
            const iconsDiffMessage = formatIconDiff(iconsDiff);
            const mobxConstructsDiffMessage = formatMobxDiff(mobxConstructsDiff);
            const cssClassesDiffMessage = formatCssClassesDiff(cssClassesDiff, shouldShowDetails);
            const dependencyMessage = formatDependencies(dependencies, shouldShowDetails);

            if (
                !routesDiffMessage &&
                !pagesDiffMessage &&
                !experimentsDiffMessage &&
                !ruLocalizationDiffMessage &&
                !iconsDiffMessage &&
                !mobxConstructsDiffMessage &&
                !cssClassesDiffMessage &&
                !dependencyMessage
            ) {
                console.log('Изменений не обнаружено.');
                break;
            }

            routesDiffMessage && console.log(routesDiffMessage);
            pagesDiffMessage && console.log(pagesDiffMessage);
            experimentsDiffMessage && console.log(experimentsDiffMessage);
            ruLocalizationDiffMessage && console.log(ruLocalizationDiffMessage);
            iconsDiffMessage && console.log(iconsDiffMessage);
            mobxConstructsDiffMessage && console.log(mobxConstructsDiffMessage);
            cssClassesDiffMessage && console.log(cssClassesDiffMessage);
            dependencyMessage && console.log(dependencyMessage);

            if (shouldSend) {
                if (dependencyMessage) await sendDiscordDiffMessages('Зависимости Яндекс Музыки и мода', dependencyMessage);
                if (routesDiffMessage) {
                    await sendDiscordDiffMessages(`Эндпоинты изменились ${getVersionsString()}`, routesDiffMessage);
                }
                if (pagesDiffMessage) {
                    await sendDiscordDiffMessages(`Страницы изменились ${getVersionsString()}`, pagesDiffMessage);
                }
                if (experimentsDiffMessage) {
                    await sendDiscordDiffMessages(`Эксперименты изменились ${getVersionsString()}`, experimentsDiffMessage);
                }
                if (ruLocalizationDiffMessage) {
                    await sendDiscordDiffMessages(`Локализация изменилась ${getVersionsString()}`, ruLocalizationDiffMessage);
                }
                if (iconsDiffMessage) {
                    await sendDiscordDiffMessages(`Иконки изменились ${getVersionsString()}`, iconsDiffMessage);
                    await sendAddedIconImages(iconsDiff, newFolder, getVersionsString());
                }
                if (mobxConstructsDiffMessage) {
                    await sendDiscordDiffMessages(`MobX-конструкции изменились ${getVersionsString()}`, mobxConstructsDiffMessage);
                }
                if (cssClassesDiffMessage) {
                    await sendDiscordDiffMessages(`CSS-классы изменились ${getVersionsString()}`, cssClassesDiffMessage);
                }
            }

            break;
        default:
            if (command) console.log('Неизвестная команда:', command, '\nИнтерпретирую как help...');
        case 'help':
            console.log('\n================================');
            console.log('Dataminer Diff Calculator');
            console.log(`
Команды:
help - Отображает это сообщение
diff - Сравнивает все категории
css - Сравнивает только CSS-классы
deps --new=<версия> - Сравнивает прямые зависимости ЯМ с текущим src/yarn.lock
            `);
            console.log('================================');
            console.log(`
Флаги:
--old=<версия> --new=<версия> - Версии для сравнения; по умолчанию две последние
--raw, -r - Вывести JSON без отправки
--send, -s - Отправить дифф в Discord
--details - Показать полный дифф CSS-кода и все прямые зависимости
            `);
            console.log('================================');
            console.log(`
Пример: node dataminer/diffCalculator.js css --old=5.124.1 --new=5.125.3
            `);
            console.log('================================');
            break;
    }

    if (command) console.timeEnd(`${command} исполнен за`);
}

const args = minimist(process.argv.slice(2));
if (args._[0] !== 'deps') console.log(args);

(async () => {
    await run(args._?.[0], args);
})();
