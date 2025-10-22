// ============================================
// EXPECTED SOLUTION (10-15 min for senior dev) 
// Rather not for someone who's never built their own tracking system :(
// Improved model solution with function overloads
// ============================================

import { ref, computed } from 'vue';

type PageViewEvent = {
  type: 'page_view';
  url: string;
  title: string;
  timestamp: number;
};

type ButtonClickEvent = {
  type: 'button_click';
  buttonId: string;
  buttonText: string;
  timestamp: number;
};

type TrackingEvent = PageViewEvent | ButtonClickEvent;

export default function useEventTracker() {
  const queue = ref<TrackingEvent[]>([]);

  const validate = (event: TrackingEvent): boolean => {
    if (event.type === 'page_view') {
      return !!event.url && !!event.title;
    }
    if (event.type === 'button_click') {
      return !!event.buttonId && !!event.buttonText;
    }
    return false;
  };

  const send = (events: TrackingEvent[]) => {
    console.log('📤 Sending events:', events);
    // In production: POST to analytics API
  };

  // Function overloads prevents " "Object literal may only specify known properties" 
  // by telling TypeScript  exactly which signature to use 
  // based on the shape of the object you're passing
  function track(event: Omit<PageViewEvent, 'timestamp'>): void;
  function track(event: Omit<ButtonClickEvent, 'timestamp'>): void;
  function track(event: Omit<TrackingEvent, 'timestamp'>) {
    const eventWithTimestamp = {
      ...event,
      timestamp: Date.now()
    } as TrackingEvent;

    if (!validate(eventWithTimestamp)) {
      console.error('❌ Invalid event:', event);
      return;
    }

    queue.value.push(eventWithTimestamp);
    console.log('✅ Tracked:', event.type);

    // Auto-flush at batch size 3
    if (queue.value.length >= 3) {
      flush();
    }
  }

  const flush = () => {
    if (queue.value.length === 0) return;
    
    const eventsToSend = [...queue.value];
    queue.value = [];
    send(eventsToSend);
  };

  return {
    track,
    flush,
    queueSize: computed(() => queue.value.length)
  };
}