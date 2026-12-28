declare global {
  interface Window {
    fbq?: (...args: unknown[]) => void;
    _fbq?: unknown;
  }
}

let initialized = false;

/**
 * Initializes Meta Pixel only when VITE_META_PIXEL_ID is explicitly provided.
 * Safe no-op in local/preview environments without a Pixel ID.
 */
export function initMetaPixel(): void {
  const pixelId = import.meta.env.VITE_META_PIXEL_ID?.trim();
  if (!pixelId || initialized || typeof window === 'undefined') return;
  initialized = true;

  const fbq = function (...args: unknown[]) {
    (fbq as unknown as { queue: unknown[] }).queue.push(args);
  } as unknown as {
    (...args: unknown[]): void;
    callMethod?: (...args: unknown[]) => void;
    queue: unknown[];
    loaded: boolean;
    version: string;
    push: (...args: unknown[]) => void;
  };
  fbq.queue = [];
  fbq.loaded = true;
  fbq.version = '2.0';
  fbq.push = fbq;

  window.fbq = fbq;
  if (!window._fbq) window._fbq = fbq;

  const script = document.createElement('script');
  script.async = true;
  script.src = 'https://connect.facebook.net/en_US/fbevents.js';
  document.head.appendChild(script);

  window.fbq('init', pixelId);
  window.fbq('track', 'PageView');
}

export function trackLead(plotName?: string): void {
  if (typeof window === 'undefined' || !window.fbq) return;
  window.fbq('track', 'Lead', plotName ? { content_name: plotName } : undefined);
}

export function trackContact(channel: string): void {
  if (typeof window === 'undefined' || !window.fbq) return;
  window.fbq('track', 'Contact', { content_name: channel });
}
