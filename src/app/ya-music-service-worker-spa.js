(function () {
    'use strict';

    importScripts('/service-worker-cache-spa.js');
    const configParam = new URL(self.location.href).searchParams.get('config');
    const config = configParam ? JSON.parse(configParam) : {};
    if (config.mocks === true) {
        importScripts('/mockServiceWorkerSpa.js');
    }
})();
