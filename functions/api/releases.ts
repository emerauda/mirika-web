import { fetchMirror, isFeedNewer, readFeed, type Feed } from '../../src/releases.ts';

// 一覧と正式版をまとめて5分間共有する。取得が止まっても正常時の控えは1週間残す。
const CACHE = 'https://mirika.dev/api/releases?v=4';
const RAW_FEED = 'https://raw.githubusercontent.com/emerauda/mirika-releases/main/releases.json';
const WEEK = 7 * 24 * 60 * 60;
const GITHUB_TIMEOUT_MS = 3_500;
const RAW_TIMEOUT_MS = 2_500;

type Source = 'github' | 'raw' | 'cache' | 'stale';

async function github(url: string, token?: string): Promise<Response> {
  const headers: Record<string, string> = {
    Accept: 'application/vnd.github+json',
    'User-Agent': 'mirika.dev-site',
  };
  if (token) headers.Authorization = `Bearer ${token}`;
  const get = () => fetch(url, {
    headers,
    signal: AbortSignal.timeout(GITHUB_TIMEOUT_MS),
  });
  const res = await get().catch(() => null);
  if (res && res.status < 500) return res; // 403/429 のときは再試行しない
  await new Promise((resolve) => setTimeout(resolve, 400));
  return get();
}

async function fetchRawFeed(): Promise<Feed> {
  const res = await fetch(RAW_FEED, {
    headers: { Accept: 'application/json', 'User-Agent': 'mirika.dev-site' },
    signal: AbortSignal.timeout(RAW_TIMEOUT_MS),
  });
  if (!res.ok) throw new Error('Raw feed unavailable');
  return readFeed(await res.json());
}

function reply(body: string, source: Source) {
  const stale = source === 'stale';
  return new Response(body, {
    headers: {
      'content-type': 'application/json; charset=utf-8',
      'x-content-type-options': 'nosniff',
      'x-frame-options': 'DENY',
      'referrer-policy': 'strict-origin-when-cross-origin',
      'permissions-policy': 'camera=(), microphone=(), geolocation=(), payment=()',
      'strict-transport-security': 'max-age=31536000; includeSubDomains',
      'content-security-policy': "default-src 'none'; frame-ancestors 'none'",
      'cache-control': stale ? 'public, max-age=60, s-maxage=60' : 'public, max-age=60, s-maxage=300',
      'x-mirika-source': source,
      ...(stale ? { 'x-mirika-stale': '1' } : {}),
    },
  });
}

async function readBackupFeed(cache: Cache, backup: Request): Promise<{ body: string; feed: Feed } | null> {
  const stale = await cache.match(backup);
  if (!stale) return null;
  const body = await stale.text();
  try {
    return { body, feed: readFeed(JSON.parse(body)) };
  } catch {
    return null;
  }
}

export const onRequestGet = async (context: {
  request: Request;
  env?: { GITHUB_TOKEN?: string };
  waitUntil: (p: Promise<unknown>) => void;
}): Promise<Response> => {
  const cache = (caches as unknown as { default: Cache }).default;
  const key = new Request(CACHE);
  const backup = new Request(CACHE + '&stale=1');
  const hit = await cache.match(key);
  if (hit) {
    const isStale = hit.headers.get('x-mirika-stale') === '1';
    return reply(await hit.text(), isStale ? 'stale' : 'cache');
  }

  let githubFeed: Feed | null = null;
  try {
    githubFeed = await fetchMirror((url) => github(url, context.env?.GITHUB_TOKEN));
  } catch {
    githubFeed = null;
  }

  if (githubFeed) {
    const body = JSON.stringify(githubFeed);
    const response = reply(body, 'github');
    context.waitUntil(cache.put(key, response.clone()));
    context.waitUntil(cache.put(backup, new Response(body, {
      headers: { 'cache-control': 'public, s-maxage=' + WEEK },
    })));
    return response;
  }

  let rawFeed: Feed | null = null;
  try {
    rawFeed = await fetchRawFeed();
  } catch {
    rawFeed = null;
  }

  const saved = await readBackupFeed(cache, backup);
  if (rawFeed) {
    // raw が正常時の控えより古い場合は巻き戻りを防ぎ、backup は上書きしない
    if (saved && isFeedNewer(saved.feed, rawFeed)) {
      const response = reply(saved.body, 'stale');
      context.waitUntil(cache.put(key, response.clone()));
      return response;
    }
    const body = JSON.stringify(rawFeed);
    const response = reply(body, 'raw');
    context.waitUntil(cache.put(key, response.clone()));
    return response;
  }

  if (saved) {
    const response = reply(saved.body, 'stale');
    // 障害時も 60 秒だけ key に控え、上流への連打を防ぐ(backup は上書きしない)
    context.waitUntil(cache.put(key, response.clone()));
    return response;
  }

  return Response.json(
    { error: 'upstream' },
    {
      status: 502,
      headers: {
        'cache-control': 'no-store',
        'x-content-type-options': 'nosniff',
        'x-frame-options': 'DENY',
        'referrer-policy': 'strict-origin-when-cross-origin',
        'permissions-policy': 'camera=(), microphone=(), geolocation=(), payment=()',
        'strict-transport-security': 'max-age=31536000; includeSubDomains',
        'content-security-policy': "default-src 'none'; frame-ancestors 'none'",
      },
    },
  );
};

export const onRequestHead = async (context: {
  request: Request;
  env?: { GITHUB_TOKEN?: string };
  waitUntil: (p: Promise<unknown>) => void;
}): Promise<Response> => {
  const res = await onRequestGet(context);
  return new Response(null, { status: res.status, headers: res.headers });
};
