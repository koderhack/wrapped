/**
 * Same-origin proxy for Nightscout entries.
 * Fetches readings for the requested date window (default: last 365 days),
 * paging month-by-month to avoid Nightscout count caps.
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

const MS_DAY = 24 * 60 * 60 * 1000;
const DEFAULT_DAYS_BACK = 365;
const CHUNK_DAYS = 30;
const PAGE_COUNT = 50000;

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

function entryKey(entry) {
  if (typeof entry?.date === 'number' && entry.date > 0) return `d:${entry.date}`;
  if (entry?.dateString) return `s:${entry.dateString}`;
  if (entry?._id) return `i:${entry._id}`;
  return `r:${entry?.sgv ?? entry?.glucose ?? ''}:${entry?.created_at ?? ''}`;
}

function buildAuthAttempts(secret) {
  const headerVariants = [{ Accept: 'application/json' }];
  if (secret) {
    headerVariants.push({ Accept: 'application/json', Authorization: secret });
    headerVariants.push({ Accept: 'application/json', 'api-secret': secret });
  }
  return headerVariants;
}

function buildQuery(fromMs, toMs, secret) {
  const params = new URLSearchParams();
  params.set('count', String(PAGE_COUNT));
  params.set('find[date][$gte]', String(fromMs));
  params.set('find[date][$lte]', String(toMs));
  if (secret) params.set('token', secret);
  return params.toString();
}

async function fetchChunk(base, fromMs, toMs, secret, headerVariants) {
  const qs = buildQuery(fromMs, toMs, secret);
  const endpoints = ALLOWED_PATHS.map((path) => `${base}${path}?${qs}`);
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
      const arr = Array.isArray(data) ? data : (Array.isArray(data?.entries) ? data.entries : []);
      return { ok: true, arr, status: upstream.status };
    }
  }

  return { ok: false, arr: [], status: lastStatus, body: lastBody };
}

export async function onRequestOptions() {
  return new Response(null, { status: 204, headers: corsHeaders });
}

export async function onRequestPost(context) {
  try {
    const payload = await context.request.json();
    const secret = String(payload?.secret || '').trim();
    const base = normalizeNightscoutBase(payload?.url);
    const daysBack = Math.min(
      Math.max(Number(payload?.daysBack) || DEFAULT_DAYS_BACK, 1),
      400
    );

    const now = Date.now();
    const fromMs = Number.isFinite(Number(payload?.fromMs))
      ? Number(payload.fromMs)
      : now - daysBack * MS_DAY;
    const toMs = Number.isFinite(Number(payload?.toMs))
      ? Number(payload.toMs)
      : now;

    if (!(toMs > fromMs)) {
      throw new Error('Niepoprawny zakres dat Nightscout.');
    }

    const headerVariants = buildAuthAttempts(secret);
    const merged = [];
    const seen = new Set();
    let lastStatus = 0;
    let lastBody = '';
    let anyOk = false;

    // Pobieramy od najnowszych do starszych w oknach ~30 dni.
    let windowEnd = toMs;
    while (windowEnd > fromMs) {
      const windowStart = Math.max(fromMs, windowEnd - CHUNK_DAYS * MS_DAY);
      const chunk = await fetchChunk(base, windowStart, windowEnd, secret, headerVariants);
      lastStatus = chunk.status || lastStatus;
      if (chunk.body) lastBody = chunk.body;

      if (chunk.ok) {
        anyOk = true;
        for (const entry of chunk.arr) {
          const key = entryKey(entry);
          if (seen.has(key)) continue;
          seen.add(key);
          merged.push(entry);
        }
      } else if (!anyOk && (lastStatus === 401 || lastStatus === 403 || lastStatus === 404)) {
        break;
      }

      windowEnd = windowStart - 1;
    }

    if (!anyOk) {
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
    }

    if (!merged.length) {
      return json(404, {
        ok: false,
        error: `Nightscout nie zwrócił odczytów z ostatnich ${daysBack} dni.`,
      });
    }

    return json(200, {
      ok: true,
      data: merged,
      meta: {
        daysBack,
        fromMs,
        toMs,
        count: merged.length,
      },
    });
  } catch (err) {
    return json(400, {
      ok: false,
      error: err?.message || 'Błąd proxy Nightscout.',
    });
  }
}
