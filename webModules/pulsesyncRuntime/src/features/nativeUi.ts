import type { Cleanup } from '../contracts';

const SLOT_ATTRIBUTE = 'data-pulsesync-standard-slot';
const SLOT_SELECTOR = `[${SLOT_ATTRIBUTE}]`;
const ANCHOR_ATTRIBUTE = 'data-pulsesync-native-tooltip';
const DESCRIPTION_ATTRIBUTE = 'data-pulsesync-tooltip-description';
const CHANGE_EVENT = 'pulsesync:native-controls-change';
const SHOW_EVENT = 'pulsesync:native-tooltip-show';
const HIDE_EVENT = 'pulsesync:native-tooltip-hide';

export type NativeTooltipState = {
    anchor: Element;
    title: string;
    description?: string;
};

let tooltip: NativeTooltipState | undefined;
let tooltipOwner: symbol | undefined;

export function getNativeTooltip() {
    return tooltip?.anchor.getRootNode() === document ? tooltip : undefined;
}

export function hideNativeTooltip() {
    if (!tooltip) {
        return;
    }

    tooltip = undefined;
    tooltipOwner = undefined;
    document.dispatchEvent(new Event(CHANGE_EVENT));
}

class NativeTooltipRenderer {
    private readonly ownerId = Symbol();

    show(anchor: Element, title: string, description?: string) {
        if (
            tooltipOwner === this.ownerId &&
            tooltip?.anchor === anchor &&
            tooltip.title === title &&
            tooltip.description === description
        ) {
            return;
        }

        tooltipOwner = this.ownerId;
        tooltip = { anchor, title, description };
        document.dispatchEvent(new Event(CHANGE_EVENT));
    }

    hide() {
        if (tooltipOwner === this.ownerId) {
            hideNativeTooltip();
        }
    }

    dispose() {
        this.hide();
    }
}

export function collectNativeMutationTargets(records: MutationRecord[], attribute: string, scopeAttribute?: string) {
    const targets = new Set<Element>();
    const roots = new Set<Element>();
    let removed = false;

    for (const record of records) {
        if (record.type === 'attributes') {
            const target = record.target as Element;

            targets.add(target);

            if (record.attributeName === scopeAttribute) {
                roots.add(target);
                removed = true;
            }

            continue;
        }

        for (const node of record.addedNodes) {
            if (!(node instanceof Element) || node.getRootNode() !== document) {
                continue;
            }

            if (node.hasAttribute(attribute)) {
                targets.add(node);
            }

            if (node.firstElementChild) {
                roots.add(node);
            }
        }

        if (!removed) {
            for (const node of record.removedNodes) {
                if (node instanceof Element) {
                    removed = true;
                    break;
                }
            }
        }
    }

    for (const root of roots) {
        let parent = root.parentElement;

        while (parent && !roots.has(parent)) {
            parent = parent.parentElement;
        }

        if (!parent && root.getRootNode() === document) {
            root.querySelectorAll(`[${attribute}]`).forEach((target) => targets.add(target));
        }
    }

    return { targets, removed };
}

function isInSlot(element: Element) {
    return Boolean(element.closest(SLOT_SELECTOR));
}

type MigratedTitle = { title: string; slot: Element; label?: string };

function releaseTitle(element: Element, state: MigratedTitle) {
    if (element.getAttribute(ANCHOR_ATTRIBUTE) === state.title.trim()) {
        element.removeAttribute(ANCHOR_ATTRIBUTE);

        if (!element.hasAttribute('title')) {
            element.setAttribute('title', state.title);
        }
    }

    if (state.label && element.getAttribute('aria-label') === state.label) {
        element.removeAttribute('aria-label');
    }
}

function resolveAnchor(target: EventTarget | null) {
    if (!(target instanceof Element)) {
        return null;
    }

    return target.closest(`[${ANCHOR_ATTRIBUTE}]`);
}

export function enableNativeSlotTooltips(): Cleanup {
    const renderer = new NativeTooltipRenderer();
    let activeAnchor: Element | null = null;
    const migrated = new Map<Element, MigratedTitle>();
    let openTimer = 0;
    let closeTimer = 0;

    const migrateTitle = (element: Element) => {
        const previous = migrated.get(element);
        const title = element.getAttribute('title');
        const anchor = element.getAttribute(ANCHOR_ATTRIBUTE);

        if (previous && (anchor !== previous.title.trim() || title?.trim() === '' || !isInSlot(element))) {
            releaseTitle(element, previous);
            migrated.delete(element);

            return;
        }

        if (!title?.trim() || (anchor !== null && !previous)) {
            return;
        }

        const slot = element.closest(SLOT_SELECTOR);

        if (!slot) {
            return;
        }

        const state: MigratedTitle = { title, slot };
        const label = element.getAttribute('aria-label');

        if (previous?.label && previous.label === label) {
            element.removeAttribute('aria-label');
        }

        if (
            !element.hasAttribute('aria-label') &&
            !element.hasAttribute('aria-labelledby') &&
            !element.textContent?.trim() &&
            !element.querySelector('img[alt]:not([alt=""])')
        ) {
            state.label = title.trim();
            element.setAttribute('aria-label', state.label);
        }

        migrated.set(element, state);
        element.setAttribute(ANCHOR_ATTRIBUTE, title.trim());
        element.removeAttribute('title');
    };

    const clearTimer = () => {
        window.clearTimeout(openTimer);
        window.clearTimeout(closeTimer);
        openTimer = 0;
        closeTimer = 0;
    };
    const hide = (anchor?: Element | null) => {
        if (anchor && anchor !== activeAnchor) {
            return;
        }

        clearTimer();
        activeAnchor = null;
        renderer.hide();
    };
    const render = (anchor: Element) => {
        openTimer = 0;

        if (activeAnchor !== anchor) {
            return;
        }

        const title = anchor.getAttribute(ANCHOR_ATTRIBUTE)?.trim();

        if (!title || anchor.getRootNode() !== document) {
            hide();

            return;
        }

        renderer.show(anchor, title, anchor.getAttribute(DESCRIPTION_ATTRIBUTE)?.trim() || undefined);
    };
    const show = (anchor: Element, immediate = false) => {
        clearTimer();

        if (activeAnchor !== anchor && !immediate) {
            renderer.hide();
        }

        activeAnchor = anchor;

        if (immediate) {
            render(anchor);
        } else {
            openTimer = window.setTimeout(() => render(anchor), 200);
        }
    };
    const inTooltip = (target: EventTarget | null) => {
        const id = target instanceof Element ? target.closest('[role="tooltip"]')?.id : undefined;

        return Boolean(id && activeAnchor?.getAttribute('aria-describedby')?.split(/\s+/).includes(id));
    };
    const onPointerOver = (event: PointerEvent) => {
        const anchor = resolveAnchor(event.target);

        if (anchor && anchor !== activeAnchor) {
            show(anchor);
        } else if (activeAnchor && (anchor === activeAnchor || inTooltip(event.target))) {
            window.clearTimeout(closeTimer);
        }
    };
    const onPointerOut = (event: PointerEvent) => {
        const anchor = activeAnchor;

        if (
            !anchor ||
            anchor.matches(':focus-within') ||
            (resolveAnchor(event.target) !== anchor && !inTooltip(event.target)) ||
            (event.relatedTarget instanceof Node && anchor.contains(event.relatedTarget)) ||
            inTooltip(event.relatedTarget)
        ) {
            return;
        }

        if (openTimer) {
            hide(anchor);
        } else {
            window.clearTimeout(closeTimer);
            closeTimer = window.setTimeout(() => hide(anchor), 120);
        }
    };
    const onFocusIn = (event: FocusEvent) => {
        const anchor = resolveAnchor(event.target);

        if (anchor) {
            show(anchor, true);
        }
    };
    const onFocusOut = (event: FocusEvent) => {
        const anchor = resolveAnchor(event.target);

        if (
            !anchor ||
            anchor.matches(':hover') ||
            (event.relatedTarget instanceof Node && anchor.contains(event.relatedTarget))
        ) {
            return;
        }

        hide(anchor);
    };
    const onShow = (event: Event) => {
        const anchor = resolveAnchor(event.target);

        if (anchor) {
            show(anchor, true);
        }
    };
    const onHide = (event: Event) => {
        const anchor = event.target instanceof Element ? event.target : null;

        if (anchor) {
            hide(anchor);
        }
    };
    const onViewportChange = () => hide();
    const onKeyDown = (event: KeyboardEvent) => {
        if (event.key === 'Escape' && activeAnchor) {
            hide();
        }
    };

    document.body.querySelectorAll(`${SLOT_SELECTOR}[title], ${SLOT_SELECTOR} [title]`).forEach(migrateTitle);

    const observer = new MutationObserver((records) => {
        const { targets, removed } = collectNativeMutationTargets(records, 'title', SLOT_ATTRIBUTE);

        if (removed) {
            for (const [element, state] of migrated) {
                if (
                    element.getRootNode() !== document ||
                    !state.slot.hasAttribute(SLOT_ATTRIBUTE) ||
                    !state.slot.contains(element)
                ) {
                    const slot = element.getRootNode() === document && element.closest(SLOT_SELECTOR);

                    if (slot) {
                        state.slot = slot;
                        continue;
                    }

                    releaseTitle(element, state);
                    migrated.delete(element);
                }
            }
        }

        for (const target of targets) {
            if (target.getRootNode() === document && (target.hasAttribute('title') || migrated.has(target))) {
                migrateTitle(target);
            }
        }

        if (activeAnchor) {
            if (activeAnchor.getRootNode() !== document || !activeAnchor.getAttribute(ANCHOR_ATTRIBUTE)?.trim()) {
                hide();
            } else if (targets.has(activeAnchor) && getNativeTooltip()?.anchor === activeAnchor && !openTimer) {
                render(activeAnchor);
            }
        }
    });

    observer.observe(document.body, {
        attributes: true,
        attributeFilter: ['title', ANCHOR_ATTRIBUTE, DESCRIPTION_ATTRIBUTE, SLOT_ATTRIBUTE],
        childList: true,
        subtree: true,
    });
    document.addEventListener('keydown', onKeyDown);
    document.addEventListener('pointerover', onPointerOver);
    document.addEventListener('pointerout', onPointerOut);
    document.addEventListener('focusin', onFocusIn);
    document.addEventListener('focusout', onFocusOut);
    document.addEventListener(SHOW_EVENT, onShow);
    document.addEventListener(HIDE_EVENT, onHide);
    window.addEventListener('scroll', onViewportChange, true);
    window.addEventListener('resize', onViewportChange);

    return () => {
        observer.disconnect();
        document.removeEventListener('keydown', onKeyDown);
        document.removeEventListener('pointerover', onPointerOver);
        document.removeEventListener('pointerout', onPointerOut);
        document.removeEventListener('focusin', onFocusIn);
        document.removeEventListener('focusout', onFocusOut);
        document.removeEventListener(SHOW_EVENT, onShow);
        document.removeEventListener(HIDE_EVENT, onHide);
        window.removeEventListener('scroll', onViewportChange, true);
        window.removeEventListener('resize', onViewportChange);
        clearTimer();
        renderer.dispose();
        activeAnchor = null;

        for (const [element, state] of migrated) {
            releaseTitle(element, state);
        }

        migrated.clear();
    };
}
