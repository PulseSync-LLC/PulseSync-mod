'use strict';

const crypto = require('node:crypto');
const { parse } = require('@babel/parser');
const { normalizeModuleManifest } = require('./addonModuleTrust.js');
const { normalizeWebHostRequirements, validateWebHostRequirements } = require('./webHostRequirements.js');

const ISOLATED_EXECUTION_TTL_MS = 15_000;

const createBlockedAddonError = (addonId, category, reason) => {
    const error = new Error(`[PulseSync Addons] Blocked isolated addon ${addonId || '<unknown>'}: ${category}: ${reason}`);
    error.category = category;
    return error;
};

const normalizeAddonId = (value) => (typeof value === 'string' ? value.trim() : '');

const validateAddonId = (value) => {
    const addonId = normalizeAddonId(value);
    if (!addonId || addonId.length > 160 || addonId.includes('\0')) {
        throw createBlockedAddonError(addonId, 'invalid-addon-id', 'addon id must be a non-empty string of at most 160 characters');
    }
    return addonId;
};

const normalizeAssetType = (value) => {
    if (value === undefined || value === 'web-addon') return 'web-addon';
    if (value === 'theme') return 'theme';
    throw createBlockedAddonError('<snapshot>', 'invalid-asset-type', `asset type ${String(value)} is not supported`);
};

const resolveAddonCssScope = (addon) =>
    addon.cssScope === 'addon' || (addon.cssScope !== 'global' && addon.requirements?.capabilities?.includes('scoped-css-v1')) ? 'addon' : 'global';

const validateCanonicalCss = (assetId, value, required = false) => {
    const css = typeof value === 'string' ? value : '';
    if (required && (!css.trim() || css.trim() === '{}')) {
        throw createBlockedAddonError(assetId, 'empty-css', 'theme stylesheet is empty');
    }
    return css;
};

const readStaticString = (node) => {
    if (!node || typeof node !== 'object') return null;
    if (node.type === 'StringLiteral' || (node.type === 'Literal' && typeof node.value === 'string')) return node.value;
    if (node.type === 'TemplateLiteral' && node.expressions?.length === 0) return node.quasis.map((quasi) => quasi.value?.cooked ?? '').join('');
    if (node.type === 'BinaryExpression' && node.operator === '+') {
        const left = readStaticString(node.left);
        const right = readStaticString(node.right);
        return left !== null && right !== null ? left + right : null;
    }
    return null;
};

const readPropertyName = (node) => {
    if (!node || typeof node !== 'object') return null;
    const property = node.type === 'MemberExpression' || node.type === 'OptionalMemberExpression' ? node.property : node;
    if (!property || typeof property !== 'object') return null;
    // In obj[key], key is a variable, not the literal name of a DOM property.
    if (property.type === 'Identifier') return node.computed ? null : property.name;
    return readStaticString(property);
};

const isExecutableMarkup = (value) =>
    /<\s*script\b/i.test(value) ||
    /\son[a-z0-9_-]+\s*=/i.test(value) ||
    /\b(?:href|src|action|formaction|xlink:href)\s*=\s*['"]?\s*javascript\s*:/i.test(value) ||
    /<\s*iframe\b[^>]*\bsrcdoc\s*=/i.test(value);

// DOM event handler properties from lib.dom.d.ts and Chromium extensions. Attribute writes use the stricter markup policy.
const eventHandlerProperties = new Set(
    `
    onabort onaddsourcebuffer onaddtrack onafterprint onanimationcancel onanimationend onanimationiteration onanimationstart
    onaudioprocess onauxclick onbeforecopy onbeforecut onbeforeinput onbeforematch onbeforepaste onbeforeprint onbeforetoggle
    onbeforeunload onbeforexrselect onblocked onblur onboundary onbufferedamountlow oncancel oncanplay oncanplaythrough onchange onclick
    onclose onclosing oncommand oncomplete onconnect onconnecting onconnectionstatechange oncontentvisibilityautostatechange oncontextlost
    oncontextmenu oncontextrestored oncontrollerchange oncopy oncuechange oncurrententrychange oncut ondataavailable ondatachannel
    ondblclick ondequeue ondevicechange ondevicemotion ondeviceorientation ondeviceorientationabsolute ondisconnect ondispose ondrag
    ondragend ondragenter ondragleave ondragover ondragstart ondrop ondurationchange onemptied onencrypted onend onended onenter
    onenterpictureinpicture onerror onexit onfinish onfocus onfocusin onfocusout onformdata onfreeze onfullscreenchange onfullscreenerror
    ongamepadconnected ongamepaddisconnected ongatheringstatechange ongotpointercapture onhashchange onicecandidate onicecandidateerror
    oniceconnectionstatechange onicegatheringstatechange oninput oninvalid onkeydown onkeypress onkeystatuseschange onkeyup
    onlanguagechange onleavepictureinpicture onload onloadeddata onloadedmetadata onloadend onloading onloadingdone onloadingerror
    onloadstart onlostpointercapture onmark onmessage onmessageerror onmidimessage onmousedown onmouseenter onmouseleave onmousemove
    onmouseout onmouseover onmouseup onmousewheel onmute onnavigate onnavigateerror onnavigatesuccess onnegotiationneeded onoffline
    ononline onopen onorientationchange onoverscroll onpagehide onpagereveal onpageshow onpageswap onpaste onpause onpayerdetailchange
    onpaymentmethodchange onplay onplaying onpointercancel onpointerdown onpointerenter onpointerleave onpointerlockchange
    onpointerlockerror onpointermove onpointerout onpointerover onpointerrawupdate onpointerup onpopstate onprioritychange
    onprocessorerror onprogress onratechange onreadystatechange onrejectionhandled onrelease onremove onremovesourcebuffer onremovetrack
    onreset onresize onresourcetimingbufferfull onresume onscroll onscrollend onscrollsnapchange onscrollsnapchanging onsearch
    onsecuritypolicyviolation onseeked onseeking onselect onselectedcandidatepairchange onselectionchange onselectstart
    onshippingaddresschange onshippingoptionchange onshow onsignalingstatechange onslotchange onsourceclose onsourceended onsourceopen
    onstalled onstart onstatechange onstop onstorage onsubmit onsuccess onsuspend ontimeout ontimeupdate ontoggle ontonechange ontrack
    ontransitioncancel ontransitionend ontransitionrun ontransitionstart onuncapturederror onunhandledrejection onunload onunmute onupdate
    onupdateend onupdatefound onupdatestart onupgradeneeded onversionchange onvisibilitychange onvoiceschanged onvolumechange onwaiting
    onwaitingforkey onwebkitanimationend onwebkitanimationiteration onwebkitanimationstart onwebkitfullscreenchange
    onwebkitfullscreenerror onwebkittransitionend onwheel
    `.trim().split(/\s+/),
);

const isExecutableAttribute = (name, value, property = false) => {
    const normalizedName = String(name).toLowerCase();
    if (normalizedName.startsWith('on')) return !property || eventHandlerProperties.has(normalizedName);
    if (normalizedName === 'srcdoc') return true;
    return ['href', 'src', 'action', 'formaction', 'xlink:href'].includes(normalizedName) && /^\s*javascript\s*:/i.test(value);
};

const findBlockedCapability = (root) => {
    const pending = [root];
    const seen = new Set();

    while (pending.length) {
        const node = pending.pop();
        if (!node || typeof node !== 'object' || seen.has(node)) continue;
        seen.add(node);

        if ((node.type === 'CallExpression' || node.type === 'OptionalCallExpression') && node.callee?.type?.includes('MemberExpression')) {
            const methodName = readPropertyName(node.callee);
            const args = Array.isArray(node.arguments) ? node.arguments : [];
            const tagName = methodName === 'createElementNS' ? readStaticString(args[1]) : readStaticString(args[0]);
            if ((methodName === 'createElement' || methodName === 'createElementNS') && tagName?.toLowerCase() === 'script') {
                return 'executable script element creation is not allowed';
            }

            if (methodName === 'setAttribute' || methodName === 'setAttributeNS') {
                const offset = methodName === 'setAttributeNS' ? 1 : 0;
                const name = readStaticString(args[offset]);
                const value = readStaticString(args[offset + 1]);
                if (name !== null && value !== null && isExecutableAttribute(name, value)) {
                    return `executable DOM attribute ${name} is not allowed`;
                }
            }

            const markupArgument = methodName === 'insertAdjacentHTML' ? args[1] : args[0];
            if (['insertAdjacentHTML', 'createContextualFragment', 'write', 'writeln'].includes(methodName)) {
                const markup = readStaticString(markupArgument);
                if (markup !== null && isExecutableMarkup(markup)) return `executable markup through ${methodName} is not allowed`;
            }
        }

        if (node.type === 'AssignmentExpression' && node.left?.type?.includes('MemberExpression')) {
            const propertyName = readPropertyName(node.left);
            const value = readStaticString(node.right);
            if (propertyName && value !== null) {
                if (['innerHTML', 'outerHTML'].includes(propertyName) && isExecutableMarkup(value)) {
                    return `executable markup through ${propertyName} is not allowed`;
                }
                if (isExecutableAttribute(propertyName, value, true)) {
                    return `executable DOM property ${propertyName} is not allowed`;
                }
            }
        }

        for (const value of Object.values(node)) {
            if (Array.isArray(value)) pending.push(...value);
            else if (value && typeof value === 'object') pending.push(value);
        }
    }

    return null;
};

const validateCanonicalAddonCode = (addonId, code) => {
    if (typeof code !== 'string' || !code.trim()) throw createBlockedAddonError(addonId, 'empty-code', 'bundle is empty');

    let program;
    try {
        program = parse(code, { sourceType: 'script', allowReturnOutsideFunction: false });
    } catch (error) {
        throw createBlockedAddonError(addonId, 'invalid-javascript', error instanceof Error ? error.message : 'bundle parse failed');
    }

    const blockedCapability = findBlockedCapability(program);
    if (blockedCapability) throw createBlockedAddonError(addonId, 'blocked-isolated-capability', blockedCapability);
    return code;
};

const validatedCode = new WeakMap();

const resolveCanonicalAddon = (snapshot, requestedAddonId) => {
    const addonId = validateAddonId(requestedAddonId);
    const addons = Array.isArray(snapshot?.addons) ? snapshot.addons : [];
    const matches = addons.filter((addon) => normalizeAddonId(addon?.id) === addonId);
    if (!matches.length) throw createBlockedAddonError(addonId, 'inactive-addon', 'addon is not active');
    if (matches.length !== 1) throw createBlockedAddonError(addonId, 'unknown-addon', 'addon id is duplicated in the canonical snapshot');

    const addon = matches[0];
    for (const capability of ['typed-settings-v1', 'net-per-addon-v1']) {
        if (addon.requirements?.capabilities?.includes(capability) && !snapshot.clientCapabilities?.includes(capability))
            throw new Error(`webhost-incompatible: Update the PulseSync client for ${capability}`);
    }
    if (normalizeAssetType(addon.type) !== 'web-addon') {
        throw createBlockedAddonError(addonId, 'non-executable-asset', 'CSS-only themes cannot be executed');
    }
    const code = addon.code;
    if (typeof code !== 'string' || validatedCode.get(addon) !== code) {
        validatedCode.set(addon, validateCanonicalAddonCode(addonId, code));
    }
    return Object.freeze({
        id: addonId,
        name: typeof addon.name === 'string' && addon.name.trim() ? addon.name : addonId,
        directoryName: typeof addon.directoryName === 'string' && addon.directoryName.trim() ? addon.directoryName : addonId,
        fingerprint: addon.fingerprint,
        ...(typeof addon.version === 'string' ? { version: addon.version } : {}),
        code,
        allowedUrls: normalizeAllowedUrls(addon.allowedUrls) ?? [],
        requirements: validateWebHostRequirements(addon.requirements),
        cssScope: resolveAddonCssScope(addon),
        ...(addon.securityManifest ? { securityManifest: addon.securityManifest, catalogAddonId: addon.catalogAddonId } : {}),
        ...(addon.localModules ? { localModules: addon.localModules } : {}),
    });
};

const sortBySerializedValue = (addons) => {
    if (addons.length < 2) return addons;
    return addons
        .map((addon) => (addon === undefined ? undefined : { addon, key: JSON.stringify(addon) }))
        .sort((left, right) => (left.key < right.key ? -1 : left.key > right.key ? 1 : 0))
        .map((entry) => entry?.addon);
};

const hashCanonicalAddons = (addons) =>
    crypto
        .createHash('sha256')
        .update(JSON.stringify(sortBySerializedValue(addons)))
        .digest('hex');

const normalizeAllowedUrls = (value) => {
    if (!Array.isArray(value)) return undefined;
    return Object.freeze([
        ...new Set(
            value
                .filter((entry) => typeof entry === 'string')
                .map((entry) => entry.trim())
                .filter(Boolean),
        ),
    ]);
};

const normalizeCanonicalSnapshot = (payload, onBlocked = () => {}) => {
    if (payload?.runtime !== undefined && payload.runtime !== 'isolated' && payload.runtime !== 'sandbox') {
        throw createBlockedAddonError('<snapshot>', 'invalid-runtime', `runtime ${String(payload.runtime)} is not isolated`);
    }

    if (!Array.isArray(payload?.addons)) {
        throw createBlockedAddonError('<snapshot>', 'invalid-snapshot', 'snapshot must contain an addons array');
    }
    const sourceAddons = payload.addons;
    if (sourceAddons.length > 256) {
        throw createBlockedAddonError('<snapshot>', 'too-many-addons', 'snapshot contains more than 256 addons');
    }

    const idCounts = new Map();
    for (const addon of sourceAddons) {
        const addonId = normalizeAddonId(addon?.id);
        if (addonId) idCounts.set(addonId, (idCounts.get(addonId) || 0) + 1);
    }

    const allowedUrls = normalizeAllowedUrls(payload.allowedUrls);
    const addons = [];
    for (const sourceAddon of sourceAddons) {
        try {
            const addonId = validateAddonId(sourceAddon?.id);
            if (idCounts.get(addonId) !== 1) {
                throw createBlockedAddonError(addonId, 'duplicate-addon-id', 'addon id is duplicated in the incoming snapshot');
            }
            const type = normalizeAssetType(sourceAddon?.type);
            const baseAsset = {
                type,
                id: addonId,
                name: typeof sourceAddon?.name === 'string' && sourceAddon.name.trim() ? sourceAddon.name : addonId,
                directoryName: typeof sourceAddon?.directoryName === 'string' && sourceAddon.directoryName.trim() ? sourceAddon.directoryName : addonId,
                ...(typeof sourceAddon?.version === 'string' ? { version: sourceAddon.version } : {}),
            };

            if (type === 'theme') {
                if (typeof sourceAddon?.code === 'string' && sourceAddon.code.trim()) {
                    throw createBlockedAddonError(addonId, 'theme-script-not-allowed', 'CSS-only themes cannot contain addon code');
                }
                addons.push({
                    ...baseAsset,
                    css: validateCanonicalCss(addonId, sourceAddon?.css, true),
                });
            } else {
                const moduleFields = sourceAddon?.securityManifest
                    ? {
                          securityManifest: normalizeModuleManifest(sourceAddon.securityManifest),
                          catalogAddonId: validateAddonId(sourceAddon.catalogAddonId),
                          ...(sourceAddon.localModules ? { localModules: sourceAddon.localModules } : {}),
                      }
                    : {};
                addons.push({
                    ...baseAsset,
                    css: validateCanonicalCss(addonId, sourceAddon?.css),
                    code: validateCanonicalAddonCode(addonId, sourceAddon?.code),
                    allowedUrls: normalizeAllowedUrls(sourceAddon?.allowedUrls) ?? allowedUrls ?? [],
                    requirements: normalizeWebHostRequirements(sourceAddon?.requirements),
                    cssScope: resolveAddonCssScope(sourceAddon),
                    ...moduleFields,
                });
            }
        } catch (error) {
            try {
                onBlocked(error);
            } catch {}
        }
    }

    const suppliedHash = typeof payload?.hash === 'string' ? payload.hash : '';
    if (suppliedHash) {
        const transportHash = crypto
            .createHash('sha256')
            .update(
                JSON.stringify({
                    addons: sortBySerializedValue(sourceAddons),
                    allowedUrls: [...(Array.isArray(payload.allowedUrls) ? payload.allowedUrls : [])].sort(),
                    ...(Array.isArray(payload.clientCapabilities) ? { clientCapabilities: [...payload.clientCapabilities].sort() } : {}),
                }),
            )
            .digest('hex');
        if (suppliedHash !== transportHash) {
            try {
                onBlocked(new Error(`[PulseSync Addons] Incoming snapshot hash mismatch: expected ${transportHash}, received ${suppliedHash}`));
            } catch {}
        }
    }
    const clientCapabilities = Array.isArray(payload?.clientCapabilities) ? payload.clientCapabilities.filter((value) => typeof value === 'string') : [];
    const calculatedHash = crypto
        .createHash('sha256')
        .update(JSON.stringify([hashCanonicalAddons(addons), clientCapabilities]))
        .digest('hex');
    return Object.freeze({
        runtime: 'isolated',
        hash: calculatedHash,
        addons: Object.freeze(addons),
        clientCapabilities: Object.freeze(clientCapabilities),
        ...(allowedUrls ? { allowedUrls } : {}),
    });
};

const validateChannelToken = (addonId, value) => {
    const channelToken = typeof value === 'string' ? value : '';
    if (!/^[a-f0-9-]{36}$/i.test(channelToken)) {
        throw createBlockedAddonError(addonId, 'invalid-channel-token', 'channel token must be a UUID');
    }
    return channelToken;
};

class IsolatedAddonExecutionStore {
    constructor(now = () => Date.now()) {
        this.now = now;
        this.pending = new Map();
        this.activations = new Map();
    }

    begin(senderId, addonId) {
        const key = JSON.stringify([senderId, addonId]);
        const previous = this.activations.get(key);
        if (previous) this.finish(previous);
        const activation = { key, senderId };
        this.activations.set(key, activation);
        return activation;
    }

    assertCurrent(activation) {
        if (this.activations.get(activation.key) !== activation) throw new DOMException('PulseSync isolated addon activation ended', 'AbortError');
    }

    finish(activation) {
        if (this.activations.get(activation.key) !== activation) return;
        this.activations.delete(activation.key);
        if (activation.executionToken) {
            this.pending.delete(activation.executionToken);
            clearTimeout(activation.timeout);
        }
        activation.release?.();
    }

    clearSender(senderId) {
        for (const activation of this.activations.values()) {
            if (activation.senderId === senderId) this.finish(activation);
        }
    }

    prepare(value) {
        this.clearExpired();
        this.assertCurrent(value.activation);
        const executionToken = crypto.randomUUID();
        this.pending.set(executionToken, { ...value, expiresAt: this.now() + ISOLATED_EXECUTION_TTL_MS });
        const { activation } = value;
        activation.executionToken = executionToken;
        activation.timeout = setTimeout(() => this.finish(activation), ISOLATED_EXECUTION_TTL_MS);
        activation.timeout.unref();
        return executionToken;
    }

    consume(executionToken, senderId) {
        this.clearExpired();
        const pending = typeof executionToken === 'string' ? this.pending.get(executionToken) : undefined;
        if (!pending || pending.senderId !== senderId) {
            throw new Error('webhost-activation-unavailable: PulseSync isolated addon execution token is invalid or expired');
        }
        this.pending.delete(executionToken);
        clearTimeout(pending.activation.timeout);
        delete pending.activation.executionToken;
        delete pending.activation.timeout;
        return pending;
    }

    clearExpired() {
        const now = this.now();
        for (const pending of this.pending.values()) {
            if (pending.expiresAt <= now) this.finish(pending.activation);
        }
    }
}

module.exports = {
    ISOLATED_EXECUTION_TTL_MS,
    IsolatedAddonExecutionStore,
    normalizeCanonicalSnapshot,
    resolveCanonicalAddon,
    validateAddonId,
    validateCanonicalAddonCode,
    validateChannelToken,
};
