const POLICY_MARKER = '__PULSESYNC_ISOLATED_DOM_EXECUTION_POLICY__'
const URL_ATTRIBUTES = new Set(['href', 'src', 'action', 'formaction', 'xlink:href'])

type PolicyEnvironment = typeof globalThis & Record<string, any>

function blocked(reason: string): never {
    throw new Error(`[PulseSync Addons] Blocked isolated capability: ${reason}`)
}

function isExecutableMarkup(value: string): boolean {
    return (
        /<\s*script\b/i.test(value) ||
        /\son[a-z0-9_-]+\s*=/i.test(value) ||
        /\b(?:href|src|action|formaction|xlink:href)\s*=\s*['"]?\s*javascript\s*:/i.test(value) ||
        /<\s*iframe\b[^>]*\bsrcdoc\s*=/i.test(value)
    )
}

function domString(value: unknown): string {
    return typeof value === 'string' ? value : `${value}`
}

function checkedTagName(value: unknown): string {
    const tagName = domString(value)

    if (tagName.slice(tagName.lastIndexOf(':') + 1).toLowerCase() === 'script') {
        blocked('executable script element creation is not allowed')
    }

    return tagName
}

function checkedAttributeValue(name: string, value: unknown): string {
    const normalizedName = name.toLowerCase()
    const text = domString(value)

    if (normalizedName.startsWith('on')) {
        blocked(`executable DOM attribute ${normalizedName} is not allowed`)
    }

    if (normalizedName === 'srcdoc') {
        blocked('iframe srcdoc execution is not allowed')
    }

    if (URL_ATTRIBUTES.has(normalizedName) && /^\s*javascript\s*:/i.test(text.replace(/[\t\n\r]/g, ''))) {
        blocked(`javascript URL through ${normalizedName} is not allowed`)
    }

    return text
}

type InspectableNode = {
    attributes?: Iterable<{ name?: unknown; value?: unknown }>
    localName?: unknown
    nodeName?: unknown
    childElementCount?: number
    querySelectorAll?: (selector: string) => Iterable<InspectableNode>
}

function assertSafeElement(node: InspectableNode): void {
    const tagName = String(node.localName ?? node.nodeName ?? '').toLowerCase()

    if (tagName === 'script') {
        blocked('executable script insertion is not allowed')
    }

    if (node.attributes) {
        for (const attribute of node.attributes) {
            checkedAttributeValue(domString(attribute.name), attribute.value)
        }
    }
}

function assertSafeNode(value: unknown): void {
    if (!value || typeof value !== 'object') {
        return
    }

    const node = value as InspectableNode

    assertSafeElement(node)

    if (node.childElementCount !== 0 && typeof node.querySelectorAll === 'function') {
        for (const descendant of node.querySelectorAll('*')) {
            assertSafeElement(descendant)
        }
    }
}

function hardenMethod(
    prototype: Record<string, any> | undefined,
    methodName: string,
    wrap: (original: (...args: any[]) => any) => (...args: any[]) => any,
): void {
    if (!prototype) {
        return
    }

    const descriptor = Object.getOwnPropertyDescriptor(prototype, methodName)

    if (!descriptor || typeof descriptor.value !== 'function') {
        return
    }

    Object.defineProperty(prototype, methodName, {
        ...descriptor,
        configurable: false,
        writable: false,
        value: wrap(descriptor.value),
    })
}

function hardenSetter(
    prototype: Record<string, any> | undefined,
    propertyName: string,
    guard: (value: unknown) => unknown,
): void {
    if (!prototype) {
        return
    }

    const descriptor = Object.getOwnPropertyDescriptor(prototype, propertyName)

    if (!descriptor?.set) {
        return
    }

    Object.defineProperty(prototype, propertyName, {
        ...descriptor,
        configurable: false,
        set(value: unknown) {
            Reflect.apply(descriptor.set!, this, [guard(value)])
        },
    })
}

export function installIsolatedDomExecutionPolicy(
    environment: PolicyEnvironment = globalThis as PolicyEnvironment,
): void {
    if (environment[POLICY_MARKER]) {
        return
    }

    hardenMethod(
        environment,
        'fetch',
        original =>
            function (this: unknown, input: RequestInfo | URL, init?: RequestInit) {
                const request = new environment.Request(input, init)

                return Reflect.apply(original, this, [new environment.Request(request, { mode: 'cors' })])
            },
    )

    const DocumentPrototype = environment.Document?.prototype
    const ElementPrototype = environment.Element?.prototype
    const NodePrototype = environment.Node?.prototype
    const RangePrototype = environment.Range?.prototype
    const isTrustedHTML = environment.trustedTypes?.isHTML?.bind(environment.trustedTypes)
    const trustedHTMLString: (() => string) | undefined = environment.TrustedHTML?.prototype.toString
    const checkedMarkup = (value: unknown, sink: string) => {
        const trusted = typeof value === 'object' && trustedHTMLString && isTrustedHTML?.(value)
        const text = trusted && trustedHTMLString ? Reflect.apply(trustedHTMLString, value, []) : domString(value)

        if (isExecutableMarkup(text)) {
            blocked(`executable markup through ${sink} is not allowed`)
        }

        return trusted ? value : text
    }

    hardenMethod(
        DocumentPrototype,
        'createElement',
        original =>
            function (this: unknown, tagName: unknown, ...args: unknown[]) {
                return Reflect.apply(original, this, [checkedTagName(tagName), ...args])
            },
    )
    hardenMethod(
        DocumentPrototype,
        'createElementNS',
        original =>
            function (this: unknown, namespace: unknown, tagName: unknown, ...args: unknown[]) {
                return Reflect.apply(original, this, [namespace, checkedTagName(tagName), ...args])
            },
    )

    for (const methodName of ['write', 'writeln']) {
        hardenMethod(DocumentPrototype, methodName, () => () => blocked(`document.${methodName} is not allowed`))
    }

    hardenMethod(
        ElementPrototype,
        'setAttribute',
        original =>
            function (this: unknown, name: unknown, value: unknown) {
                const attribute = domString(name)

                return Reflect.apply(original, this, [attribute, checkedAttributeValue(attribute, value)])
            },
    )
    hardenMethod(
        ElementPrototype,
        'setAttributeNS',
        original =>
            function (this: unknown, namespace: unknown, name: unknown, value: unknown) {
                const attribute = domString(name)

                return Reflect.apply(original, this, [namespace, attribute, checkedAttributeValue(attribute, value)])
            },
    )
    hardenMethod(
        ElementPrototype,
        'insertAdjacentHTML',
        original =>
            function (this: unknown, position: unknown, markup: unknown) {
                return Reflect.apply(original, this, [position, checkedMarkup(markup, 'insertAdjacentHTML')])
            },
    )
    hardenMethod(
        ElementPrototype,
        'insertAdjacentElement',
        original =>
            function (this: unknown, position: unknown, element: unknown) {
                assertSafeNode(element)

                return Reflect.apply(original, this, [position, element])
            },
    )

    for (const [prototype, propertyName] of [
        [ElementPrototype, 'innerHTML'],
        [ElementPrototype, 'outerHTML'],
        [environment.ShadowRoot?.prototype, 'innerHTML'],
    ] as const) {
        hardenSetter(prototype, propertyName, value => checkedMarkup(value === null ? '' : value, propertyName))
    }

    for (const methodName of ['appendChild', 'insertBefore', 'replaceChild']) {
        hardenMethod(
            NodePrototype,
            methodName,
            original =>
                function (this: unknown, node: unknown, ...args: unknown[]) {
                    assertSafeNode(node)

                    return Reflect.apply(original, this, [node, ...args])
                },
        )
    }

    const parentNodePrototypes = [ElementPrototype, DocumentPrototype, environment.DocumentFragment?.prototype]

    for (const prototype of parentNodePrototypes) {
        for (const methodName of ['append', 'prepend', 'replaceChildren']) {
            hardenMethod(
                prototype,
                methodName,
                original =>
                    function (this: unknown, ...nodes: unknown[]) {
                        nodes.forEach(assertSafeNode)

                        return Reflect.apply(original, this, nodes)
                    },
            )
        }
    }

    for (const prototype of [
        ElementPrototype,
        environment.CharacterData?.prototype,
        environment.DocumentType?.prototype,
    ]) {
        for (const methodName of ['before', 'after', 'replaceWith']) {
            hardenMethod(
                prototype,
                methodName,
                original =>
                    function (this: unknown, ...nodes: unknown[]) {
                        nodes.forEach(assertSafeNode)

                        return Reflect.apply(original, this, nodes)
                    },
            )
        }
    }

    hardenMethod(
        RangePrototype,
        'createContextualFragment',
        original =>
            function (this: unknown, markup: unknown) {
                const fragment = Reflect.apply(original, this, [checkedMarkup(markup, 'createContextualFragment')])

                assertSafeNode(fragment)

                return fragment
            },
    )

    const urlSetters: Array<[Record<string, any> | undefined, string]> = [
        [environment.HTMLAnchorElement?.prototype, 'href'],
        [environment.HTMLAreaElement?.prototype, 'href'],
        [environment.HTMLImageElement?.prototype, 'src'],
        [environment.HTMLIFrameElement?.prototype, 'src'],
        [environment.HTMLFormElement?.prototype, 'action'],
        [environment.HTMLButtonElement?.prototype, 'formAction'],
        [environment.HTMLInputElement?.prototype, 'formAction'],
    ]

    for (const [prototype, propertyName] of urlSetters) {
        hardenSetter(prototype, propertyName, value => checkedAttributeValue(propertyName, value))
    }

    hardenSetter(environment.HTMLIFrameElement?.prototype, 'srcdoc', () =>
        blocked('iframe srcdoc execution is not allowed'),
    )
    hardenSetter(environment.HTMLScriptElement?.prototype, 'src', () =>
        blocked('executable script mutation is not allowed'),
    )
    hardenSetter(environment.HTMLScriptElement?.prototype, 'text', () =>
        blocked('executable script mutation is not allowed'),
    )

    Object.defineProperty(environment, POLICY_MARKER, {
        value: true,
        configurable: false,
        enumerable: false,
        writable: false,
    })
}
