// Sends server-side events to Meta's Conversions API, alongside the browser Pixel.
// Best-effort: never throws, so a Meta outage can't break a form submission.
// Server only - META_CAPI_ACCESS_TOKEN must never reach the browser.
import { createHash, randomUUID } from 'node:crypto';
import type { NextRequest } from 'next/server';

const GRAPH_VERSION = 'v24.0';
const DEFAULT_PIXEL_ID = '1410554544281908';

const sha256 = (value: string) => createHash('sha256').update(value).digest('hex');

/** Meta needs digits only, including country code. Bare 10-digit numbers are treated as Indian. */
function normalisePhone(phone: string): string {
  const digits = phone.replace(/\D/g, '').replace(/^0+/, '');
  return digits.length === 10 ? `91${digits}` : digits;
}

interface LeadContact {
  name?: string | null;
  email?: string | null;
  phone?: string | null;
}

/**
 * Builds the Lead event now, while the request is still readable, and returns a
 * function that sends it. Pass the result to `after()` so the visitor isn't kept waiting.
 */
export function prepareMetaLead(request: NextRequest, contact: LeadContact): () => Promise<void> {
  const token = process.env.META_CAPI_ACCESS_TOKEN;
  const pixelId = process.env.META_PIXEL_ID || DEFAULT_PIXEL_ID;
  const testCode = process.env.META_TEST_EVENT_CODE;

  if (!token) {
    return async () => console.warn('META_CAPI_ACCESS_TOKEN not configured - skipping Meta Lead event');
  }

  const email = String(contact.email ?? '').trim().toLowerCase();
  const phone = normalisePhone(String(contact.phone ?? ''));
  const names = String(contact.name ?? '').trim().toLowerCase().replace(/^dr\b\.?\s*/, '').split(/\s+/).filter(Boolean);

  const userData: Record<string, unknown> = {
    em: email ? [sha256(email)] : undefined,
    ph: phone ? [sha256(phone)] : undefined,
    fn: names.length > 0 ? [sha256(names[0])] : undefined,
    ln: names.length > 1 ? [sha256(names[names.length - 1])] : undefined,
    client_ip_address: request.headers.get('x-forwarded-for')?.split(',')[0].trim() || undefined,
    client_user_agent: request.headers.get('user-agent') || undefined,
    fbp: request.cookies.get('_fbp')?.value,
    fbc: request.cookies.get('_fbc')?.value,
  };

  const payload = {
    data: [{
      event_name: 'Lead',
      event_time: Math.floor(Date.now() / 1000),
      // Same ID the browser Pixel uses (see lib/meta-pixel.ts), so Meta counts the lead once.
      event_id: request.headers.get('x-meta-event-id') || randomUUID(),
      action_source: 'website',
      event_source_url: request.headers.get('referer') || undefined,
      user_data: userData,
    }],
    ...(testCode ? { test_event_code: testCode } : {}),
  };

  return async () => {
    try {
      const res = await fetch(`https://graph.facebook.com/${GRAPH_VERSION}/${pixelId}/events`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body: JSON.stringify(payload),
        signal: AbortSignal.timeout(8000),
      });
      if (!res.ok) console.error('Meta CAPI failed:', res.status, await res.text());
    } catch (err) {
      console.error('Meta CAPI error:', err);
    }
  };
}
