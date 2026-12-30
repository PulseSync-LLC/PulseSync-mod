import { LEGACY_ADDON_RUNTIME } from '../runtimeModes'
import type { LegacyAssetsSnapshot, LegacyScriptAsset, LegacyStyleAsset } from './contracts'
import { attachLegacyThemeTimers, wrapLegacyThemeScript } from './themeScript'

let lastAppliedRevision = -1
const styleElements = new Map<string, HTMLStyleElement>()
const scriptElements = new Map<string, { element: HTMLScriptElement; cleanup?: () => void }>()

function getStyleRegistry() {
    return (window.__PS_STYLES__ ??= Object.create(null) as Record<string, string>)
}

function getScriptRegistry() {
    return (window.__PS_SCRIPTS__ ??= Object.create(null) as Record<string, string>)
}

function normalizeId(value: unknown) {
    return String(value ?? '').trim()
}

function removeStyle(id: string) {
    styleElements.get(id)?.remove()
    styleElements.delete(id)
    delete getStyleRegistry()[id]
    console.log('PulseSync removeCss:', id)
}

function applyStyle(asset: LegacyStyleAsset) {
    const id = normalizeId(asset.id)
    const css = asset.css
    const registry = getStyleRegistry()
    const previous = styleElements.get(id)

    if (registry[id] === css && previous?.isConnected) {
        return
    }

    const style = document.createElement('style')

    style.id = id
    style.textContent = css
    ;(document.head || document.documentElement).appendChild(style)
    previous?.remove()
    styleElements.set(id, style)
    registry[id] = css
    console.log('PulseSync applyCss:', id)
}

function removeScript(id: string) {
    const previous = scriptElements.get(id)

    previous?.cleanup?.()
    previous?.element.remove()
    scriptElements.delete(id)
    delete getScriptRegistry()[id]
    console.log('PulseSync removeScript:', id)
}

function getRecoveryAsset(asset: LegacyScriptAsset) {
    const id = normalizeId(asset.id)
    const fingerprint = normalizeId(asset.fingerprint)

    if (!id || !fingerprint) {
        return null
    }

    return {
        id,
        fingerprint,
        name: normalizeId(asset.name) || id,
        kind: asset.kind === 'theme' ? 'theme' : 'addon',
        isSystem: asset.isSystem === true,
    }
}

async function sendRecoveryAction(action: 'begin' | 'complete' | 'failure', asset: LegacyScriptAsset, reason?: string) {
    const recoveryAsset = getRecoveryAsset(asset)

    if (!recoveryAsset || !window.musicDesktop?.pulsesync.addons.recover) {
        return { allowed: true, quarantined: false }
    }

    try {
        return await window.musicDesktop.pulsesync.addons.recover<{ allowed?: boolean; quarantined?: boolean }>({
            runtime: 'legacy',
            action,
            asset: recoveryAsset,
            ...(reason ? { reason } : {}),
        })
    } catch (error) {
        if (action === 'begin') {
            throw error
        }

        console.error(`[PulseSync WebHost] Legacy addon recovery ${action} failed for ${recoveryAsset.id}:`, error)

        return { allowed: false, quarantined: false }
    }
}

function appendScript(
    script: HTMLScriptElement & { themeError?: { cause: unknown }; themeFinished?: boolean },
    theme: boolean,
) {
    let failure: ErrorEvent | undefined
    const onError = (event: ErrorEvent) => {
        if (document.currentScript === script && event instanceof ErrorEvent && event.isTrusted) {
            failure = event
        }
    }

    window.addEventListener('error', onError, true)

    try {
        ;(document.head || document.documentElement).appendChild(script)
    } finally {
        window.removeEventListener('error', onError, true)
    }

    if (failure) {
        throw failure.error ?? new Error(failure.message)
    }

    if (script.themeError) {
        throw script.themeError.cause
    }

    if (theme && !script.themeFinished) {
        throw new Error('Legacy theme did not execute')
    }
}

async function applyScript(asset: LegacyScriptAsset, isCurrent: () => boolean) {
    const id = normalizeId(asset.id)
    const code = asset.kind === 'theme' ? wrapLegacyThemeScript(asset.code, asset.timerReceivers) : asset.code
    const registry = getScriptRegistry()

    if (registry[id] === code && scriptElements.get(id)?.element.isConnected) {
        return
    }

    const recovery = await sendRecoveryAction('begin', asset)

    if (recovery.allowed === false) {
        removeScript(id)

        return
    }

    if (recovery.allowed !== true) {
        throw new Error('Invalid legacy recovery response')
    }

    if (!isCurrent()) {
        await sendRecoveryAction('complete', asset, 'superseded')

        return
    }

    if (scriptElements.has(id)) {
        removeScript(id)
    }

    const script = document.createElement('script')

    script.id = id
    script.nonce = document.querySelector<HTMLScriptElement>('script[data-csp-hash][nonce]')?.nonce ?? ''
    script.textContent = code

    try {
        const theme = asset.kind === 'theme'

        scriptElements.set(id, { element: script, cleanup: theme ? attachLegacyThemeTimers(script) : undefined })
        appendScript(script, theme)
        registry[id] = code
        console.log('PulseSync applyScript:', id)
        await sendRecoveryAction('complete', asset)
    } catch (error) {
        removeScript(id)
        await sendRecoveryAction('failure', asset, 'legacy-execution-failed')
        console.error('PulseSync applyScript failed:', id, error)
    }
}

function normalizeSnapshot(snapshot: unknown): LegacyAssetsSnapshot {
    if (!snapshot || typeof snapshot !== 'object') {
        throw new TypeError('Invalid legacy snapshot')
    }

    const value = snapshot as Partial<LegacyAssetsSnapshot>

    if (
        (value.runtime !== undefined && value.runtime !== LEGACY_ADDON_RUNTIME) ||
        !Array.isArray(value.styles) ||
        !Array.isArray(value.scripts)
    ) {
        throw new TypeError('Invalid legacy snapshot')
    }

    return {
        runtime: LEGACY_ADDON_RUNTIME,
        revision: Number.isFinite(Number(value.revision)) ? Number(value.revision) : 0,
        styles: value.styles,
        scripts: value.scripts,
    }
}

export async function applyLegacyAssetsSnapshot(snapshot: unknown, isCurrent: () => boolean) {
    const normalized = normalizeSnapshot(snapshot)

    if (normalized.revision <= lastAppliedRevision) {
        return false
    }

    const styles = normalized.styles.filter(asset => {
        const css = typeof asset?.css === 'string' && asset.css.trim()

        return normalizeId(asset?.id) && css && css !== '{}'
    })
    const scripts = normalized.scripts.filter(
        asset => normalizeId(asset?.id) && typeof asset?.code === 'string' && asset.code.trim(),
    )
    const nextStyleIds = new Set(styles.map(asset => normalizeId(asset.id)))
    const nextScriptIds = new Set(scripts.map(asset => normalizeId(asset.id)))

    styleElements.forEach((_, id) => {
        if (!nextStyleIds.has(id)) {
            removeStyle(id)
        }
    })
    scriptElements.forEach((_, id) => {
        if (!nextScriptIds.has(id)) {
            removeScript(id)
        }
    })

    styles.forEach(applyStyle)

    const errors: unknown[] = []

    for (const script of scripts) {
        if (!isCurrent()) {
            return false
        }

        try {
            await applyScript(script, isCurrent)
        } catch (error) {
            errors.push(error)
        }
    }

    if (errors.length) {
        throw new AggregateError(errors, 'Failed to apply legacy scripts')
    }

    lastAppliedRevision = normalized.revision

    return true
}
