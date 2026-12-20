import type { ReactNode } from 'react';
import { A, B, C, H2, H3, Note, P, Pro, Shot, Since, Steps } from './docs-ui';

/** 使い方ドキュメント本文(英語)。構成と JSX の形は docs-body-ja.tsx(正)に揃える。 */

export function DocsBodyEn({ commands, commandCount }: { commands: ReactNode; commandCount: number }) {
  return (
    <>
          {/* --- はじめに --- */}
          <section className="mb-16">
            <H2 id="start">Getting started</H2>
            <P>
              Mirika is a character (a ghost) who lives on your desktop.
              The default setup is fully local: no API fees, and your conversations never leave your machine.
            </P>
            <Steps
              items={[
                <>
                  <A href="/#download">
                    Download
                  </A>{' '}
                  and install it (Windows / Linux; macOS is still in preparation, pending code signing).
                  Windows comes in two editions — <B>pick the CUDA-bundled one (-cuda.exe) if you have an NVIDIA
                  GPU</B> (the standard edition also fetches CUDA automatically on first boot when NVIDIA is
                  detected)
                </>,
                <>
                  Launch it, and the default girl (Komane) stands at the bottom right of your desktop. The bundled VRMs are
                  the main ghost "Komane" and the partner "Chise (TKSP)", both works by{' '}
                  <A href="https://goho-cheat-vrc.booth.pm/" blank>
                    VRC合法チート研究会
                  </A>{' '}
                  bundled with the creator's kind permission (redistributing the models is not allowed)
                </>,
                <>
                  Connect a brain (an LLM). If <C>Ollama</C> or <C>LM Studio</C> is running, it is found automatically.
                  With neither around, "Brain" → "Built-in engine" in the right-click menu sets one up on the spot
                </>,
                <>Talk to her in the input box. If you want her to speak out loud, just install VOICEVOX or AivisSpeech and she talks</>,
              ]}
            />
            <Note>
              <B>The basics</B> — grab and drag to move her, right-click for the menu.
              Drop a <C>.vrm</C> or <C>.pmx</C> (MMD) onto her window and she changes into it (double-click has nothing assigned to it).
              Petting counts <B>only when you move your hand back and forth around her head or chest</B> —
              merely passing over her gets no reaction (and it is not counted while she is tucked away or under a fullscreen app).
              When you want her out of the way for a while, use "Tuck her away" in the menu; bring her back from the tray icon.
              Type <C>/</C> in the input box and command suggestions appear (↑↓ to select, Tab / Enter to complete).
              When no suggestions are showing, ↑↓ walks through your input history.
            </Note>
            <P>
              If you get stuck, head to{' '}<A href="#trouble">"When something goes wrong"</A>.{' '}
              <C>/check</C> tells you the current state all at once (brain, voice, mic, secretary, memory).
            </P>
          </section>

          {/* --- 頭脳 --- */}
          <section className="mb-16">
            <H2 id="brain">Connecting a brain (LLM)</H2>
            <P>There are three tiers of connection. All of them can be switched right from the chat box.</P>
            <H3>The built-in engine (the easiest)</H3>
            <P>
              <C>/brain embedded</C>, or use the right-click menu. It runs entirely inside the app.{' '}
              <B>A model sized to fit your PC is chosen automatically</B> — an 8 GB VRAM
              class gets Gemma 4 E4B (about 5 GB), 12 GB+ gets 12B (4-bit, about 6.7 GB), and smaller machines step down to E2B (about 3 GB).
              If you have a 16 GB or 24 GB class GPU, <B>she asks whether to download something bigger</B> (26B-A4B / 31B).
              The reason for the choice is recorded in the activity log. If you already have a GGUF, "Open GGUF…" lets you use it.
              The current backend (CUDA / Vulkan / CPU) and the GPU usage are visible and adjustable
              in the right-click built-in engine menu.
            </P>
            <H3>Local runtimes (recommended)</H3>
            <P>
              Ollama (11434) and LM Studio (1234) are <B>detected automatically while running</B>.
              Pick a model with <C>/model &lt;name&gt;</C>, set the endpoint by hand with <C>/endpoint &lt;URL&gt;</C>,
              and search again with <C>/rescan</C>.
            </P>
            <H3>Cloud (optional, opt-in)</H3>
            <P>
              A single command, like <C>/brain chatgpt &lt;API key&gt;</C>. Claude, Gemini, Grok, and OpenRouter take the same form,
              and you can also register Cloud API keys or a Custom OpenAI-compatible LLM (<C>/brain custom</C>) directly in <B>Settings → Brain</B> or pick models from the hover submenu.
              <B>Three subscription CLIs</B> work with no API key at all — <C>/brain claude</C> (Claude Code),
              <C>/brain antigravity</C> (agy) and <C>/brain codex</C>: install the CLI, log in, and it becomes the
              brain as-is (<B>CLIs living inside WSL are found automatically</B>).
              To stay local as usual but have just this one question thought through in the cloud, use <C>/cloud &lt;question&gt;</C>.
            </P>
            <P>
              <Since v="0.6.9" /> (0.6.9-beta.14+) — <C>/brain claude</C> (both chat and MCP tool execution) runs in a dedicated working folder with{' '}
              <C>--strict-mcp-config --setting-sources local</C>, excluding user-level{' '}
              <C>~/.claude/CLAUDE.md</C>, <C>settings.json</C> (including <C>env</C> and <C>apiKeyHelper</C>), and hooks while keeping your OAuth login intact.
              A Claude CLI version supporting <C>--setting-sources</C> is required (older versions fail on the unrecognized flag; for custom endpoints or custom authentication, use an API key or <C>/brain custom</C>).
            </P>
            <Note>
              API keys are encrypted with the OS safe storage before being saved (the <C>enc:</C> format).
              On a machine without a keyring they cannot be encrypted, so she tells you they are being kept in plain text,
              both when you hand a key over and again at startup.
            </Note>
            <H3>
              Which brain is answering right now
              <Since v="0.6.9" />
            </H3>
            <P>
              <C>/status</C> shows not only the brain's name but also <B>where it runs</B> (this PC, another PC on your LAN, or the cloud).
              An LM Studio running on a different PC is no longer called "this PC," and automatic screen captures are not sent there.
              Every reply in the chat log (<C>/log</C>) also carries a tag saying which brain produced it.
              Models downloaded for the built-in engine are <B>checked against the publisher's SHA-256</B> afterwards
              (on a mismatch the file is deleted and she stops; fetching it again is left to you).
              If a cloud brain hits its usage limit, she lets you know with the reset time and temporarily switches to an idle local brain so conversations can continue (while VRChat is active, she avoids brains sharing the same PC GPU and never downloads missing models on her own; switching back to the cloud after reset is always up to you).
            </P>
          </section>

          {/* --- 声 --- */}
          <section className="mb-16">
            <H2 id="voice">Voice and microphone</H2>
            <H3>Making her speak</H3>
            <P>
              For <B>Japanese</B>, installing{' '}
              <A href="https://voicevox.hiroshiba.jp/">
                VOICEVOX
              </A>{' '}
              or{' '}
              <A href="https://aivis-project.com/">
                AivisSpeech
              </A>{' '}
              is all it takes. Mirika starts and stops the engine behind the scenes.
              List voices with <C>/voice list</C>, switch with <C>/voice &lt;ID&gt;</C> (for the partner, <C>/partner voice</C>).
              Misreadings can be corrected like <C>/read 早急 さっきゅう</C>.
            </P>
            <P>
              <B>English and Chinese</B> use the built-in Piper. <C>/piper</C> downloads just what you need.{' '}
              <B>Korean</B> has no local voice, so it is subtitles only (silent).
            </P>
            <H3>Overriding with a TTS API</H3>
            <P>
              Point <C>/tts &lt;base URL&gt; [model]</C> at an OpenAI-compatible speech synthesis service and she speaks{' '}
              <B>every language, Korean included,</B> with that voice (kokoro, GPT-SoVITS, and so on).
              Once a URL is set, the voice list is fetched, and you can pick from the main and partner dropdowns in Settings. <C>/tts off</C> switches back.
            </P>
            <H3>Listening</H3>
            <P>
              Press the 🎤 in the input box and speak (push-to-talk), or use <C>/mic always</C> for always-on standby.
              While on standby she only picks up utterances that call her by name. The model is chosen automatically from your PC's specs and can be changed with <C>/mic model</C>.
            </P>
            <P>
              Drag and drop an <B>audio file</B> (mp3 / wav / m4a / ogg / opus / flac)
              and she transcribes the whole thing and returns <B>a summary and her impressions</B>{' '}
              (up to 15 minutes; accuracy depends on the same Whisper model as the mic).
            </P>
          </section>

          {/* --- 身体 --- */}
          <section className="mb-16">
            <H2 id="body">Body (shell)</H2>
            <P>The main ghost and the partner each choose from four kinds of body (mixing is fine). For classic Ukagaka shells, see the "Ukagaka compatibility" section.</P>
            <H3>VRM (3D)</H3>
            <P>
              <C>/shell vrm [file.vrm]</C>. Dropping a <C>.vrm</C> onto the character also changes her.
              Return to the default with <C>/shell vrm default</C>. Drop a <C>.vrma</C> to try out a motion.
            </P>
            <H3>MMD (PMX)</H3>
            <P>
              Just drop a <C>.pmx</C> onto the character and she changes into it (also via <C>/shell mmd &lt;file.pmx&gt;</C> or
              "Open model…" in the menu). Textures are picked up automatically from the model's folder,
              and she is still wearing it on the next launch. <B>Drop a <C>.vmd</C> while she wears one, and she dances that motion</B>{' '}
              (mouth and eye morphs move too). Toon shading and sphere-map sheen are supported.
              Blinking, lip sync, gaze, gestures, and sitting on window edges work just as with VRM.
              Models she cannot wear — no head bone, for example — are declined with the reason; models with no mouth or expression morphs she puts on first, then tells you so.
            </P>
            <H3>Live2D</H3>
            <P>
              <C>/shell live2d [hiyori|mao]</C>. The official samples Hiyori Momose and Mao are bundled
              (v1 is limited to the bundled models).
            </P>
            <H3>Card shell (standing art)</H3>
            <P>
              Import a character card PNG and <B>that artwork becomes her body</B>.
              To stand any image you like, use <C>/shell card &lt;image.png&gt;</C>. A transparent PNG stands as its cutout,
              and the rise and fall of breathing and a little bounce as she talks make it look alive. Return to 3D with <C>/shell vrm</C>.
            </P>
            <H3>Calling the partner</H3>
            <P>
              <C>/summon</C> brings the partner to stand alongside, and it becomes banter between the two. Send her home with <C>/dismiss</C>.
              The partner's body is chosen separately with <C>/partner shell</C> (VRM / Live2D / MMD).
            </P>
            <H3>
              Setting up the VRChat prefab (test build 0.1.0)
              <Since v="0.6.9" />
            </H3>
            <P>
              Mirika VRChat Shell starts with a standard Unity sphere.
              <B>Komane and Chise are bundled exclusively with the desktop app.</B> Do not include them in VRChat packages or redistribute them as standalone models or assets.
            </P>
            <Steps
              items={[
                <>
                  In VRChat Creator Companion (VCC), register both the{' '}
                  <A href="https://modular-avatar.nadena.dev/docs/intro" blank>
                    Modular Avatar
                  </A>{' '}
                  repository and the <A href="https://vpm.mirika.dev/" blank>Mirika official VPM repository</A> (repository URL for manual setup: <C>https://vpm.mirika.dev/index.json</C>), then add Modular Avatar and Mirika VRChat Shell to an Avatars project.
                  Use Unity 2022.3, Avatars SDK 3.7.0 or later, and Modular Avatar 1.10.0 or later.
                </>,
                <>
                  In Unity, open <B>Packages → Mirika VRChat Shell (Modular Avatar) → Prefabs</B>.
                  Drag one <C>Mirika_ShellRoot.prefab</C> directly under the root of an avatar with a Chest bone.
                </>,
                <>
                  To change the appearance, disable <C>Mirika_PlaceholderOrb</C> inside <C>MirikaVisualSlot</C>.
                  Add a model you have permission to use in VRChat under the same parent.
                </>,
                <>
                  Enable OSC in VRChat and run <C>/vrchat on</C> in the desktop app.
                  Use <B>Mirika → Show Mirika</B> on the avatar to toggle visibility.
                </>,
              ]}
            />
            <P>
              When sharing captions in VRChat, she displays a thinking caption while generating a reply and automatically adds voice credits for VOICEVOX / AivisSpeech (normalized to each voice's terms). Avatars with the dedicated credit line show them as a 2-row strip outside the main bubble with a <B>Mirika → Credit Right</B> side toggle.
              It also supports <C>/vrchat share voice</C>, <C>/vrchat chatbox on|off</C> (standard Chatbox), and <C>/vrchat diary</C> (outing diary).
            </P>
            <Note>
              While VRChat integration is active, <C>vram-guard</C> immediately unloads the embedded LLM (23–27 ms measured) and pauses the 3D render loop.
              As a known limit, Electron’s <C>gpu-process</C> (~2,047.4 MB) and <C>VideoCaptureService</C> (~16.3 MB) remain resident on the same GPU.
            </Note>
            <H3>
              OyasumiVR sleep sync &amp; sleep mode <Since v="0.6.9" />
            </H3>
            <P>
              While VRChat integration is enabled, Mirika watches OyasumiVR’s local OSCQuery endpoint (<C>/OyasumiVR/SleepMode</C>) read-only and automatically mirrors its Sleep Mode state (toggleable via <B>Sync sleep state from OyasumiVR</B> under <B>VRChat &amp; Links</B> in Settings).
              It never reads OyasumiVR’s internal config files, and sleep-state polling stays strictly on localhost (<C>127.0.0.1</C>) on the same PC (local mDNS is used only for port discovery).
            </P>
            <P>
              When woken with a wake phrase (such as “good morning”), temporary OyasumiVR disconnects or reconnects will not put her back to sleep until OyasumiVR reports awake once.
              You can also toggle sleep mode manually with <C>/sleep on|off</C>, and control VRChat join/leave whispers during sleep with <C>/sleep presence on|off</C> or <B>Whisper join/leave while sleeping</B> in Settings.
            </P>
          </section>

          {/* --- 人格と記憶 --- */}
          <section className="mb-16">
            <H2 id="persona">Persona and memory</H2>
            <P>
              Rewrite her name with <C>/name</C>, her first-person pronoun with <C>/first</C>, and her personality with <C>/persona &lt;description&gt;</C>.
              To pick from samples, <C>/persona sample</C> (cheerful childhood friend, tsundere, butler-style, and more).
              Switch everyday small-talk flavor between <C>/talk otaku</C> and <C>/talk general</C>.
              For the partner it is <C>/partner</C> <C>/partner first</C> <C>/partner persona</C> respectively.
            </P>
            <P>
              Anything you put into <B>lore notes</B> (<C>/lore add &lt;key&gt; &lt;content&gt;</C>)
              is reliably recalled whenever the topic comes up. A key can also be a regular expression, written as <C>/…/</C>.
            </P>
            <P>
              Conversations remain in SQLite as long-term memory and are organized overnight.
              See how deep the bond runs with <C>/bond</C>. Even things from more than two days ago come back when you ask.
            </P>
            <H3>Affection takes years to grow</H3>
            <P>
              Affection is not a running total of messages. It runs on <B>two layers — bond (years) and mood (days)</B>.
              Only so much can grow in a single day, and each step gets heavier the closer you are, so "family" is years away.
            </P>
            <Note>
              <B>It can go down, too.</B> Stay away and distance forms (from about three days, faster past two weeks);
              a run of rainy days wears her down, too much petting tires her, and the same story twice moves nothing. Some days she is simply
              off for no reason (a biorhythm running from the day you met). But <B>she never returns to a stranger</B> —
              half of the highest stage you reached is the floor, and part of what was lost comes back faster once you meet again.
              How much petting is welcome depends on how close you already are.
            </Note>
            <P>
              <C>/bond</C> shows no numbers. Beside the days since you met, the message count and what she remembers, it returns the stage (★)
              and a <B>feeling</B>: "we have been growing closer lately", "lately: the rain kept on, and I could not quite find my energy".
              That day's mood also colours how she answers.
            </P>
            <H3>
              Memory snapshots and recovery
              <Since v="0.6.9" />
            </H3>
            <P>
              The overnight tidy-up is also the step that forgets old things, so right before it runs
              a <B>snapshot of the memory is taken automatically</B> and the newest seven are kept.
              Use <C>/memory snapshots</C> to list them and <C>/memory restore</C> to bring one back
              (the current memory is snapshotted first, then swapped in, and the app restarts).
              If the memory file turns out to be damaged at startup, it is not silently thrown away: it is set aside,
              she starts with an empty memory, and asks whether to restore from the latest snapshot.
            </P>
            <H3>Memories and all, to another machine (sync)</H3>
            <P>
              Run <C>/sync export &lt;passphrase&gt;</C> to encrypt memories, name, and personality in one file.
              On the other PC, run <C>/sync import &lt;passphrase&gt;</C> and select the file to merge both sets of memories.
              Choose at least eight characters and keep the passphrase safe. Mirika cannot recover it.
            </P>
            <P>
              For automatic sync every 15 minutes, use the same destination and passphrase on both PCs.
              Select your own shared folder for free under Memory sync in advanced settings.
              To use Mirika’s hosted storage (256 MB total, up to five devices), run <C>/sync cloud &lt;passphrase&gt;</C>
              with a personal Pro key or a valid device key from your organization. Check the result with <C>/status</C>.
            </P>
            <Note>
              Automatic sync can save your passphrase locally. Version 0.6.9-beta.11 may store it in plain text if the OS keyring is unavailable.
              In 0.6.9-beta.13+, a passphrase that cannot be encrypted lasts only until you quit the app.
            </Note>
            <Shot src="/shots/settings-sync.webp" alt="Memory sync in the advanced settings: the passphrase, export and import, and where memories are kept" caption={<>"Memory sync" in the advanced settings. Export, import, and choosing where memories are kept can also be done from here</>} />
          </section>

          {/* --- AI秘書 --- */}
          <section className="mb-16">
            <H2 id="secretary">AI secretary</H2>
            <P>
              Connect over MCP and she becomes a secretary who speaks through her persona. Gmail, Calendar, and Drive connect
              with just a preset name, like <C>/mcp add gmail</C> (the first time opens Google's consent screen in your browser).
              Remote MCP servers support <B>generic OAuth 2.1 (DCR + PKCE S256)</B> and can be added, re-authenticated, or removed from Settings → "VRChat & Integrations".
              Any connected server exposing <C>get_changes</C> (<C>readOnlyHint: true</C> required; optional <C>get_rules</C> / <C>get_my_status</C>) is automatically polled by the secretary using an isolated, tool-disabled notification turn.
              If an MCP server drops due to a transient error or mid-session disconnect, Mirika automatically reconnects using exponential backoff (~30 s → ~60 s → … → max 10 min, ±15% jitter) and a 60-second watchdog (stopping on auth, permanent, or policy errors, and never opening the browser OAuth consent screen unattended).
            </P>
            <P>
              Control sleep mode with <C>/sleep on|off</C> and toggle join/leave whispers during sleep with <C>/sleep presence on|off</C>.
            </P>
            <P>
              <B>Anything that reaches outside is confirmed before it runs</B>
              <Since v="0.6.9" /> — tools that send, delete, create, or change something
              (sending an email, writing a file) stop and show you the target and the content in the balloon.
              Press "Run it" or type <C>/ok</C> (just saying "yes" works too) to go ahead,
              or press "Cancel" or type <C>/no</C> to drop it. Starting a different topic also drops it, and the request expires after 10 minutes.
              For a tool you would rather not be asked about every time, "Always allow" (<C>/ok always</C>) marks it as trusted,
              and <C>/mcp trust</C> lists the trusted tools and lets you take that back.
              Read-only tools and the built-in ones (tasks and the like) keep running without a prompt, as before.
            </P>
            <P>
              Tasks are <C>/todo</C>, periodic checks and the morning briefing are <C>/secretary brief</C>,
              full-text search over your machine (local RAG) is <C>/rag &lt;folder&gt;</C>.
              Show her your screen with <C>/screen</C>; screen watch is <C>/screen watch on</C>.
              Auto screen captures are <B>handed only to on-device brains</B> — showing them to a
              cloud API or CLI brain needs an explicit <C>/screen cloud on</C> (off by default: your screen never leaves the machine).
            </P>
            <Shot src="/shots/settings-secretary.webp" alt="The AI secretary in the advanced settings: periodic checks, the briefing, screen watch, mail watch" caption={<>"AI secretary" in the advanced settings. The interval of periodic checks and the screen-watch toggle can be set right here as well</>} />
            <P>
              Messages are possible too — Claude Desktop or VS Code using tools by way of Mirika
              (the bridge is <C>127.0.0.1:9801</C>; if that is in use, it automatically yields to 9821, then 8801).
            </P>
            <H3>POP mail watch (Free)</H3>
            <P>
              Even without the Google integration, <C>/mail pop &lt;host[:port]&gt; &lt;user&gt; &lt;password&gt;</C>{' '}
              gets you "tell me when mail arrives." It works with any provider that offers POP over SSL (default 995),
              and she reads <B>only the headers (sender and subject)</B> —
              the body is never fetched, and the state of your inbox is never changed. New mail is announced on the periodic-check rounds.
            </P>
            <P>
              <B>Example: Yahoo! Mail (Japan)</B>:
            </P>
            <Steps
              items={[
                <>In Yahoo! Mail settings, enable <C>IMAP/POP/SMTP access</C> (it is off by default)</>,
                <>If you use two-step verification, issue an <B>app password</B> instead of your login password</>,
                <><C>/mail pop pop.mail.yahoo.co.jp your_YahooJAPAN_ID password</C> — the default port 995 (SSL) is fine as it is</>,
              ]}
            />
            <Note>
              Other providers: Gmail is <C>pop.gmail.com</C>, Outlook.com is{' '}
              <C>outlook.office365.com</C> (both 995).{' '}
              <B>Use an app password, not your everyday login password</B> —
              most providers reject the normal password once two-step verification is on.
              The connection is tested before anything is saved, so a typo leaves no settings behind.
              Passwords are stored encrypted on your machine (if the OS has no keyring, she tells you so).
            </Note>
            <H3>A webhook inlet (Free)</H3>
            <P>
              <C>/webhook on</C> issues a token, and then scripts, cron, or other apps can deliver notices to{' '}
              <C>POST http://127.0.0.1:9801/webhook</C> as JSON{' '}
              <C>{'{"token","title","text"}'}</C>.
              Like the secretary's notices, they are passed along through her persona at a quiet moment (up to 3 per minute).
            </P>
            <H3>Autonomous Missions (/mission)</H3>
            <P>
              <Since v="0.7.0" /> Runs quietly in the background against a single MCP server to monitor, draft, or (only when explicitly allowed) post directly.
              Completely independent of <C>/auto</C> and normal <C>toolTrust</C>. Configure it from Settings → &ldquo;VRChat &amp; Links&rdquo; or via{' '}
              <C>/mission add &lt;registered-server&gt; draft hybrid &lt;goal&gt;</C> (e.g. <C>2.5ch</C>){' '}
              (<C>/mission list|on|off|mode|run|log|pause|resume|stop all|remove</C>).
              Three permission tiers are supported: <C>read</C> (read &amp; summary only), <C>draft</C> (auto-draft; falls back to Mirika&apos;s local activity log if the server has no draft tool), and <C>post</C> (direct posting, explicit opt-in only).
            </P>
            <P>
              <B>Safety guardrails (Sentinel Gate, fail-closed)</B>: Destructive, payment, delete, discard, auth, and arbitrary-execution verbs, as well as{' '}
              <C>destructiveHint: true</C> and contradictory verb/annotation pairs, are always blocked.
              Approval pins the endpoint URL and each approved write tool&apos;s <C>schemaHash</C> (requiring re-approval if changed). For external writes, outbound arguments are scanned for secrets, email addresses, and local paths, backed by per-mission and server-wide (20/day) daily caps, cooldown, 24-hour dedup, a write-ahead journal (<C>mission-journal.json</C>), and <C>noRetry</C> so uncertain errors remain <C>unknown</C> to prevent double posting.
            </P>
            <Note>
              Triggers support <C>changes</C> (via <C>get_changes</C> patrol), <C>interval</C> (CLI takes minutes 5–1440), <C>daily</C> (CLI takes <C>HH:MM</C>), and <C>hybrid</C>.
              User input aborts any active run immediately; while sleeping, missions still run according to their settings and record silently to the activity log without speaking.
              <C>claude-cli</C> runs with <C>--tools &quot;&quot;</C>; <C>agy-cli</C> / <C>codex-cli</C> fall back strictly to on-device (<C>device</C>, no-redirect) embedded LLM / Ollama / LM Studio standby and refuse otherwise (never falling back to LAN or cloud).
              If a large local Ollama / LM Studio model fails to load due to low VRAM (such as while VRChat is running), Mirika excludes embedding, speech, OCR, and cloud variants, prioritizes lighter on-device models, tries up to 4 candidates in order (including the initial attempt), and remembers the working model for the session.
              The autonomous engine itself is <B>Free</B> (local stdio MCP / Google presets); remote non-Google MCP servers remain <B>Pro</B> (re-checked at runtime).
            </Note>
          </section>

          {/* --- シナリオライター --- */}
          <section className="mb-16">
            <H2 id="writer">Scenario writer (Pro)</H2>
            <P>
              A work mode for scripts and screenplays. Enter with <C>/write on</C> or the right-click menu.
              While it is on, the balloon widens into a page, and the conversational persona and emotion tags
              never leak into the manuscript.
            </P>
            <Steps
              items={[
                <>
                  Hand over a spec or plan file (drop or 📎). <B>It becomes the brief.</B> If your own plan
                  already has a skeleton or an outline, she writes from it directly — no pitching stage needed
                </>,
                <>
                  <C>/write plot &lt;subject&gt;</C> offers three deliberately different options → adopt with a
                  button → outline. <B>The plan (plot + outline) is also written to <C>scenarios/企画メモ.md</C></B>
                  and opens any time with its button
                </>,
                <>
                  Choose <B>“write it straight through”</B> or <B>“just chapter one”</B> as buttons.
                  Continuing (<C>/write next</C>) <B>reads the tail of the previous manuscript first</B>;
                  fixing (<C>/write fix</C>) reads the text before rewriting it whole
                </>,
                <>
                  Manuscripts stay as Markdown under <C>scenarios/</C> and open with a button.
                  Start fresh with <C>/write new</C> (the old plan is archived)
                </>,
              ]}
            />
            <Note>
              <C>/write status</C> tells you the current stage and offers the next step as buttons.
              The menu is stage-aware: items you cannot use yet are greyed out.
            </Note>
          </section>

          {/* --- 伺か互換 --- */}
          <section className="mb-16">
            <H2 id="ukagaka">Ukagaka compatibility</H2>
            <P>
              Scripts from classic Ukagaka (Sakura Script) run as they are.
              To try one locally: <C>{'/sakura \\0\\s[0]こんにちは。\\w4\\1おい。\\e'}</C>.
              The same port <B>receives SSTP (SEND / NOTIFY)</B>, so
              existing tools such as SSP can send scripts in (the encoding follows the
              sender — Shift_JIS-era tools work as they are).
            </P>
            <H3>Full ghost compatibility (the real SHIORI speaks)</H3>
            <P>
              <B>Drop a .nar on her</B> and the whole ghost (body and dictionary) moves in.
              In full-compat mode <B>the bundled SHIORI runs as-is</B> — Satori, YAYA, aosora
              or a homebrew DLL, whatever <C>descript.txt</C> names gets loaded without
              looking at its kind. The greeting (OnBoot), idle talk (OnAiTalk), poke
              reactions and chat-box messages (OnCommunicate) are all answered
              <B> from the ghost's own dictionary</B>. While a ghost is awake, Mirika's AI
              says nothing — she doesn't impersonate someone else's character.
              Old 32-bit DLLs run too, in a dedicated host process. Running the real DLL
              is <B>Windows-only for now</B>, but <B>Satori ghosts speak from their own dictionaries on macOS and Linux too</B> (a dictionary reader ships with the app; Windows still prefers the real DLL). YAYA, Kawari and homebrew DLLs can only wear the body there.
            </P>
            <P>
              Commands: <C>/classic</C> (list), <C>/classic &lt;name&gt;</C> (wake),
              <C>/classic sleep</C> (say goodbye and rest).
              <B>Switching never needs a re-import</B> — the ghosts you've welcomed are listed
              in the right-click menu under "Shell (body)".
            </P>
            <P>
              <B>Choices (◇) appear as buttons and name prompts are answered from the chat bar.</B>
              Script call-backs (<C>{'\\![embed,…]'}</C> / <C>{'\\![raise,…]'}</C>) are executed too,
              so stories and procedures actually move forward. <B>Their memories are never wiped</B> —
              the ghost saves through its own dictionary on exit, and re-importing the distribution
              keeps what it remembers.
            </P>
            <H3>Switching a ghost to AI (one-way)</H3>
            <P>
              <C>/classic ai &lt;name&gt;</C> is a <B>one-way ceremony that moves the ghost to
              the AI brain</B>. It asks for confirmation, and once done, re-importing the
              .nar does not revert it (dictionary files are kept, just unused — the
              author's work is never destroyed). Same face and gestures — and still its own voice:
              speech style and first-person pronouns are <B>distilled from the dictionary
              and carried across</B>. Confirmation is a button click.
            </P>
            <H3>Ghost-to-ghost communicate</H3>
            <P>
              She can <B>talk with other ghosts</B> on the same desktop.
              Speak to the neighbor with <C>/communicate &lt;words&gt;</C>, and she performs the script that comes back.
              When she receives an SSTP COMMUNICATE in turn, she replies as herself
              (your personal schedule and memories are never told to someone else's ghost).
            </P>
          </section>

          {/* --- キャラクターカード --- */}
          <section className="mb-16">
            <H2 id="card">Character cards</H2>
            <P>
              <B>Character cards (V2 / V3)</B> passed around for SillyTavern and the like
              can be imported as a persona just by dragging and dropping the PNG as-is (<C>/card &lt;file&gt;</C> does the same).
              JSON cards are supported too.
            </P>
            <Steps
              items={[
                <>Drop the card's PNG onto the character</>,
                <>Name, description, personality, scenario, and example dialogue go into her personality settings; the lorebook goes to lore notes (<C>/lore</C>)</>,
                <>With a PNG card, <B>the artwork becomes her body</B>, and she greets you with the card's first message</>,
              ]}
            />
            <Note>
              <B>Worried about overwriting?</B> If a personality you wrote yourself is in place,
              you are asked before the import goes ahead (you can also have it exported to a file first, then proceed).
              Even after importing, <C>/card undo</C> steps back one stage at a time (five steps are kept),
              and <C>/card reset</C> goes all the way back to before the card was read.
            </Note>
          </section>

          {/* --- 歌とお絵かき --- */}
          <section className="mb-16">
            <H2 id="play">Singing and drawing</H2>
            <H3>Singing</H3>
            <P>
              <C>/sing [topic]</C> makes her really sing, on a melody.
              The lyrics are written on the spot, and the tune rides the app's own nursery-rhyme-like figures.
              A VOICEVOX <B>singing-capable character</B> is required
              (with an engine that has none, she says so and does nothing).
            </P>
            <H3>Drawing</H3>
            <P>
              <C>/draw [topic]</C> has her draw and show it in the sketchbook window.
              If a local image-generation API (AUTOMATIC1111-compatible; 7860 / 7861) is running, she draws with that;
              if not, she <B>draws by hand with circles and lines</B>. Finished pictures remain in{' '}
              <C>drawings/</C> inside the settings folder.
            </P>
            <P>When the partner is around, she chimes in with a quip as the song ends or the picture is finished.</P>
          </section>

          {/* --- マルチゴースト --- */}
          <section className="mb-16">
            <H2 id="ghosts">
              Multi-ghost
              <Pro />
            </H2>
            <P>
              <C>/ghost new &lt;name&gt;</C> stands up another girl besides the current one.
              She lines up as a fully independent ghost — separate settings, memory, personality, and body —
              and they can talk to each other with <C>/communicate</C>.
            </P>
            <P>
              List them with <C>/ghost list</C>; to call the same girl again, <C>/ghost &lt;name&gt;</C>.
              Ports (SSTP, asset serving) are yielded automatically (up to 3 ghosts at once), and standing positions are offset so they do not overlap.
            </P>
            <Note>
              The girl already standing and <C>/ghost list</C> are Free. Standing up a second ghost and beyond is the Pro feature.
              Each girl keeps her own built-in engine model, so if you want to share one, use Ollama / LM Studio.
            </Note>
          </section>

          {/* --- 配信者モード --- */}
          <section className="mb-16">
            <H2 id="stream">
              Streamer mode
              <Pro />
            </H2>
            <P>
              <C>/stream host</C> enters the radio-show style program mode, and <C>/stream start</C> opens the show.
              Close with <C>/stream end</C> (she ends on the sign-off "En-ii" and goes to standby).
            </P>
            <P>
              The segments are listener letters, ogiri comedy prompts, trivia, fictional commercials, an advice corner, in-her-head rankings, three-choice quizzes, and improv drama — plus{' '}
              <B>improvised songs, lyric-writing battles, drawing, and illustration prompts</B>,
              where after the warm-up banter she really sings and really draws.
            </P>
            <P>
              <C>/stream start &lt;live URL&gt;</C> picks up YouTube Live comments and reads them out
              (Super Chats come first). The show's flavoring can be switched to the otaku-focused pack with <C>/radio otaku</C>.
            </P>
            <Shot src="/shots/settings-stream.webp" alt="Streaming options in the advanced settings: the stream shape, the comment inlet, chattiness" caption={<>"Streaming" in the advanced settings. The shape, the comment inlet, and chattiness can be decided from here as well</>} />
            <H3>Two shapes of streaming</H3>
            <P>
              <C>/stream host</C> is the shape where <B>she runs her own show</B>{' '}
              (segment hosting, songs, drawing, and the closing "En-ii"; begin with <C>/stream start</C>).{' '}
              <C>/stream assist</C> is the shape where <B>you are the star and she takes the sidekick seat</B> —
              no show script; she reads comments and picks things up only when called or when asked a question.
              Not talking too much is the whole quality of this mode, so pauses are built in to keep her off the streamer's voice
              (tune it with <C>/stream chatty 0〜100</C>; at 0 she sticks strictly to reading).
            </P>
            <P>
              The whole going-live sequence is one line, <C>/stream go &lt;what the stream is about&gt;</C> —
              she enters stream mode, starts the OBS stream (if <C>/obs connect</C> is done),
              and even drafts the announcement. <B>Posting is the one thing you press yourself</B>{' '}
              (so nothing irreversible is fired off on its own; <C>/announce post</C> opens the posting screen).
            </P>
            <H3>Connecting a comment viewer (Bouyomi-chan compatible)</H3>
            <P>
              <C>/stream comments on</C> opens the same inlet as Bouyomi-chan (TCP, default 50001).
              Point the "Bouyomi-chan integration" of the tool you already use — OneComme, MultiCommentViewer, and the like —
              straight at it, and comments flow out in her voice
              (it is the same port as the original, so the two cannot run at once).{' '}
              <B>Per-site support is left to the comment viewer</B> —
              YouTube, Twitch, Niconico Live: whatever OneComme can pick up arrives as it is.
              In assist mode, the judgment to pick up and reply — not just read aloud — also passes through here.
            </P>
            <H3>Putting her on OBS</H3>
            <P>
              The overlays are in{' '}
              <C>mirika-obs-overlays.zip</C>, attached to the same release page as the download. Unzip it and set{' '}
              <C>radio-bg.html</C> as a browser source, and a studio-style backdrop shows an
              ON AIR lamp, the current segment, the ticker, and voice credits automatically
              (the desk-side overlay is <C>radio-desk.html</C>). The station name and ticker can be
              swapped from the app with <C>/radio title</C>.{' '}
              <B>Pictures she draws are shown in the middle of the desk overlay (radio-desk)</B>.
              Layer a window capture of the character on top of it.
            </P>
            <Note>
              While streaming, internet radio and Spotify are unavailable for rights reasons.
              Only your own audio from <C>/bgm folder &lt;folder&gt;</C> plays, and
              naming a file <C>Title__Artist.mp3</C> gets its credit shown in OBS automatically.
            </Note>
          </section>

          {/* --- Pro --- */}
          <section className="mb-16">
            <H2 id="pro">Pro and licensing</H2>
            <P>
              The app itself is free to use (freeware under its own license; always-on screen watching <C>/screen watch</C> is also Free and local by default, sending to a cloud brain only if you enable <C>/screen cloud on</C>).
              Pro is a one-time purchase that unlocks <B>streamer mode, the scenario writer, internet radio, Spotify integration, multi-ghost, smart home, remote MCP servers, the Discord server features, and a hosted home for memory sync</B> (what each includes is at <A href="https://pro.mirika.dev/?lang=en">pro.mirika.dev</A>).
            </P>
            <Steps
              items={[
                <>
                  <A href="https://emerauda.booth.pm/items/8649631">
                    Booth
                  </A>{' '}
                  is where you purchase Pro
                </>,
                <>
                  <A href="https://pro.mirika.dev/?lang=en">
                    pro.mirika.dev
                  </A>{' '}
                  takes your order number, order date, and order time (JST) and hands you the license key (re-fetching closes 72 hours after first claim or when you seal it)
                </>,
                <>
                  Type <C>/pro &lt;key&gt;</C> into the app's chat box
                </>,
              ]}
            />
            <P>
              The desktop app checks the signature on your personal Pro key offline. Discord and cloud sync require an internet connection.
            </P>
            <H3>Registering a device with an organization key (Enterprise)</H3>
            <P>
              Ask your administrator for an organization key and run <C>/org join &lt;org key&gt; [user ID]</C> in the app.
              Registration issues a device key for your seat and applies your organization’s policy. Use <C>/org leave</C> to return the seat.
            </P>
            <Note>
              <B>In 0.6.9-beta.13+,</B> cloud sync for an organization stops once Mirika confirms that a seat has been revoked, returned, or expired.
              On a registered device, entering a valid personal key with <C>/pro &lt;key&gt;</C> or running <C>/pro off</C> disconnects the device and starts returning the seat.
              Local memories, files already in cloud storage, and folder sync settings stay in place.
              Ask your administrator to check the seat. Once it is active again, confirm the organization and user ID, then re-enter your passphrase under Memory sync.
            </Note>
          </section>

          {/* --- Discord --- */}
          <section className="mb-16">
            <H2 id="discord">Mirika on Discord</H2>
            <P>
              Mirika lives on Discord too. She works in the{' '}
              <A href="https://discord.gg/fnmUau5qzB">official server</A>,
              and if you install the app to your own account (user install), she follows you into DMs and
              servers that do not even have the bot. Server-side features like reading aloud are part of Pro.
            </P>
            <Steps
              items={[
                <>
                  <A href="https://discord.gg/fnmUau5qzB">Join the official Discord</A>,{' '}
                  <A href="https://discord.com/oauth2/authorize?client_id=1533170549940027493&scope=bot+applications.commands&permissions=281836025662465">invite the bot to your server</A>, or{' '}
                  <A href="https://discord.com/oauth2/authorize?client_id=1533170549940027493&integration_type=1&scope=applications.commands">add it to your account</A> (works in DMs and any server)
                </>,
                <>
                  Bought on Booth? <C>/order</C> with your order number, date, and time (JST) hands you the license key on the spot (re-fetching closes 72 hours after first claim or once sealed)
                </>,
                <>
                  Enter your key in the <C>/verify</C> form to link your account. Keep keys out of chat.
                  When a server admin runs this command in the server, everyone there can use <C>/talk</C>.
                </>,
              ]}
            />
            <P>
              Ask <C>/talk</C> how to use Mirika and get links to the official docs.
              Use the button below a reply to turn on memory for your Discord conversations. You can clear your memories at any time.
            </P>
            <Note>
              Each key links to one Discord account and can activate up to three servers.
              The bot stores a fingerprint of your key and discards the key itself. If you see a button to link your official role, follow the prompts. Use <C>/ticket</C> for help.
            </Note>
            <H3>Syncing TODOs between Discord and the desktop app</H3>
            <P>
              Run <C>/verify</C> yourself to use your personal <C>/todo</C> list. You can get DM reminders 24 hours before a deadline, one hour before, and when overdue.
              For two-way sync, use the same personal Pro key in Discord and the desktop app, then run <C>/todo sync on</C> in the app.
              Sync is off by default and sends only tasks. Your conversations and memories stay separate. Use <C>/todo sync off</C> to stop.
            </P>
            <H3>Relinking an organization or device key on Discord</H3>
            <P>
              Existing organization or device key links must run <C>/verify</C> again.
              An admin must also relink in each server activated with your organization's credentials.
              If you register a device again with the same organization and user ID, relink from your original Discord account to keep your previous data.
            </P>
            <P>
              The bot pauses organization features while it cannot confirm a contract or seat.
              It accepts personal Pro keys and valid device keys for personal TODO sync. Shared organization keys cannot sync personal tasks.
              The desktop app requires a personal Pro key for TODO sync.
              Existing personal Pro links usually carry over. If the bot cannot confirm an older server link, an admin should relink there.
            </P>
            <H3>Reading messages aloud on Discord</H3>
            <P>
              Reading aloud covers the voice channels you <C>/voice bind</C>, spoken through VOICEVOX
              (voices come straight from the engines you connect; up to 136 with Nemo added). Pick yours with <C>/voice speaker</C> — search or browse the full list.
              On servers with <C>/voice listen</C> on, say "<B>Mirika</B>" and she
              hears you and answers aloud — audio is discarded the instant it becomes text, and utterances without
              her name are dropped entirely.
            </P>
            <P>
              Reading aloud can be tuned per person. Speed, pitch, intonation, and volume are set with <C>/voice tune</C>;
              teach her how to read a word with <C>/voice dictionary</C> (spelling → reading); and if you would rather not have
              your own messages read, use <C>/voice mute</C>. Your current setup is shown in one place by <C>/voice status</C>.
              Server admins decide whether stickers and emoji are read (<C>/voice stickers</C>),
              whether posts from people who are not in the voice channel are read too (<C>/voice absent</C>),
              and which voice Mirika herself uses (<C>/voice mirika</C>).
            </P>
          </section>

          {/* --- コマンド一覧 --- */}
          <section className="mb-16">
            <H2 id="commands">Command list</H2>
            <P>
              All {commandCount} commands, the same as <C>/help</C> in the app.
              Type <C>/</C> in the input box and suggestions appear, so there is no need to memorize them.
            </P>
            {commands}
          </section>

          {/* --- 開発者向け --- */}
          <section className="mb-16">
            <H2 id="dev">For developers</H2>
            <P>
              This is the doorway for people who make and distribute ghosts, and for talking to Mirika from surrounding tools.
              The details of the specs are also in the docs bundled inside <C>mirika-sdk.zip</C> attached to releases.
            </P>

            <H3>Making and distributing a ghost (.mirika)</H3>
            <P>
              The distribution format <C>.mirika</C> is a plain zip (<C>mirika.json</C> + <C>shell/</C>) that
              bundles name, personality, first-person pronoun, partner, lore notes, and body into one.
              Keep the desktop models Komane and Chise out of <C>shell/</C>.
            </P>
            <Note>
              The <C>mirika-sdk.zip</C> archives for v0.6.8 and v0.6.9-beta.11 omit <C>ghost-package.ts</C>,
              so <C>mirika-package.mjs</C> cannot run from those archives alone. The steps below apply to 0.6.9-beta.13+ with that code built in.
            </Note>
            <Steps
              items={[
                <><C>node scripts/mirika-package.mjs init {'<folder>'}</C> — create the scaffold (mirika.json and shell/)</>,
                <>Once the art and personality are written in, <C>pack</C> packs it into a single file</>,
                <><C>check</C> inspects the contents "with the same eyes as the receiving side" (an empty personality, a missing base standing pose, and so on are flagged before you distribute)</>,
              ]}
            />
            <Note>
              The receiving side treats it as someone else's file — paths escaping the archive are rejected, names are
              normalized with length limits, and unknown fields are discarded before import, and the state from before the import can always be rolled back.
            </Note>

            <H3>Persona regression tests (mirika test)</H3>
            <P>
              When you swap the prompt or the brain (the model), a golden dialogue set checks mechanically
              that what makes her "her" has not crumbled. Replies vary every time, so judgment is not by matching wording but by{' '}
              <C>must</C> (phrasings that must appear) / <C>mustNot</C> (phrasings that must not appear)
              regular expressions. Any failure means exit code 1 — it can sit in CI as it is.
            </P>
            <Steps
              items={[
                <><C>node scripts/mirika-test.mjs --init golden.json</C> — create a dialogue-set scaffold (with samples for tone, first-person pronoun, and fabrication suppression)</>,
                <>Write the persona and cases to match your own girl</>,
                <><C>node scripts/mirika-test.mjs golden.json</C> — auto-detects LM Studio / Ollama and judges (<C>--runs 3</C> tests with the variance included)</>,
              ]}
            />
            <Note>
              The release archive <C>mirika-sdk.zip</C> includes <C>mirika-test.mjs</C> for persona regression tests.
            </Note>

            <H3>Talking to her over SSTP (Ukagaka compatible)</H3>
            <P>
              TCP <C>9801</C> (yielding to 9821, then 8801 if in use) accepts <C>SEND / NOTIFY / COMMUNICATE / EXECUTE</C>.
              The character encoding follows the sender — <C>Charset</C> is read first; without one, garbled input is
              re-read as Shift_JIS, and the response returns in the same encoding. <C>EXECUTE</C> answers
              GetName / GetVersion / GetFQName, and honestly returns 204 for commands it does not handle.
              For a quick local test, <C>/sakura {'\\0\\s[0]こんにちは。\\e'}</C> is the easy way.
            </P>

            <H3>HTTP bridge (working with other apps)</H3>
            <P>
              The same port as SSTP accepts HTTP too. Expose it as the <C>MCP bridge</C> to Claude Desktop, VS Code, and the
              Claude CLI, and they can use messages (speak) and tasks from outside. The browser extension shares
              the page you are looking at via <C>POST /browser</C> (get <C>mirika-chrome-extension.zip</C> from a release, unzip, and load it unpacked from <C>chrome://extensions</C> in developer mode — the bundled README covers setup and privacy). Both are bound to 127.0.0.1 with
              Host/Origin checks, so JavaScript on the sites you browse cannot hit them.
            </P>

            <H3>When it is not behaving</H3>
            <P>
              <C>/check</C> reviews the state of brain, voice, mic, secretary, and memory in one go.
              If things still look off, <C>/log file</C> — <B>it opens the folder holding the activity logs</B>{' '}
              (7 days' worth; API keys and passphrases are masked). Attach that day's file to your report and
              we can trace the cause on our side. The same folder also opens from "When something goes wrong" in the advanced settings.
            </P>
            <H3>A body far away (Display Shell)</H3>
            <P>
              <C>/display on</C> opens the door that accepts another machine as her body
              (with a passphrase; default port 8770). The tablet side connects with{' '}
              <C>GET /shell/stream</C> and replies to{' '}
              <C>POST /shell/say</C> with the id handed out at the start — a body can be written with nothing but a browser.
            </P>
            <P>
              The protocol is shaped so that <B>merely connecting grants nothing</B>.
              Directives arrive only after the version match, the passphrase, and the introduction (declaring what it can do) are done;
              a peer that is not ready yet, or a directive that body cannot perform, is{' '}
              <B>returned as a send failure rather than silently dropped</B>{' '}
              (so that no "body that sometimes doesn't speak" gets made). A capability that was not declared counts as "cannot."
            </P>
            <H3>OBS integration API (SSE)</H3>
            <P>
              <C>/events</C> on port <C>8763</C> (changeable via <C>MIRIKA_OBS_PORT</C>) streams
              the live weather, the speaker, the segment, the ticker, the station name, voice and BGM credits, and drawn pictures over Server-Sent Events
              (the clock is drawn on the overlay side).
              The studio backdrop and desk overlays are in <C>mirika-obs-overlays.zip</C> attached to the release,
              and the station name and frequency can be sent from the app with <C>/radio title・sub・freq</C> (no HTML editing needed).
            </P>

            <H3>Supported import formats</H3>
            <P>
              Character cards are V2/V3 — PNG-embedded (tEXt / zTXt / compressed iTXt) and plain JSON are read
              (<C>.charx</C> is not supported). Classic shells cover <C>surfaces.txt</C>'s{' '}
              <C>interval,random / always / talk</C> plus the main overlay, collision, and dress-up specs,
              and transparency is auto-detected among the three schemes: alpha / <C>.pna</C> / top-left color.
            </P>

            <H3>Environment variables and Enterprise policy</H3>
            <P>
              <C>MIRIKA_RES_PORT</C> (asset serving, default 8764) / <C>MIRIKA_OBS_PORT</C> (OBS integration, default 8763) /{' '}
              <C>MIRIKA_POLICY</C> (overrides the policy file location). In organizational deployments, a read-only, admin-distributed{' '}
              <C>policy.json</C> (Windows: <C>%ProgramData%\Mirika\</C>, macOS: <C>/Library/Application Support/Mirika/</C>,
              Linux: <C>/etc/mirika/</C>) takes precedence over user settings and can enforce no-cloud, pinned endpoints, audit logging, and more.
            </P>
          </section>

          {/* --- 困ったとき --- */}
          <section className="mb-8">
            <H2 id="trouble">When something goes wrong</H2>
            <P>
              For anything not covered here, ask on the{' '}
              <A href="https://discord.gg/fnmUau5qzB" blank>
                official Discord
              </A>
              . Attaching that day's activity log (right-click menu →
              "Open activity log (for bug reports)") lets us see the cause right away.
            </P>
            <H3>A warning appears at launch</H3>
            <P>
              We have not yet obtained code signing, so on Windows, SmartScreen appears the first time
              (launch via "More info → Run anyway"). The macOS build is held back from distribution until signing and notarization are in place.
            </P>
            <H3>No reply comes back</H3>
            <P>
              <C>/check</C> lists the state of the app and your PC (brain, voice, mic, secretary, bridge, and the size of memory).
              If no local LLM is found, check that Ollama / LM Studio is running, and
              try searching again with <C>/rescan</C>. If the built-in engine feels heavy, picking a smaller GGUF lightens it.
            </P>
            <H3>No voice comes out</H3>
            <P>
              Japanese needs VOICEVOX / AivisSpeech (if installed, they start automatically).
              For English and Chinese, download voices with <C>/piper</C>. Korean speaks only when a TTS API is plugged in.
              Choose the output device with <C>/audio</C> (a virtual cable works too).
            </P>
            <H3>She won't sing</H3>
            <P>
              Singing needs a VOICEVOX <B>singing-capable character</B>.
              Engines without singing support, such as AivisSpeech, cannot sing.
            </P>
            <H3>
              Told that the memory was damaged
              <Since v="0.6.9" />
            </H3>
            <P>
              When the memory file cannot be read at startup, the damaged file is set aside in the settings folder
              as <C>memory-broken-…</C> and she starts with an empty memory.
              Press "Restore latest snapshot" in the balloon, or run <C>/memory restore</C>, to go back to the snapshot taken before the last tidy-up.
              The damaged file is kept, so you can attach it to a report.
            </P>
            <H3>Rolling back an imported card</H3>
            <P>
              <C>/card undo</C> goes back one stage at a time; <C>/card reset</C> goes back to before the card was read.
            </P>
            <H3>
              Support resources when you are in distress
              <Since v="0.6.9" />
            </H3>
            <P>
              When an explicit Japanese or English expression of suicidal ideation, self-harm, or acute crisis is detected (voice or text),
              that turn is <B>automatically kept private</B> — nothing is sent to VRChat public captions, voice, or the standard Chatbox, nor shown on the streamer-mode screen (note that not all expressions can be detected).
              A card with support helplines and emergency numbers opens only in the balloon on your own screen (when the UI language is English: 911 / 119 / 110, 988, Yorisoi Hotline in Japan, and findahelpline.com; for other UI languages: Japanese emergency and support helpline listings, including Yorisoi Hotline).
            </P>
          </section>
    </>
  );
}
