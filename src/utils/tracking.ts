export function trackEvent( eventName: string, data: Record<string, any>) : void {
    const normalizedEvent = toSnakeCase(eventName);
    const payLoad = {
        event: normalizedEvent,
        data,
        timeStamp: new Date().toISOString(),
    };

    console.log('Tracking Event Payload:', payLoad);
    sendToTrackingService(payLoad);
}

export function toSnakeCase(str: string): string {
    return str.replace(/[A-Z]/g, letter => `_${letter.toLowerCase()}`).replace(/^_/, '');
}

export async function sendToTrackingService(payload: Record<string, any>): Promise<void> {
    return new Promise((resolve) => {
        setTimeout(() => {
            console.log('Event sent to tracking service:', payload);
            resolve();
        }, 300);
    });
}