import { installListeningRuntime } from './features/listening';
import type { RuntimeServices } from './contracts';
import { ensurePulseSyncApi } from './api/pulsesyncApi';
import {
    getLastWasapiOutputState,
    bindWasapiCrossfadePlayer,
    installNativeAudioOutputMonitor,
    syncWasapiCrossfadePolicy,
    syncWasapiPlayerHold,
} from './audio/wasapi';
import { installWebAudioGraphMonitor } from './audio/webAudioGraph';
import { installYaspNativeAudioHooks } from './audio/yasp';
import { installFindCssRuleHelper } from './dom/findCssRule';
import { registerDesktopListeners } from './events/desktopListeners';
import { installTrackQualityApi } from './features/trackQuality';
import { installNcsCatalog } from './features/ncsCatalog';
import { installYandexStationPlayerProxy } from './features/yandexStation';

const runtimeServices: RuntimeServices = {
    getLastWasapiOutputState,
    installStationPlayerProxy: installYandexStationPlayerProxy,
    bindWasapiCrossfadePlayer,
    syncWasapiCrossfadePolicy,
    syncWasapiPlayerHold,
};

const ensureApi = () => ensurePulseSyncApi(runtimeServices);

export function bootstrapPulseSyncRuntime() {
    if (window.__pulsesyncBridgeInitialized) {
        return false;
    }

    installFindCssRuleHelper();
    installWebAudioGraphMonitor();
    installTrackQualityApi();

    const initialAudioStatus = installNativeAudioOutputMonitor();

    installYaspNativeAudioHooks(initialAudioStatus);
    ensureApi();
    installNcsCatalog();
    registerDesktopListeners(ensureApi);
    installListeningRuntime();
    window.__pulsesyncBridgeInitialized = true;
    document.dispatchEvent(new Event('pulsesync:runtime-ready'));
    console.info('[PulseSync Runtime] ready', { apiVersion: 1 });

    return true;
}

void bootstrapPulseSyncRuntime();
