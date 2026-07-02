import { createHash } from 'node:crypto';

const GRAPH_API_VERSION = process.env.META_GRAPH_API_VERSION || 'v21.0';

function sha256(value: string): string {
  return createHash('sha256').update(value.trim().toLowerCase()).digest('hex');
}

/** Normaliza telefone BR pro formato E.164 sem "+" (ex.: 5553999999999) antes do hash. */
function normalizePhone(raw: string): string | null {
  const digits = raw.replace(/\D/g, '');
  if (!digits) return null;
  if (digits.length === 10 || digits.length === 11) return `55${digits}`;
  return digits;
}

export default async function handler(req: any, res: any) {
  if (req.method !== 'POST') {
    res.status(405).json({ error: 'method_not_allowed' });
    return;
  }

  const accessToken = process.env.META_CAPI_ACCESS_TOKEN;
  const pixelId = process.env.META_PIXEL_ID;
  if (!accessToken || !pixelId) {
    console.error('[capi] Missing META_CAPI_ACCESS_TOKEN or META_PIXEL_ID env vars');
    res.status(500).json({ error: 'server_not_configured' });
    return;
  }

  const body = typeof req.body === 'string' ? JSON.parse(req.body || '{}') : req.body || {};
  const {
    event_name = 'Lead',
    event_id,
    event_source_url,
    phone,
    fbp,
    fbc,
    test_event_code,
  } = body;

  if (!event_id || !event_source_url) {
    res.status(400).json({ error: 'missing_required_fields' });
    return;
  }

  const forwardedFor = (req.headers['x-forwarded-for'] || '') as string;
  const clientIp = forwardedFor.split(',')[0]?.trim() || req.socket?.remoteAddress;
  const userAgent = req.headers['user-agent'];

  const userData: Record<string, unknown> = {
    client_ip_address: clientIp,
    client_user_agent: userAgent,
  };

  const normalizedPhone = typeof phone === 'string' ? normalizePhone(phone) : null;
  if (normalizedPhone) {
    userData.ph = [sha256(normalizedPhone)];
  }
  if (fbp) userData.fbp = fbp;
  if (fbc) userData.fbc = fbc;

  const payload: Record<string, unknown> = {
    data: [
      {
        event_name,
        event_time: Math.floor(Date.now() / 1000),
        event_id,
        event_source_url,
        action_source: 'website',
        user_data: userData,
      },
    ],
  };
  if (test_event_code) {
    payload.test_event_code = test_event_code;
  }

  try {
    const metaResponse = await fetch(
      `https://graph.facebook.com/${GRAPH_API_VERSION}/${pixelId}/events?access_token=${accessToken}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      }
    );
    const result = await metaResponse.json();
    if (!metaResponse.ok) {
      console.error('[capi] Meta API error', result);
      res.status(502).json({ error: 'meta_api_error' });
      return;
    }
    res.status(200).json({ ok: true, events_received: result.events_received ?? null });
  } catch (err) {
    console.error('[capi] request failed', err);
    res.status(500).json({ error: 'internal_error' });
  }
}
