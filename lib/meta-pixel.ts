// Browser-side Meta Pixel helpers. The base code is loaded in app/layout.tsx.

type Fbq = (...args: unknown[]) => void;

export function trackPixel(event: string, eventId?: string) {
  if (typeof window === 'undefined') return;
  const fbq = (window as unknown as { fbq?: Fbq }).fbq;
  if (typeof fbq !== 'function') return;
  if (eventId) fbq('track', event, {}, { eventID: eventId });
  else fbq('track', event);
}

/**
 * Drop-in for fetch() on enquiry and application forms. Fires a Pixel Lead only when the
 * submission succeeds, sharing its event ID with the server's event (lib/meta-capi.ts).
 */
export async function leadFetch(url: string, init: RequestInit): Promise<Response> {
  const eventId = `lead_${Date.now()}_${Math.random().toString(36).slice(2, 12)}`;
  const headers = new Headers(init.headers);
  headers.set('x-meta-event-id', eventId);
  const res = await fetch(url, { ...init, headers });
  if (res.ok) trackPixel('Lead', eventId);
  return res;
}
