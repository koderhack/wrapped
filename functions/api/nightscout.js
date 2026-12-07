/**
 * Same-origin proxy for Nightscout entries.
 * Avoids browser CORS when Nightscout disallows custom headers like api-secret.
 */

const ALLOWED_PATHS = [
  '/api/v1/entries/sgv.json',
  '/api/v1/entries.json',
];

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type',
};

function json(status, body) {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      ...corsHeaders,
    },
  });
}

function normalizeNightscoutBase(rawUrl) {
  let base = String(rawUrl || '').trim();
  if (!base) throw new Error('Brak adresu Nightscout.');
  if (!/^https?:\/\//i.test(base)) base = `https://${base}`;

  let parsed;
  try {
    parsed = new URL(base);
  } catch {
    throw new Error('Niepoprawny adres URL Nightscout.');
  }

  if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') {
    throw new Error('Dozwolone są tylko adresy http/https.');
  }

  const cleanPath = parsed.pathname
    .replace(/\/admin(\/.*)?$/i, '')
    .replace(/\/api\/v[0-9]+(\/.*)?$/i, '')
    .replace(/\/+$/, '');

  return `${parsed.origin}${cleanPath}`.replace(/\/+$/, '');
}

export async function onRequestOptions() {
  return new Response(null, { status: 204, headers: corsHeaders });
}

export async function onRequestPost(context) {
  try {
    const payload = await context.request.json();
    const secret = String(payload?.secret || '').trim();
    const count = Math.min(Math.max(Number(payload?.count) || 5000, 1), 5000);
    const base = normalizeNightscoutBase(payload?.url);

    const queryVariants = [];
    const withToken = new URLSearchParams({ count: String(count) });
    if (secret) withToken.set('token', secret);
    queryVariants.push(withToken.toString());
    if (secret) queryVariants.push(`count=${count}`);

    const headerVariants = [{ Accept: 'application/json' }];
    if (secret) {
      headerVariants.push({
        Accept: 'application/json',
        Authorization: secret,
      });
      headerVariants.push({
        Accept: 'application/json',
        'api-secret': secret,
      });
    }

    const endpoints = [];
    for (const qs of queryVariants) {
      for (const path of ALLOWED_PATHS) {
        endpoints.push(`${base}${path}?${qs}`);
      }
    }

    let lastStatus = 0;
    let lastBody = '';

    for (const endpoint of endpoints) {
      for (const headers of headerVariants) {
        const upstream = await fetch(endpoint, {
          method: 'GET',
          headers,
          redirect: 'follow',
        });
        lastStatus = upstream.status;
        if (!upstream.ok) {
          lastBody = await upstream.text();
          continue;
        }
        const data = await upstream.json();
        return json(200, { ok: true, data });
      }
    }

    return json(lastStatus || 502, {
      ok: false,
      error:
        lastStatus === 401 || lastStatus === 403
          ? `Nightscout odrzucił dostęp (HTTP ${lastStatus}). Sprawdź token / API Secret.`
          : lastStatus === 404
            ? `Nie znaleziono API Nightscout pod ${base}.`
            : `Nie udało się pobrać odczytów z Nightscout (HTTP ${lastStatus || 'brak'}).`,
      detail: lastBody ? String(lastBody).slice(0, 300) : undefined,
    });
  } catch (err) {
    return json(400, {
      ok: false,
      error: err?.message || 'Błąd proxy Nightscout.',
    });
  }
}
