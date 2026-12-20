// Pages とブラウザが同じ条件で公式ミラーの添付を選ぶ。
export const RELEASES = 'https://github.com/emerauda/mirika-releases/releases';
const API = 'https://api.github.com/repos/emerauda/mirika-releases/releases';
const TAG = /^v(\d+)\.(\d+)\.(\d+)(?:-(alpha|beta|rc)\.(\d+))?$/;

type Asset = { name: string; browser_download_url: string };
export type Release = { tag_name: string; prerelease: boolean; draft: false; assets: Asset[] };
export type Feed = { latest: Release | null; list: Release[] };
export type Catalog = { latest: Release | null; preview: Release | null };

// 公開順は版順とは限らない。実際に beta.9, beta.11, beta.10 の順で返った。
function version(tag: string) {
  const m = TAG.exec(tag);
  if (!m) return null;
  const parts = [Number(m[1]), Number(m[2]), Number(m[3]),
    ['alpha', 'beta', 'rc', undefined].indexOf(m[4]), Number(m[5] ?? 0)];
  return parts.every(Number.isSafeInteger) ? parts : null;
}

function compare(a: number[], b: number[]) {
  for (let i = 0; i < a.length; i++) if (a[i] !== b[i]) return a[i] - b[i];
  return 0;
}

function record(value: unknown): value is Record<string, unknown> {
  return value !== null && typeof value === 'object';
}

const extras = {
  extension: 'mirika-chrome-extension.zip',
  overlays: 'mirika-obs-overlays.zip',
  sdk: 'mirika-sdk.zip',
  docs: 'mirika-docs-ja.zip',
};

function filenames(tag: string) {
  const v = tag.slice(1);
  return {
    win: 'Mirika-Setup-' + v + '.exe',
    cuda: 'Mirika-Setup-' + v + '-cuda.exe',
    linux: 'Mirika-' + v + '-linux-x86_64.AppImage',
    mac: 'Mirika-' + v + '-mac-arm64.dmg',
    ...extras,
  };
}

type FileKey = keyof ReturnType<typeof filenames>;

export function assetIn(release: Release | null, key: FileKey) {
  if (!release) return undefined;
  const name = filenames(release.tag_name)[key];
  return release.assets.find((a) => a.name === name);
}

// API・直接取得・ブラウザの控えのどの経路でも、版と添付名が一致する公開済みのものだけを使う。
function readRelease(raw: unknown): Release | null {
  if (!record(raw) || raw.draft !== false || typeof raw.tag_name !== 'string') return null;
  const tag = raw.tag_name;
  const parts = version(tag);
  if (!parts || raw.prerelease !== (parts[3] !== 3)) return null;
  const names = new Set(Object.values(filenames(tag)));
  const assets: Asset[] = [];
  for (const item of Array.isArray(raw.assets) ? raw.assets : []) {
    if (!record(item) || typeof item.name !== 'string' || !names.has(item.name)) continue;
    if (item.state !== undefined && item.state !== 'uploaded') continue;
    if (item.size !== undefined && !(typeof item.size === 'number' && item.size > 0)) continue;
    const url = RELEASES + '/download/' + tag + '/' + item.name;
    if (item.browser_download_url === url) assets.push({ name: item.name, browser_download_url: url });
  }
  return { tag_name: tag, prerelease: raw.prerelease, draft: false, assets };
}

function readList(raw: unknown): Release[] {
  if (!Array.isArray(raw)) throw new Error('Invalid release list');
  return raw.map(readRelease).filter((r): r is Release => r !== null)
    .sort((a, b) => compare(version(b.tag_name)!, version(a.tag_name)!));
}

function hasDesktopAssets(r: Release): boolean {
  return Boolean(assetIn(r, 'win') || assetIn(r, 'cuda') || assetIn(r, 'linux'));
}

// 先行版は正式版より新しい系列かつデスクトップ添付が揃ったものだけ。配布準備中のプレリリースで正式版を落とさない。
function catalog(latest: Release | null, list: Release[]): Catalog {
  if (latest && !hasDesktopAssets(latest)) throw new Error('Missing desktop assets');
  const preview = list.find((r) => r.prerelease && hasDesktopAssets(r));
  const beta = preview && (!latest || compare(version(preview.tag_name)!, version(latest.tag_name)!) > 0)
    ? preview : null;
  if (!latest && !beta) throw new Error('No published release');
  return { latest, preview: beta };
}

export function readFeed(raw: unknown): Feed {
  if (!record(raw) || !Array.isArray(raw.list)) throw new Error('Invalid release response');
  const latest = readRelease(raw.latest);
  if (raw.latest !== null && (!latest || latest.prerelease)) throw new Error('Invalid stable release');
  const list = readList(raw.list);
  if (raw.list.length && !list.length) throw new Error('Invalid release list');
  const resolved = latest ?? list.find((r) => !r.prerelease) ?? null;
  catalog(resolved, list);
  return { latest: resolved, list };
}

export function isFeedNewer(candidate: Feed, baseline: Feed): boolean {
  const rank = (f: Feed): [number[], number[]] => {
    const c = catalog(f.latest, f.list);
    const stable = c.latest ? version(c.latest.tag_name) ?? [] : [];
    const preview = c.preview ? version(c.preview.tag_name) ?? [] : [];
    return [stable, preview];
  };
  const [cs, cp] = rank(candidate);
  const [bs, bp] = rank(baseline);
  const sCmp = compare(cs.length ? cs : [0], bs.length ? bs : [0]);
  if (sCmp !== 0) return sCmp > 0;
  return compare(cp.length ? cp : [0], bp.length ? bp : [0]) > 0;
}

export function readCatalog(raw: unknown): Catalog {
  const feed = readFeed(raw);
  return catalog(feed.latest, feed.list);
}

async function fetchStable(request: (url: string) => Promise<Response>): Promise<Release | null> {
  const response = await request(API + '/latest');
  if (response.status === 404) return null;
  const stable = response.ok ? readRelease(await response.json()) : null;
  if (!stable || stable.prerelease) throw new Error('Stable release unavailable');
  return stable;
}

// 通常は一覧の1往復。先行版が続き正式版が30件から押し出されたときだけ補う。
export async function fetchMirror(
  request: (url: string) => Promise<Response>,
  { allowStableOnly = false } = {},
): Promise<Feed> {
  const response = await request(API + '?per_page=30').catch(() => null);
  if (!response?.ok) {
    // 控えのないブラウザでも一覧の一時障害時に正式版を表示できるようにする。
    if (allowStableOnly && (!response || response.status >= 500)) {
      const latest = await fetchStable(request);
      catalog(latest, []);
      return { latest, list: [] };
    }
    throw new Error('Release list unavailable');
  }
  const list = readList(await response.json());
  const latest = list.find((r) => !r.prerelease) ?? await fetchStable(request);
  // 表示候補の添付を検査してから、従来どおり一覧も返す。
  catalog(latest, list);
  return { latest, list };
}
