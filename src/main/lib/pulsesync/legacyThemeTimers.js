'use strict';

const { parse } = require('@babel/parser');

const timerNames = new Set(['setTimeout', 'setInterval', 'clearTimeout', 'clearInterval', 'clearAll']);
const isTimerProperty = (node) => timerNames.has(node.computed ? node.property?.value : node.property?.name);

// Locate explicit timer receivers once per theme revision. The renderer can then scope
// window.setTimeout in async callbacks without proxying Window or changing page globals.
function findThemeTimerReceivers(code) {
    if (!/(?:setTimeout|setInterval|clearTimeout|clearInterval|clearAll)/.test(code)) return [];
    let ast;
    try {
        ast = parse(code, { sourceType: 'script', allowReturnOutsideFunction: true });
    } catch {
        return [];
    }
    const ranges = [];
    const pending = [ast.program];
    while (pending.length) {
        const node = pending.pop();
        let receiver;
        if (['MemberExpression', 'OptionalMemberExpression'].includes(node.type) && isTimerProperty(node)) {
            receiver = node.object;
        } else if (
            node.type === 'VariableDeclarator' &&
            node.id.type === 'ObjectPattern' &&
            node.id.properties.some((property) => timerNames.has(property.key?.name ?? property.key?.value))
        ) {
            receiver = node.init;
        }
        if (
            receiver &&
            (receiver.type === 'Identifier' || receiver.type === 'ThisExpression' || (receiver.type === 'MemberExpression' && receiver.property.name === 'defaultView'))
        ) {
            ranges.push([receiver.start, receiver.end]);
        }
        for (const value of Object.values(node)) {
            if (Array.isArray(value)) {
                for (const child of value) if (child?.type) pending.push(child);
            } else if (value?.type) pending.push(value);
        }
    }
    return ranges.sort((a, b) => a[0] - b[0]);
}

module.exports = { findThemeTimerReceivers };
