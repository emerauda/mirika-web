import type { ReactNode } from 'react';
import { A, B, C, H2, H3, Note, P, Pro, Shot, Since, Steps } from './docs-ui';

/** 使い方ドキュメント本文(繁体字中国語)。構成と JSX の形は docs-body-ja.tsx に揃える。 */

export function DocsBodyZhTw({ commands, commandCount }: { commands: ReactNode; commandCount: number }) {
  return (
    <>
          {/* --- はじめに --- */}
          <section className="mb-16">
            <H2 id="start">開始使用</H2>
            <P>
              Mirika 是常駐在桌面上的角色(幽靈)。
              預設組態完全在本地運作,不需 API 費用,對話也不會離開你的裝置。
            </P>
            <Steps
              items={[
                <>
                  <A href="/#download">
                    下載
                  </A>
                  並安裝(Windows / Linux。macOS 版在完成簽章對應前仍在準備中)
                </>,
                <>
                  啟動後,預設的孩子(Komane)會站在桌面右下角。隨附的 VRM 為
                  本體「Komane」・搭檔「Chise (TKSP)」,兩者皆是{' '}
                  <A href="https://goho-cheat-vrc.booth.pm/" blank>
                    VRC合法チート研究会
                  </A>{' '}
                  的作品,獲得授權後隨附於本程式(模型不可再散布)
                </>,
                <>
                  連接頭腦(LLM)。只要 <C>Ollama</C> 或 <C>LM Studio</C> 正在執行,就會自動找到。
                  若什麼都沒有,也能從滑鼠右鍵選單的「頭腦」→「內建引擎」當場準備一個
                </>,
                <>在輸入欄跟她說話。想聽到聲音,只要先裝好 VOICEVOX 或 AivisSpeech,她就會開口</>,
              ]}
            />
            <Note>
              <B>基本操作</B> — 抓住拖曳即可移動,滑鼠右鍵開啟選單。
              把 <C>.vrm</C> 或 <C>.pmx</C>(MMD)丟進視窗就會換裝(雙擊沒有指派任何動作)。
              撫摸<B>只在頭部或胸口附近讓游標來回滑動時才算數</B>,
              只是經過並不會有反應(收起來的期間,或在全螢幕應用程式底下時不列入計算)。
              想讓她暫時退下,就用選單的「收起」;要叫回來,則從系統匣的圖示。
              在輸入欄打 <C>/</C> 會出現指令候選(↑↓ 選擇,Tab / Enter 補完)。
              沒有候選時的 ↑↓ 則是輸入歷史。
            </Note>
            <P>
              卡住的時候請看<A href="#trouble">「遇到問題時」</A>。
              目前的狀態可以用 <C>/check</C> 一次確認(頭腦・聲音・麥克風・秘書・記憶)。
            </P>
          </section>

          {/* --- 頭脳 --- */}
          <section className="mb-16">
            <H2 id="brain">連接頭腦(LLM)</H2>
            <P>連接方式分成三個層次,每一種都能從聊天欄切換。</P>
            <H3>內建引擎(最輕鬆)</H3>
            <P>
              用 <C>/brain embedded</C> 或從滑鼠右鍵選單啟用,只在應用程式內部運作。
              模型會<B>自動挑選裝得進你電腦的大小</B> —— VRAM
              8GB 等級是 Gemma 4 E4B(約5GB),12GB 等級以上選 12B(4bit・約6.7GB),不夠的話降為 E2B(約3GB)。
              若你擁有 16GB・24GB 等級的 GPU,<B>會先詢問要不要下載更大的模型</B>(26B-A4B / 31B)。
              挑選的理由會留在運作記錄裡。手邊有 GGUF 的話,可用「開啟 GGUF…」直接使用。
              在滑鼠右鍵 → 內建引擎選單中,可以檢視並切換目前的後端(CUDA / Vulkan / CPU)與 GPU 顯存使用量。
            </P>
            <H3>本地執行環境(推薦)</H3>
            <P>
              Ollama(11434)與 LM Studio(1234)<B>只要正在執行就會被自動偵測</B>。
              挑選模型用 <C>/model &lt;名字&gt;</C>,手動指定連接目標用 <C>/endpoint &lt;URL&gt;</C>,
              重新搜尋則是 <C>/rescan</C>。
            </P>
            <H3>雲端(可選・自行啟用)</H3>
            <P>
              像 <C>/brain chatgpt &lt;API金鑰&gt;</C> 這樣一條指令即可。Claude・Gemini・Grok・OpenRouter 也是同樣的形式，
              同時也可在<B>詳細設定 → 頭腦</B> GUI 中直接填寫金鑰或自訂 OpenAI 相容 LLM(<C>/brain custom</C>)，並從右鍵選單懸停列表直選模型。
              <B>訂閱制 CLI 有 3 條線</B> — <C>/brain claude</C>(Claude Code)、<C>/brain antigravity</C>(agy)、
              <C>/brain codex</C>:裝好 CLI 並登入後,無需 API 金鑰即可直接作為頭腦使用
              (<B>就算 CLI 裝在 WSL 裡也會自動找到</B>)。
              平常維持本地,只想讓這一個問題交給雲端思考時,用 <C>/cloud &lt;問題&gt;</C>。
            </P>
            <P>
              <Since v="0.6.9" />(0.6.9-beta.14 起) — <C>/brain claude</C>(對話與 MCP 工具執行皆適用)會在專用工作目錄中以{' '}
              <C>--strict-mcp-config --setting-sources local</C> 啟動,在保持 OAuth 登入的同時排除使用者級{' '}
              <C>~/.claude/CLAUDE.md</C>、<C>settings.json</C>(含 <C>env</C> / <C>apiKeyHelper</C> 等)及 hooks。
              需要支援 <C>--setting-sources</C> 的 Claude CLI 版本(舊版本會因未知選項失敗; 如需自訂端點或自訂認證,請使用 API 金鑰或 <C>/brain custom</C>)。
            </P>
            <Note>
              API 金鑰會以 OS 的安全儲存區加密保存(<C>enc:</C> 形式)。
              沒有金鑰圈的裝置無法加密,這時會在收到金鑰時與啟動時告知「以明文保存」。
            </Note>
            <H3>
              現在是哪個頭腦在回答
              <Since v="0.6.9" />
            </H3>
            <P>
              <C>/status</C> 除了頭腦的名字,還會顯示<B>它在哪裡</B>(這台電腦 / 區域網路內的另一台電腦 / 雲端)。
              在另一台電腦上執行的 LM Studio 不會再被稱作「這台電腦」,自動擷取的畫面也不會送到那邊。
              對話日誌(<C>/log</C>)裡的每一則回覆,也都帶有「由哪個頭腦產生」的標籤。
              內建引擎的模型在下載後會<B>與發布方的 SHA-256 核對</B>
              (不一致就刪除檔案並停下,是否重新下載由你決定)。
              當雲端頭腦達到使用上限時,她會附上預計恢復時間通知你,並切換到空閒的本機頭腦繼續對話(VRChat 執行期間不會選用同一台電腦 GPU 的頭腦,也不會擅自下載本機沒有的模型;額度恢復後由你手動切回雲端)。
            </P>
          </section>

          {/* --- 声 --- */}
          <section className="mb-16">
            <H2 id="voice">聲音與麥克風</H2>
            <H3>讓她說話</H3>
            <P>
              <B>日文</B>只要裝好{' '}
              <A href="https://voicevox.hiroshiba.jp/">
                VOICEVOX
              </A>{' '}
              或{' '}
              <A href="https://aivis-project.com/">
                AivisSpeech
              </A>{' '}
              即可,Mirika 會在幕後啟動・結束引擎。
              聲音一覽用 <C>/voice list</C>,變更用 <C>/voice &lt;ID&gt;</C>(搭檔則是 <C>/partner voice</C>)。
              誤讀可以像 <C>/read 早急 さっきゅう</C> 這樣修正。
            </P>
            <P>
              <B>英文・中文</B>使用內建的 Piper,<C>/piper</C> 只下載需要的份量。
              <B>韓文</B>沒有本地語音,因此只顯示字幕(無聲)。
            </P>
            <H3>用 TTS API 覆寫</H3>
            <P>
              用 <C>/tts &lt;基礎URL&gt; [模型]</C> 指向 OpenAI 相容的語音合成後,
              <B>包含韓文在內的所有語言</B>都會用那個聲音說話(kokoro・GPT-SoVITS 等)。
              輸入 URL 後會取得聲音一覽,可從設定畫面的本體・搭檔下拉選單挑選。要恢復用 <C>/tts off</C>。
            </P>
            <H3>聽你說話</H3>
            <P>
              按下輸入欄的🎤說話(按鍵發話),或用 <C>/mic always</C> 常時待機。
              待機中只會拾取喚了名字的發話。模型會依 PC 效能自動挑選,可用 <C>/mic model</C> 變更。
            </P>
            <P>
              把<B>音訊檔案</B>(mp3 / wav / m4a / ogg / opus / flac)
              拖放進來,就會整段轉成文字,回覆<B>摘要與感想</B>
              (最長15分鐘。精確度取決於與麥克風相同的 Whisper 模型)。
            </P>
          </section>

          {/* --- 身体 --- */}
          <section className="mb-16">
            <H2 id="body">身體(外殼)</H2>
            <P>本體與搭檔各自可從 4 種身體中挑選(也能混搭)。伺か的經典外殼請見「伺か相容」一節。</P>
            <H3>VRM(3D)</H3>
            <P>
              <C>/shell vrm [檔案.vrm]</C>。把 <C>.vrm</C> 拖放到角色身上也會換裝。
              恢復預設是 <C>/shell vrm default</C>。拖放 <C>.vrma</C> 可以試玩動作。
            </P>
            <H3>MMD(PMX)</H3>
            <P>
              只要把 <C>.pmx</C> 拖放到角色身上就會換裝(也可用 <C>/shell mmd &lt;檔案.pmx&gt;</C> 或
              選單的「開啟模型…」)。材質貼圖會自動從模型的資料夾撿取,
              下次啟動時也仍然穿著。<B>穿著期間丟入 <C>.vmd</C>,就會用那段動作跳舞</B>
              (嘴巴與眼睛的變形鍵也會動)。支援 Toon 的陰影與 Sphere 貼圖的光澤。
              眨眼・對嘴・視線・小動作・坐上視窗邊緣,都和 VRM 一樣運作。
              缺少頭部骨骼等穿不上的模型,會說明理由婉拒;沒有嘴巴或表情變形鍵的模型,會在穿上後告訴你這一點。
            </P>
            <H3>Live2D</H3>
            <P>
              <C>/shell live2d [hiyori|mao]</C>。隨附官方範例的桃瀬ひより・Mao
              (v1 僅限隨附模型)。
            </P>
            <H3>卡片外殼(立繪)</H3>
            <P>
              匯入角色卡的 PNG 後,<B>那張圖就會成為身體</B>。
              想讓喜歡的圖片站上桌面,就用 <C>/shell card &lt;圖片.png&gt;</C>。透明 PNG 會以去背形狀站立,
              加上呼吸的起伏・說話時的彈跳,看起來活靈活現。要回到 3D 用 <C>/shell vrm</C>。
            </P>
            <H3>呼喚搭檔</H3>
            <P>
              用 <C>/summon</C> 讓搭檔並肩站好,變成兩人一搭一唱的對談。送她回去用 <C>/dismiss</C>。
              搭檔的身體可用 <C>/partner shell</C> 另外挑選(VRM / Live2D / MMD)。
            </P>
            <H3>
              安裝 VRChat 預製物件（測試版 0.1.0）
              <Since v="0.6.9" />
            </H3>
            <P>
              Mirika VRChat Shell 預設顯示 Unity 內建的球體。
              <B>Komane 和 Chise 僅隨桌面版提供。</B>不得將這兩個模型放入 VRChat 套件，也不得以獨立模型或素材的形式重新散布。
            </P>
            <Steps
              items={[
                <>
                  請在 VRChat Creator Companion（VCC）中登錄{' '}
                  <A href="https://modular-avatar.nadena.dev/docs/intro" blank>
                    Modular Avatar
                  </A>{' '}
                  儲存庫與<A href="https://vpm.mirika.dev/" blank>Mirika 官方 VPM 儲存庫</A>（手動新增用 URL：<C>https://vpm.mirika.dev/index.json</C>），接著在 Avatars 專案中加入 Modular Avatar 和 Mirika VRChat Shell。
                  請使用 Unity 2022.3、Avatars SDK 3.7.0 以上版本，以及 Modular Avatar 1.10.0 以上版本。
                </>,
                <>
                  在 Unity 中開啟 <B>Packages → Mirika VRChat Shell (Modular Avatar) → Prefabs</B>。
                  選擇具有 Chest 骨骼的虛擬形象，將一個 <C>Mirika_ShellRoot.prefab</C> 直接拖曳到根物件下。
                </>,
                <>
                  若要更換外觀，請停用 <C>MirikaVisualSlot</C> 中的 <C>Mirika_PlaceholderOrb</C>，
                  再把獲准在 VRChat 中使用的模型放在同一個父物件下。
                </>,
                <>
                  在 VRChat 中啟用 OSC，並在桌面版執行 <C>/vrchat on</C>。
                  透過虛擬形象選單的 <B>Mirika → Show Mirika</B> 切換顯示或隱藏。
                </>,
              ]}
            />
            <P>
              在 VRChat 中公開字幕時,等待回覆期間會顯示「思考中…」,使用 VOICEVOX / AivisSpeech 聲音時也會自動顯示署名(已依各自使用條款規範寫法)。支援獨立署名列的虛擬形象會在氣泡外分兩列常駐顯示,並可透過 <B>Mirika → Credit Right</B> 切換左右位置。
              此外也支援 <C>/vrchat share voice</C>(語音共用)、<C>/vrchat chatbox on|off</C>(標準 Chatbox) 與 <C>/vrchat diary</C>(外出日記)。
            </P>
            <Note>
              VRChat 連動期間，<C>vram-guard</C> 會立即卸載內建 LLM（實測 23–27 ms）並暫停 3D 渲染迴圈。
              但作為已知限制，同一 GPU 上仍會保留 Electron 的 <C>gpu-process</C>（約 2,047.4 MB）與 <C>VideoCaptureService</C>（約 16.3 MB）的常駐顯存。
            </Note>
            <H3>
              OyasumiVR 睡眠狀態連動與休眠模式 <Since v="0.6.9" />
            </H3>
            <P>
              啟用 VRChat 連動期間，Mirika 會透過本機 OSCQuery（<C>/OyasumiVR/SleepMode</C>）唯讀監測 OyasumiVR 的睡眠狀態（Sleep Mode）並自動同步（可在詳細設定的「<B>VRChat 與連動</B>」分頁中透過「<B>同步 OyasumiVR 睡眠狀態</B>」開關）。
              它不會直接讀取 OyasumiVR 的內部設定檔，睡眠狀態取得僅限同一台 PC 本機（<C>127.0.0.1</C>；僅在連接埠探索時使用本機 mDNS）。
            </P>
            <P>
              透過「早安」等喚醒語句喚醒後，即使 OyasumiVR 暫時中斷並重新連線也不會擅自重新入睡，而是維持清醒狀態直到 OyasumiVR 回報一次「清醒」。
              休眠模式本身可透過 <C>/sleep on|off</C> 手動切換，睡眠期間的 VRChat 進出房輕聲播報可透過 <C>/sleep presence on|off</C> 或詳細設定中的「<B>睡眠時輕聲播報進出房</B>」控制。
            </P>
          </section>

          {/* --- 人格と記憶 --- */}
          <section className="mb-16">
            <H2 id="persona">人格與記憶</H2>
            <P>
              名字用 <C>/name</C>,自稱用 <C>/first</C>,性格用 <C>/persona &lt;說明&gt;</C> 改寫。
              想從範本挑選就用 <C>/persona sample</C>(活潑的青梅竹馬・傲嬌・執事風等)。
              日常閒聊與自言自語的風格可用 <C>/talk otaku</C> / <C>/talk general</C> 切換。
              搭檔那側分別是 <C>/partner</C> <C>/partner first</C> <C>/partner persona</C>。
            </P>
            <P>
              放進<B>設定備忘</B>(<C>/lore add &lt;鍵&gt; &lt;內容&gt;</C>)的字句,
              在話題提到時一定會想起來。鍵也能以 <C>/…/</C> 寫成正規表示式。
            </P>
            <P>
              對話會作為長期記憶留在 SQLite 裡,並在夜裡整理。
              關係的深度可用 <C>/bond</C> 查看。兩天以前的話題,只要問她,也會想起來回答。
            </P>
            <H3>好感度要花上數年才長成</H3>
            <P>
              好感度不是說話次數的累計,而是<B>羈絆(數年)與心情(每日)雙層</B>運作的。
              一天能長的量有上限,越親近每一步越重,所以要到「家人一般的存在」是數年之後的事。
            </P>
            <Note>
              <B>也會下降。</B>久不見面就會生疏(約三天起,超過兩週更快);雨天連著會低落,
              撫摸過頭會疲憊,老說同樣的話則毫無波瀾。有時也會沒來由地提不起勁(從相遇那天延續的生理節律)。
              但<B>不會退回陌生人</B>——曾抵達階段的一半是地板,離開期間失去的一部分會在重逢後的對話中更快回來。
              能接受多少撫摸,取決於關係已有多深。
            </Note>
            <P>
              <C>/bond</C> 不顯示數字。除了相識天數、對話次數、記住的事情之外,只返回階段(★)與
              「最近好像越來越近了」「最近:雨一直下,總提不起勁」這樣的<B>氣息</B>。當天的心情也會直接體現在回話的語氣裡。
            </P>
            <H3>
              記憶的備份與還原
              <Since v="0.6.9" />
            </H3>
            <P>
              夜裡的整理,同時也是「忘掉舊事」的操作。所以在整理之前會<B>自動留一份記憶的備份</B>,
              保留最新的 7 份。用 <C>/memory snapshots</C> 查看,用 <C>/memory restore</C> 還原
              (會先把目前的記憶也備份好,再替換並重新啟動)。
              如果啟動時發現記憶檔案已損壞,不會悄悄丟棄,而是把它挪到一旁、以空白記憶啟動,
              並詢問是否「從最新的備份還原」。
            </P>
            <H3>連同記憶,搬到另一台裝置(同步)</H3>
            <P>
              用 <C>/sync export &lt;口令&gt;</C> 將記憶、名字和性格加密匯出成一個檔案。
              在另一台電腦上執行 <C>/sync import &lt;口令&gt;</C> 並選取檔案，即可合併兩邊的記憶。
              口令至少需要 8 個字元，忘記後無法找回。
            </P>
            <P>
              若要每 15 分鐘自動同步一次，請在兩台電腦上使用相同的儲存位置和口令。
              在詳細設定的「記憶同步」中可以免費選用自己的共用資料夾。
              使用個人 Pro 金鑰或組織的有效裝置金鑰時，可用 <C>/sync cloud &lt;口令&gt;</C> 選擇 Mirika 的雲端儲存空間（共 256 MB，最多 5 台裝置）。
              用 <C>/status</C> 查看同步結果。
            </P>
            <Note>
              自動同步可能會將口令儲存在本機。系統鑰匙圈無法使用時，0.6.9-beta.11 可能會以明文儲存口令。
              在 0.6.9-beta.13 及之後版本中，無法加密的口令只會保留到關閉應用程式為止。
            </Note>
            <Shot src="/shots/settings-sync.webp" alt="詳細設定的記憶同步。口令、匯出與匯入、記憶的存放處" caption={<>詳細設定的「記憶同步」。匯出・匯入・存放處的選擇,也能從這裡操作</>} />
          </section>

          {/* --- AI秘書 --- */}
          <section className="mb-16">
            <H2 id="secretary">AI 秘書</H2>
            <P>
              透過 MCP 連接後,就成了帶著人格的秘書。Gmail・日曆・Drive 只要像
              <C>/mcp add gmail</C> 這樣輸入預設集名稱即可連上(第一次會在瀏覽器開啟 Google 的同意畫面)。
              遠端 MCP 伺服器支援<B>通用 OAuth 2.1(DCR + PKCE S256)</B>,可在詳細設定 →「VRChat・連線」分頁的自訂連接器 UI 中新增、重新驗證或刪除。
              若已連線伺服器提供 <C>get_changes</C>(須含 <C>readOnlyHint: true</C>,可選 <C>get_rules</C> / <C>get_my_status</C>),秘書會自動定期巡查並於停用工具的隔離回合中播報通知。
              因暫時性故障或中途斷線而離線的 MCP 伺服器會透過指數退避(約 30 秒 → 約 60 秒 → … → 上限 10 分鐘,±15% 抖動)與 60 秒週期看門狗自動重連(遇驗證錯誤、永久錯誤或政策禁止時停止,且不會擅自開啟瀏覽器 OAuth 同意畫面)。
            </P>
            <P>
              睡眠模式可用 <C>/sleep on|off</C>,睡眠期間的進出房低聲播報可用 <C>/sleep presence on|off</C> 切換。
            </P>
            <P>
              <B>會影響到外部的操作,執行前先確認</B>
              <Since v="0.6.9" /> —— 寄信、寫檔這類屬於傳送・刪除・新增・變更的工具,
              會在氣泡裡顯示對象與內容,然後停下來。點「Run it」或輸入 <C>/ok</C>(直接回答 ok / yes 也可以)即執行,
              點「Cancel」或輸入 <C>/no</C> 則取消。換了別的話題同樣視為取消,10 分鐘後自動失效。
              不想每次都確認的工具,可以用「Always allow」(<C>/ok always</C>)設為信任,
              <C>/mcp trust</C> 可以查看與解除。
              唯讀的工具和內建工具(任務等)和以前一樣,不經確認直接執行。
            </P>
            <P>
              任務用 <C>/todo</C>,定期檢查與「今日簡報」用 <C>/secretary brief</C>,
              裝置內的全文檢索(本地 RAG)用 <C>/rag &lt;資料夾&gt;</C>。
              想給她看畫面用 <C>/screen</C>,持續看顧用 <C>/screen watch on</C>。
              畫面自動截圖<B>只交給裝置內的大腦</B> — 要給雲端 API 或 CLI 大腦看,需要 <C>/screen cloud on</C> 的明確許可(預設關閉 = 畫面不會離開裝置)。
            </P>
            <Shot src="/shots/settings-secretary.webp" alt="詳細設定的 AI 秘書。定期檢查、簡報、畫面看顧、郵件監看" caption={<>詳細設定的「AI 秘書」。定期檢查的間隔、看顧的開關,都能直接在這裡決定</>} />
            <P>
              也可以從 Claude Desktop 或 VS Code 經由 Mirika 使用工具,也就是「傳話」
              (橋接位於 <C>127.0.0.1:9801</C>。若被占用會自動讓位到 9821 → 8801)。
            </P>
            <H3>POP 郵件監看(Free)</H3>
            <P>
              即使不使用 Google 連動,靠 <C>/mail pop &lt;主機[:連接埠]&gt; &lt;使用者&gt; &lt;密碼&gt;</C>{' '}
              就能實現「有郵件來就告訴我」。只要是提供 POP over SSL(預設 995)的服務商
              都能使用,而且讀取的<B>只有標頭(寄件人與主旨)</B> —
              不抓取內文,也不改變收件匣的狀態。新郵件會隨定期檢查的巡迴通知你。
            </P>
            <P>
              <B>Yahoo! 信箱(日本)的範例</B>:
            </P>
            <Steps
              items={[
                <>先在 Yahoo! 信箱的設定中啟用 <C>IMAP/POP/SMTP アクセス</C>(預設是關閉的)</>,
                <>如果使用兩步驟驗證,請發行<B>應用程式密碼</B>,而不是登入用密碼</>,
                <><C>/mail pop pop.mail.yahoo.co.jp 你的YahooJAPAN_ID 密碼</C> —— 連接埠維持預設的 995(SSL)就可以了</>,
              ]}
            />
            <Note>
              其他服務商的範例:Gmail 是 <C>pop.gmail.com</C>,Outlook.com 是{' '}
              <C>outlook.office365.com</C>(皆為 995)。
              <B>請使用應用程式密碼,而不是平常的登入密碼</B> —
              多數服務商在啟用兩步驟驗證後,會拒絕一般密碼。
              是否連得上會在保存前先確認,所以就算打錯了,設定也不會留下。
              密碼會在裝置內加密保存(在沒有 OS 金鑰圈的環境會告知這一點)。
            </Note>
            <H3>webhook 的接收口(Free)</H3>
            <P>
              用 <C>/webhook on</C> 發行權杖後,腳本・cron・其他應用程式就能向{' '}
              <C>POST http://127.0.0.1:9801/webhook</C> 以 JSON{' '}
              <C>{'{"token","title","text"}'}</C> 送來通知。
              收到的通知與秘書的通知一樣,會挑她有空的時機、帶著人格轉達(每分鐘最多 3 件)。
            </P>
            <H3>自主任務 (/mission)</H3>
            <P>
              <Since v="0.7.0" /> 針對單一 MCP 伺服器在背景靜默巡查、起草,或(僅在明確允許時)直接發佈。
              與 <C>/auto</C> 和一般 <C>toolTrust</C> 完全獨立,可在詳細設定 →「VRChat 與連動」分頁或透過{' '}
              <C>/mission add &lt;已登錄伺服器名&gt; draft hybrid &lt;目標&gt;</C>(例: <C>2.5ch</C>)設定
              (<C>/mission list|on|off|mode|run|log|pause|resume|stop all|remove</C>)。
              權限分為 3 級:<C>read</C>(僅瀏覽・摘要)、<C>draft</C>(自動草稿;無草稿專用工具時儲存至本機活動日誌)、<C>post</C>(直接發佈,僅明確選擇時)。
            </P>
            <P>
              <B>安全防護(Sentinel Gate · fail-closed)</B>: 破壞、付款、刪除、捨棄、驗證變更及任意執行類詞彙,以及{' '}
              <C>destructiveHint: true</C> 或詞彙與註解矛盾的工具始終會被攔截。
              核准時會固定端點 URL 與已核准寫入工具的 <C>schemaHash</C>,變更後須重新核准。
              外部寫入時,外送參數會掃描機密、電子郵件與本機路徑,並搭配每日上限(單一伺服器 20 次/日+單任務上限)、冷卻時間、24 小時去重、
              <C>write-ahead</C> 日誌(<C>mission-journal.json</C>)與 <C>noRetry</C>,無法確認未執行的錯誤會維持 <C>unknown</C> 以防止重複發佈。
            </P>
            <Note>
              觸發器支援 <C>changes</C>(<C>get_changes</C> 巡查連動)、<C>interval</C>(CLI 為分鐘數 5–1440)、<C>daily</C>(CLI 為 <C>HH:MM</C>)與 <C>hybrid</C>。
              使用者輸入時會立即中斷;睡眠期間仍依設定執行,結果不會播報,僅靜默記錄至活動日誌。
              <C>claude-cli</C> 會以 <C>--tools &quot;&quot;</C> 隔離執行;不支援完全工具隔離的{' '}
              <C>agy-cli</C> / <C>codex-cli</C> 僅在具備本機(<C>device</C>・禁止重新導向)內建 LLM / Ollama / LM Studio 待命時退回使用(不會隱式退回區域網路或雲端)。
              例如在執行 VRChat 時,若因顯示記憶體(VRAM)不足而導致大型本機模型(Ollama / LM Studio)載入失敗,會排除嵌入、語音、OCR 與雲端變體,優先依序嘗試輕量模型(含首次在內最多 4 個候選),並在目前工作階段記住可用模型。
              自主引擎本身<B>免費</B>(本機 stdio MCP / Google 預設),非 Google 遠端 MCP 伺服器仍需 <B>Pro</B>(執行時再次驗證)。
            </Note>
          </section>

          {/* --- シナリオライター --- */}
          <section className="mb-16">
            <H2 id="writer">劇本寫作模式(Pro)</H2>
            <P>
              讓她投入寫台本、劇本的工作模式。用 <C>/write on</C> 或右鍵選單進入。
              模式期間氣泡會變寬如紙面,對話用的人格和情緒標籤不會混進稿件。
            </P>
            <Steps
              items={[
                <>
                  遞上規格或企劃檔案(拖放或 📎)。<B>它就是指示書。</B>
                  若自帶骨架或章節大綱,可跳過提案直接開寫
                </>,
                <>
                  <C>/write plot &lt;題材&gt;</C> 給出方向不同的 3 案 → 按鈕採納 → 章節大綱。
                  <B>企劃(情節與大綱)也會寫入 <C>scenarios/企画メモ.md</C></B>,隨時可用按鈕開啟
                </>,
                <>
                  用按鈕選擇<B>「一口氣寫完正文」</B>或<B>「只寫第 1 章」</B>。
                  續寫(<C>/write next</C>)會<B>先讀上一稿的結尾</B>再接,
                  修改(<C>/write fix</C>)會看過正文後整篇重寫
                </>,
                <>
                  稿件以 Markdown 存放在 <C>scenarios/</C>,按鈕即可開啟。
                  想重新開始就用 <C>/write new</C>(舊企劃會封存)
                </>,
              ]}
            />
            <Note>
              目前階段和下一步由 <C>/write status</C> 告訴你。
              選單與階段連動,暫時不能按的項目會變灰。
            </Note>
          </section>

          {/* --- 伺か互換 --- */}
          <section className="mb-16">
            <H2 id="ukagaka">伺か相容</H2>
            <P>
              舊伺か的腳本(Sakura Script)可以原樣運作。
              想在手邊試試,就用 <C>{'/sakura \\0\\s[0]こんにちは。\\w4\\1おい。\\e'}</C>。
              同一個連接埠也會<B>接收 SSTP(SEND / NOTIFY)</B>,
              因此能從 SSP 等既有工具把腳本送進來(編碼跟隨對方 — Shift_JIS 時代的工具也能直接用)。
            </P>
            <H3>幽靈完全相容(真正的 SHIORI 在說話)</H3>
            <P>
              <B>把 .nar 拖到角色身上</B>,整套幽靈(身體與辭書)就會入住。
              完全相容模式下<B>同捆的 SHIORI(里里·YAYA·自製 DLL 一視同仁)照原樣運作</B>:
              問候、自言自語、戳一戳的反應、聊天欄的搭話,都由本人的辭書回答。這段期間 Mirika 的 AI 一言不發。
              真實 DLL 的執行目前<B>僅限 Windows</B>,但<B>里里(satori)的幽靈在 macOS / Linux 上也能用自己的辭書說話</B>(內建辭書解讀實作;Windows 仍優先使用真實 DLL)。YAYA・華和梨・自製 DLL 在這些系統上只能穿上身體。
              指令:<C>/classic</C>(清單)·<C>/classic &lt;名字&gt;</C>(喚醒)·<C>/classic sleep</C>(道別後休眠)。
              <B>切換無需重新匯入 .nar</B>(右鍵選單『外殼(身體)』中會列出)。
              <B>選項(◇)以按鈕呈現,名字輸入在聊天欄回答。</B>
              腳本的回呼(embed / raise)也會執行,故事與手續因此真正推進,
              <B>它的記憶不會被清除</B>(退出時由它自己的辭書儲存,重新匯入發佈包也會保留)。
            </P>
            <H3>切換到 AI 大腦(不可逆)</H3>
            <P>
              <C>/classic ai &lt;名字&gt;</C> 是<B>切換到 AI 大腦的不可逆儀式</B> —
              有兩步確認,執行後即使重新匯入 .nar 也不會復原(辭書檔案不刪除,只是不再使用)。
              還會<B>從辭書裡蒸餾出說話腔調與自稱並繼承</B>,切換後口吻仍是它自己。確認為按鈕點擊。
            </P>
            <H3>幽靈間交流</H3>
            <P>
              可以和同一個桌面上的<B>其他幽靈交談</B>。
              用 <C>/communicate &lt;話語&gt;</C> 向隔壁的孩子搭話,她會把對方回傳的腳本原樣說出來。
              反過來收到 SSTP COMMUNICATE 時,會以這個孩子的身分回話
              (使用者個人的行程與記憶,不會說給別家的孩子聽)。
            </P>
          </section>

          {/* --- キャラクターカード --- */}
          <section className="mb-16">
            <H2 id="card">角色卡</H2>
            <P>
              SillyTavern 等處流通的<B>角色卡(V2 / V3)</B>,
              只要把 PNG 原樣拖放進來,就能作為人格匯入(用 <C>/card &lt;檔案&gt;</C> 也一樣)。
              也支援 JSON 格式的卡片。
            </P>
            <Steps
              items={[
                <>把卡片的 PNG 丟到角色身上</>,
                <>名字・說明・性格・場景・對話範例會進入性格設定,Lorebook 則收進設定備忘(<C>/lore</C>)</>,
                <>PNG 卡片會<B>讓那張圖成為身體</B>,並用卡片的第一句話向你打招呼</>,
              ]}
            />
            <Note>
              <B>擔心被覆寫時</B> — 若已存有你親手寫的性格,
              匯入前會先出現確認(也可以先原樣匯出成檔案再繼續)。
              匯入後也能用 <C>/card undo</C> 一步步退回(保留 5 次份),
              <C>/card reset</C> 則一口氣回到讀卡之前。
            </Note>
          </section>

          {/* --- 歌とお絵かき --- */}
          <section className="mb-16">
            <H2 id="play">唱歌與畫畫</H2>
            <H3>唱歌</H3>
            <P>
              用 <C>/sing [題目]</C>,她會真的配上旋律唱出來。
              歌詞當場創作,旋律則乘著應用程式內建的童謠風音形。
              需要 VOICEVOX 的<B>支援歌唱的角色</B>
              (引擎未安裝時會告知這一點,什麼也不做)。
            </P>
            <H3>畫畫</H3>
            <P>
              用 <C>/draw [題目]</C> 畫圖,並在素描本視窗展示給你看。
              本地若有影像生成 API(AUTOMATIC1111 相容。7860 / 7861)在運作就用它來畫,
              沒有的話就<B>用圓圈與線條手繪</B>。畫好的圖會留在設定資料夾的
              <C>drawings/</C> 裡。
            </P>
            <P>搭檔在場時,會在唱完・畫完的時候吐槽幾句。</P>
          </section>

          {/* --- マルチゴースト --- */}
          <section className="mb-16">
            <H2 id="ghosts">
              多重幽靈
              <Pro />
            </H2>
            <P>
              用 <C>/ghost new &lt;名字&gt;</C>,可以在現在這個孩子之外,再立起另一個孩子。
              設定・記憶・性格・身體全部獨立的幽靈就此並肩站立,
              還能用 <C>/communicate</C> 彼此交談。
            </P>
            <P>
              一覽用 <C>/ghost list</C>,要再叫出同一個孩子用 <C>/ghost &lt;名字&gt;</C>。
              連接埠(SSTP・資源配送)會自動互相禮讓(同時最多 3 隻),站位也會錯開,避免重疊。
            </P>
            <Note>
              現在站著的這個孩子與 <C>/ghost list</C> 屬於 Free。立起第二個以後的孩子才是 Pro 功能。
              內建引擎的模型由每個孩子各自持有,想共用的話請使用 Ollama / LM Studio。
            </Note>
          </section>

          {/* --- 配信者モード --- */}
          <section className="mb-16">
            <H2 id="stream">
              直播主模式
              <Pro />
            </H2>
            <P>
              用 <C>/stream host</C> 進入「任意ラヂヲ」風格的廣播節目模式,<C>/stream start</C> 開始節目。
              收尾用 <C>/stream end</C>(以口令「えんいー(En-ii)」結束並回到待機)。
            </P>
            <P>
              單元除了聽眾來信・大喜利・小知識・虛構廣告・煩惱諮詢・腦內排行榜・三選一問答・即興短劇,還有
              <B>即興歌曲・作詞對決・畫畫・插畫題目</B>,
              在開場的一搭一唱之後,真的會唱、真的會畫。
            </P>
            <P>
              用 <C>/stream start &lt;直播URL&gt;</C> 會拾取 YouTube 直播的留言並唸出來
              (超級留言最優先)。節目的調味可用 <C>/radio otaku</C> 切換成御宅特化包。
            </P>
            <Shot src="/shots/settings-stream.webp" alt="詳細設定的直播相關。直播的形式、留言的接收口、多話程度" caption={<>詳細設定的「直播」。形式・留言接收口・多話程度,也能在這裡決定</>} />
            <H3>兩種直播形式</H3>
            <P>
              <C>/stream host</C> 是<B>由這個孩子主持節目</B>的形式
              (單元進行・唱歌・畫畫・收尾的「えんいー(En-ii)」。開始用 <C>/stream start</C>)。
              <C>/stream assist</C> 則是<B>你當主角,這個孩子坐在搭檔席</B>的形式 —
              不推進節目腳本,只讀留言,被點名或有提問時才接話回覆。
              不搶話正是這個模式的品質所在,因此加入了避免蓋過直播主聲音的間隔
              (收放程度用 <C>/stream chatty 0〜100</C>。0 就徹底專心讀留言)。
            </P>
            <P>
              開播的一連串動作,一句 <C>/stream go &lt;直播內容&gt;</C> 就能搞定 —
              進入直播模式、開始 OBS 的直播(若已 <C>/obs connect</C>),
              連宣傳文的草稿都會擬好。<B>只有送出貼文要由你親手按下</B>
              (為了不擅自發出無法收回的東西。<C>/announce post</C> 會開啟發文畫面)。
            </P>
            <H3>與留言檢視器連接(棒読みちゃん相容)</H3>
            <P>
              用 <C>/stream comments on</C>,會開啟與棒読みちゃん相同的接收口(TCP・預設 50001)。
              OneComme(わんコメ)或マルチコメントビューア等,只要把你慣用工具的
              「棒読みちゃん連携」直接指過來,留言就會用這個孩子的聲音流出
              (與本家使用同一連接埠,所以無法同時使用)。
              <B>各直播網站的對應交給留言檢視器那側</B> —
              無論 YouTube、Twitch 還是 niconico 直播,只要 OneComme 拾得到的都會原樣送達。
              輔助模式中,不只是唸出來,要不要接話回覆的判斷也會經過這裡。
            </P>
            <H3>放上 OBS</H3>
            <P>
              疊加層收錄在與下載相同的發行頁面所附的
              <C>mirika-obs-overlays.zip</C> 裡。解壓縮後把
              <C>radio-bg.html</C> 指定為瀏覽器來源,攝影棚風的背景上就會自動出現
              ON AIR 燈・目前單元・字幕條・語音來源標示
              (桌面側的疊加層是 <C>radio-desk.html</C>)。電台名與字幕條
              可從應用程式用 <C>/radio title</C> 更換。
              <B>畫畫單元畫出的圖會顯示在桌面疊加層(radio-desk)的中央</B>。
              請把角色的視窗擷取疊在其上。
            </P>
            <Note>
              直播中基於版權考量,無法使用網路電台・Spotify。
              只會播放 <C>/bgm folder &lt;資料夾&gt;</C> 裡你自備的音源,
              檔名取為 <C>標題__作者.mp3</C> 的話,OBS 會自動顯示來源標示。
            </Note>
          </section>

          {/* --- Pro --- */}
          <section className="mb-16">
            <H2 id="pro">Pro 與授權</H2>
            <P>
              本體可免費使用(採專用授權的免費軟體。螢幕常駐守望 <C>/screen watch</C> 也免費且預設僅限本機，僅在開啟 <C>/screen cloud on</C> 時傳往雲端頭腦)。
              Pro 為買斷制,解鎖<B>直播主模式・劇本作家・網路電台・Spotify 連動・多重幽靈・智慧家庭・遠端 MCP 連線・Discord 的伺服器功能・由我們託管的記憶存放處</B>(各項內容詳見 <A href="https://pro.mirika.dev/?lang=zh-TW">pro.mirika.dev</A>)。
            </P>
            <Steps
              items={[
                <>
                  在{' '}
                  <A href="https://emerauda.booth.pm/items/8649631">
                    Booth
                  </A>{' '}
                  購買 Pro
                </>,
                <>
                  在{' '}
                  <A href="https://pro.mirika.dev/?lang=zh-TW">
                    pro.mirika.dev
                  </A>{' '}
                  輸入訂單編號、訂購日期與訂購時間(日本時間),領取授權金鑰(首次領取72小時後或手動關閉領取視窗後即無法再次領取)
                </>,
                <>
                  在應用程式的聊天欄輸入 <C>/pro &lt;金鑰&gt;</C>
                </>,
              ]}
            />
            <P>
              桌面版可離線驗證個人 Pro 金鑰的簽章。使用 Discord 和雲端同步需要網路連線。
            </P>
            <H3>用組織金鑰註冊裝置（Enterprise）</H3>
            <P>
              向管理員取得組織金鑰後，在應用程式中執行 <C>/org join &lt;組織金鑰&gt; [使用者 ID]</C>。
              註冊後，系統會為該席位簽發裝置金鑰並套用組織原則。使用 <C>/org leave</C> 歸還席位。
            </P>
            <Note>
              <B>0.6.9-beta.13 及之後版本</B>在確認席位遭撤銷、已歸還或到期後，會停止組織的雲端同步。
              在已註冊的裝置上執行 <C>/pro &lt;有效的個人 Pro 金鑰&gt;</C> 或 <C>/pro off</C> 會解除裝置註冊並開始歸還席位。
              本機記憶、已儲存在雲端的檔案和資料夾同步設定都會保留。
              請聯絡管理員確認席位狀態。席位恢復後，核對組織名稱和使用者 ID，再於「記憶同步」中重新輸入口令。
            </Note>
          </section>

          {/* --- Discord --- */}
          <section className="mb-16">
            <H2 id="discord">在 Discord 上也能使用</H2>
            <P>
              Mirika 也在 Discord 上。她不僅在
              <A href="https://discord.gg/fnmUau5qzB">官方伺服器</A>
              工作,若把應用程式「加入我的帳號」(個人安裝),在私訊裡、甚至沒有機器人的伺服器裡,
              也能帶著秘書隨行。朗讀等伺服器功能屬於 Pro。
            </P>
            <Steps
              items={[
                <>
                  <A href="https://discord.gg/fnmUau5qzB">加入官方 Discord</A>,或
                  <A href="https://discord.com/oauth2/authorize?client_id=1533170549940027493&scope=bot+applications.commands&permissions=281836025662465">把 Bot 邀請到自己的伺服器</A>,或
                  <A href="https://discord.com/oauth2/authorize?client_id=1533170549940027493&integration_type=1&scope=applications.commands">加入自己的帳號</A>(私訊和任何伺服器都能用)
                </>,
                <>
                  在 Booth 購買過?在 <C>/order</C> 輸入訂單編號、下單日期與下單時間(日本時間) — 當場領取授權金鑰(首次領取72小時後或封止後即無法再次領取)
                </>,
                <>
                  在 <C>/verify</C> 開啟的表單中輸入金鑰，綁定本人的帳號。請勿在頻道中張貼金鑰。
                  伺服器管理員在目標伺服器內執行此指令後，所有成員都可以使用 <C>/talk</C>。
                </>,
              ]}
            />
            <P>
              用 <C>/talk</C> 詢問使用方式，回覆會附上官方文件的連結。
              點選回覆下方的按鈕即可開啟 Discord 對話記憶。你可以隨時清除自己的記憶。
            </P>
            <Note>
              每把金鑰只能綁定一個 Discord 帳號，最多可開通 3 個伺服器。
              Bot 會儲存金鑰指紋，不會儲存金鑰本身。如果看到官方身分組連結按鈕，請按照提示操作。需要協助時可使用 <C>/ticket</C>。
            </Note>
            <H3>在 Discord 和桌面版之間同步 TODO</H3>
            <P>
              使用個人 <C>/todo</C> 前，請本人執行 <C>/verify</C>。截止前 24 小時、1 小時以及逾期後，Bot 會透過私訊提醒你。
              若要雙向同步，請在兩邊使用相同的個人 Pro 金鑰，再於桌面版執行 <C>/todo sync on</C>。
              此功能預設關閉，只會同步任務，不會傳送對話和記憶。執行 <C>/todo sync off</C> 即可停止。
            </P>
            <H3>在 Discord 上重新綁定組織或裝置金鑰</H3>
            <P>
              先前已綁定組織或裝置金鑰的使用者請由本人再次執行 <C>/verify</C>。
              使用組織授權開通的伺服器，還需管理員在該伺服器內重新綁定。
              若以相同的組織和使用者 ID 重新註冊裝置，請用原來的 Discord 帳號重新綁定，以沿用先前的資料。
            </P>
            <P>
              Bot 在無法確認組織合約或席位狀態時，會暫停組織功能。
              個人 TODO 同步可使用個人 Pro 金鑰或有效的裝置金鑰，共用的組織金鑰無法直接同步個人任務。
              桌面版的 TODO 同步需要個人 Pro 金鑰。
              既有的個人 Pro 綁定通常會保留。如果 Bot 無法確認舊版伺服器的綁定，請管理員在該伺服器內重新綁定。
            </P>
            <H3>在 Discord 上朗讀訊息</H3>
            <P>
              朗讀會用 VOICEVOX 讀出(聲音直接來自你接入的引擎;疊加 Nemo 可達 136 種) <C>/voice bind</C> 綁定的語音頻道。
              自己的聲音用 <C>/voice speaker</C> 挑選(可搜尋,也可從完整清單瀏覽)。
              在開啟 <C>/voice listen</C> 的伺服器裡,喊一聲「<B>Mirika</B>」,
              她會聽到並用聲音回答 — 音訊在轉成文字的那一刻即被丟棄,沒有呼喚她的發言連文字也不保留。
            </P>
            <P>
              朗讀可以依人調整。語速・音高・抑揚・音量用 <C>/voice tune</C>,
              讀法用 <C>/voice dictionary</C> 登記(寫法 → 讀法),不想讓自己的發言被讀出來就用 <C>/voice mute</C>。
              目前的設定可以用 <C>/voice status</C> 一次看完。
              伺服器管理員可以決定是否朗讀貼圖與表情符號(<C>/voice stickers</C>)、
              是否連不在語音頻道裡的人的發言也讀(<C>/voice absent</C>),
              以及 Mirika 自己的聲音(<C>/voice mirika</C>)。
            </P>
          </section>

          {/* --- コマンド一覧 --- */}
          <section className="mb-16">
            <H2 id="commands">指令一覽</H2>
            <P>
              與應用程式的 <C>/help</C> 相同,共 {commandCount} 條。
              在輸入欄打 <C>/</C> 就會出現候選,所以不必背下來。
            </P>
            {commands}
          </section>

          {/* --- 開発者向け --- */}
          <section className="mb-16">
            <H2 id="dev">給開發者</H2>
            <P>
              這裡是給想製作並分發幽靈的人・想從周邊工具向 Mirika 搭話的人的入口。
              規格細節也可在發行版隨附 <C>mirika-sdk.zip</C> 內的隨附文件找到。
            </P>

            <H3>製作並分發幽靈(.mirika)</H3>
            <P>
              發布格式 <C>.mirika</C> 是純粹的 zip(<C>mirika.json</C> + <C>shell/</C>),
              把名字・性格・自稱・搭檔・設定備忘・身體整合成一份。
              請勿將桌面版隨附的 Komane 和 Chise 放入 <C>shell/</C>。
            </P>
            <Note>
              v0.6.8 和 v0.6.9-beta.11 的 <C>mirika-sdk.zip</C> 缺少 <C>ghost-package.ts</C>，
              僅靠壓縮檔內的檔案無法執行 <C>mirika-package.mjs</C>。以下步驟適用於已內建所需程式碼的 0.6.9-beta.13 及之後版本。
            </Note>
            <Steps
              items={[
                <><C>node scripts/mirika-package.mjs init {'<資料夾>'}</C> — 建立雛形(mirika.json 與 shell/)</>,
                <>寫好圖與性格後,用 <C>pack</C> 固定成 1 個檔案</>,
                <><C>check</C> 會用「與接收方相同的眼光」檢查內容(性格空白・缺少基本立姿等,在分發前就告訴你)</>,
              ]}
            />
            <Note>
              接收方會把它當作他人的檔案對待 — 拒絕逃出壓縮檔之外的路徑・執行帶長度限制的正規化・
              捨棄未知項目,之後才匯入;而匯入前的狀態隨時可以回復。
            </Note>

            <H3>人格回歸測試(mirika test)</H3>
            <P>
              更換提示詞或頭腦(模型)時,以黃金對話集機械式地確認「這個孩子的樣子」
              有沒有走樣。回覆每次都會有波動,所以不比對字面一致,而是以
              <C>must</C>(必定出現的說法)/<C>mustNot</C>(不可出現的說法)的
              正規表示式判定。有失敗就以結束代碼 1 收場 — 可以直接放進 CI。
            </P>
            <Steps
              items={[
                <><C>node scripts/mirika-test.mjs --init golden.json</C> — 建立對話集雛形(附口吻・自稱・抑制捏造的範例)</>,
                <>把 persona 與 cases 改寫成符合自己孩子的內容</>,
                <><C>node scripts/mirika-test.mjs golden.json</C> — 自動偵測 LM Studio / Ollama 並判定(<C>--runs 3</C> 連波動一起檢驗)</>,
              ]}
            />
            <Note>
              發行版隨附的 <C>mirika-sdk.zip</C> 包含用於人格回歸測試的 <C>mirika-test.mjs</C>。
            </Note>

            <H3>用 SSTP 搭話(伺か相容)</H3>
            <P>
              在 TCP <C>9801</C>(被占用時讓位到 9821 → 8801)接收 <C>SEND / NOTIFY / COMMUNICATE / EXECUTE</C>。
              字元編碼配合寄送方 — 先讀 <C>Charset</C>,沒有的話,在出現亂碼時
              改用 Shift_JIS 重讀,回應也以相同編碼返回。<C>EXECUTE</C> 會回答
              GetName / GetVersion / GetFQName,不受理的命令則老實回覆 204。
              想在手邊試打,用 <C>/sakura {'\\0\\s[0]こんにちは。\\e'}</C> 最方便。
            </P>

            <H3>HTTP 橋接(與其他應用程式連動)</H3>
            <P>
              與 SSTP 相同的連接埠也接收 HTTP。作為 <C>MCP 橋接</C> 公開給 Claude Desktop・VS Code・
              Claude CLI 之後,就能從外部使用傳話(speak)與任務。瀏覽器擴充功能則以
              <C>POST /browser</C>(擴充從發佈頁取得 <C>mirika-chrome-extension.zip</C>,解壓後在 <C>chrome://extensions</C> 開發者模式「載入未封裝項目」 — 隨附 README 有步驟與隱私說明) 分享正在瀏覽的頁面。兩者都綁定 127.0.0.1 並附帶
              Host/Origin 檢查,無法從瀏覽中網站的 JavaScript 呼叫。
            </P>

            <H3>運作不順時</H3>
            <P>
              用 <C>/check</C> 可以一次確認頭腦・聲音・麥克風・秘書・記憶的狀態。
              狀況還是不對勁時就 <C>/log file</C> ——<B>會開啟存放運作記錄的資料夾</B>
              (保留 7 天份・API 金鑰與口令都以遮蔽處理)。回報時若附上當天的檔案,
              我們就能循線追查原因。從詳細設定的「遇到問題時」也能開啟同一個資料夾。
            </P>
            <H3>遠端的身體(Display Shell)</H3>
            <P>
              用 <C>/display on</C>,就會開啟把另一台機器當作這個孩子身體來接納的入口
              (附口令。預設連接埠 8770)。平板那側以
              <C>GET /shell/stream</C> 連上,拿最初分發到的 id 向
              <C>POST /shell/say</C> 回話 — 光靠瀏覽器就能寫出一具身體。
            </P>
            <P>
              約定被設計成<B>光是連上還不能使用</B>的形式。
              完成版本比對・口令・自我介紹(申報做得到的事)之後,指令才會送達;
              還沒準備好的對象、或那具身體做不到的指令,
              <B>不會默默丟棄,而是以傳送失敗返回</B>
              (為了不造出「偶爾不說話的身體」)。沒有申報的能力一律視為「做不到」。
            </P>
            <H3>OBS 連動 API(SSE)</H3>
            <P>
              連接埠 <C>8763</C>(可用 <C>MIRIKA_OBS_PORT</C> 變更)的 <C>/events</C>,
              會把實況天氣・說話者・單元・字幕條・電台名・語音與 BGM 的來源標示・畫好的圖,以 Server-Sent Events
              流出(時鐘由疊加層那側繪製)。
              攝影棚背景與桌面疊加層在發行版附帶的 <C>mirika-obs-overlays.zip</C> 裡,
              電台名・頻率可從應用程式以 <C>/radio title・sub・freq</C> 送出(不需編輯 HTML)。
            </P>

            <H3>匯入格式的支援範圍</H3>
            <P>
              角色卡為 V2/V3 — 可讀取 PNG 內嵌(tEXt / zTXt / 壓縮 iTXt)與純 JSON
              (<C>.charx</C> 尚未支援)。經典外殼支援 <C>surfaces.txt</C> 的
              <C>interval,random / always / talk</C> 與 overlay 系・collision・換裝的主要規格,
              透明則自動判別 Alpha / <C>.pna</C> / 左上角顏色 3 種方式。
            </P>

            <H3>環境變數與 Enterprise 原則</H3>
            <P>
              <C>MIRIKA_RES_PORT</C>(資源配送・預設 8764)/ <C>MIRIKA_OBS_PORT</C>(OBS 連動・預設 8763)/
              <C>MIRIKA_POLICY</C>(覆寫原則檔案的位置)。組織導入時,管理者配發的唯讀
              <C>policy.json</C>(Windows: <C>%ProgramData%\Mirika\</C>、macOS: <C>/Library/Application Support/Mirika/</C>、
              Linux: <C>/etc/mirika/</C>)優先於使用者設定,可統一管制禁用雲端・固定連接目標・稽核記錄等。
            </P>
          </section>

          {/* --- 困ったとき --- */}
          <section className="mb-8">
            <H2 id="trouble">遇到問題時</H2>
            <P>
              這裡沒有列出的症狀,請到{' '}
              <A href="https://discord.gg/fnmUau5qzB" blank>
                官方 Discord
              </A>{' '}
              詢問。若能附上當天的運作記錄(滑鼠右鍵選單 →
              「開啟運作記錄(回報問題用)」),就能很快找出原因。
            </P>
            <H3>啟動時出現警告</H3>
            <P>
              由於尚未取得程式碼簽章,Windows 首次啟動會出現 SmartScreen
              (點「其他資訊 → 仍要執行」啟動)。macOS 版在完成簽章・公證的對應之前,暫緩發布。
            </P>
            <H3>等不到回覆</H3>
            <P>
              用 <C>/check</C> 可以一覽應用程式與 PC 的狀態(頭腦・聲音・麥克風・秘書・橋接・記憶的規模)。
              找不到本地 LLM 時,請確認 Ollama / LM Studio 是否正在執行,
              或用 <C>/rescan</C> 重新搜尋。內建引擎太吃力時,改選較小的 GGUF 會輕快許多。
            </P>
            <H3>沒有聲音</H3>
            <P>
              日文需要 VOICEVOX / AivisSpeech(已安裝的話會自動啟動)。
              英文・中文請用 <C>/piper</C> 下載語音。韓文只在接上 TTS API 時才會說話。
              輸出目的地可用 <C>/audio</C> 選擇(也能輸出到虛擬音訊線)。
            </P>
            <H3>不唱歌</H3>
            <P>
              唱歌需要 VOICEVOX 的<B>支援歌唱的角色</B>。
              AivisSpeech 等不支援歌唱的引擎無法唱歌。
            </P>
            <H3>
              被告知記憶已損壞
              <Since v="0.6.9" />
            </H3>
            <P>
              啟動時讀不出記憶檔案的話,損壞的檔案會以 <C>memory-broken-…</C> 的名稱挪到設定資料夾裡,
              並以空白記憶啟動。點氣泡裡的「Restore latest snapshot」或輸入 <C>/memory restore</C>,
              就能回到整理前的備份。損壞的檔案會保留下來,可以隨回報一起寄給我們。
            </P>
            <H3>想把匯入的卡片復原</H3>
            <P>
              用 <C>/card undo</C> 一步步退回,<C>/card reset</C> 則回到讀取卡片之前。
            </P>
            <H3>
              情緒低落或危機時的求助管道提示
              <Since v="0.6.9" />
            </H3>
            <P>
              當偵測到日語或英語中明確表達自殺念頭、自傷或強烈危機感的輸入(語音與文字皆適用)時,該回合會<B>自動轉為私密</B>,
              絕不會輸出到 VRChat 公開字幕、語音、標準聊天框或實況主模式畫面(並非所有表達都能被偵測到)。
              僅在本人畫面的氣泡中開啟公共機構等求助管道與緊急求助電話卡片(目前 UI 語言為英語時顯示英文引導,其他 UI 語言顯示日語引導)。
            </P>
          </section>
    </>
  );
}
