export type PulseSyncSubscription = Readonly<{
    type: 'free' | 'basic' | 'infinite';
    name: string;
    expireAt: string | null;
}>;

export type SubscriptionListener = (subscription: PulseSyncSubscription | null) => void;

export type PulseSyncSubscriptionApi = {
    getSubscription: () => Promise<PulseSyncSubscription | null>;
    onSubscriptionChange: (listener: SubscriptionListener) => () => void;
};

export function notifySubscriptionListeners(
    listeners: ReadonlySet<SubscriptionListener>,
    subscription: PulseSyncSubscription | null,
    reportError: (error: unknown) => void,
) {
    const snapshot = subscription === null ? null : Object.freeze(subscription);
    const listenersAtDispatch = [...listeners];

    for (const listener of listenersAtDispatch) {
        if (!listeners.has(listener)) {
            continue;
        }

        try {
            void Promise.resolve(listener(snapshot)).catch(reportError);
        } catch (error) {
            reportError(error);
        }
    }
}
