'use strict';

const { randomBytes } = require('node:crypto');
const { readFile } = require('node:fs/promises');
const { TLDS } = require('../constants/cors.js');
const { pulseSyncDevConfig } = require('./pulsesyncDevConfig.js');

const scriptSources = [
    "'self'",
    "'wasm-unsafe-eval'",
    'blob:',
    'https://frontend.vh.yandex.ru/get_player/',
    'https://yastatic.net',
    'https://strm.yandex.ru',
    'https://mc.yandex.ru/metrika/',
    ...TLDS.map((tld) => `https://yandex${tld}/ads/system/`),
];
if (pulseSyncDevConfig.webHostUrl) scriptSources.push(pulseSyncDevConfig.webHostUrl);

async function serveRendererDocument(filePath) {
    const html = await readFile(filePath, 'utf8');
    const nonce = randomBytes(18).toString('base64');
    const policy = `script-src ${scriptSources.join(' ')} 'nonce-${nonce}'; worker-src 'self' blob:; object-src 'none'; base-uri 'self'`;
    // Drop formatter indentation between Next's hydratable nodes, never inside scripts or preformatted text.
    const body = html.replace(/<(script|style|pre|textarea)\b[^>]*>[\s\S]*?<\/\1>|(?<=>)[ \t]*\r?\n\s*(?=<)/gi, (match, tag) => {
        if (!tag) return '';
        return match.replace(/^<script( data-csp-hash="true")?(?: nonce="")?>/, `<script$1 nonce="${nonce}">`);
    });

    return new Response(body, {
        headers: {
            'Content-Type': 'text/html; charset=utf-8',
            'Content-Security-Policy': policy,
        },
    });
}

module.exports = { serveRendererDocument };
