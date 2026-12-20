import { fetchMirror } from '../../src/releases.ts';

// 一覧と正式版をまとめて5分間共有する。取得が止まっても正常時の控えは1週間残す。
const CACHE = 'https://mirika.dev/api/releases?v=3';
const WEEK = 7 * 24 * 60 * 60;

async function github(url: string): Promise<Response> {
  const get = () => fetch(url, {
    headers: { Accept: 'application/vnd.github+json', 'User-Agent': 'mirika.dev-site' },
    signal: AbortSignal.timeout(5000),
  });
  const res = await get().catch(() => null);
  if (res && res.status < 500) return res; // 403/429 のときは再試行しない
  await new Promise((resolve) => setTimeout(resolve, 400));
  return get();
}

function reply(body: string, source: 'github' | 'cache' | 'stale') {
  const stale = source === 'stale';
  return new Response(body, {
    headers: {
      'content-type': 'application/json; charset=utf-8',
      'x-content-type-options': 'nosniff',
      'cache-control': stale ? 'public, max-age=60, s-maxage=120' : 'public, max-age=60, s-maxage=300',
      'x-mirika-source': source,
      ...(stale ? { 'x-mirika-stale': '1' } : {}),
    },
  });
}

export const onRequestGet = async (context: {
  request: Request;
  waitUntil: (p: Promise<unknown>) => void;
}): Promise<Response> => {
  const cache = (caches as unknown as { default: Cache }).default;
  const key = new Request(CACHE);
  const backup = new Request(CACHE + '&stale=1');
  const hit = await cache.match(key);
  if (hit) return reply(await hit.text(), 'cache');

  let body: string;
  try {
    body = JSON.stringify(await fetchMirror(github));
  } catch {
    const stale = await cache.match(backup);
    if (stale) return reply(await stale.text(), 'stale');
    return Response.json(
      { error: 'upstream' },
      { status: 502, headers: { 'cache-control': 'no-store', 'x-content-type-options': 'nosniff' } },
    );
  }
  const response = reply(body, 'github');
  context.waitUntil(cache.put(key, response.clone()));
  context.waitUntil(cache.put(backup, new Response(body, {
    headers: { 'cache-control': 'public, s-maxage=' + WEEK },
  })));
  return response;
};
