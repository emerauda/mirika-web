import { useEffect, useState } from 'react';
import { Download as DownloadIcon, Monitor, Command, HardDrive, Puzzle, Crown, FlaskConical, Clapperboard, Wrench, FileText } from 'lucide-react';
import { Kicker } from './ui';
import { Reveal, MagneticLink } from './primitives';
import { proUrl, t5, useLang, useT } from '../i18n';
import { assetIn, RELEASES, type Release } from '../releases';
import { cachedDownloads, refreshDownloads } from '../downloads';

const PLATFORMS = [
  // Windows は2種類(通常版 / CUDA 同梱版)。主ボタンは通常版に固定し、CUDA 版は別導線で示す
  { key: 'win', label: 'Windows', Icon: Monitor, note: 'installer', comingSoon: false },
  // macOS は署名/公証が済むまで配布を保留(未署名 dmg は Gatekeeper が「壊れています」と表示するため)
  { key: 'mac', label: 'macOS', Icon: Command, note: 'signing', comingSoon: true },
  { key: 'linux', label: 'Linux', Icon: HardDrive, note: 'appimage', comingSoon: false },
] as const;

function detectOS(): 'win' | 'mac' | 'linux' {
  if (typeof navigator === 'undefined') return 'win';
  const s = `${navigator.userAgent} ${navigator.platform}`.toLowerCase();
  if (s.includes('mac')) return 'mac';
  if (s.includes('linux') && !s.includes('android')) return 'linux';
  return 'win';
}

function Extras({ release, preview = false }: { release: Release | null; preview?: boolean }) {
  const T = t5(useT());
  const files = [
    { key: 'extension', Icon: Puzzle, label: T('Chrome 拡張', 'Chrome extension', 'Chrome 扩展', 'Chrome 擴充', 'Chrome 확장') },
    { key: 'overlays', Icon: Clapperboard, label: T('OBS オーバーレイ', 'OBS overlays', 'OBS 叠加层', 'OBS 疊加層', 'OBS 오버레이') },
    { key: 'sdk', Icon: Wrench, label: T('ゴースト SDK', 'Ghost SDK', '幽灵 SDK', '幽靈 SDK', '고스트 SDK') },
    { key: 'docs', Icon: FileText, label: T('日本語資料 (PDF)', 'PDFs in Japanese', '日文资料 (PDF)', '日文資料 (PDF)', '일본어 자료 (PDF)') },
  ] as const;
  return files.map(({ key, Icon, label }) => {
    const file = assetIn(release, key);
    if (!file) return null;
    return (
      <MagneticLink
        key={key}
        href={file.browser_download_url}
        ariaLabel={label + ' ' + release?.tag_name + ' (ZIP)'}
        className={preview
          ? 'inline-flex items-center gap-1.5 rounded-lg border border-cream/15 px-3.5 py-2 font-mono text-xs text-mist hover:text-cream'
          : 'btn-hard inline-flex items-center gap-2 bg-paper text-ink px-5 py-3 font-bold text-sm'}
      >
        <Icon className="w-4 h-4" /> {label}
      </MagneticLink>
    );
  });
}

export function Download() {
  const { lang } = useLang();
  const t = useT();
  const platformNote = (note: string): string => {
    if (note === 'installer')
      return t('.exe インストーラ', '.exe installer', { 'zh-CN': '.exe 安装包', 'zh-TW': '.exe 安裝包', ko: '.exe 설치 프로그램' });
    if (note === 'signing')
      return t('.dmg(署名対応中)', '.dmg (signing in progress)', { 'zh-CN': '.dmg(签名筹备中)', 'zh-TW': '.dmg(簽名籌備中)', ko: '.dmg(서명 준비 중)' });
    return '.AppImage';
  };
  const T = t5(t);
  const [data, setData] = useState(cachedDownloads);
  const [failed, setFailed] = useState(false);
  const os = detectOS();
  const detected = PLATFORMS.find((p) => p.key === os);

  const needsRefresh = !data || data.stale;
  useEffect(() => {
    if (!needsRefresh) return;
    let active = true;
    refreshDownloads().then(
      (result) => { if (active) setData(result); },
      () => { if (active) setFailed(true); },
    );
    return () => { active = false; };
  }, [needsRefresh]);

  const stable = data?.catalog.latest ?? null;
  const beta = data?.catalog.preview ?? null;
  const version = stable?.tag_name ?? '';
  const stableCuda = assetIn(stable, 'cuda');
  const betaCuda = assetIn(beta, 'cuda');

  return (
    <section id="download" className="border-t border-cream/10 bg-black/20 scroll-mt-20">
      <div className="max-w-5xl mx-auto px-6 py-24">
        <Reveal>
          <Kicker index="—" label="Download" />
        </Reveal>
        <Reveal>
          <h2 className="font-mincho font-bold text-3xl md:text-4xl mb-4 text-balance">
            {t('いますぐ、迎え入れる。', 'Take her in, right now.', { 'zh-CN': '现在就把她接回家。', 'zh-TW': '現在就把她接回家。', ko: '지금 바로, 맞이하세요.' })}
          </h2>
        </Reveal>
        <Reveal>
          <p className="text-mist leading-loose mb-10 max-w-xl">
            {t('ローカルファーストのフリーウェア。', 'Local-first freeware.', { 'zh-CN': '本地优先的免费软件。', 'zh-TW': '本地優先的免費軟體。', ko: '로컬 우선 프리웨어.' })}
            {' '}{T('お使いの OS を選んでください。', 'Choose your operating system.', '请选择操作系统。', '請選擇作業系統。', '운영체제를 선택하세요.')}
            {version ? (
              <span className="block mt-2">
                {T('正式版', 'Stable release', '正式版', '正式版', '정식판')}{' '}
                <span className="font-mono text-sakura">{version}</span>
                <span className="ml-3 text-sm">{T('検出した OS', 'Detected OS', '检测到的系统', '偵測到的系統', '감지된 OS')} {detected?.label}</span>
              </span>
            ) : beta ? (
              <a href="#preview" className="block mt-2 text-aqua underline">
                {T('現在は先行版のみ公開しています。', 'Only a preview is available for now.', '目前仅提供预览版。', '目前只提供預覽版。', '현재는 프리뷰 버전만 제공됩니다.')}
              </a>
            ) : null}
            {(data?.stale || failed) && (
              <span className="block mt-2 text-sm" role="status">
                {data ? T('保存済みの配布情報を表示しています。', 'Showing saved release information.', '正在显示已保存的发布信息。', '正在顯示已儲存的發佈資訊。', '저장된 릴리스 정보를 표시하고 있습니다.')
                  : T('配布情報を取得できませんでした。', 'Release information is unavailable.', '无法获取发布信息。', '無法取得發佈資訊。', '릴리스 정보를 가져오지 못했습니다.')}
                {' '}<a href={RELEASES} target="_blank" rel="noopener" className="text-sakura underline">
                  {T('リリース一覧', 'All releases', '版本列表', '版本列表', '릴리스 목록')}
                </a>
              </span>
            )}
          </p>
        </Reveal>

        <div className="grid sm:grid-cols-3 gap-4 mb-8">
          {PLATFORMS.map((pf) => {
            const asset = assetIn(stable, pf.key);
            const showAsset = !pf.comingSoon && (asset || (pf.key === 'win' && stableCuda));
            const primary = pf.key === os && !pf.comingSoon;
            return (
              <Reveal key={pf.key}>
                <div
                  className={`h-full rounded-xl border p-6 flex flex-col items-start gap-3 transition-colors ${
                    primary ? 'border-sakura/40 bg-sakura/5' : 'border-cream/10 bg-night/40'
                  }`}
                >
                  <pf.Icon className={`w-6 h-6 ${primary ? 'text-sakura' : 'text-mist'}`} />
                  <div className="font-mincho font-bold text-lg">{pf.label}</div>
                  <div className="font-mono text-xs text-mist">{platformNote(pf.note)}</div>
                  <div className="mt-auto pt-2">
                    {showAsset ? (
                      <div className="flex flex-col items-start gap-2.5">
                        {asset && <MagneticLink
                          href={asset.browser_download_url}
                          className={`btn-hard inline-flex items-center gap-2 px-5 py-2.5 font-bold text-sm ${
                            primary ? 'bg-sakura text-plum' : 'bg-paper text-ink'
                          }`}
                        >
                          <DownloadIcon className="w-4 h-4" />{' '}
                          {pf.key === 'win' && stableCuda
                            ? t('通常版', 'Standard', { 'zh-CN': '普通版', 'zh-TW': '普通版', ko: '일반판' })
                            : t('ダウンロード', 'Download', { 'zh-CN': '下载', 'zh-TW': '下載', ko: '다운로드' })}
                        </MagneticLink>}
                        {pf.key === 'win' && stableCuda ? (
                          <MagneticLink
                            href={stableCuda.browser_download_url}
                            className="btn-hard inline-flex items-center gap-2 px-5 py-2.5 font-bold text-sm bg-aqua text-plum"
                          >
                            <DownloadIcon className="w-4 h-4" />{' '}
                            {t('CUDA 同梱版(NVIDIA)', 'CUDA edition (NVIDIA)', {
                              'zh-CN': 'CUDA 内置版(NVIDIA)',
                              'zh-TW': 'CUDA 內建版(NVIDIA)',
                              ko: 'CUDA 동봉판(NVIDIA)',
                            })}
                          </MagneticLink>
                        ) : null}
                      </div>
                    ) : (
                      <span className="font-mono text-xs text-mist/70">
                        {pf.comingSoon || data
                          ? T('準備中', 'Coming soon', '准备中', '準備中', '준비 중')
                          : failed ? '—' : T('確認中…', 'Checking…', '正在检查…', '檢查中…', '확인 중…')}
                      </span>
                    )}
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>

        {/* 立つまでの実際の手数。ライセンス入力も必須の外部ツールも無い —— ここがいちばんの近道 */}
        <Reveal className="mb-10">
          <div className="os-window overflow-hidden">
            <div className="grid md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-cream/10">
              {[
                {
                  step: '01',
                  title: t('インストールして起動', 'Install and launch', { 'zh-CN': '安装并启动', 'zh-TW': '安裝並啟動', ko: '설치하고 실행' }),
                  desc: t('それだけで同梱の子が机に立ちます。ライセンス入力はありません(本体は無料です)', 'That alone puts the bundled character on your desk. No license entry — the app is free.', {
                    'zh-CN': '仅此一步,附带的角色就站上了桌面。无需输入许可证(本体免费)。',
                    'zh-TW': '僅此一步,附帶的角色就站上了桌面。無需輸入授權(本體免費)。',
                    ko: '이것만으로 동봉된 아이가 책상에 섭니다. 라이선스 입력은 없습니다(본체 무료).',
                  }),
                },
                {
                  step: '02',
                  title: t('頭脳をつなぐ', 'Connect a brain', { 'zh-CN': '接上头脑', 'zh-TW': '接上頭腦', ko: '두뇌 연결' }),
                  desc: t(
                    '右クリック→「頭脳(LLM)」→「内蔵エンジン」→「頭脳をダウンロード」。この PC に載る大きさを自動で選びます。Ollama / LM Studio があれば検出して繋がります',
                    'Right-click → "Brain (LLM)" → "Built-in engine" → "Download brain". It picks a model sized for this PC. Ollama / LM Studio are detected automatically if running.',
                    {
                      'zh-CN': '右键 →「大脑(LLM)」→「内置引擎」→「下载大脑」。会自动选择适合这台电脑的模型。若在运行 Ollama / LM Studio 也会自动检测并连接。',
                      'zh-TW': '右鍵 →「大腦(LLM)」→「內建引擎」→「下載大腦」。會自動選擇適合這台電腦的模型。若在執行 Ollama / LM Studio 也會自動偵測並連線。',
                      ko: '우클릭 → "두뇌(LLM)" → "내장 엔진" → "두뇌 다운로드". 이 PC에 맞는 크기를 자동으로 고릅니다. Ollama / LM Studio가 있으면 자동 감지해 연결됩니다.',
                    },
                  ),
                },
                {
                  step: '03',
                  title: t('話しかける', 'Say hello', { 'zh-CN': '跟她说话', 'zh-TW': '跟她說話', ko: '말을 걸기' }),
                  desc: t('下の一行に打つだけ。声がほしければ VOICEVOX を入れておくと、起動も終了もこの子が面倒を見ます', 'Just type into the one-line box. Want a voice? Install VOICEVOX and she starts and stops the engine herself.', {
                    'zh-CN': '在下方的一行输入框里打字即可。想要声音?装上 VOICEVOX,引擎的启动和关闭都由她自己照料。',
                    'zh-TW': '在下方的一行輸入框裡打字即可。想要聲音?裝上 VOICEVOX,引擎的啟動和關閉都由她自己照料。',
                    ko: '아래 한 줄 입력창에 치기만 하면 됩니다. 목소리를 원하면 VOICEVOX를 설치해 두세요 — 엔진의 시작과 종료는 그녀가 알아서 합니다.',
                  }),
                },
              ].map((s) => (
                <div key={s.step} className="p-6">
                  <div className="font-mono text-xs text-sakura mb-2">STEP {s.step}</div>
                  <h3 className="font-mincho font-bold text-lg mb-2">{s.title}</h3>
                  <p className="text-sub text-sm leading-relaxed">{s.desc}</p>
                </div>
              ))}
            </div>
            <div className="px-6 py-3 border-t border-cream/10 font-mono text-xs text-mist">
              &gt;{' '}
              {t('設定ゼロで、立つ。細かいことは全部あとから ——', 'Standing with zero setup. Everything else can wait —', {
                'zh-CN': '零设置即可站立。其余的都可以以后再说 ——',
                'zh-TW': '零設定即可站立。其餘的都可以以後再說 ——',
                ko: '설정 제로로, 선다. 나머지는 전부 나중에 —',
              })}{' '}
              <a href="/docs" className="text-sakura hover:underline">
                {t('使い方', 'Docs', { 'zh-CN': '使用指南', 'zh-TW': '使用指南', ko: '사용법' })}
              </a>
            </div>
          </div>
        </Reveal>

        <Reveal className="flex flex-wrap items-center gap-4">
          <Extras release={stable} />
          <MagneticLink
            href={proUrl(lang)}
            target="_blank"
            rel="noopener"
            className="btn-hard inline-flex items-center gap-2 bg-gradient-to-r from-sakura-lite to-iris text-plum px-5 py-3 font-bold text-sm"
          >
            <Crown className="w-4 h-4" />{' '}
            {t('Pro を見る', 'See Pro', { 'zh-CN': '查看 Pro', 'zh-TW': '查看 Pro', ko: 'Pro 보기' })}
          </MagneticLink>
          <span className="font-mono text-xs text-mist">
            {t('個人利用は無償 / 高度な連携は Pro', 'Personal use is free / advanced integrations are Pro', {
              'zh-CN': '个人使用免费 / 高级联动为 Pro',
              'zh-TW': '個人使用免費 / 進階連動為 Pro',
              ko: '개인 사용 무료 / 고급 연동은 Pro',
            })}
          </span>
        </Reveal>

        <Reveal>
          <p className="mt-4 font-mono text-[11px] text-mist leading-relaxed">
            {T(
              'OBS オーバーレイは配信用の背景と机、ゴースト SDK は制作者向けのツールです。各版に付属する ZIP だけを掲載しています。',
              'The OBS overlays include a studio backdrop and desk. The Ghost SDK contains tools for creators. Each release lists its own ZIP files.',
              'OBS 叠加层包含直播用的背景和桌子。幽灵 SDK 为创作者提供工具。每个版本仅列出随附的 ZIP 文件。',
              'OBS 疊加層含有直播用的背景和桌子。幽靈 SDK 為創作者提供工具。各版本僅列出隨附的 ZIP 檔。',
              'OBS 오버레이는 방송용 배경과 책상을 제공합니다. 고스트 SDK는 제작자용 도구입니다. 각 버전에 포함된 ZIP 파일만 표시합니다.',
            )}
            {[stable, beta].some((r) => r && ['v0.6.8', 'v0.6.9-beta.11'].includes(r.tag_name) && assetIn(r, 'sdk')) && (
              <span className="block mt-1">
                {T(
                  '0.6.8 と 0.6.9-beta.11 の SDK には必要なファイルが欠けており、ZIP 単体では梱包コマンドを使えません（0.6.9-beta.13 以降の SDK で ZIP 単体実行に対応済みです）。',
                  'The SDK ZIPs for 0.6.8 and 0.6.9-beta.11 lack a file required by the packaging command (fixed in 0.6.9-beta.13+ so the ZIP runs standalone).',
                  '0.6.8 和 0.6.9-beta.11 的 SDK 压缩包缺少打包命令所需的文件，无法单独运行该命令（已在 0.6.9-beta.13 及之后版本的 SDK 中修复，可独立运行）。',
                  '0.6.8 和 0.6.9-beta.11 的 SDK 壓縮檔缺少打包指令所需的檔案，無法單獨執行該指令（已在 0.6.9-beta.13 及之後版本的 SDK 中修復，可獨立執行）。',
                  '0.6.8과 0.6.9-beta.11의 SDK ZIP에는 필수 파일이 빠져 있어 압축을 풀어도 패키징 명령을 실행할 수 없습니다(0.6.9-beta.13 이상 SDK에서는 단독 실행이 지원됩니다).',
                )}
              </span>
            )}
          </p>
        </Reveal>

        <Reveal>
          <p className="mt-6 font-mono text-[11px] text-mist leading-relaxed">
            <span className="text-cream">{t('署名について', 'About signing', { 'zh-CN': '关于签名', 'zh-TW': '關於簽名', ko: '서명에 대해' })}</span>
            {t(' — 現在のビルドはコード署名なしのため、Windows は初回に SmartScreen が出ます(「詳細情報 → 実行」で起動)。macOS 版は署名・公証対応まで準備中です。', ' — current builds are unsigned, so Windows shows SmartScreen on first run ("More info → Run anyway"). The macOS build waits for signing and notarization.', {
              'zh-CN': ' — 当前构建未签名,Windows 首次运行会出现 SmartScreen(点「更多信息 → 仍要运行」)。macOS 版本待签名与公证完成后提供。',
              'zh-TW': ' — 目前組建未簽名,Windows 首次執行會出現 SmartScreen(點「其他資訊 → 仍要執行」)。macOS 版本待簽名與公證完成後提供。',
              ko: ' — 현재 빌드는 서명이 없어 Windows 첫 실행 시 SmartScreen이 뜹니다("추가 정보 → 실행"). macOS 판은 서명·공증 대응까지 준비 중입니다.',
            })}
          </p>
        </Reveal>

        {beta ? (
          <Reveal>
            <div id="preview" className="mt-10 scroll-mt-24 rounded-xl border border-cream/10 bg-night/40 p-5">
              <div className="flex flex-wrap items-center gap-2 mb-3">
                <FlaskConical className="w-4 h-4 text-aqua" />
                <span className="font-mono text-xs font-bold text-aqua tracking-wide">
                  {t('先行版 / BETA', 'PREVIEW / BETA', { 'zh-CN': '先行版 / BETA', 'zh-TW': '先行版 / BETA', ko: '프리뷰 / BETA' })}
                </span>
                <span className="font-mono text-xs text-sakura">{beta.tag_name}</span>
                <span className="font-mono text-xs text-mist">
                  {t('— 新機能を試したい人向け(不安定なことがあります)', '— for trying new features early (may be unstable)', {
                    'zh-CN': '— 给想抢先试新功能的人(可能不稳定)',
                    'zh-TW': '— 給想搶先試新功能的人(可能不穩定)',
                    ko: '— 새 기능을 먼저 써 보고 싶은 분께(불안정할 수 있음)',
                  })}
                </span>
              </div>
              <div className="flex flex-wrap gap-2.5">
                {PLATFORMS.map((pf) => {
                  if (pf.comingSoon) return null;
                  const asset = assetIn(beta, pf.key);
                  return asset ? (
                    <a
                      key={pf.key}
                      href={asset.browser_download_url}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-cream/15 px-3.5 py-2 font-mono text-xs text-mist hover:text-cream hover:border-cream/30 transition-colors"
                    >
                      <pf.Icon className="w-3.5 h-3.5" />{' '}
                      {pf.key === 'win' && betaCuda
                        ? t('Windows 通常版', 'Windows standard', { 'zh-CN': 'Windows 普通版', 'zh-TW': 'Windows 普通版', ko: 'Windows 일반판' })
                        : pf.label}
                    </a>
                  ) : null;
                })}
                {betaCuda ? (
                  <a
                    href={betaCuda.browser_download_url}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-aqua/25 px-3.5 py-2 font-mono text-xs text-aqua hover:border-aqua/50 transition-colors"
                  >
                    <Monitor className="w-3.5 h-3.5" />{' '}
                    {t('Windows CUDA 同梱版(NVIDIA)', 'Windows CUDA edition (NVIDIA)', {
                      'zh-CN': 'Windows CUDA 内置版(NVIDIA)',
                      'zh-TW': 'Windows CUDA 內建版(NVIDIA)',
                      ko: 'Windows CUDA 동봉판(NVIDIA)',
                    })}
                  </a>
                ) : null}
                <Extras release={beta} preview />
              </div>
            </div>
          </Reveal>
        ) : null}
      </div>
    </section>
  );
}
