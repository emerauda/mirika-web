import { fetchMirror, readCatalog, type Catalog } from './releases.ts';

const KEY = 'mirika.releases.v3';
const FRESH = 5 * 60_000;
const MAX_AGE = 7 * 24 * 60 * 60_000;

export type Downloads = { catalog: Catalog; stale: boolean };

export function cachedDownloads(now = Date.now()): Downloads | null {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return null;
    const saved = JSON.parse(raw);
    const age = now - saved.at;
    if (!Number.isSafeInteger(saved.at) || age < 0 || age >= MAX_AGE) return null;
    return { catalog: readCatalog(saved), stale: age >= FRESH };
  } catch {
    return null;
  }
}

export async function refreshDownloads(): Promise<Downloads> {
  let catalog: Catalog;
  try {
    const response = await fetch('/api/releases', { signal: AbortSignal.timeout(12_000) });
    if (!response.ok) throw new Error('Proxy unavailable');
    catalog = readCatalog(await response.json());
    // 予備のデータを新しい取得として保存し直すと、期限が訪問のたびに延びてしまう。
    if (response.headers.get('x-mirika-stale') === '1') return { catalog, stale: true };
  } catch {
    // 開発サーバーの HTML 応答や Pages 停止時も、同じルールで直接取得する。
    catalog = readCatalog(await fetchMirror((url) => fetch(url, {
      signal: AbortSignal.timeout(5000),
      headers: { Accept: 'application/vnd.github+json' },
    }), { allowStableOnly: !cachedDownloads() }));
  }
  try {
    localStorage.setItem(KEY, JSON.stringify({
      at: Date.now(), latest: catalog.latest, list: catalog.preview ? [catalog.preview] : [],
    }));
  } catch {
    // ストレージが無効なときも今回取得した一覧を表示する。
  }
  return { catalog, stale: false };
}
