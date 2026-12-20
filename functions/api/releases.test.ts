import assert from 'node:assert/strict';
import { test, type TestContext } from 'node:test';
import { assetIn, fetchMirror, readCatalog, RELEASES } from '../../src/releases.ts';
import { cachedDownloads, refreshDownloads } from '../../src/downloads.ts';
import { onRequestGet, onRequestHead } from './releases.ts';

function release(v: string, docs = false) {
  const tag_name = 'v' + v;
  const names = [
    'Mirika-Setup-' + v + '-cuda.exe', 'Mirika-Setup-' + v + '.exe',
    'Mirika-' + v + '-mac-arm64.dmg', 'Mirika-' + v + '-linux-x86_64.AppImage',
    'mirika-obs-overlays.zip', 'mirika-chrome-extension.zip', 'mirika-sdk.zip',
  ];
  if (docs) names.push('mirika-docs-ja.zip');
  return {
    tag_name, draft: false, prerelease: v.includes('-'),
    assets: names.map((name) => ({ name, browser_download_url: RELEASES + '/download/' + tag_name + '/' + name })),
  };
}
const stable = release('0.6.8');
const preview = release('0.6.9-beta.11', true);
const feed = { latest: stable, list: [preview, stable] };
const selected = { latest: stable, preview };
const onlyPreviews = Array.from({ length: 30 }, (_, i) => release('0.7.0-beta.' + (i + 1)));

test('一覧の順に依存せず正式版と最新の先行版を1回で選ぶ', async () => {
  const calls: string[] = [];
  const result = await fetchMirror(async (url) => {
    calls.push(url);
    return Response.json([release('0.6.9-beta.9'), preview, release('0.6.9-beta.10'),
      { ...release('0.7.0'), draft: true }, release('0.6.7'), stable]);
  });
  assert.equal(calls.length, 1);
  assert.match(calls[0], /per_page=30$/);
  assert.equal(result.list.length, 5);
  assert.deepEqual(readCatalog(result), selected);
});

test('30件が先行版でも正式版を補い、404 のときだけ先行版のみとする', async () => {
  for (const missing of [false, true]) {
    const calls: string[] = [];
    const result = await fetchMirror(async (url) => {
      calls.push(url);
      if (!url.endsWith('/latest')) return Response.json(onlyPreviews);
      return missing ? new Response(null, { status: 404 }) : Response.json(stable);
    });
    assert.equal(calls.length, 2);
    assert.deepEqual(result.latest, missing ? null : stable);
    assert.equal(result.list[0].tag_name, 'v0.7.0-beta.30');
  }
});

test('正式化した系列は隠し、数値・rc・beta の順序を比較する', () => {
  assert.deepEqual(readCatalog({ latest: stable, list: [release('0.6.8-rc.9'), release('0.6.7-beta.30')] }).preview, null);
  const list = [release('0.6.8-rc.9'), release('0.10.0-beta.10'), preview, release('0.10.0-rc.1')];
  assert.equal(readCatalog({ latest: stable, list }).preview?.tag_name, 'v0.10.0-rc.1');
});

test('別の版の添付、未完了ファイル、似た名前は表示しない', () => {
  const extra = (name: string) => ({ name, browser_download_url: RELEASES + '/download/' + stable.tag_name + '/' + name });
  const assets = [...stable.assets, extra('other.exe'), extra('mirika-sdk-old.zip'),
    { ...extra('mirika-docs-ja.zip'), state: 'starter' }, { ...extra('mirika-docs-ja.zip'), size: 0 },
    ...preview.assets, { name: 'mirika-docs-ja.zip', browser_download_url: 'https://example.test/docs.zip' }, null];
  const result = readCatalog({ latest: { ...stable, assets }, list: [preview] });
  assert.deepEqual(result, selected);
  assert.equal(assetIn(result.latest, 'win')?.name, 'Mirika-Setup-0.6.8.exe');
  assert.equal(assetIn(result.latest, 'cuda')?.name, 'Mirika-Setup-0.6.8-cuda.exe');
  assert.equal(assetIn(result.latest, 'docs'), undefined);
  assert.equal(assetIn(result.preview, 'docs')?.name, 'mirika-docs-ja.zip');
});

test('壊れた一覧、下書き、正式版と誤記された先行版、添付なしを正常扱いしない', () => {
  for (const raw of [null, {}, { latest: stable, list: [null] }, { latest: null, list: [] },
    { latest: preview, list: [] }, { latest: { ...preview, prerelease: false }, list: [] },
    { latest: { ...stable, draft: true }, list: [] }, { latest: { ...stable, assets: [] }, list: [preview] }]) {
    assert.throws(() => readCatalog(raw));
  }
});

test('添付が揃っていない先行版は無視し、正式版カタログを 502 で落とさない', () => {
  const incompleteBeta = { ...release('0.6.9-beta.99'), assets: [] };
  const result = readCatalog({ latest: stable, list: [incompleteBeta, preview, stable] });
  assert.deepEqual(result, selected);
});

// Cache API と localStorage はそれぞれのテストだけで差し替える。外部通信は行わない。
function substitute(t: TestContext, name: string, value: unknown) {
  const old = Object.getOwnPropertyDescriptor(globalThis, name);
  Object.defineProperty(globalThis, name, { configurable: true, value });
  t.after(() => {
    if (old) Object.defineProperty(globalThis, name, old);
    else Reflect.deleteProperty(globalThis, name);
  });
}

function proxy(t: TestContext) {
  const entries = new Map<string, Response>();
  const queue: Response[] = [];
  let writes = 0;
  let reads = 0;
  substitute(t, 'caches', { default: {
    match: async (key: Request) => entries.get(key.url)?.clone(),
    put: async (key: Request, res: Response) => { writes++; entries.set(key.url, res); },
  } });
  substitute(t, 'fetch', async () => {
    reads++;
    return queue.shift() ?? new Response(null, { status: 403 });
  });
  return {
    expire() { for (const key of entries.keys()) if (!key.includes('stale')) entries.delete(key); },
    stats() { return [reads, writes]; },
    async request(...responses: Response[]) {
      queue.push(...responses);
      const tasks: Promise<unknown>[] = [];
      const result = await onRequestGet({
        request: new Request('https://mirika.dev/api/releases'),
        waitUntil: (p) => { tasks.push(p); },
      });
      await Promise.all(tasks);
      assert.equal(queue.length, 0);
      return result;
    },
    async head(...responses: Response[]) {
      queue.push(...responses);
      const tasks: Promise<unknown>[] = [];
      const result = await onRequestHead({
        request: new Request('https://mirika.dev/api/releases', { method: 'HEAD' }),
        waitUntil: (p) => { tasks.push(p); },
      });
      await Promise.all(tasks);
      assert.equal(queue.length, 0);
      return result;
    },
  };
}

test('正常応答を共有し、一時障害で控えを上書きせず、復旧した正式版に更新する', async (t) => {
  const edge = proxy(t);
  const ok = await edge.request(Response.json([stable, preview]));
  assert.equal(ok.headers.get('x-mirika-source'), 'github');
  assert.deepEqual(await ok.json(), feed);
  assert.equal((await edge.request()).headers.get('x-mirika-source'), 'cache');
  assert.deepEqual(edge.stats(), [1, 2]);
  for (const responses of [
    [new Response(null, { status: 403 }), new Response(null, { status: 404 })],
    [new Response('<html>'), new Response(null, { status: 404 })],
    [Response.json({}), new Response(null, { status: 404 })],
    [Response.json([{ ...stable, assets: [] }]), new Response(null, { status: 404 })],
    [Response.json(onlyPreviews), new Response(null, { status: 429 }), new Response(null, { status: 404 })],
    [Response.json(onlyPreviews), Response.json(preview), new Response(null, { status: 404 })],
  ]) {
    edge.expire();
    const stale = await edge.request(...responses);
    assert.equal(stale.headers.get('x-mirika-stale'), '1');
    assert.deepEqual(await stale.json(), feed);
    // 障害時も 60 秒控えが key に入り、次のアクセスで上流を連打しない
    const cachedStale = await edge.request();
    assert.equal(cachedStale.headers.get('x-mirika-source'), 'stale');
    assert.equal(cachedStale.headers.get('x-mirika-stale'), '1');
  }
  // 1 (ok) + 4*2 + 2*3 = 15 reads; 2 (ok writes) + 6*1 (key stale cache, backup unchanged) = 8 writes
  assert.deepEqual(edge.stats(), [15, 8]);
  edge.expire();
  const next = release('0.6.9');
  assert.deepEqual(readCatalog(await (await edge.request(Response.json([preview, next]))).json()), { latest: next, preview: null });
  assert.deepEqual(edge.stats(), [16, 10]);
});

test('GitHub API 制限時は raw releases.json へフォールバックし、改ざん・古いフィードは拒否して backup を守る', async (t) => {
  const edge = proxy(t);
  // 初回で raw から取得できること（backup は未保存のまま）
  const fromRaw = await edge.request(new Response(null, { status: 403 }), Response.json(feed));
  assert.equal(fromRaw.status, 200);
  assert.equal(fromRaw.headers.get('x-mirika-source'), 'raw');
  assert.deepEqual(await fromRaw.json(), feed);
  assert.equal((await edge.request()).headers.get('x-mirika-source'), 'cache');

  // 正常な GitHub API 応答で backup を作成する
  edge.expire();
  const fromGh = await edge.request(Response.json([stable, preview]));
  assert.equal(fromGh.headers.get('x-mirika-source'), 'github');

  // 改ざんされた raw フィード（外部 URL / 空の安定版添付）は拒否し stale へ落とす
  edge.expire();
  const evil = {
    latest: {
      ...stable,
      assets: [{ name: 'Mirika-Setup-0.6.8.exe', browser_download_url: 'https://evil.example/a.exe' }],
    },
    list: [preview],
  };
  const rejected = await edge.request(new Response(null, { status: 429 }), Response.json(evil));
  assert.equal(rejected.headers.get('x-mirika-source'), 'stale');
  assert.deepEqual(await rejected.json(), feed);

  // 古い raw フィードは新しい backup を巻き戻さず、backup も上書きしない
  edge.expire();
  const older = release('0.6.9-beta.10', true);
  const olderFeed = { latest: stable, list: [older, stable] };
  const kept = await edge.request(new Response(null, { status: 429 }), Response.json(olderFeed));
  assert.equal(kept.headers.get('x-mirika-source'), 'stale');
  assert.deepEqual(await kept.json(), feed);
});

test('HEAD /api/releases は JSON ヘッダとセキュリティヘッダを伴う空ボディ 200 を返す', async (t) => {
  const edge = proxy(t);
  const res = await edge.head(Response.json([stable, preview]));
  assert.equal(res.status, 200);
  assert.equal(res.headers.get('content-type'), 'application/json; charset=utf-8');
  assert.equal(res.headers.get('x-content-type-options'), 'nosniff');
  assert.equal(res.headers.get('x-frame-options'), 'DENY');
  assert.equal(res.headers.get('referrer-policy'), 'strict-origin-when-cross-origin');
  assert.equal(
    res.headers.get('permissions-policy'),
    'camera=(), microphone=(), geolocation=(), payment=()',
  );
  assert.equal(
    res.headers.get('strict-transport-security'),
    'max-age=31536000; includeSubDomains',
  );
  assert.equal(
    res.headers.get('content-security-policy'),
    "default-src 'none'; frame-ancestors 'none'",
  );
  assert.equal(await res.text(), '');
});

test('控えなしの制限時は再試行やキャッシュをせずブラウザへ通知', async (t) => {
  const edge = proxy(t);
  const unavailable = await edge.request(new Response(null, { status: 429 }), new Response(null, { status: 404 }));
  assert.equal(unavailable.status, 502);
  assert.equal(unavailable.headers.get('cache-control'), 'no-store');
  assert.equal(unavailable.headers.get('x-content-type-options'), 'nosniff');
  assert.equal(unavailable.headers.get('x-frame-options'), 'DENY');
  assert.equal(unavailable.headers.get('referrer-policy'), 'strict-origin-when-cross-origin');
  assert.equal(
    unavailable.headers.get('permissions-policy'),
    'camera=(), microphone=(), geolocation=(), payment=()',
  );
  assert.equal(
    unavailable.headers.get('strict-transport-security'),
    'max-age=31536000; includeSubDomains',
  );
  assert.equal(
    unavailable.headers.get('content-security-policy'),
    "default-src 'none'; frame-ancestors 'none'",
  );
  assert.deepEqual(edge.stats(), [2, 0]);
});

test('先行版のみの正常応答もキャッシュし、5xx は一度だけ再試行', async (t) => {
  const edge = proxy(t);
  const fresh = await edge.request(new Response(null, { status: 503 }), Response.json([preview]), new Response(null, { status: 404 }));
  assert.deepEqual(await fresh.json(), { latest: null, list: [preview] });
  assert.equal((await edge.request()).headers.get('x-mirika-source'), 'cache');
  assert.deepEqual(edge.stats(), [3, 2]);
});

test('ブラウザは古い控えを7日で破棄し、破損や未来の時刻も無視する', (t) => {
  const at = Date.now();
  let value = JSON.stringify({ ...feed, at });
  substitute(t, 'localStorage', { getItem: () => value });
  assert.deepEqual(cachedDownloads(at), { catalog: selected, stale: false });
  assert.equal(cachedDownloads(at + 300_000)?.stale, true);
  assert.equal(cachedDownloads(at + 7 * 86400_000), null);
  assert.equal(cachedDownloads(at - 1), null);
  value = '{';
  assert.equal(cachedDownloads(), null);
  value = JSON.stringify({ ...feed, at, latest: preview });
  assert.equal(cachedDownloads(), null);
});

test('ブラウザは予備応答を保存し直さず、プロキシ障害時は同じ規則で直接取得する', async (t) => {
  let saved = '';
  substitute(t, 'localStorage', { setItem: (_key: string, v: string) => { saved = v; }, getItem: () => saved });
  const queue = [
    Response.json(feed, { headers: { 'x-mirika-stale': '1' } }),
    new Response('<html>'), Response.json([preview]), Response.json(stable),
    Response.json({}), new Response(null, { status: 429 }),
  ];
  substitute(t, 'fetch', async () => queue.shift());
  assert.deepEqual(await refreshDownloads(), { catalog: selected, stale: true });
  assert.equal(saved, '');
  assert.deepEqual(await refreshDownloads(), { catalog: selected, stale: false });
  const good = saved;
  assert.deepEqual(cachedDownloads(), { catalog: selected, stale: false });
  await assert.rejects(refreshDownloads);
  assert.equal(saved, good);
  assert.equal(queue.length, 0);
});

test('初回訪問でプロキシと一覧が停止しても正式版だけは表示できる', async (t) => {
  const unavailable = () => new Response(null, { status: 503 });
  const queue = [unavailable(), unavailable(), Response.json(stable)];
  substitute(t, 'fetch', async () => queue.shift());
  substitute(t, 'localStorage', { getItem: () => null, setItem: () => { throw new Error('disabled'); } });
  assert.deepEqual(await refreshDownloads(), { catalog: { latest: stable, preview: null }, stale: false });
  assert.equal(queue.length, 0);
});
