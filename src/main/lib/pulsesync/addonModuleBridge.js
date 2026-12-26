'use strict';

const { MODULE_IPC, moduleError, validAlias } = require('./addonModuleExecution.js');

const createAddonModuleBridge = (invoke, worldId) => {
    const load = async (capability, alias, bytes) => {
        if (!validAlias(alias)) throw moduleError('undeclared-module');
        if (bytes !== undefined && (!(bytes instanceof Uint8Array) || !bytes.byteLength || bytes.byteLength > 10 * 1024 * 1024)) throw moduleError('integrity-mismatch');
        return invoke(MODULE_IPC.request, { worldId, capability, operation: 'load', alias, bytes });
    };
    return Object.freeze({
        load,
        dispose: (capability) => invoke(MODULE_IPC.dispose, { worldId, capability }),
    });
};

module.exports = { createAddonModuleBridge };
