import type { ReactNode } from 'react';
import { A, B, C, H2, H3, Note, P, Pro, Shot, Since, Steps } from './docs-ui';

/** 使い方ドキュメント本文(簡体字中国語)。原文・構造の正は docs-body-ja.tsx —— 構成と JSX の形はそちらに揃える。 */

export function DocsBodyZhCn({ commands, commandCount }: { commands: ReactNode; commandCount: number }) {
  return (
    <>
          {/* --- はじめに --- */}
          <section className="mb-16">
            <H2 id="start">开始使用</H2>
            <P>
              Mirika 是常驻在桌面上的角色(幽灵)。
              默认配置完全在本地运行,不产生 API 费用,对话也不会离开你的设备。
            </P>
            <Steps
              items={[
                <>
                  <A href="/#download">
                    下载
                  </A>
                  并安装(Windows / Linux。macOS 版在签名支持就绪之前仍在准备中)
                </>,
                <>
                  启动后,默认的孩子(Komane)会站到桌面右下角。随附的 VRM 为
                  本体「Komane」与搭档「Chise (TKSP)」,两者均为{' '}
                  <A href="https://goho-cheat-vrc.booth.pm/" blank>
                    VRC合法チート研究会
                  </A>{' '}
                  的作品,承蒙许可随附于应用(模型不可再分发)
                </>,
                <>
                  连接头脑(LLM)。只要 <C>Ollama</C> 或 <C>LM Studio</C> 在运行,就会被自动发现。
                  什么都没有时,也可以通过右键菜单的「头脑」→「内置引擎」当场备好一个
                </>,
                <>在输入栏和她说话。想听到声音的话,只要装好 VOICEVOX 或 AivisSpeech 她就会开口</>,
              ]}
            />
            <Note>
              <B>基本操作</B> — 按住拖动即可移动,右键点击打开菜单。
              把 <C>.vrm</C> 或 <C>.pmx</C>(MMD)丢进窗口就会换装(双击没有分配任何操作)。
              抚摸<B>只在头部或胸口附近让手来回移动时</B>才会成立,
              只是路过并不会有反应(被收起的期间、或压在全屏应用之下时不会计数)。
              想让她暂时退下,用菜单的「收起」;要请回来,点托盘图标。
              在输入栏键入 <C>/</C> 会出现命令候选(↑↓ 选择,Tab / Enter 补全)。
              没有候选时的 ↑↓ 是输入历史。
            </Note>
            <P>
              卡住的时候,请看<A href="#trouble">「遇到麻烦时」</A>。
              当前状态可用 <C>/check</C> 一并查看(头脑・声音・麦克风・秘书・记忆)。
            </P>
          </section>

          {/* --- 頭脳 --- */}
          <section className="mb-16">
            <H2 id="brain">连接头脑(LLM)</H2>
            <P>连接分为三档,每一档都能从聊天栏切换。</P>
            <H3>内置引擎(最省事)</H3>
            <P>
              用 <C>/brain embedded</C> 或右键菜单开启。只在应用内部运行。
              模型会<B>按你的 PC 装得下的大小自动选择</B> —— VRAM
              8GB 级选 Gemma 4 E4B(约 5GB),12GB 级以上选 12B(4bit・约 6.7GB),不够则降到 E2B(约 3GB)。
              如果你有 16GB・24GB 级的 GPU,<B>会先问你要不要下载更大的模型</B>(26B-A4B / 31B)。
              选择的理由会留在运行日志里。手头有 GGUF 的话,可用「打开 GGUF…」直接使用。
              在右键 → 内置引擎菜单中,可以查看并切换当前后端(CUDA / Vulkan / CPU)和 GPU 显存占用。
            </P>
            <H3>本地运行时(推荐)</H3>
            <P>
              Ollama(11434)和 LM Studio(1234)<B>只要在运行就会被自动检测</B>。
              选择模型用 <C>/model &lt;名字&gt;</C>,手动指定连接地址用 <C>/endpoint &lt;URL&gt;</C>,
              重新扫描用 <C>/rescan</C>。
            </P>
            <H3>云端(可选・自愿开启)</H3>
            <P>
              像 <C>/brain chatgpt &lt;API密钥&gt;</C> 这样一条命令即可。Claude・Gemini・Grok・OpenRouter 也是同样的形式，
              同时也可在<B>详细设置 → 头脑</B> GUI 中直接填写密钥或自定义 OpenAI 兼容 LLM(<C>/brain custom</C>)，并从右键菜单悬停列表直选模型。
              <B>订阅制 CLI 有 3 条线</B> — <C>/brain claude</C>(Claude Code)、<C>/brain antigravity</C>(agy)、
              <C>/brain codex</C>:装好 CLI 并登录后,无需 API 密钥即可直接作为头脑使用
              (<B>就算 CLI 装在 WSL 里也会自动找到</B>)。
              平时保持本地,只想让这一个问题交给云端思考时,用 <C>/cloud &lt;问题&gt;</C>。
            </P>
            <P>
              <Since v="0.6.9" />(0.6.9-beta.14 起) — <C>/brain claude</C>(对话与 MCP 工具执行均适用)会在专用工作目录中以{' '}
              <C>--strict-mcp-config --setting-sources local</C> 启动,在保持 OAuth 登录的同时排除用户级{' '}
              <C>~/.claude/CLAUDE.md</C>、<C>settings.json</C>(含 <C>env</C> / <C>apiKeyHelper</C> 等)及 hooks。
              需要支持 <C>--setting-sources</C> 的 Claude CLI 版本(旧版本会因未知选项报错; 如需自定义端点或自定义认证,请使用 API 密钥或 <C>/brain custom</C>)。
            </P>
            <Note>
              API 密钥会通过 OS 的安全存储加密保存(<C>enc:</C> 格式)。
              没有钥匙串的设备无法加密,此时会在收到密钥时和启动时告知「以明文保存」。
            </Note>
            <H3>
              现在是哪个头脑在回答
              <Since v="0.6.9" />
            </H3>
            <P>
              <C>/status</C> 除了头脑的名字,还会显示<B>它在哪里</B>(这台电脑 / 局域网内的另一台电脑 / 云端)。
              在另一台电脑上运行的 LM Studio 不会再被称作「这台电脑」,自动截取的画面也不会发到那边。
              会话日志(<C>/log</C>)里的每一条回复,也都带有「由哪个头脑生成」的标签。
              内置引擎的模型在下载后会<B>与发布方的 SHA-256 核对</B>
              (不一致就删除文件并停下,是否重新下载由你决定)。
              当云端头脑达到使用上限时,她会附上预计恢复时间通知你,并切换到空闲的本地头脑继续对话(VRChat 运行期间不会选用同一台电脑 GPU 的头脑,也不会擅自下载本地没有的模型;额度恢复后由你手动切回云端)。
            </P>
          </section>

          {/* --- 声 --- */}
          <section className="mb-16">
            <H2 id="voice">声音与麦克风</H2>
            <H3>让她说话</H3>
            <P>
              <B>日语</B>只需装好{' '}
              <A href="https://voicevox.hiroshiba.jp/">
                VOICEVOX
              </A>{' '}
              或{' '}
              <A href="https://aivis-project.com/">
                AivisSpeech
              </A>{' '}
              即可。Mirika 会在后台替你启动・结束引擎。
              声音列表用 <C>/voice list</C>,更换用 <C>/voice &lt;ID&gt;</C>(搭档用 <C>/partner voice</C>)。
              读错的词可以像 <C>/read 早急 さっきゅう</C> 这样教她改正。
            </P>
            <P>
              <B>英语・中文</B>使用内置 Piper。用 <C>/piper</C> 只下载需要的部分。
              <B>韩语</B>没有本地语音,因此只显示字幕(无声)。
            </P>
            <H3>用 TTS API 覆盖</H3>
            <P>
              用 <C>/tts &lt;基础URL&gt; [模型]</C> 指向 OpenAI 兼容的语音合成后,
              <B>包括韩语在内的所有语言</B>都会用那个声音说话(kokoro・GPT-SoVITS 等)。
              填入 URL 后会获取声音列表,可在设置界面的本体・搭档下拉菜单中选择。恢复用 <C>/tts off</C>。
            </P>
            <H3>听你说话</H3>
            <P>
              按下输入栏的🎤再说话(按键通话),或用 <C>/mic always</C> 保持持续待机。
              待机中只会拾取叫了名字的发言。模型按 PC 性能自动选择,可用 <C>/mic model</C> 更换。
            </P>
            <P>
              把<B>音频文件</B>(mp3 / wav / m4a / ogg / opus / flac)
              拖放过来,就会整段转写文字,并送上<B>摘要和感想</B>
              (最长 15 分钟。精度取决于与麦克风相同的 Whisper 模型)。
            </P>
          </section>

          {/* --- 身体 --- */}
          <section className="mb-16">
            <H2 id="body">身体(外壳)</H2>
            <P>本体和搭档各自都能从 4 种身体中挑选(也可混搭)。伺か的经典外壳请看「伺か兼容」一节。</P>
            <H3>VRM(3D)</H3>
            <P>
              <C>/shell vrm [文件.vrm]</C>。把 <C>.vrm</C> 丢到角色身上也会换装。
              恢复默认用 <C>/shell vrm default</C>。丢入 <C>.vrma</C> 可以试播动作。
            </P>
            <H3>MMD(PMX)</H3>
            <P>
              只要把 <C>.pmx</C> 丢到角色身上就会换装(也可通过 <C>/shell mmd &lt;文件.pmx&gt;</C> 或
              菜单的「打开模型…」)。纹理会从模型所在的文件夹自动拾取,
              下次启动时也仍穿在身上。<B>穿着期间丢入 <C>.vmd</C>,就会随那段动作起舞</B>
              (嘴和眼睛的变形也会动)。支持卡通渲染的阴影与球面贴图的光泽。
              眨眼・对口型・视线・小动作・窗沿闲坐都和 VRM 一样有效。
              没有头部骨骼等穿不上的模型,会说明理由婉拒;没有嘴部或表情变形的模型,穿上后会如实相告。
            </P>
            <H3>Live2D</H3>
            <P>
              <C>/shell live2d [hiyori|mao]</C>。随附官方示例的桃瀬ひより与 Mao
              (v1 固定使用随附模型)。
            </P>
            <H3>卡片外壳(立绘)</H3>
            <P>
              导入角色卡的 PNG 后,<B>那张画就会成为身体</B>。
              想让喜欢的图片站起来,用 <C>/shell card &lt;图片.png&gt;</C>。透明 PNG 会按裁切原样站立,
              凭呼吸的起伏・说话时的弹跳而显得鲜活。回到 3D 用 <C>/shell vrm</C>。
            </P>
            <H3>呼唤搭档</H3>
            <P>
              用 <C>/summon</C> 让搭档并肩站好,变成两人你一言我一语的互动。送她回去用 <C>/dismiss</C>。
              搭档的身体可用 <C>/partner shell</C> 另行选择(VRM / Live2D / MMD)。
            </P>
            <H3>
              安装 VRChat 预制体（测试版 0.1.0）
              <Since v="0.6.9" />
            </H3>
            <P>
              Mirika VRChat Shell 默认显示 Unity 自带的球体。
              <B>Komane 和 Chise 仅随桌面版提供。</B>请勿将它们打包进 VRChat 软件包，也不得将其作为独立模型或素材再分发。
            </P>
            <Steps
              items={[
                <>
                  在 VRChat Creator Companion（VCC）中注册{' '}
                  <A href="https://modular-avatar.nadena.dev/docs/intro" blank>
                    Modular Avatar
                  </A>{' '}
                  仓库和<A href="https://vpm.mirika.dev/" blank>Mirika 官方 VPM 仓库</A>（手动添加用 URL：<C>https://vpm.mirika.dev/index.json</C>），然后在 Avatars 项目中添加 Modular Avatar 和 Mirika VRChat Shell。
                  请使用 Unity 2022.3、Avatars SDK 3.7.0 或更高版本，以及 Modular Avatar 1.10.0 或更高版本。
                </>,
                <>
                  在 Unity 中打开 <B>Packages → Mirika VRChat Shell (Modular Avatar) → Prefabs</B>。
                  选择带有 Chest 骨骼的虚拟形象，将一个 <C>Mirika_ShellRoot.prefab</C> 直接拖到根节点下。
                </>,
                <>
                  如需更换外观，在 <C>MirikaVisualSlot</C> 中禁用 <C>Mirika_PlaceholderOrb</C>，
                  再将获准在 VRChat 中使用的模型放在同一个父节点下。
                </>,
                <>
                  在 VRChat 中启用 OSC，在桌面版执行 <C>/vrchat on</C>。
                  通过虚拟形象菜单中的 <B>Mirika → Show Mirika</B> 切换显示和隐藏。
                </>,
              ]}
            />
            <P>
              在 VRChat 中公开字幕时,等待回复期间会显示「思考中…」,使用 VOICEVOX / AivisSpeech 声音时也会自动显示署名(已按各自使用条款规范写法)。支持独立署名行的虚拟形象会在气泡外分两行常驻显示,并可通过 <B>Mirika → Credit Right</B> 切换左右位置。
              此外还支持 <C>/vrchat share voice</C>(语音共享)、<C>/vrchat chatbox on|off</C>(标准 Chatbox) 和 <C>/vrchat diary</C>(外出日记)。
            </P>
            <Note>
              VRChat 联动期间，<C>vram-guard</C> 会立即卸载内置 LLM（实测 23–27 ms）并暂停 3D 渲染循环。
              但作为已知限制，同一 GPU 上仍会保留 Electron 的 <C>gpu-process</C>（约 2,047.4 MB）和 <C>VideoCaptureService</C>（约 16.3 MB）的常驻显存。
            </Note>
            <H3>
              OyasumiVR 睡眠状态联动与休眠模式 <Since v="0.6.9" />
            </H3>
            <P>
              启用 VRChat 联动期间，Mirika 会通过本地 OSCQuery（<C>/OyasumiVR/SleepMode</C>）只读监测 OyasumiVR 的睡眠状态（Sleep Mode）并自动同步（可在详细设置的「<B>VRChat 与联动</B>」标签页中通过「<B>同步 OyasumiVR 睡眠状态</B>」开关）。
              它不会直接读取 OyasumiVR 的内部配置文件，睡眠状态获取仅限同一台 PC 本地（<C>127.0.0.1</C>；仅在端口发现时使用本地 mDNS）。
            </P>
            <P>
              通过「早安」等唤醒语句唤醒后，即使 OyasumiVR 暂时断开并重连也不会擅自重新入睡，而是保持清醒状态直到 OyasumiVR 报告一次「醒来」。
              休眠模式本身可通过 <C>/sleep on|off</C> 手动切换，睡眠期间的 VRChat 进出房轻声播报可通过 <C>/sleep presence on|off</C> 或详细设置中的「<B>睡眠时轻声播报进出房</B>」控制。
            </P>
          </section>

          {/* --- 人格と記憶 --- */}
          <section className="mb-16">
            <H2 id="persona">人格与记忆</H2>
            <P>
              名字用 <C>/name</C>,自称用 <C>/first</C>,性格用 <C>/persona &lt;说明&gt;</C> 改写。
              想从示例里挑,用 <C>/persona sample</C>(元气青梅竹马・傲娇・管家风等)。
              日常闲聊与自言自语的风格可用 <C>/talk otaku</C> / <C>/talk general</C> 切换。
              搭档一侧分别是 <C>/partner</C> <C>/partner first</C> <C>/partner persona</C>。
            </P>
            <P>
              写进<B>设定备忘</B>(<C>/lore add &lt;键&gt; &lt;内容&gt;</C>)的内容,
              在话题触及时一定会被想起。键也可以用 <C>/…/</C> 写成正则表达式。
            </P>
            <P>
              对话会作为长期记忆留在 SQLite 里,并在夜里得到整理。
              关系的深浅可用 <C>/bond</C> 查看。两天以上之前的话题,问起来她也会想起并回答。
            </P>
            <H3>好感度要花上数年才长成</H3>
            <P>
              好感度不是说话次数的累计,而是<B>羁绊(数年)与心情(每日)双层</B>运作的。
              一天能长的量有上限,越亲近每一步越重,所以要到「家人一般的存在」是数年之后的事。
            </P>
            <Note>
              <B>也会下降。</B>久不见面就会生疏(约三天起,超过两周更快);雨天连着会低落,
              抚摸过头会疲惫,老说同样的话则毫无波澜。有时也会没来由地提不起劲(从相遇那天延续的生理节律)。
              但<B>不会退回陌生人</B>——曾抵达阶段的一半是地板,离开期间失去的一部分会在重逢后的对话中更快回来。
              能接受多少抚摸,取决于关系已有多深。
            </Note>
            <P>
              <C>/bond</C> 不显示数字。除了相识天数、对话次数、记住的事情之外,只返回阶段(★)与
              「最近好像越来越近了」「最近:雨一直下,总提不起劲」这样的<B>气息</B>。当天的心情也会直接体现在回话的语气里。
            </P>
            <H3>
              记忆的备份与恢复
              <Since v="0.6.9" />
            </H3>
            <P>
              夜里的整理,同时也是「忘掉旧事」的操作。所以在整理之前会<B>自动留一份记忆的备份</B>,
              保留最新的 7 份。用 <C>/memory snapshots</C> 查看,用 <C>/memory restore</C> 恢复
              (会先把当前的记忆也备份好,再替换并重启)。
              如果启动时发现记忆文件已损坏,不会悄悄丢弃,而是把它挪到一旁、以空白记忆启动,
              并询问是否「从最新的备份恢复」。
            </P>
            <H3>连同记忆,搬去另一台设备(同步)</H3>
            <P>
              用 <C>/sync export &lt;口令&gt;</C> 将记忆、名字和性格加密导出为一个文件。
              在另一台电脑上执行 <C>/sync import &lt;口令&gt;</C> 并选择文件，即可合并两边的记忆。
              口令至少需要 8 个字符，遗忘后无法找回。
            </P>
            <P>
              如需每 15 分钟自动同步一次，请在两台电脑上使用相同的存储位置和口令。
              在详细设置的「记忆同步」中可以免费选择自己的共享文件夹。
              使用个人 Pro 密钥或组织的有效设备密钥时，可用 <C>/sync cloud &lt;口令&gt;</C> 选择 Mirika 的云存储（总计 256 MB，最多 5 台设备）。
              用 <C>/status</C> 查看同步结果。
            </P>
            <Note>
              自动同步可能会在本机保存口令。系统密钥环不可用时，0.6.9-beta.11 可能会以明文保存口令。
              在 0.6.9-beta.13 及之后版本中，无法加密的口令仅在本次运行期间有效。
            </Note>
            <Shot src="/shots/settings-sync.webp" alt="详细设置中的记忆同步。口令、导出与导入、记忆的存放处" caption={<>详细设置的「记忆同步」。导出・导入・存放处的选择,也都能在这里操作</>} />
          </section>

          {/* --- AI秘書 --- */}
          <section className="mb-16">
            <H2 id="secretary">AI 秘书</H2>
            <P>
              通过 MCP 连接后,她就成了经由人格传达的秘书。Gmail・日历・Drive 只需像
              <C>/mcp add gmail</C> 这样报出预设名即可连接(首次会在浏览器打开 Google 的同意画面)。
              远程 MCP 服务器支持<B>通用 OAuth 2.1(DCR + PKCE S256)</B>,可在详细设置 →「VRChat・连接」标签页的自定义连接器 UI 中添加、重新认证或删除。
              若已连接服务器提供 <C>get_changes</C>(须含 <C>readOnlyHint: true</C>,可选 <C>get_rules</C> / <C>get_my_status</C>),秘书会自动定期巡查并在禁用工具的隔离回合中播报通知。
              因临时故障或中途断线而离线的 MCP 服务器会通过指数退避(约 30 秒 → 约 60 秒 → … → 上限 10 分钟,±15% 抖动)与 60 秒周期看门狗自动重连(遇认证错误、永久错误或策略禁止时停止,且不会擅自打开浏览器 OAuth 同意页面)。
            </P>
            <P>
              睡眠模式可用 <C>/sleep on|off</C>,睡眠期间的进出房低声播报可用 <C>/sleep presence on|off</C> 切换。
            </P>
            <P>
              <B>会影响到外部的操作,执行前先确认</B>
              <Since v="0.6.9" /> —— 发邮件、写文件这类属于发送・删除・新建・更改的工具,
              会在气泡里展示对象和内容,然后停下来。点「Run it」或输入 <C>/ok</C>(直接回答 ok / yes 也可以)即执行,
              点「Cancel」或输入 <C>/no</C> 则取消。换了别的话题同样视为取消,10 分钟后自动失效。
              不想每次都确认的工具,可以用「Always allow」(<C>/ok always</C>)设为信任,
              <C>/mcp trust</C> 可以查看和解除。
              只读的工具和内置工具(任务等)和以前一样,不经确认直接运行。
            </P>
            <P>
              任务用 <C>/todo</C>,定期检查和「今日简报」用 <C>/secretary brief</C>,
              设备内的全文检索(本地 RAG)用 <C>/rag &lt;文件夹&gt;</C>。
              想给她看屏幕用 <C>/screen</C>,持续守望用 <C>/screen watch on</C>。
              屏幕自动截图<B>只交给设备内的大脑</B> — 要给云端 API 或 CLI 大脑看,需要 <C>/screen cloud on</C> 的明确许可(默认关闭 = 屏幕不会离开设备)。
            </P>
            <Shot src="/shots/settings-secretary.webp" alt="详细设置中的 AI 秘书。定期检查、简报、屏幕守望、邮件监视" caption={<>详细设置的「AI 秘书」。定期检查的间隔也好,守望的开与关也好,都能在这里直接决定</>} />
            <P>
              也支持从 Claude Desktop 或 VS Code 经由 Mirika 使用工具的「传话」
              (桥接为 <C>127.0.0.1:9801</C>。被占用时会自动让位到 9821 → 8801)。
            </P>
            <H3>POP 邮件监视(Free)</H3>
            <P>
              即使不使用 Google 集成,通过 <C>/mail pop &lt;主机[:端口]&gt; &lt;用户&gt; &lt;密码&gt;</C>{' '}
              也能实现「来邮件了就告诉我」。只要服务商提供 POP over SSL(默认 995)
              就都能用,读取的<B>只有邮件头(发件人和主题)</B> —
              不取正文,也不改变收件箱的状态。新邮件会在定期检查的巡回中告诉你。
            </P>
            <P>
              <B>Yahoo! 邮箱(日本)的示例</B>:
            </P>
            <Steps
              items={[
                <>先在 Yahoo! 邮箱的设置里启用 <C>IMAP/POP/SMTP アクセス</C>(默认是关闭的)</>,
                <>如果在用两步验证,请签发<B>应用密码</B>,而不是用登录密码</>,
                <><C>/mail pop pop.mail.yahoo.co.jp 你的YahooJAPAN_ID 密码</C> —— 端口保持默认的 995(SSL)就可以</>,
              ]}
            />
            <Note>
              其他服务商的例子:Gmail 是 <C>pop.gmail.com</C>,Outlook.com 是{' '}
              <C>outlook.office365.com</C>(都是 995)。
              <B>请使用应用密码,而不是平时的登录密码</B> —
              许多服务商在开启两步验证后会拒绝普通密码。
              保存之前会先确认能否连通,所以就算打错了也不会留下设置。
              密码会在设备内加密保存(在没有 OS 钥匙串的环境下会如实告知)。
            </Note>
            <H3>webhook 接收口(Free)</H3>
            <P>
              用 <C>/webhook on</C> 签发令牌后,脚本・cron・其他应用就能向{' '}
              <C>POST http://127.0.0.1:9801/webhook</C> 以 JSON{' '}
              <C>{'{"token","title","text"}'}</C> 送达通知。
              送到的通知与秘书的通知一样,会挑她得空的时机经由人格转达(每分钟最多 3 条)。
            </P>
            <H3>自主任务 (/mission)</H3>
            <P>
              <Since v="0.7.0" /> 针对单一 MCP 服务器在后台静默巡查、起草,或(仅在显式允许时)直接发布。
              与 <C>/auto</C> 和常规 <C>toolTrust</C> 完全独立,可在详细设置 →「VRChat 与联动」标签页或通过{' '}
              <C>/mission add &lt;已注册服务器名&gt; draft hybrid &lt;目标&gt;</C>(例: <C>2.5ch</C>)配置
              (<C>/mission list|on|off|mode|run|log|pause|resume|stop all|remove</C>)。
              权限分为 3 级:<C>read</C>(仅浏览・汇总)、<C>draft</C>(自动草稿;无草稿专用工具时保存到本地活动日志)、<C>post</C>(直接发布,仅显式选择时)。
            </P>
            <P>
              <B>安全护栏(Sentinel Gate · fail-closed)</B>: 破坏、付款、删除、丢弃、认证变更及任意执行类词汇,以及{' '}
              <C>destructiveHint: true</C> 或词汇与注解矛盾的工具始终被拦截。
              批准时会固定端点 URL 与已批准写入工具的 <C>schemaHash</C>,变更后需重新批准。
              外部写入时,出站参数会扫描机密、邮箱与本地路径,并配合每日上限(单服务器 20 次/日+单任务上限)、冷却时间、24 小时去重、
              <C>write-ahead</C> 日志(<C>mission-journal.json</C>)及 <C>noRetry</C>,无法确认未执行的错误统一保持 <C>unknown</C> 以防重复发布。
            </P>
            <Note>
              触发器支持 <C>changes</C>(<C>get_changes</C> 巡查联动)、<C>interval</C>(CLI 为分钟数 5–1440)、<C>daily</C>(CLI 为 <C>HH:MM</C>)与 <C>hybrid</C>。
              用户输入时会立即中断;睡眠期间仍按设置执行,结果不会播报,仅静默记录到活动日志。
              <C>claude-cli</C> 通过 <C>--tools &quot;&quot;</C> 隔离运行;不支持完全工具隔离的{' '}
              <C>agy-cli</C> / <C>codex-cli</C> 仅在存在本机(<C>device</C>・禁止重定向)内置 LLM / Ollama / LM Studio 待机时回退(不会隐式回退至局域网或云端)。
              若在 VRChat 运行等显存(VRAM)不足的情况下大型本地模型(Ollama / LM Studio)加载失败,会排除嵌入、语音、OCR 及云端变体,优先尝试轻量模型(含首次在内最多 4 个候选),并在当前会话中记住可用模型。
              自主引擎本身<B>免费</B>(本地 stdio MCP / Google 预设),非 Google 远程 MCP 服务器仍需 <B>Pro</B>(运行时再次校验)。
            </Note>
          </section>

          {/* --- シナリオライター --- */}
          <section className="mb-16">
            <H2 id="writer">剧本写作模式(Pro)</H2>
            <P>
              让她投入写台本、剧本的工作模式。用 <C>/write on</C> 或右键菜单进入。
              模式期间气泡会变宽如纸面,对话用的人格和情绪标签不会混进稿件。
            </P>
            <Steps
              items={[
                <>
                  递上规格或企划文件(拖放或 📎)。<B>它就是指示书。</B>
                  若自带骨架或章节大纲,可跳过提案直接开写
                </>,
                <>
                  <C>/write plot &lt;题材&gt;</C> 给出方向不同的 3 案 → 按钮采纳 → 章节大纲。
                  <B>企划(情节与大纲)也会写入 <C>scenarios/企画メモ.md</C></B>,随时可用按钮打开
                </>,
                <>
                  用按钮选择<B>“一口气写完正文”</B>或<B>“只写第 1 章”</B>。
                  续写(<C>/write next</C>)会<B>先读上一稿的结尾</B>再接,
                  修改(<C>/write fix</C>)会看过正文后整篇重写
                </>,
                <>
                  稿件以 Markdown 存放在 <C>scenarios/</C>,按钮即可打开。
                  想重新开始就用 <C>/write new</C>(旧企划会归档)
                </>,
              ]}
            />
            <Note>
              当前阶段和下一步由 <C>/write status</C> 告诉你。
              菜单与阶段联动,暂时不能按的项目会变灰。
            </Note>
          </section>

          {/* --- 伺か互換 --- */}
          <section className="mb-16">
            <H2 id="ukagaka">伺か兼容</H2>
            <P>
              旧伺か的台本(Sakura Script)可以原样运行。
              想在手边试试,用 <C>{'/sakura \\0\\s[0]こんにちは。\\w4\\1おい。\\e'}</C>。
              同一端口还会<B>接收 SSTP(SEND / NOTIFY)</B>,
              因此可以从 SSP 等现有工具把台本发进来(编码跟随对方 — Shift_JIS 时代的工具也能直接用)。
            </P>
            <H3>幽灵完全兼容(真正的 SHIORI 在说话)</H3>
            <P>
              <B>把 .nar 拖到角色身上</B>,整套幽灵(身体和辞书)就会入住。
              完全兼容模式下<B>同捆的 SHIORI(里里·YAYA·自制 DLL 一视同仁)按原样运行</B>:
              问候、自言自语、戳一戳的反应、聊天栏的搭话,都由本人的辞书回答。此间 Mirika 的 AI 一言不发。
              真实 DLL 的运行目前<B>仅限 Windows</B>,但<B>里里(satori)的幽灵在 macOS / Linux 上也能用自己的辞书说话</B>(内置辞书解读实现;Windows 仍优先使用真实 DLL)。YAYA・华和梨・自制 DLL 在这些系统上只能穿上身体。
              命令:<C>/classic</C>(列表)·<C>/classic &lt;名字&gt;</C>(唤醒)·<C>/classic sleep</C>(道别后休眠)。
              <B>切换无需重新导入 .nar</B>(右键菜单『外壳(身体)』中会列出)。
              <B>选项(◇)以按钮呈现,名字输入在聊天栏回答。</B>
              脚本的回调(embed / raise)也会执行,故事与手续因此真正推进,
              <B>它的记忆不会被清除</B>(退出时由它自己的辞书保存,重新导入发布包也会保留)。
            </P>
            <H3>切换到 AI 大脑(不可逆)</H3>
            <P>
              <C>/classic ai &lt;名字&gt;</C> 是<B>切换到 AI 大脑的不可逆仪式</B> —
              有两步确认,执行后即使重新导入 .nar 也不会复原(辞书文件不删除,只是不再使用)。
              还会<B>从辞书里蒸馏出说话腔调与自称并继承</B>,切换后口吻仍是它自己。确认为按钮点击。
            </P>
            <H3>幽灵间交流</H3>
            <P>
              她可以<B>与同一桌面上的其他幽灵交谈</B>。
              用 <C>/communicate &lt;话语&gt;</C> 向旁边的孩子搭话,她会把返回的台本原样说出来。
              反过来收到 SSTP COMMUNICATE 时,会以这个孩子的身份回话
              (用户个人的日程和记忆不会讲给别家的孩子)。
            </P>
          </section>

          {/* --- キャラクターカード --- */}
          <section className="mb-16">
            <H2 id="card">角色卡</H2>
            <P>
              SillyTavern 等处分发的<B>角色卡(V2 / V3)</B>,
              只需 PNG 原样拖放即可作为人格导入(用 <C>/card &lt;文件&gt;</C> 也一样)。
              也支持 JSON 格式的卡片。
            </P>
            <Steps
              items={[
                <>把卡片的 PNG 丢到角色身上</>,
                <>名字・说明・性格・场景・对话示例会进入性格设定,世界书则进入设定备忘(<C>/lore</C>)</>,
                <>PNG 卡片会<B>让那张画成为身体</B>,并用卡片的第一句话向你问好</>,
              ]}
            />
            <Note>
              <B>担心被覆盖时</B> — 如果已有你亲手写下的性格,
              导入前会先向你确认(也可以先原样导出到文件再继续)。
              导入之后也能用 <C>/card undo</C> 一步步回退(保留 5 次),
              <C>/card reset</C> 则一口气回到读取卡片之前。
            </Note>
          </section>

          {/* --- 歌とお絵かき --- */}
          <section className="mb-16">
            <H2 id="play">唱歌与画画</H2>
            <H3>唱歌</H3>
            <P>
              用 <C>/sing [题目]</C>,她会真的合着旋律唱出来。
              歌词当场创作,旋律则搭在应用自带的童谣风音形上。
              需要 VOICEVOX 的<B>支持歌唱的角色</B>
              (引擎不支持时,她会如实相告并且什么也不做)。
            </P>
            <H3>画画</H3>
            <P>
              用 <C>/draw [题目]</C> 画好后,她会在写生簿窗口里展示给你。
              本地若运行着图像生成 API(AUTOMATIC1111 兼容。7860 / 7861)就用它来画,
              没有的话就<B>用圆圈和线条手绘</B>。画好的画会留在设置文件夹的
              <C>drawings/</C> 里。
            </P>
            <P>搭档在场时,会在唱完・画完的时候来吐槽一番。</P>
          </section>

          {/* --- マルチゴースト --- */}
          <section className="mb-16">
            <H2 id="ghosts">
              多重幽灵
              <Pro />
            </H2>
            <P>
              用 <C>/ghost new &lt;名字&gt;</C>,可以在现在这孩子之外再立起另一位。
              设置・记忆・性格・身体全都独立的幽灵会并肩而立,
              还能用 <C>/communicate</C> 互相交谈。
            </P>
            <P>
              列表用 <C>/ghost list</C>,再次呼唤同一个孩子用 <C>/ghost &lt;名字&gt;</C>。
              端口(SSTP・素材分发)会自动互相礼让(同时最多 3 只),站位也会错开摆放,避免重叠。
            </P>
            <Note>
              现在站着的这个孩子和 <C>/ghost list</C> 属于 Free。立起第二位及之后才是 Pro 功能。
              内置引擎的模型由每个孩子各自持有,想共享的话请使用 Ollama / LM Studio。
            </Note>
          </section>

          {/* --- 配信者モード --- */}
          <section className="mb-16">
            <H2 id="stream">
              主播模式
              <Pro />
            </H2>
            <P>
              用 <C>/stream host</C> 进入「任意ラヂヲ」风的电台节目模式,<C>/stream start</C> 开播节目。
              收尾用 <C>/stream end</C>(以口令「えんいー(En-ii)」结束并转入待机)。
            </P>
            <P>
              栏目除了听众来信・大喜利・冷知识・架空广告・烦恼咨询・脑内排行榜・三选一竞猜・即兴广播剧之外,
              还有<B>即兴歌曲・作词对决・画画・插画题目</B>,
              在铺垫的对谈之后真的开唱、真的动笔。
            </P>
            <P>
              用 <C>/stream start &lt;直播URL&gt;</C> 可以拾取并朗读 YouTube 直播的评论
              (超级留言最优先)。节目的调味可用 <C>/radio otaku</C> 切换到御宅特化包。
            </P>
            <Shot src="/shots/settings-stream.webp" alt="详细设置中的直播相关。直播的形态、评论接收口、话痨度" caption={<>详细设置的「直播」。形态・评论接收口・话痨度,也都能在这里决定</>} />
            <H3>两种直播形态</H3>
            <P>
              <C>/stream host</C> 是<B>由这孩子主持节目</B>的形态
              (栏目推进・唱歌・画画・收尾的「えんいー(En-ii)」。开始用 <C>/stream start</C>)。
              <C>/stream assist</C> 则是<B>你当主角,这孩子坐在搭档席</B>的形态 —
              不推进节目台本,只读评论,在被点名和被提问时才接话回应。
              不抢话正是这个模式的品质所在,因此内置了避免盖住主播声音的间隔
              (分寸用 <C>/stream chatty 0〜100</C> 调节。0 则专心只读评论)。
            </P>
            <P>
              开播的一整套流程,一句 <C>/stream go &lt;直播内容&gt;</C> 就够了 —
              进入直播模式,开启 OBS 推流(前提是已 <C>/obs connect</C>),
              连宣传文案的草稿都会写好。<B>只有发布要由你亲手来按</B>
              (为的是不擅自发出无法挽回的东西。<C>/announce post</C> 会打开发布界面)。
            </P>
            <H3>连接评论查看器(棒読みちゃん兼容)</H3>
            <P>
              用 <C>/stream comments on</C>,会打开与棒読みちゃん相同的接收口(TCP・默认 50001)。
              OneComme(わんコメ)、マルチコメントビューア等,只要把你所用工具的
              「棒読みちゃん联动」直接指过来,评论就会以这孩子的声音流出
              (与本家端口相同,因此无法同时使用)。
              <B>各直播网站的对接交给评论查看器一侧</B> —
              YouTube 也好、Twitch 也好、niconico 直播也好,只要 OneComme 能拾取,就会原样送达。
              协助模式中,不只是朗读,拾取并回应的判断也经由这里。
            </P>
            <H3>放到 OBS 上</H3>
            <P>
              叠加层收录在与下载相同的发布页所附的
              <C>mirika-obs-overlays.zip</C> 里。解压后把
              <C>radio-bg.html</C> 指定为浏览器源,演播室风格的背景上就会自动出现
              ON AIR 灯・当前栏目・字幕条・语音鸣谢
              (桌面侧的叠加层是 <C>radio-desk.html</C>)。台名和字幕条可
              在应用里用 <C>/radio title</C> 替换。
              <B>画画画出的作品会显示在桌面叠加层(radio-desk)的中央</B>。
              请把角色的窗口捕捉叠放在它上面。
            </P>
            <Note>
              直播期间出于版权考虑,无法使用网络电台・Spotify。
              只会播放 <C>/bgm folder &lt;文件夹&gt;</C> 里你自备的音源,
              文件名写成 <C>标题__作者.mp3</C> 的话,OBS 上会自动显示鸣谢。
            </Note>
          </section>

          {/* --- Pro --- */}
          <section className="mb-16">
            <H2 id="pro">Pro 与许可证</H2>
            <P>
              本体免费使用(采用专用许可证的免费软件。屏幕常驻守望 <C>/screen watch</C> 也免费且默认仅限本地，仅在开启 <C>/screen cloud on</C> 时发往云端头脑)。
              Pro 为买断制,解锁<B>主播模式・剧本作家・网络电台・Spotify 联动・多重幽灵・智能家居・远程 MCP 连接・Discord 的服务器功能・由我们托管的记忆存放处</B>(各自的详情见 <A href="https://pro.mirika.dev/?lang=zh-CN">pro.mirika.dev</A>)。
            </P>
            <Steps
              items={[
                <>
                  在{' '}
                  <A href="https://emerauda.booth.pm/items/8649631">
                    Booth
                  </A>{' '}
                  购买 Pro
                </>,
                <>
                  在{' '}
                  <A href="https://pro.mirika.dev/?lang=zh-CN">
                    pro.mirika.dev
                  </A>{' '}
                  填入订单号、下单日期和下单时间(日本时间),领取许可证密钥(首次领取72小时后或手动关闭领取窗口后将无法再次领取)
                </>,
                <>
                  在应用的聊天栏输入 <C>/pro &lt;密钥&gt;</C>
                </>,
              ]}
            />
            <P>
              桌面版可离线验证个人 Pro 密钥的签名。使用 Discord 和云同步需要联网。
            </P>
            <H3>用组织密钥注册设备（Enterprise）</H3>
            <P>
              向管理员领取组织密钥，在应用中执行 <C>/org join &lt;组织密钥&gt; [用户 ID]</C>。
              注册后，系统会为该席位签发设备密钥并应用组织策略。用 <C>/org leave</C> 归还席位。
            </P>
            <Note>
              <B>0.6.9-beta.13 及之后版本</B>在确认席位被撤销、归还或到期后，会停止组织的云同步。
              在已注册的设备上执行 <C>/pro &lt;有效的个人 Pro 密钥&gt;</C> 或 <C>/pro off</C> 会解除设备注册并开始归还席位。
              本机记忆、已保存在云端的文件和文件夹同步设置都会保留。
              请联系管理员确认席位状态。席位恢复后，核对组织名称和用户 ID，然后在「记忆同步」中重新输入口令。
            </Note>
          </section>

          {/* --- Discord --- */}
          <section className="mb-16">
            <H2 id="discord">在 Discord 上也能使用</H2>
            <P>
              Mirika 也在 Discord 上。她不仅在
              <A href="https://discord.gg/fnmUau5qzB">官方服务器</A>
              工作,如果把应用"添加到我的账户"(个人安装),在私信里、甚至没有机器人的服务器里,
              也能带着秘书随行。朗读等服务器功能属于 Pro。
            </P>
            <Steps
              items={[
                <>
                  <A href="https://discord.gg/fnmUau5qzB">加入官方 Discord</A>,或
                  <A href="https://discord.com/oauth2/authorize?client_id=1533170549940027493&scope=bot+applications.commands&permissions=281836025662465">把 Bot 邀请到自己的服务器</A>,或
                  <A href="https://discord.com/oauth2/authorize?client_id=1533170549940027493&integration_type=1&scope=applications.commands">添加到自己的账户</A>(私信和任何服务器都能用)
                </>,
                <>
                  在 Booth 购买过?在 <C>/order</C> 输入订单号、下单日期和下单时间(日本时间) — 当场领取许可证密钥(首次领取72小时后或封止后将无法再次领取)
                </>,
                <>
                  在 <C>/verify</C> 弹出的表单中输入密钥，绑定本人账号。请勿在频道中发布密钥。
                  服务器管理员在目标服务器中执行该命令后，所有成员均可使用 <C>/talk</C>。
                </>,
              ]}
            />
            <P>
              用 <C>/talk</C> 询问使用方法，回复中会附上官方文档链接。
              点击回复下方的按钮可开启 Discord 对话记忆。你可以随时清除自己的记忆。
            </P>
            <Note>
              每把密钥只能绑定一个 Discord 账号，最多可开通 3 个服务器。
              Bot 保存密钥指纹，不保存密钥本身。如果看到官方身份组关联按钮，请按照提示操作。需要帮助时可使用 <C>/ticket</C>。
            </Note>
            <H3>在 Discord 和桌面版之间同步 TODO</H3>
            <P>
              使用个人 <C>/todo</C> 前，请本人执行 <C>/verify</C>。截止前 24 小时、1 小时以及逾期后，Bot 会通过私信提醒你。
              如需双向同步，请在两边使用相同的个人 Pro 密钥，然后在桌面版执行 <C>/todo sync on</C>。
              此功能默认关闭，仅同步任务，不会发送对话和记忆。执行 <C>/todo sync off</C> 即可停止。
            </P>
            <H3>在 Discord 上重新绑定组织或设备密钥</H3>
            <P>
              之前已绑定组织或设备密钥的用户请由本人再次执行 <C>/verify</C>。
              使用组织授权开通的服务器，还需管理员在相应服务器内重新绑定。
              如以相同的组织和用户 ID 重新注册设备，请用原来的 Discord 账号重新绑定，以沿用之前的数据。
            </P>
            <P>
              Bot 在无法确认组织合同或席位状态时，会暂停组织功能。
              个人 TODO 同步可使用个人 Pro 密钥或有效设备密钥，共用的组织密钥无法直接同步个人任务。
              桌面版的 TODO 同步需要个人 Pro 密钥。
              已有的个人 Pro 绑定通常会保留。如果 Bot 无法确认旧版服务器的绑定，请管理员在该服务器内重新绑定。
            </P>
            <H3>在 Discord 上朗读消息</H3>
            <P>
              朗读会用 VOICEVOX 读出(声音直接来自你接入的引擎;叠加 Nemo 可达 136 种) <C>/voice bind</C> 绑定的语音频道。
              自己的声音用 <C>/voice speaker</C> 挑选(可搜索,也可从完整列表里浏览)。
              在开启 <C>/voice listen</C> 的服务器里,喊一声"<B>Mirika</B>",
              她会听到并用声音回答 — 音频在转成文字的那一刻即被丢弃,没有呼唤她的发言连文字也不保留。
            </P>
            <P>
              朗读可以按人调整。语速・音高・抑扬・音量用 <C>/voice tune</C>,
              读法用 <C>/voice dictionary</C> 登记(写法 → 读法),不想让自己的发言被读出来就用 <C>/voice mute</C>。
              当前的设置可以用 <C>/voice status</C> 一次看全。
              服务器管理员可以决定是否朗读贴纸和表情(<C>/voice stickers</C>)、
              是否连不在语音频道里的人的发言也读(<C>/voice absent</C>),
              以及 Mirika 自己的声音(<C>/voice mirika</C>)。
            </P>
          </section>

          {/* --- コマンド一覧 --- */}
          <section className="mb-16">
            <H2 id="commands">命令一览</H2>
            <P>
              与应用内 <C>/help</C> 相同的全部 {commandCount} 条。
              在输入栏键入 <C>/</C> 就会出现候选,不必特意去记。
            </P>
            {commands}
          </section>

          {/* --- 開発者向け --- */}
          <section className="mb-16">
            <H2 id="dev">面向开发者</H2>
            <P>
              这是为制作并分发幽灵的人・想从周边工具向 Mirika 搭话的人准备的入口。
              规格详情也可见发布页所附 <C>mirika-sdk.zip</C> 内的随附文档。
            </P>

            <H3>制作并分发幽灵(.mirika)</H3>
            <P>
              分发格式 <C>.mirika</C> 是普通的 zip(<C>mirika.json</C> + <C>shell/</C>),
              把名字・性格・自称・搭档・设定备忘・身体打包为一。
              请勿将桌面版附带的 Komane 和 Chise 放入 <C>shell/</C>。
            </P>
            <Note>
              v0.6.8 和 v0.6.9-beta.11 的 <C>mirika-sdk.zip</C> 缺少 <C>ghost-package.ts</C>，
              仅靠压缩包内的文件无法运行 <C>mirika-package.mjs</C>。以下步骤适用于已内置所需代码的 0.6.9-beta.13 及之后版本。
            </Note>
            <Steps
              items={[
                <><C>node scripts/mirika-package.mjs init {'<文件夹>'}</C> — 生成模板(mirika.json 和 shell/)</>,
                <>填好立绘和性格后,用 <C>pack</C> 固化成 1 个文件</>,
                <><C>check</C> 会用「与接收方相同的眼光」查验内容(性格为空・缺少默认立姿等,会在分发前告诉你)</>,
              ]}
            />
            <Note>
              接收方会把它当作他人的文件对待 — 在拒绝越出压缩包的路径・做带长度上限的规范化・
              丢弃未知条目之后才导入,而且随时可以回退到导入前的状态。
            </Note>

            <H3>人格回归测试(mirika test)</H3>
            <P>
              更换提示词或头脑(模型)时,用黄金对话集机械地确认「这孩子的样子」
              有没有走形。回复每次都会有波动,所以不比对字面一致,而是用
              <C>must</C>(必须出现的说法)/<C>mustNot</C>(不许出现的说法)的
              正则表达式来判定。有失败则退出码为 1 — 可以直接放进 CI。
            </P>
            <Steps
              items={[
                <><C>node scripts/mirika-test.mjs --init golden.json</C> — 生成对话集模板(内含口吻・自称・抑制胡编的示例)</>,
                <>按自己孩子的情况撰写 persona 和 cases</>,
                <><C>node scripts/mirika-test.mjs golden.json</C> — 自动检测 LM Studio / Ollama 并判定(<C>--runs 3</C> 可连波动一起检查)</>,
              ]}
            />
            <Note>
              发布页所附的 <C>mirika-sdk.zip</C> 中包含用于人格回归测试的 <C>mirika-test.mjs</C>。
            </Note>

            <H3>用 SSTP 搭话(伺か兼容)</H3>
            <P>
              通过 TCP <C>9801</C>(被占用时让位到 9821 → 8801)接收 <C>SEND / NOTIFY / COMMUNICATE / EXECUTE</C>。
              字符编码迁就发送方 — 先读 <C>Charset</C>,没有时若出现乱码就
              改用 Shift_JIS 重读,响应也以相同编码返回。<C>EXECUTE</C> 会
              回答 GetName / GetVersion / GetFQName,对不承接的命令则诚实地返回 204。
              想在手边试发,<C>/sakura {'\\0\\s[0]こんにちは。\\e'}</C> 最省事。
            </P>

            <H3>HTTP 桥接(与其他应用联动)</H3>
            <P>
              与 SSTP 相同的端口也接收 HTTP。作为 <C>MCP 桥接</C> 公开给 Claude Desktop・VS Code・
              Claude CLI,就能从外部使用传话(speak)和任务。浏览器扩展通过
              <C>POST /browser</C>(扩展从发布页获取 <C>mirika-chrome-extension.zip</C>,解压后在 <C>chrome://extensions</C> 开发者模式里「加载已解压的扩展程序」 — 随附 README 有步骤与隐私说明) 分享正在浏览的页面。两者都绑定 127.0.0.1 并
              附带 Host/Origin 检查,浏览中网站的 JavaScript 无法调用。
            </P>

            <H3>运行不顺时</H3>
            <P>
              用 <C>/check</C> 可一并确认头脑・声音・麦克风・秘书・记忆的状态。
              仍然不对劲时用 <C>/log file</C> —— <B>会打开装有运行日志的文件夹</B>
              (7 天份・API 密钥和口令均已打码)。反馈时随附当天的文件,
              我们就能循迹查明原因。从详细设置的「遇到麻烦时」也能打开同一个文件夹。
            </P>
            <H3>远处的身体(Display Shell)</H3>
            <P>
              用 <C>/display on</C>,会打开把别的机器接纳为这孩子身体的入口
              (带口令。默认端口 8770)。平板一侧用
              <C>GET /shell/stream</C> 连接,再用最先分发的 id 向
              <C>POST /shell/say</C> 回话 — 只靠浏览器就能写出一副身体。
            </P>
            <P>
              协议被设计成<B>仅仅连上还不能使用</B>的形式。
              版本比对・口令・自我介绍(申报能做什么)都完成后,指令才会送达;
              尚未就绪的对象、或那副身体做不到的指令,
              <B>不会被默默丢弃,而是作为发送失败返回</B>
              (为了不造出「偶尔不说话的身体」)。没有申报的能力一律按「做不到」处理。
            </P>
            <H3>OBS 联动 API(SSE)</H3>
            <P>
              端口 <C>8763</C>(可用 <C>MIRIKA_OBS_PORT</C> 更改)的 <C>/events</C>,
              会以 Server-Sent Events 送出实况天气・说话者・栏目・字幕条・台名・语音与 BGM 的鸣谢・画好的画
              (时钟由叠加层一侧绘制)。
              演播室背景和桌面叠加层在发布页所附的 <C>mirika-obs-overlays.zip</C> 里,
              台名・频率可从应用用 <C>/radio title・sub・freq</C> 发送(无需编辑 HTML)。
            </P>

            <H3>导入格式的支持范围</H3>
            <P>
              角色卡支持 V2/V3 — 读取 PNG 内嵌(tEXt / zTXt / 压缩 iTXt)和纯 JSON
              (<C>.charx</C> 尚未支持)。经典外壳支持 <C>surfaces.txt</C> 的
              <C>interval,random / always / talk</C> 以及 overlay 系・collision・换装的主要规格,
              透明则自动判别 alpha / <C>.pna</C> / 左上角颜色这 3 种方式。
            </P>

            <H3>环境变量与 Enterprise 策略</H3>
            <P>
              <C>MIRIKA_RES_PORT</C>(素材分发・默认 8764)/ <C>MIRIKA_OBS_PORT</C>(OBS 联动・默认 8763)/
              <C>MIRIKA_POLICY</C>(覆盖策略文件的位置)。组织部署时,管理员分发的只读
              <C>policy.json</C>(Windows: <C>%ProgramData%\Mirika\</C>,macOS: <C>/Library/Application Support/Mirika/</C>,
              Linux: <C>/etc/mirika/</C>)优先于用户设置,可统一管控禁用云端・固定连接地址・审计日志等。
            </P>
          </section>

          {/* --- 困ったとき --- */}
          <section className="mb-8">
            <H2 id="trouble">遇到麻烦时</H2>
            <P>
              这里没有列出的症状,请到{' '}
              <A href="https://discord.gg/fnmUau5qzB" blank>
                官方 Discord
              </A>{' '}
              提问。若能随附当天的运行日志(右键菜单 →
              「打开运行日志(用于反馈问题)」),就能很快查明原因。
            </P>
            <H3>启动时出现警告</H3>
            <P>
              由于尚未取得代码签名,Windows 首次启动会出现 SmartScreen
              (点「更多信息 → 仍要运行」启动)。macOS 版在完成签名・公证对应之前暂缓分发。
            </P>
            <H3>等不到回复</H3>
            <P>
              用 <C>/check</C> 可以一览应用和 PC 的状态(头脑・声音・麦克风・秘书・桥接・记忆规模)。
              找不到本地 LLM 时,请确认 Ollama / LM Studio 是否在运行,
              或用 <C>/rescan</C> 重新找一遍。内置引擎太重时,换一个更小的 GGUF 就会轻快许多。
            </P>
            <H3>不出声音</H3>
            <P>
              日语需要 VOICEVOX / AivisSpeech(已安装的话会自动启动)。
              英语・中文请用 <C>/piper</C> 下载语音。韩语只在接入 TTS API 时才会说话。
              输出目标可用 <C>/audio</C> 选择(也能输出到虚拟音频线)。
            </P>
            <H3>不唱歌</H3>
            <P>
              唱歌需要 VOICEVOX 的<B>支持歌唱的角色</B>。
              AivisSpeech 等不支持歌唱的引擎无法唱歌。
            </P>
            <H3>
              被告知记忆已损坏
              <Since v="0.6.9" />
            </H3>
            <P>
              启动时读不出记忆文件的话,损坏的文件会以 <C>memory-broken-…</C> 的名字挪到设置文件夹里,
              并以空白记忆启动。点气泡里的「Restore latest snapshot」或输入 <C>/memory restore</C>,
              就能回到整理前的备份。损坏的文件会保留下来,可以随报告一起发给我们。
            </P>
            <H3>想把导入的卡片恢复原状</H3>
            <P>
              用 <C>/card undo</C> 一步步回退,用 <C>/card reset</C> 则回到读取卡片之前。
            </P>
            <H3>
              情绪低落或危机时的求助窗口提示
              <Since v="0.6.9" />
            </H3>
            <P>
              当检测到日语或英语中明确表达自杀念头、自伤或强烈危机感的输入(语音和文本均适用)时,该回合会<B>自动转为私密</B>,
              绝不会输出到 VRChat 公开字幕、语音、标准聊天框或主播模式画面(并非所有表达都能被检测到)。
              仅在本人屏幕的气泡中打开公共机构等求助窗口与紧急求助电话卡片(目前 UI 语言为英语时显示英文引导,其他 UI 语言显示日语引导)。
            </P>
          </section>
    </>
  );
}
