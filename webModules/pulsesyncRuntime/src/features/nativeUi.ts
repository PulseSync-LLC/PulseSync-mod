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
    return tooltip;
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
        tooltipOwner = this.ownerId;
        tooltip = { anchor, title, description };
        document.dispatchEvent(new Event(CHANGE_EVENT));

        return true;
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

function migrateTitle(element: Element) {
    if (!isInSlot(element)) {
        return;
    }

    const title = element.getAttribute('title')?.trim();

    if (!title) {
        return;
    }

    element.setAttribute(ANCHOR_ATTRIBUTE, title);
    element.removeAttribute('title');

    if (!element.hasAttribute('aria-label')) {
        element.setAttribute('aria-label', title);
    }
}

function resolveAnchor(target: EventTarget | null) {
    if (!(target instanceof Element)) {
        return null;
    }

    const anchor = target.closest(`[${ANCHOR_ATTRIBUTE}]`);

    return anchor;
}

export function enableNativeSlotTooltips(): Cleanup {
    const renderer = new NativeTooltipRenderer();
    let activeAnchor: Element | null = null;
    let openTimer = 0;

    const clearTimer = () => {
        window.clearTimeout(openTimer);
        openTimer = 0;
    };
    const hide = (anchor?: Element | null) => {
        if (anchor && anchor !== activeAnchor) {
            return;
        }

        clearTimer();
        activeAnchor = null;
        renderer.hide();
    };
    const show = (anchor: Element, immediate = false) => {
        const title = anchor.getAttribute(ANCHOR_ATTRIBUTE)?.trim();
        const description = anchor.getAttribute(DESCRIPTION_ATTRIBUTE)?.trim() || undefined;

        if (!title) {
            return;
        }

        clearTimer();
        activeAnchor = anchor;

        const render = () => {
            if (activeAnchor === anchor && anchor.isConnected && !renderer.show(anchor, title, description)) {
                console.warn('[PulseSync Runtime] Failed to render native tooltip component');
            }
        };

        if (immediate) {
            render();
        } else {
            openTimer = window.setTimeout(render, 200);
        }
    };

    const onPointerOver = (event: PointerEvent) => {
        const anchor = resolveAnchor(event.target);

        if (anchor && anchor !== activeAnchor) {
            show(anchor);
        }
    };
    const onPointerOut = (event: PointerEvent) => {
        const anchor = resolveAnchor(event.target);

        if (!anchor || (event.relatedTarget instanceof Node && anchor.contains(event.relatedTarget))) {
            return;
        }

        hide(anchor);
    };
    const onFocusIn = (event: FocusEvent) => {
        const anchor = resolveAnchor(event.target);

        if (anchor) {
            show(anchor, true);
        }
    };
    const onFocusOut = (event: FocusEvent) => {
        const anchor = resolveAnchor(event.target);

        if (!anchor || (event.relatedTarget instanceof Node && anchor.contains(event.relatedTarget))) {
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

    document.body.querySelectorAll(`${SLOT_SELECTOR}[title], ${SLOT_SELECTOR} [title]`).forEach(migrateTitle);

    const observer = new MutationObserver((records) => {
        const { targets } = collectNativeMutationTargets(records, 'title', SLOT_ATTRIBUTE);

        for (const target of targets) {
            if (target.isConnected && target.hasAttribute('title')) {
                migrateTitle(target);
            }
        }

        if (activeAnchor && targets.has(activeAnchor)) {
            const current = getNativeTooltip();

            if (!activeAnchor.hasAttribute(ANCHOR_ATTRIBUTE)) {
                hide();
            } else if (
                current &&
                (current.title !== activeAnchor.getAttribute(ANCHOR_ATTRIBUTE)?.trim() ||
                    current.description !== (activeAnchor.getAttribute(DESCRIPTION_ATTRIBUTE)?.trim() || undefined))
            ) {
                show(activeAnchor, true);
            }
        }

        if (activeAnchor && !activeAnchor.isConnected) {
            hide();
        }
    });

    observer.observe(document.body, {
        attributes: true,
        attributeFilter: ['title', ANCHOR_ATTRIBUTE, DESCRIPTION_ATTRIBUTE, SLOT_ATTRIBUTE],
        childList: true,
        subtree: true,
    });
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
        document.querySelectorAll(`[${ANCHOR_ATTRIBUTE}]`).forEach((element) => {
            if (!isInSlot(element)) {
                return;
            }

            const title = element.getAttribute(ANCHOR_ATTRIBUTE);

            if (title && !element.hasAttribute('title')) {
                element.setAttribute('title', title);
            }

            element.removeAttribute(ANCHOR_ATTRIBUTE);
        });
    };
}
