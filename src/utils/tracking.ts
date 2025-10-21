export const trackEvent = (eventName: string, properties: Record<string, any>) => {
    console.log(`Tracking Event: ${eventName}`, properties);
}