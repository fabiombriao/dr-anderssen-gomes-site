const STORAGE_KEY = 'og_attribution';

export type Attribution = {
  utm_source?: string;
  utm_medium?: string;
  utm_campaign?: string;
  utm_content?: string;
  utm_term?: string;
  fbclid?: string;
  gclid?: string;
  landing_page?: string;
  first_seen?: string;
};

const ATTRIBUTION_KEYS: (keyof Attribution)[] = [
  'utm_source',
  'utm_medium',
  'utm_campaign',
  'utm_content',
  'utm_term',
  'fbclid',
  'gclid',
];

declare global {
  interface Window {
    fbq?: (...args: unknown[]) => void;
    dataLayer?: unknown[];
  }
}

export function captureAttribution(): void {
  if (typeof window === 'undefined') return;

  const params = new URLSearchParams(window.location.search);
  const incoming: Partial<Attribution> = {};
  let hasAny = false;
  for (const key of ATTRIBUTION_KEYS) {
    const value = params.get(key);
    if (value) {
      incoming[key] = value;
      hasAny = true;
    }
  }
  if (!hasAny) return;

  const existing = getAttribution();
  const merged: Attribution = {
    ...existing,
    ...incoming,
    landing_page: existing?.landing_page ?? window.location.pathname,
    first_seen: existing?.first_seen ?? new Date().toISOString(),
  };

  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(merged));
  } catch {
    // localStorage indisponível (modo privado, etc.) — segue sem persistir.
  }
}

export function getAttribution(): Attribution | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as Attribution) : null;
  } catch {
    return null;
  }
}

export function generateEventId(): string {
  if (typeof crypto !== 'undefined' && 'randomUUID' in crypto) {
    return crypto.randomUUID();
  }
  return `${Date.now()}-${Math.random().toString(36).slice(2)}`;
}

function getCookie(name: string): string | undefined {
  if (typeof document === 'undefined') return undefined;
  const match = document.cookie.match(new RegExp(`(?:^|; )${name}=([^;]*)`));
  return match ? decodeURIComponent(match[1]) : undefined;
}

type LeadPayload = {
  name: string;
  phone: string;
  age: string;
  interest: string;
};

/**
 * Dispara o evento de Lead nos três canais em paralelo, com o mesmo event_id
 * para o Meta deduplicar Pixel (browser) x Conversions API (servidor).
 * Não bloqueia — o caller deve seguir o fluxo (abrir WhatsApp) sem aguardar.
 */
export function trackLead(payload: LeadPayload): void {
  const eventId = generateEventId();
  const attribution = getAttribution();
  const eventSourceUrl = window.location.href;

  window.fbq?.(
    'track',
    'Lead',
    { content_name: payload.interest },
    { eventID: eventId }
  );

  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({
    event: 'lead_form_submit',
    event_id: eventId,
    interest: payload.interest,
  });

  fetch('/api/capi', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    keepalive: true,
    body: JSON.stringify({
      event_id: eventId,
      event_source_url: eventSourceUrl,
      phone: payload.phone,
      fbp: getCookie('_fbp'),
      fbc: getCookie('_fbc'),
      attribution,
    }),
  }).catch(() => {
    // Falha no envio server-side não deve travar o usuário — o WhatsApp já abriu.
  });
}
