# CLI

> 从命令行创建、预览和渲染 HTML 视频合成。

本页列出全部命令与全部标志。若仍在选择需要哪条命令，[CLI 指南](../developers/cli.md) 是较短的路线。

已安装版本始终是权威来源。运行
`npx hyperframes help <command>`（或 `npx hyperframes <command> --help`）可查看
当前副本实际接受的语法与选项。命令或标志拼错会以退出码 2 结束，并提示
最接近的一个：`Did you mean 'hyperframes render'?`。

```bash
# No install needed
npx hyperframes <command>

# Or install once
npm install -g hyperframes
```

## 查找命令

| 你想…        | 用                                                                                                                                                                                                                                                                               |
| ------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 启动项目     | [`init`](#init)、[`add`](#add)、[`catalog`](#catalog)                                                                                                                                                                                                                            |
| 引入源素材   | [`capture`](#capture)、[`media-use`](#media-use)、[`transcribe`](#transcribe)、[`tts`](#tts)、[`remove-background`](#remove-background)、[`media-treatment`](#media-treatment)、[`beats`](#beats)、[`audio`](#audio)、[`normalize-audio`](#normalize-audio)、[`models`](#models) |
| 查看或分享   | [`share`](#share)、[`preview`](#preview)、[`present`](#present-and-play)、[`play`](#present-and-play)、[`publish`](#publish)、[`open`](#open-and-catch-up)、[`catch-up`](#open-and-catch-up)                                                                                     |
| 排查问题     | [`lint`](#lint)、[`check`](#check)、[`snapshot`](#snapshot)、[`keyframes`](#keyframes)、[`compare`](#compare-and-grade-compare)、[`grade-compare`](#compare-and-grade-compare)                                                                                                   |
| 重建视频     | [`reverse`](#reverse)、[`measure`](#measure)、[`diff`](#diff)                                                                                                                                                                                                                    |
| 在终端编辑   | [`timeline`](#timeline)、[`history`](#history)、[`auto`](#auto)                                                                                                                                                                                                                  |
| 导出文件     | [`render`](#render)、[`benchmark`](#benchmark)                                                                                                                                                                                                                                   |
| 在别处渲染   | [`cloud`](#hyperframes-cloud)、[`lambda`](#hyperframes-lambda)、[`cloudrun`](#hyperframes-cloudrun)                                                                                                                                                                              |
| 修复环境     | [`doctor`](#doctor)、[`browser`](#browser)、[`update`](#update)、[`upgrade`](#upgrade)、[`docs`](#docs)、[`info`](#info-and-compositions)、[`compositions`](#info-and-compositions)、[`clean`](#clean)                                                                           |
| 连接其他工具 | [`auth`](#hyperframes-auth)、[`billing`](#billing)、[`templates`](#templates)、[`skills`](#skills)、[`usage`](#usage)、[`figma`](#figma-and-events)、[`events`](#figma-and-events)、[`telemetry`](#telemetry)、[`memory`](#memory)、[`feedback`](#feedback)                      |

`validate`、`inspect` 和 `layout` 仍可使用，但
[已弃用](#deprecated-validate-inspect-and-layout)。请改用 `check`。

## 各命令共用约定

读一遍即可，下文不再重复。

**项目目录。** 多数命令把项目目录作为第一个参数，默认当前目录：`npx hyperframes check ./my-video`。少数用标志指定——`add`、`transcribe`、`feedback`、`skills`、`history` 以及
`timeline` 的编辑子命令使用 `--dir`。

**少数输出行的控制字符。** `figma component`（`imported component` 那一行）、`usage`（`Usage unknown` 行的原因）、`measure hands`（其通知）以及 `compare` 和 `keyframes`（关于被省略文件的通知）会把重复值里的控制字符显示为可见文本，例如 `\x1b`、`\x07`，值仍占一行，换行显示为 `\x0a`。[`capture`](#capture) 对警告和失败原因同样处理。重复错误原因的通知也如此：`preview` 的 `[studio]` 行、`auth login` 在未配置登录时打印的 `Error:` 行及其指向登录的提示、`Browser close failed` 与 `Browser shutdown failed` 行、`play` 和 `present` 的端口与 `--remote-debugging-port` 消息，以及关于遥测设置、项目历史、接收文件记录、预览前媒体扫描、桌面应用项目文件、渲染优先级、无法保存的文件审批和 `HF_TOOL_CONTEXT` 事件的通知。
当行内重复名称、路径或自文件读取的值时同样处理：`timeline` 编辑子命令的结果/拒绝/diff 行、`check` 的作用域说明、`diff` 人物行上列出的片段、`preview --list` 里的进程 id、`telemetry status` 里的计数、自动更新与过期 skills 通知、FFmpeg 安装提示里的路径、云渲染的 `data-fps` 警告、`capture` 的字体摘要、说明密钥来自某文件夹 `.env` 的通知，以及无终端附着运行时输出的纯进度行。
写给其他程序读取的输出保持原样：`--json` 输出、`browser path` 返回的路径，以及 `history peek` 写入的文件内容。
同样的行会把切换文本方向的 Unicode 标记（U+202A 至 U+202E、U+2066 至 U+2069）以及行/段分隔符（U+2028、U+2029）显示为如 `\u202e` 的可见形式。从右到左字母、标记 U+200E、U+200F、U+061C 以及零宽字符（U+200B 至 U+200D、U+FEFF）按原样打印：它们不会重排或隐藏内容，正常阿拉伯语、希伯来语、波斯语和 emoji 文本需要它们。这些规则仅适用于你输入或项目提供的文本，且仅限上述行：`Unknown command:` 行及其下的建议、`Unknown flag:` 行、`Missing value for --<flag>` 行、`Unexpected extra argument` 行、启动时的 `.env:` 通知，以及 `measure <file>` 快捷方式打印的那一行。命令打印的其他行保持原样。
`--json` 输出不受此影响。
`--json` 运行失败时，`error.message` 里的重复值按原样给出，而非可见转义形式；`lambda`、`cloudrun` 和 `beats` 亦如此。

**面向代理与脚本的 `--json`。** 多数命令接受该标志，可写在命令名前后：`hyperframes --json info` 与 `hyperframes info --json` 等价。没有 JSON 输出的命令会在任一位置拒绝该标志且不执行：打印 `json_unsupported` 的 JSON 错误并以 2 退出。它们是 `init`、`auth login`、`auth logout`、`auth refresh`、`billing`、`browser`、`docs`、`events`、`feedback`、`figma` 各子命令、`play`、`present`、`publish`、`templates`，以及五个无子命令的词：`auth`、`cloud`、`figma`、`media-use`、`skills`（故 `skills --json` 不会安装任何东西；`skills check` 与 `skills update` 接受该标志）。`--` 之后的 `--json` 是参数而非标志，因此不会启用 JSON 输出或 JSON 形式的失败。负载外包 `_meta` 字段，脚本可从任意命令输出判断 CLI 是否过时，无需第二次调用：

```json
{
  "name": "my-video",
  "duration": 10.5,
  "_meta": {
    "version": "0.1.4",
    "latestVersion": "0.1.5",
    "updateAvailable": true,
    "checkedAt": "2026-11-03T08:00:00.000Z",
    "skillsOutdated": 2,
    "skillsMissing": 0,
    "updateNotice": "For the user: HyperFrames CLI 0.1.5 is available (this run is 0.1.4), and 2 installed HyperFrames skills are out of date. To update both, run: hyperframes update"
  }
}
```

版本号来自缓存，至多每两小时在后台进程刷新一次，在 CI 或 `HYPERFRAMES_NO_UPDATE_CHECK=1` 下从不刷新。
`checkedAt` 表示 npm 应答时间。若缓存中的最新版低于当前运行的 CLI，则省略并在下次运行重查。`skillsOutdated` 统计落后于本次 CLI 发布的已安装 HyperFrames skills 数量，`skillsMissing` 统计未安装的核心 skills，来自同一后台检查；在该版本检查运行之前（超过一天后，例如 `HYPERFRAMES_NO_UPDATE_CHECK=1` 阻止检查时）、以及 `HYPERFRAMES_SKIP_SKILLS=1` 下，两者均不出现。`--json` 本身从不发起网络请求。
已弃用命令会添加 `_meta.deprecated: true`。

`updateNotice` 是供代理转述给使用者的一句话：有何更新以及应运行的更新命令。
是否执行由人决定。命令会更新**当前正在运行**的那份安装：

| 安装方式                        | 仅 CLI 落后                                                                                  | skills 也落后或仅 skills                                                        |
| ------------------------------- | -------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------- |
| npm、pnpm、bun 或 Homebrew 全局 | 对应包管理器命令（`npm install -g hyperframes@0.9.8`、`brew upgrade hyperframes` 等）        | `hyperframes update`（全局 CLI 自带；`npx hyperframes` 会跑项目副本或全新副本） |
| 项目 `node_modules`             | 按锁文件用项目包管理器：`npm install`、`pnpm add`、`bun add` 或 `yarn add hyperframes@0.9.8` | 上述之后再 `npx hyperframes update`；仅 skills：`npx hyperframes update`        |
| `npx`                           | `npx hyperframes@latest update`（npx 缓存可能仍持旧 CLI）                                    | 同上；仅 skills：`npx hyperframes update`                                       |

若无 skill 落后或在 `HYPERFRAMES_SKIP_SKILLS=1` 下，省略 skills 部分。每个项目每天至多出现一次该通知，数值字段仍在每次结果中。在 CI、`HYPERFRAMES_NO_UPDATE_CHECK=1` 或 agent 插件（`HYPERFRAMES_PLUGIN_VERSION`）下从不添加；`update`、`upgrade`、`skills` 的输出也不含它。

`--json` 失败时总在 stdout 打印一个 JSON 对象，含机器可读的 `code`，有下一步时含 `hint`：

```json
{
  "ok": false,
  "error": {
    "code": "unknown_flag",
    "message": "Unknown flag: --search",
    "hint": "Did you mean --query? Its flags: --type, --tag, --json, --human-friendly, --query, --yes, --on-device. Run 'hyperframes catalog --help' for what each does."
  }
}
```

部分命令在 `error` 旁附加自有字段，例如 `lint` 的 `findings`，或被拒绝的 `timeline` 编辑的 `reason` 和 `fix`。

无专属 code 的失败为 `runtime_error`，命令行错误为 `usage_error`。下列原因有独立 code，脚本可不读 `message` 分支：

| `code`                     | 原因                                            |
| -------------------------- | ----------------------------------------------- |
| `chrome_not_found`         | `render` 找不到可用 Chrome，或无法安装          |
| `ffmpeg_not_found`         | `render` 找不到 FFmpeg                          |
| `ffprobe_not_found`        | `render` 找不到 FFprobe                         |
| `render_locked`            | 另一渲染占用本账号槽位时使用 `render --no-wait` |
| `node_version_unsupported` | CLI 在低于 22 的 Node.js 上启动                 |

**项目 `.env`。** 当前目录的 `.env` 仅设置 CLI 自身配置：`HEYGEN_API_KEY`、`HYPERFRAMES_API_KEY`、`ELEVENLABS_API_KEY`、`FIGMA_TOKEN`、vision 密钥/模型/Vertex 设置与超时，以及遥测退出项 `HYPERFRAMES_NO_TELEMETRY`、`DO_NOT_TRACK`。环境中已有的变量优先。文件中其他键被忽略，stderr 会有一行列出它们。`.env` 中的 HeyGen 密钥仅在没有已保存登录或 API 密钥时使用（见 [`auth`](#hyperframes-auth)）。

**标志，而非交互提示。** 缺少必填标志会立即失败并给出用法示例，不会等待输入。下列命令在 TTY 上可提问：`init` 在未传 `--non-interactive` 时会询问项目名与示例；`catalog --human-friendly` 打开选择器；`share` 会询问首次分享的受众，在来自他人的文件夹中会确认将修改的已有评审。除此以外不会提示，除可通过 `--yes` 或 `--no-confirm` 跳过的确认外。

**无人值守运行从不提示。** 在 stdin 或 stdout 非终端、CI、编码 agent 内，或 `HYPERFRAMES_AGENT=1` 时即为无人值守。
此时本应确认的命令（如 `publish`、`upgrade`）会以 2 退出并指明应传的标志（`--yes`）；旋转指示器只在 stderr 打印最终一行。

**`npx` 在 CLI 运行前安装。** 上述保证从 CLI 启动后开始；`npx` 亦遵守：无终端时 npm 跳过 `Ok to proceed?` 提示，打印警告并安装。`npx` 额外带来的是安装本身。未固定版本的 `npx hyperframes` 每次向 registry 查询最新发布并在有新版时安装，因此同时启动的两个作业可能在 npm 缓存中冲突（拉取的 `_cacache`、安装的 `_npx`：`EEXIST` 或 `ENOTEMPTY`；重试通常成功），新版也会无声改变同一命令的渲染结果。在脚本与 CI 中应运行脚手架项目自带的 `npm run` 脚本（`npm run render` 为 `npx --yes hyperframes@X.Y.Z`，钉在创建项目时的版本），或自行同样固定版本。
已安装二进制（`npm i hyperframes@X.Y.Z` 后用 `node_modules/.bin/hyperframes`，或全局安装）完全跳过拉取。
下游消费前请用 `ffprobe` 核对渲染的尺寸与时长。

**退出码。** `0` 成功，`1` 已运行但失败，`2` 命令行本身错误：未知命令或标志，或缺少/非法值。

**版本通知。** 自有安装（npm、bun、pnpm）在后台静默自更新，下次运行打印一行：`hyperframes auto-updated to v0.1.5`。从不跨主版本（1.0 之前为次版本：0.8→0.9 只通知不安装）。无法自行安装处——Homebrew（需自行 `brew upgrade hyperframes`）、`npx`、未知安装器——改为通知：

```
  Update available: 0.1.4 → 0.1.5
  Run: npx hyperframes@latest
```

无人值守运行两者均静默，后台安装亦不在那里启动。安装进行中不显示通知。
`HYPERFRAMES_NO_UPDATE_CHECK=1` 关闭检查、安装与通知；`HYPERFRAMES_NO_AUTO_INSTALL=1` 仅关闭安装。

**Skills 通知。** 当已安装的 HyperFrames skills 过期或缺失时，命令结束在 stderr 打印一行，指明 `npx hyperframes skills update`。
每个项目每天至多一次。无人值守时仅缺核心 skill 才显示；过期 skills 通过 `_meta.skillsOutdated` 与 `_meta.updateNotice` 告知 agent。`HYPERFRAMES_SKIP_SKILLS=1` 关闭。用法错误之后不会出现该通知。

## 创建项目

### `init`

从示例脚手架一个新的合成项目。

```bash
# Default: centered Inter blank. Non-TTY skips the wizard.
npx hyperframes init my-video

# Start from a video file
npx hyperframes init my-video --video video.mp4 --non-interactive

# With the Tailwind browser runtime
npx hyperframes init my-video --tailwind
```

| 标志                | 说明                                                                                                                                                                                                                                                                                                                                                                                                               |
| ------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `--example, -e`     | 脚手架使用的示例。默认为居中空白。完整列表见 [Examples](../examples.md)。                                                                                                                                                                                                                                                                                                                                          |
| `--resolution`      | 画布预设：`landscape`（1920×1080）、`portrait`（1080×1920）、`landscape-4k`（3840×2160）、`portrait-4k`（2160×3840）、`square`（1080×1080）、`square-4k`（2160×2160）、`landscape-1440p`（2560×1440）、`portrait-1440p`（1440×2560）、`square-1440p`（1440×1440）。别名：`1080p`、`4k`、`uhd`、`1440p`、`qhd`、`1080p-square`、`square-1080p`、`4k-square`、`1440p-portrait`、`1440p-square`。默认：保留模板尺寸。 |
| `--video, -v`       | 视频文件路径（MP4、WebM、MOV）                                                                                                                                                                                                                                                                                                                                                                                     |
| `--audio, -a`       | 音频文件路径（MP3、WAV、M4A）                                                                                                                                                                                                                                                                                                                                                                                      |
| `--tailwind`        | 为脚手架 HTML 加入 Tailwind CSS 浏览器运行时支持                                                                                                                                                                                                                                                                                                                                                                   |
| `--non-interactive` | 从不提示。供 agent 与 CI。                                                                                                                                                                                                                                                                                                                                                                                         |
| `--skip-transcribe` | 跳过自动 Whisper 转写                                                                                                                                                                                                                                                                                                                                                                                              |
| `--keep-original`   | 原样复制 `--video` 文件，而非将非 Web 编解码转为 H.264 MP4                                                                                                                                                                                                                                                                                                                                                         |
| `--model`           | 该转写用的 Whisper 模型（如 `small.en`、`medium.en`、`large`）                                                                                                                                                                                                                                                                                                                                                     |
| `--language`        | 转写语言代码（`en`、`es`、`ja` 等）。过滤其他语言的语音。                                                                                                                                                                                                                                                                                                                                                          |
| `--skip-skills`     | 不碰 AI 编码 skills：`init` 不安装核心集。`HYPERFRAMES_SKIP_SKILLS=1` 效果相同。                                                                                                                                                                                                                                                                                                                                   |

传入 `--video` 或 `--audio` 时，CLI 用 Whisper 转写音频并替你修补合成中的字幕。`--skip-transcribe` 关闭该行为。每一项必须是单一自包含媒体文件；HLS 播放列表与 concat 列表会被拒绝。

`--tailwind` 注入钉住的 Tailwind v4 浏览器运行时，并暴露 `window.__tailwindReady` promise，渲染在捕获第 0 帧前会等待它。
`/hyperframes-cli` skill 的 `references/init-and-scaffold.md`（Tailwind）说明如何编辑这类项目，使 agent 遵循 v4 的 CSS 优先模式而非 v3 的 `tailwind.config.js` 模式。浏览器运行时面向脚手架项目与快速迭代——离线或锁定的生产渲染请编译 Tailwind 为 CSS 并链接样式表。

每个新项目会有 `AGENTS.md` 与内容相同的 `CLAUDE.md`：告知编码 agent HyperFrames 是什么，以及预览、检查、快照与渲染视频的命令。脚手架完成后，`init` 从当前 GitHub 源检查并安装缺失的核心 AI skills。它们全局安装到 `~/.claude/skills` 与 `~/.agents/skills`，机器上所有项目共用，即使项目自带 `hyperframes` 依赖；传 `--skip-skills` 可跳过。见 [`skills`](#skills)。

### `add`

将注册表中的单项安装到已有项目。
[`init`](#init) 脚手架整个项目；`add` 放入 **block**（子合成场景）或 **component**（特效或片段）。

```bash
npx hyperframes add claude-code-window          # a block
npx hyperframes add shader-wipe                 # a component
npx hyperframes add captions                    # every block with this tag
npx hyperframes add shader-wipe --dir ./my-video
npx hyperframes add shader-wipe --no-clipboard --json   # headless / CI
```

位置参数是注册表项或标签——标签会安装携带该标签的每个 block。
`--dir` 指定项目目录，`--json` 打印写入的文件与粘贴片段，`--no-clipboard` 在 CI 中跳过剪贴板复制。

若标签下任一 block 安装失败，`add` 保留成功项并以 1 退出。配合 `--json`，`ok` 为 `false`，`errors` 列出每个失败 block 的 `name` 与 `error`；`installed` 列出成功的 block。

每次安装产生文件加一个 **paste snippet**：block 的 `<iframe>` 标签，或 component 的片段路径。默认复制到剪贴板。把示例名当注册表项（`add warm-grain`）会得到明确错误，指向 `init --example`。

`add` 读取 [`hyperframes.json`](#hyperframes-json) 以获知从哪个注册表拉取及文件落点。若缺失但目录有 `index.html`，首次使用时写入默认配置。

当项声明 `registryDependencies` 时，`add` 先安装依赖并传递解析。安装任何项文件前，检查每个已解析项的 `minCliVersion`，对不兼容 CLI 报告升级指引。`deprecated` 消息仅警告，不阻止安装。

block 或 component 从不安装 TypeScript、JSX 或 CommonJS 文件（`.ts`、`.tsx`、`.mts`、`.cts`、`.jsx`、`.cjs`）。`.js` 或 `.mjs`（如 vendored 浏览器库）在公开注册表上总会安装。对在 `hyperframes.json` 中设置的注册表，除非项目文件夹或其上级 `package.json` 多于 `init` 写入的那一份（如有依赖或测试脚本）：那里项目自己的 Node 工具链可能拾取该文件，否则会安装。拒绝的安装在写入任何内容前以 `Unsafe target` 失败。Studio 保存遵循更严规则。

### `catalog`

浏览注册表。

```bash
npx hyperframes catalog                          # table of everything
npx hyperframes catalog --type block --tag social
npx hyperframes catalog --json
npx hyperframes catalog --human-friendly         # picker; installs on select
```

用 `--type`（`block` 或 `component`）与 `--tag`（`social`、`transition`、`text` 等）筛选。默认输出为名称、类型、描述与标签的表格，便于 agent 解析；`--json` 为结构化形式。每个 `--json` 行含项的名称、类型、标题、描述与标签，以及有时的尺寸、时长和 `preview`（`video` 与 `poster` URL）。
`--human-friendly` 打开选择器，对你所选项运行 `add`。

`--query "<what you want>"` 按描述搜索而非列出全部；`--on-device` 在一次约 33 MB 下载后把搜索从词匹配改为语义搜索。各标志作用、下载内容与留在本机的内容：[目录搜索如何工作](../developers/catalog-search.md)。

## 引入源素材

### `capture`

将真实网站抓取到可供 agent 搭建的工作文件夹。

```bash
npx hyperframes capture https://stripe.com
npx hyperframes capture https://linear.app -o linear-capture
npx hyperframes capture https://example.com --json
```

```
◇  Captured Stripe | Financial Infrastructure → capture

  Screenshots: 12
  Assets: 45
  Dropped: 9 (6 size-floor, 3 cap-reached)
  Sections: 15
  Fonts: sohne-var
```

网站抓取接受无 URL 凭证的公开 HTTP(S) 目标。
浏览器流量经每次抓取专用代理，资源下载使用同一受检地址策略。每次连接使用经校验的数字 IPv4 地址；重定向与后续请求会再次检查。私有、回环、链路本地与特殊用途地址被拒绝。目前不支持纯 IPv6 站点。明文 WebSocket 升级被拒绝；慢或拒绝的资源可能不出现在抓取结果中。

默认情况下抓取需要直连互联网，忽略 `HTTPS_PROXY` 与 `HTTP_PROXY`：自有代理自行拨号每个受检公网地址。若出路只能是出口代理（部分沙箱、托管 agent、企业网络），将 `HYPERFRAMES_CAPTURE_PROXY` 设为该代理的 `http://` URL（URL 中的凭证以 `Proxy-Authorization` 发送）：

```bash
HYPERFRAMES_CAPTURE_PROXY=http://127.0.0.1:3128 npx hyperframes capture https://stripe.com
```

此后抓取建立的每个连接——浏览器页面流量及每次资源、字体、Lottie 与视频下载，含 `capture --video`——都发往该代理：HTTPS 为 `CONNECT host:443`，HTTP 为绝对 URL 请求。抓取自身不做名称解析。仍拒绝非 HTTP(S) URL、URL 凭证、字面私有/回环/链路本地/特殊 IPv4 地址以及本地式名称（`localhost`、`.local`、`.internal` 等），然后才联系代理；HTTPS 证书仍在隧道两端端到端校验。交给代理的是 DNS 检查：未设置时，抓取解析名称、检查每个应答并连接该数字，DNS 重绑定无法在中间插入私有地址。设置后由代理解析并连接，代理自身必须拒绝私有与内网目的地，将解析、检查与连接合为一步。代理拒绝会使该页或资源像任何不可达资源一样失败。空或未设置值保持默认；非 `http://` URL 的值会使 `capture` 报错退出。`.env` 不能设置此项。
可选 AI 图像字幕通过 Node 自有 `fetch` 调用 vision API，不受此设置影响；那里用 `--skip-vision` 或 Node 的 `NODE_USE_ENV_PROXY=1`。

抓取使用临时浏览器配置，并禁用非代理 WebRTC UDP。浏览器关闭时移除配置与代理。macOS 与 Windows 保留 Chromium 沙箱；Linux 保留容器兼容例外。

祖先 `.env` 可提供支持的 vision API 密钥、模型、Vertex 凭证/位置与 vision 超时。它们不能改浏览器路径、可执行文件发现、TLS、代理或进程运行时设置。在调用环境中设 `HYPERFRAMES_NO_CAPTURE_DOTENV=1` 可跳过这些文件。
继承的 `HYPERFRAMES_BROWSER_PATH` 仍可选择浏览器。

`Dropped` 表示页面引用但**未**落入文件夹的资源数量及原因。仅非零时打印，`--json` 总以 `dropped` 对象携带。没有它时，空白页抓取与被上限截断的抓取看起来都是相同三行摘要，唯一能区分的方式是自己打开页面。

| 原因               | 含义                                                                                                                                                                                                   |
| ------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `size-floor`       | 已拉取，但判定过小，不像真实资源而是占位或跟踪像素。                                                                                                                                                   |
| `budget-exhausted` | 轮到该项前 `--capture-budget` 已用完。提高预算，或传 `--skip-vision` 腾出时间。                                                                                                                        |
| `cap-reached`      | 已达单次或单族上限：30 个内联 SVG、30 种字体、每族 6 个字重。                                                                                                                                          |
| `unavailable`      | 请求或写入失败：网络错误、超时、拒绝地址、错误状态、磁盘。内联 SVG 若不仅是纯图（含脚本、事件处理、嵌入 HTML、链接或引用其他文件）：仍留在 `extracted/page.html`，但不作为 `assets/svgs/` 下文件保存。 |

其中三项是抓取决策，一项是遇到的失败，故 `dropped` 全零的瘦结果多半是瘦页面，而有计数的瘦结果是被截断。

```json
{
  "assets": 45,
  "dropped": { "size-floor": 6, "budget-exhausted": 0, "cap-reached": 3, "unavailable": 0 }
}
```

| 标志                | 说明                                                                                         |
| ------------------- | -------------------------------------------------------------------------------------------- |
| `--output, -o`      | 输出目录。默认 `./capture`，若占用则 `./capture-2/`、`./capture-3/` …                        |
| `--timeout`         | 页面加载超时（毫秒），或如 `30s`、`2m` 的时长（默认 120000）                                 |
| `--capture-budget`  | 页面加载后一切工作的预算（毫秒，默认 120000）。协作式——停止新工作，无法中断已在跑的项。      |
| `--skip-assets`     | 不下载图片与 SVG                                                                             |
| `--skip-vision`     | 不运行 AI 图像字幕                                                                           |
| `--max-screenshots` | 页面截图文件上限（含整页板）；衍生的联系表不计。正整数；默认 21。值为 1 时只截顶栏视口。     |
| `--json`            | 供程序使用的结构化输出                                                                       |
| `--local-file`      | 抓取本地 HTML 或目录的 `index.html`，而非 URL。见 [本地 HTML 文件](#local-html-files)。      |
| `--local-root`      | 与 `--local-file` 合用：页面可读本地文件的根目录。默认：文件所在目录。                       |
| `--video <folder>`  | 对已抓取文件夹的 manifest 切换到视频下载模式。与 `--list`、`--index` 或 `--video-url` 合用。 |

你会得到 `AGENTS.md`、`CLAUDE.md`、`meta.json`、滚动截图、提取的 HTML 与 CSS、可见文本、设计令牌、字体文件、图片、SVG、动画元数据与联系表——以及页面暴露的 Lottie、视频与 WebGL 上下文。这是给 agent 的原始素材，不是成品合成；真实产品必须上屏时 `/hyperframes` skill 会用到它。动态站点、受保护页面与非常规媒体加载器会产生部分结果，搭建前请读 `dropped`、警告与联系表。

每条警告以及 `Capture failed:` 行的原因占一行：文本内换行显示为 `\x0a` 而非新终端行。`--json` 输出不变并含完整文本。抓取期间打印的 `Design style extraction failed` 行遵循同一规则。因 Linux ARM64 上无法配置浏览器而失败时，原因留在 `Capture failed:` 行，其后的安装命令各自成行，可直接复制。

下载的字体保存在 `assets/fonts/`，CSS 引用指向这些本地文件。不同 URL 如 `demo.woff2?v=1` 与 `demo.woff2?v=10` 保留独立文件。字体下载失败则原 URL 不变。

AI 图像描述请在 `.env` 设 `GEMINI_API_KEY`（约 \$0.001/图），或设 `OPENROUTER_API_KEY` 经 [OpenRouter](https://openrouter.ai) 路由任意 vision 模型——两者都设时 OpenRouter 优先，`HYPERFRAMES_OPENROUTER_MODEL` 覆盖模型。

收到项目的 `.env`（接收文件记录所列）不会替换你在 shell 或自己项目 `.env` 中设置的 vision/Gemini 凭证：冲突键被忽略并注明文件。自己或克隆项目 `.env` 中的键按原样使用。当抓取或 `snapshot --describe` 使用项目 `.env` 的 vision 密钥时，首次请求前会打印注明文件的通知。

#### 本地 HTML 文件

`--local-file` 抓取磁盘上的 HTML 而非 URL，例如他人上传的页面。传目录则打开其 `index.html`。

```bash
npx hyperframes capture --local-file ./upload/index.html -o upload-capture --json
npx hyperframes capture --local-file ./site/pages/about.html --local-root ./site
```

URL 参数仍只接受公开 HTTP(S)；那里的 `file://` 仍会拒绝。配合 `--local-file`，CLI 在抓取期间于回环端口提供文件目录（或必须包含该文件的 `--local-root`），Chrome 从该处加载页面。仅提供根内真实路径的常规文件，含 HTML：`../` 路径与逃出根的符号链接返回 404，指向根外的符号链接 HTML 被拒绝，页面不能读 `file://` URL。其他请求，无论远程或私有，都经抓取代理与上文公网地址策略，因此对私有地址的引用仍拒绝并计为 `unavailable`。本地图、字体与样式表像远程一样复制进抓取；`--skip-assets` 对 URL 与本地一致跳过图与 SVG。临时服务器不出现在输出中：JSON 的 `url`、`meta.json`（`source` 与以文件或文件夹命名的 `id`）、`AGENTS.md` 与提取文件均使用根内同路径的 `file://` URL。设了 `HYPERFRAMES_CAPTURE_PROXY` 时本地文件仍直接读取；其他请求走该代理。

### `transcribe`

将音频或视频转为词级时间戳，或导入已有转写。

每个命名文件必须是单一自包含媒体文件；HLS 播放列表与 concat 列表会被拒绝。

```bash
# Local transcription
npx hyperframes transcribe audio.mp3
npx hyperframes transcribe video.mp4 --model medium.en --language en

# Import from another tool
npx hyperframes transcribe subtitles.srt
npx hyperframes transcribe openai-response.json

# Export a caption sidecar, from a transcript or straight from the media
npx hyperframes transcribe transcript.json --to srt
npx hyperframes transcribe video.mp4 --to vtt
```

| 标志              | 说明                                                                                                                                                                                                                                                                        |
| ----------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `--dir, -d`       | 项目目录（默认：当前目录）                                                                                                                                                                                                                                                  |
| `--engine, -e`    | ASR 引擎：`auto`（默认——若已安装 Parakeet 且语言在其 25 种内则用 Parakeet，否则 whisper）、`parakeet`（缺 Parakeet、损坏或语言不支持则失败）、`whisper`。在 `auto` 或 `parakeet` 下，非英语的 `--language` 在已安装 whisper 时改用 whisper 并附注，因 Parakeet 自行检测语言 |
| `--model, -m`     | Whisper 模型（默认 `small.en`）：`tiny.en`、`base.en`、`small.en`、`medium.en`、`small`、`medium`、`large-v3`                                                                                                                                                               |
| `--language, -l`  | 语言代码（`en`、`es`、`ja` 等）。Whisper 按此语言转写；Parakeet 自行检测，故仅未安装 whisper 时才接受非英语 `--language`。                                                                                                                                                  |
| `--to`            | 写出 `srt` 或 `vtt` 旁文件：从转写文件则导出而非导入；从音/视频则写在 `transcript.json` 旁，无空格语言的 cue 会分组，之后仅导出该 `transcript.json` 可能拆分不同                                                                                                            |
| `--output, -o`    | 导出的 SRT/VTT 路径                                                                                                                                                                                                                                                         |
| `--preserve-cues` | 每条转写条目保留为独立字幕 cue，跳过词级分组                                                                                                                                                                                                                                |
| `--optional`      | whisper-cpp 不可用时跳过并以 0 退出，而非失败。供可无字幕继续的流水线。Parakeet 安装损坏算真实失败：即使缺 whisper-cpp 也以 1 退出。                                                                                                                                        |
| `--timeout`       | Whisper 子进程超时（毫秒），覆盖自动缩放默认。慢速或模拟 CPU 上大模型每音频秒需多秒时可提高。仅 Whisper——Parakeet 自有超时。最低 5000。环境变量：`HYPERFRAMES_TRANSCRIBE_TIMEOUT_MS`。                                                                                      |
| `--json`          | 以 JSON 输出结果                                                                                                                                                                                                                                                            |

命令会推断你给的输入。音频与视频在本地转写——已安装 Parakeet（`hyperframes models install parakeet`；更快更准）时用 Parakeet，否则 whisper.cpp。Parakeet 覆盖 en、es、fr、de、bg、hr、cs、da、nl、et、fi、el、hu、it、lv、lt、mt、pl、pt、ro、sk、sl、sv、ru、uk；`auto` 对其他 `--language` 用 whisper。Parakeet 在 `auto` 下失败时会说明原因、给出修复命令并退回 whisper。转写文件则导入并规范化：whisper.cpp JSON、带词时间戳的 OpenAI Whisper API JSON、SRT、VTT 均规范为 `transcript.json` 中相同的 `[{text, start, end}]` 词数组。若项目有字幕 HTML，会自动修补。

词级转写会在句界分组为可读 cue。直接从 `.srt` 或 `.vtt` 导出保留该文件 cue 边界。源 `transcript.json` 已是成品 cue且无内部空格（单词或 CJK 字幕）时加 `--preserve-cues`。

> **提示**
>
> 音乐或嘈杂音频用 `--model medium.en` 明显更准。生产内容可经 OpenAI 或 Groq Whisper API 转写并导入 JSON。

### `models`

列出每台设备上的模型、使用它的命令及是否已下载；或安装仅在被请求时才下载的 Parakeet。

```bash
npx hyperframes models list                      # every on-device model, its command, and its state
npx hyperframes models list --json               # { ok, models: [{ engine, model, usedBy, installed, runner, path, unsupported }] }
npx hyperframes models install parakeet          # progress on stderr
npx hyperframes models install parakeet --json   # one JSON result
```

`engine` 为 `parakeet` 或 `whisper`（`transcribe`）、`kokoro`（`tts`）、`u2net`（`remove-background`）、`bge`（`catalog search`）、`mediapipe`（`measure hands`）或 `opencv`（`measure face`）；`usedBy` 为对应命令。`list` 仅在 `transcribe` 会通过 CLI 自有运行时或 `parakeet-mlx`（`runner`）使用 Parakeet 时报为已安装，并在本机无法运行时给出原因（`unsupported`）。Whisper 模型在 `transcribe` 下载后出现。其他模型在对应命令首次运行时下载；`list` 在每个缓存文件以钉住大小存在时计为已安装。

`parakeet` 从 npm 安装 sherpa-onnx 运行时与 NVIDIA Parakeet TDT 0.6B v3 语音模型（int8，约 640 MB，CC-BY-4.0）到 `~/.cache/hyperframes`。每个文件按钉住的 size 与 sha256 校验。重跑时在独立进程加载运行时并重新校验每个模型文件 sha256，重装失败项，良好安装不变。运行于 macOS（arm64、x64）、Windows（x64、ia32）与 Linux（x64、arm64，glibc 2.32 或更新），其他环境 upfront 拒绝。Ctrl-C 停止下载且不保留部分文件。

### `tts`

用本地模型（Kokoro-82M）生成语音。无需 API 密钥，数据不离机。

```bash
npx hyperframes tts "Welcome to HyperFrames"
npx hyperframes tts "Intro" --voice bf_emma --output narration.wav
npx hyperframes tts "Slow and clear" --speed 0.8
npx hyperframes tts script.txt
npx hyperframes tts --list
```

单个参数若是现有本地 `.txt` 文件则读取其内容；否则当作要朗读的文本。以双斜杠或反斜杠开头的 `.txt` 路径（`\\server\share\script.txt`）被拒绝：要读网络共享上的文件请用 `--text-file`。

| 标志           | 说明                                                                                                 |
| -------------- | ---------------------------------------------------------------------------------------------------- |
| `--text-file`  | 从此文件读文本，无论路径形态                                                                         |
| `--output, -o` | 输出路径（默认当前目录 `speech.wav`）。该名已有文件或链接会被新文件替换。                            |
| `--voice, -v`  | 音色 ID。`--list` 查看全部。                                                                         |
| `--speed, -s`  | 语速倍率（默认 1.0）                                                                                 |
| `--lang, -l`   | 音素化区域：`en-us`、`en-gb`、`es`、`fr-fr`、`hi`、`it`、`pt-br`、`ja`、`zh`。省略时从音色 ID 推断。 |
| `--list`       | 列出音色并退出                                                                                       |
| `--json`       | 以 JSON 输出结果                                                                                     |

音色 ID 首字母表语言：`a` 美音、`b` 英音、`e` 西语、`f` 法语、`h` 印地语、`i` 意语、`j` 日语、`p` 巴西葡语、`z` 普通话。故 `--voice ef_dora` 已是西语。仅当你故意错配时才用 `--lang`——如法语音素化读英文，做风格化口音。

> **提示**
>
> 若要旁白**与**字幕时间一步完成：用 `tts` 生成音频，再对结果运行 [`transcribe`](#transcribe)。

### `remove-background`

用本地 AI 模型抠除视频或图片背景。输出为带透明通道的媒体，可直接放入 `<video>` 或 `<img>`。无需绿幕。输入须为单一自包含媒体文件；HLS 播放列表与 concat 列表会被拒绝。

```bash
# Default: VP9-with-alpha WebM, plays natively in HTML5
npx hyperframes remove-background avatar.mp4 -o transparent.webm

# ProRes 4444 for an editing round-trip
npx hyperframes remove-background avatar.mp4 -o transparent.mov

# One image → transparent PNG
npx hyperframes remove-background portrait.jpg -o cutout.png

# Cutout and inverse-alpha background plate in one pass
npx hyperframes remove-background avatar.mp4 -o subject.webm --background-output plate.webm

# What providers does this machine have?
npx hyperframes remove-background --info
```

| 标志                      | 说明                                                                                                                             |
| ------------------------- | -------------------------------------------------------------------------------------------------------------------------------- |
| `--output, -o`            | 输出路径。格式随扩展名：`.webm`（默认）、`.mov`、`.png`。                                                                        |
| `--background-output, -b` | 第二路输出：反 alpha 底板，主体区域透明、周围不透明。须为 `.webm` 或 `.mov`。是挖洞而非 inpaint——在下面合成其他内容。            |
| `--device`                | 执行后端：`auto`（默认）、`cpu`、`coreml`、`cuda`                                                                                |
| `--quality`               | WebM 预设：`fast`（crf 30）、`balanced`（crf 18，默认）、`best`（crf 12）。越高 RGB 越接近源，叠在自有素材上时重要。仅 `.webm`。 |
| `--info`                  | 打印检测到的执行后端并退出                                                                                                       |
| `--json`                  | 以 JSON 输出结果                                                                                                                 |

要哪种格式？

| 格式                  | 用途                                       | 大小（4s @ 1080p） |
| --------------------- | ------------------------------------------ | ------------------ |
| `.webm`（VP9 alpha）  | 放入 `<video>` 做 HTML5 原生透明播放       | \~1 MB             |
| `.mov`（ProRes 4444） | 在 Premiere / Resolve / DaVinci 中编辑往返 | \~50 MB            |
| `.png`                | 单图抠图                                   | 不定               |

模型为 `u2net_human_seg`（Apache-2.0，约 168 MB ONNX）。首次运行下载到 `~/.cache/hyperframes/background-removal/models/` 并复用。推理峰值 RAM 约 1.5 GB。

`--device auto` 在 Apple Silicon 选 CoreML，有 CUDA 时选 CUDA，否则 CPU。首次运行将 `onnxruntime-node` 的 CPU 构建安装到 `~/.cache/hyperframes/optional/`（stderr 一行，一次，无提示）；CUDA 设 `HYPERFRAMES_CUDA=1` 并提供 GPU 构建。`HYPERFRAMES_NO_OPTIONAL_INSTALL=1` 时 CLI 首次使用不安装任何东西（本包、`@google/genai` 或缺失的 `sharp`），命令失败并点名包；逗号分隔列表如 `HYPERFRAMES_NO_OPTIONAL_INSTALL=sharp` 仅关闭所列项。

> **提示**
>
> Chrome 的 `<video>` 仅在 WebM 为 `yuva420p` 且带 `alpha_mode=1` 元数据标签时才尊重 alpha 平面。CLI 两者都设置。若自行重编码输出，请保留它们。

[抠除背景指南](../guides/remove-background.md) 含完整工作流——合成中使用透明视频、各平台性能、`u2net_human_seg` 的局限与免费替代。

### `media-treatment`

读取或编辑存储在图片与视频上的调色与特效处理。

```bash
# Find out what exists, then look at one family or effect
npx hyperframes media-treatment --capabilities --json
npx hyperframes media-treatment --capability kuwahara --json

# Measure a selected local source
npx hyperframes media-treatment --selector '#hero' --analyze --json

# Apply, preview, or clear
npx hyperframes media-treatment --selector '#hero' \
  --grading '{"preset":"skin-soft","intensity":0.6}' --apply
npx hyperframes media-treatment --file compositions/scene.html --selector 'video' \
  --grading '{"preset":"warm-daylight"}' --dry-run --json
npx hyperframes media-treatment --selector '#hero' --clear
```

| 标志                   | 说明                                                           |
| ---------------------- | -------------------------------------------------------------- |
| `--capabilities`       | 打印简要能力概览                                               |
| `--capability <id>`    | 查看某一族、控件、特效、预设或调色板                           |
| `--all`                | 打印完整能力目录                                               |
| `--project <dir>`      | 项目目录（默认：当前目录）                                     |
| `--file <path>`        | 合成文件；省略则在已挂载场景中查找选择器                       |
| `--selector <css>`     | CSS 选择器；每个匹配的 `<img>`、`<video>`、`<canvas>` 获得补丁 |
| `--selector-index <n>` | 零基匹配索引，仅修补多个匹配中的一个                           |
| `--grading <json>`     | 经校验的调色补丁                                               |
| `--apply`              | 应用补丁                                                       |
| `--analyze`            | 测量所选本地媒体并建议有界校正                                 |
| `--clear`              | 从目标移除调色                                                 |
| `--dry-run`            | 校验并报告但不写入                                             |
| `--json`               | 供 agent 阅读的 JSON                                           |

无 `--file` 时，命令搜索 `index.html` 及其挂载的每个场景，含嵌在另一场景 `<template>` 内的场景。编辑包含匹配片段的文件。若选择器在多个文件中匹配，传 `--file` 指定一个。

`--dry-run` 接受 `--grading` 而无 `--apply` 且不写入。JSON 含 `count`、`attribute`、apply 会写入的精确规范化 `value`（或 `null` 表示移除），以及 `lint`——拟议 HTML 的调色 lint 结论与发现。选择器匹配多个元素时，每个元素将补丁合并进当前 grading，JSON 在 `targets` 下列出（各有 `value`）而非单一 `value`；要一致外观先运行 `--clear`。匹配来自主文档，或主文档无匹配时来自第一个有匹配的 `<template>`，与 Studio 源编辑同一作用域规则。

命令写入 `data-color-grading`——Studio、预览与渲染共同读取的契约，两者不会分歧。它不识别主体也不隔离图像局部；效果覆盖整个媒体层。

### `media-use`

获取视频所需的配乐、音效、图片、图标、Logo、旁白与调色，保存为项目内文件。每项资源均有记录，再次请求相同内容会复用文件而非拉两次。
`media-use` skill 驱动此命令；也可自行运行。

```bash
# Find or make one asset and save it in the project
npx hyperframes media-use resolve --type sfx --intent "whoosh"
npx hyperframes media-use resolve --type logo --entity linkedin --intent "LinkedIn logo"
npx hyperframes media-use resolve --type grade --intent "warm daylight" --json

# Look at what you already have before fetching more
npx hyperframes media-use candidates --type bgm --intent "upbeat tech launch"
npx hyperframes media-use resolve --type bgm --reuse 06e052c0

# Bring in a file you already have
npx hyperframes media-use resolve --type image --from ./photo.jpg

# The voice clones and avatar looks on the account that makes the film
npx hyperframes media-use voices
npx hyperframes media-use avatars --limit 10

# Check the setup, and see what has been used
npx hyperframes media-use doctor
npx hyperframes media-use stats --days 7
```

`resolve` 打印一行，例如
`resolved sfx_001 → .media/audio/sfx/sfx_001.mp3 (sfx, 0.6s)`，或配合 `--json` 输出完整记录。它从不编辑合成 HTML；你自行引用文件。

| 子命令       | 作用                                                                                                                                                                                                                                                              |
| ------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `resolve`    | 查找、生成或导入一项资源。接受下表全部标志                                                                                                                                                                                                                        |
| `candidates` | 列出本项目与全局缓存中已有、与 `--type` 匹配的资源，`--intent` 最佳匹配在前。不下载、不修改。同 `resolve --candidates`                                                                                                                                            |
| `adopt`      | 登记已在 `assets/` 的文件，供后续请求发现，`ffprobe` 读取时长与大小                                                                                                                                                                                               |
| `analyze`    | 测量图片或视频并打印建议的曝光与色彩校正，不保存。需 `--type grade --for <file>`                                                                                                                                                                                  |
| `voices`     | 列出当前登录 HyperFrames 账号的语音克隆，供 `generate` 的 `--voice`。从不列出独立 `heygen` CLI 的账号                                                                                                                                                             |
| `avatars`    | 列出当前登录 HyperFrames 账号的 avatar 造型，形如 `{avatars: [{avatar_id, name, avatar_type, group_id, gender, status, default_voice_id, preview_image_url}]}`，供 `generate --type avatar` 的 `--avatar`。`--limit`（默认 20）。从不列出独立 `heygen` CLI 的账号 |
| `doctor`     | 检查 ffmpeg、ffprobe、Node.js、捆绑音效库与 `heygen` CLI（已安装、v0.3.0 或更新、已登录）。不修改                                                                                                                                                                 |
| `stats`      | 统计项目 `.media/` 与全局 `~/.media/` 的请求、未命中与复用                                                                                                                                                                                                        |

| 标志                | 说明                                                                                    |
| ------------------- | --------------------------------------------------------------------------------------- |
| `--type`            | 媒体类型，见下表。除 `doctor`、`stats`、`adopt` 外各子命令必填                          |
| `--intent`          | 用自然语言描述需求。对 `voice` 与 `video` 为要朗读的文本                                |
| `--entity`          | 如品牌名（`linkedin`），使后续相同请求复用文件                                          |
| `--project, -p`     | 项目目录（默认：当前目录）                                                              |
| `--candidates`      | 列出可复用资源而非解析。`--dry-run` 同效                                                |
| `--reuse <sha>`     | 按 `candidates` 打印的内容哈希或前缀，将全局缓存一项复制进本项目                        |
| `--from <file>`     | 导入本地文件或直接公网媒体 URL。YouTube 等页面链接被拒绝                                |
| `--params <json>`   | 用显式值构建 LUT，如 `'{"contrast":0.2}'`。仅 `lut` 与 `grade`                          |
| `--for <media>`     | 测量该图/视频并把建议校正加入 grade。仅 `grade`                                         |
| `--analyze`         | 与 `--type grade --for` 合用，打印测量并停止                                            |
| `--local-only`      | 跳过一切网络提供方。仅用本机缓存与已安装工具                                            |
| `--provider <name>` | 仅用该提供方并跳过复用：如 `heygen`、`codex`、`mflux`、`kokoro`。未知名失败并列出有效项 |
| `--voice-id`        | `voice` 与 `video` 的 HeyGen 音色（默认：目录列出的第一个）                             |
| `--avatar-id`       | `video` 的 HeyGen avatar（默认：第一个公开 avatar）                                     |
| `--days <n>`        | 与 `stats` 合用，只统计最近 `n` 天                                                      |
| `--json`            | 打印 JSON 而非一行                                                                      |

各 `--type` 来源，按序尝试直至成功：

| `--type` | 得到                               | 来源                                                    |
| -------- | ---------------------------------- | ------------------------------------------------------- |
| `bgm`    | 背景音乐                           | HeyGen 音乐目录                                         |
| `sfx`    | 音效                               | Openverse（CC0 或 CC BY，无需账号），然后可离线的捆绑库 |
| `image`  | 照片与背景                         | HeyGen 资源搜索，然后本机 mflux 生成，然后 `codex` CLI  |
| `icon`   | 图标                               | HeyGen 资源搜索                                         |
| `logo`   | 官方品牌标识                       | theSVG，然后 GitHub 组织头像，然后站点 favicon          |
| `voice`  | `--intent` 文本的语音              | HeyGen TTS，然后本机 Kokoro                             |
| `video`  | 朗读 `--intent` 的 avatar 视频     | HeyGen avatar 视频，然后启用时的本机 LTX                |
| `brand`  | 品牌色、字体与 logo                | 项目自有 `frame.md` 或 `design.md`。从不走网络          |
| `grade`  | 用于 `data-color-grading` 的调色块 | 内置预设、外观库 LUT，或由 `--intent` 文字构建的 LUT    |
| `lut`    | `.cube` LUT 文件                   | 外观库 LUT，或由 `--intent` 构建                        |

拉取前，`resolve` 复用完全相同的先前匹配：本项目相同 `--type` 与 `--intent`（或 `--entity`）、`assets/` 中文件名与 intent 共享一词的文件，然后全局缓存 `~/.media/` 中相同请求。`--provider` 跳过此步。新文件落入 `.media/<kind>/`，列在 `.media/manifest.jsonl` 与 `.media/index.md`，并复制到 `~/.media/` 供其他项目复用。CC BY 音效把署名写入 `.media/audio/sfx/CREDITS.md`。

**什么需要账号、什么可能收费。** HeyGen 来源经独立 `heygen` 可执行文件，使用 `hyperframes auth login` 所选登录。它接收临时 access-token 凭证，不能读独立 HeyGen 登录或刷新 HyperFrames 授权。
服务端决定功能资格与计费。显式 API-key 凭证走 API-key 计费。宿主应用设置 `HEYGEN_API_BASE` 与 `HEYGEN_API_KEY` 时，HeyGen 调用经该宿主并计入其密钥。`codex` 图像回退使用 ChatGPT 订阅。Openverse、theSVG、GitHub、favicon、调色与本地生成器免费。`doctor` 仅在缺 ffmpeg、ffprobe 或捆绑音效时以 1 退出；HeyGen 问题会列出修复但不致失败。

`media-use` 发送使用事件——媒体类型、哪一源获胜、是否复用文件，从不在事件中发 intent 文本或路径——并遵守与 [`telemetry`](#telemetry) 相同的退出项。登录 HeyGen 前为匿名；之后按 [`telemetry`](#telemetry) 所述关联账号。

工作流见 [语音、音效与字幕](../guides/voice-and-audio.md) 与
[调色](../guides/media-effects.md#fix-and-grade-the-color)，HeyGen 凭证见 [身份验证](../guides/authentication.md)。

### `beats`

在合成音乐中找节拍并写入 Studio 期望的位置。

```bash
npx hyperframes beats [dir]
npx hyperframes beats [dir] --json   # { ok, file, count, bpm }
npx hyperframes beats <file> --json  # { ok, file, count, bpm, beatTimes }
```

传入音频或视频文件而非文件夹时，`beats` 用同一跟踪器分析该文件并打印结果；不写文件。

`beats` 找到音轨——带 `data-timeline-role="music"` 的 `<audio>`，或 id 如 `music`、`bgm`、`soundtrack`——
用 ffmpeg 解码，运行与 Studio 相同的节拍跟踪器，写入 `beats/<audio-path>.json`：

```json
{
  "version": 1,
  "audio": "music.wav",
  "beats": [{ "time": 2.027, "strength": 0.924 }]
}
```

创作时运行，使文件在 Studio 打开**之前**存在——Studio 原样加载此文件，仅在没有时才生成。`time` 为音频内秒数；`strength`（0–1）为相对响度。在 Studio 增删移节拍会写回同一文件。

无稳定节拍的轨道（环境、自由速度、过短）得不到节拍文件：命令返回空结果（`count: 0`，退出 0）且不写入，而非臆造网格。结果与 Studio 相差一至两帧——Studio 在浏览器解码，采样率常不同，可能轻微挪动节拍。

### `audio`

测量声音如何随时间变化，便于剪切或动画卡点。

每个命名文件须为单一自包含媒体文件；HLS 播放列表与 concat 列表会被拒绝。

```bash
npx hyperframes audio sfx/whoosh.mp3                  # one file, in file seconds
npx hyperframes audio sfx/hit.wav sfx/whoosh.mp3      # several files, one report
npx hyperframes audio sfx/hit.wav --place-at 4.2      # not in the film yet: where it lands if it starts at 4.2 s
npx hyperframes audio --element '#riser'              # one clip of the film, in film seconds
npx hyperframes audio --at 12                         # every sound playing at 12 s
npx hyperframes audio --range 10,14 --only onsets     # every hit between 10 and 14 s
```

每种声音报告：

- **moments**：起始（RMS 首次达峰值 20%）、上升最快处、最响点、尾部较峰值衰没 40 dB 处。短冲击以峰值卡点；慢 whoosh 以最陡上升卡点。
- **onsets**：每次打击，强度相对最强者。
- **loudness**：积分与短时最大 LUFS（ITU-R BS.1770，与 FFmpeg `ebur128` 对齐至 0.1 LU）、采样与真实峰值、削波。
- **silence**：`--silence-db`（−50 dBFS）以下的安静段。
- **kind**：对 `sfx`、`voice`、`music` 的初判及背后特征。
- **envelope**：电平随时间，约每声 2000 点。

影片查询（`--element`、`--at`、`--range`）读当前目录或 `--dir` 的项目，覆盖的 `<audio>` 与 `<video>` 片段——含嵌套合成——并只分析每个文件实际播放部分。`--json` 以文件秒返回时间及各片段位置（`start`、`mediaStart`、`playbackRate` 与元素自身的 `data-start`，相对其合成），故影片时间为 `start + (t − mediaStart) / playbackRate`；文本输出打印影片时间。
仅当片段文件在项目内且非其私有文件，或项目外在本地渲染也会读的位置时才读文件；其他片段报 `file not found`。命令行点名的文件随处可读。

影片外文件用 `--place-at <s>` 作答，仿佛该片从该影片秒开始；`--skip-file-seconds <s>` 先裁掉文件开头那么多秒，若被裁部分含最响 moment 则结果会警告。

`--only` 还可要音乐结构，不主动请求则不测：

- **beats**：节拍时间；无稳定节拍时带 `reason`（`no steady beat` 或过短无法判断）。
- **downbeats**：每小节第一拍，含 `meter`（3 或 4）。信号处理上是猜测（`confidence: "low"`）。
- **bpm**：从节拍读出的速度（中位间隔），音乐变速时每 4 s 的 `curve`。恒来自应答 `beats` 的提供方。
- **sections**：声音相似的时段，每段字母；再现部分复用先前字母。
- **describe**：音频内容的标签，各带分数。

词级时间不在此：用 [`transcribe`](#transcribe)。

#### 通读一整段录音

`--read` 把一段录音——一期播客、参考视频——变成 agent 可读可 grep 的时间戳行，而非单一声音的测量：

```bash
npx hyperframes audio refs/episode.mp4 --read                 # the whole recording
npx hyperframes audio refs/episode.mp4 --read --range 60,70   # only what overlaps 60–70 s
```

- **voice**：每句一行，含文本、相对录音均值的语速、偏离中位 3 半音以上的音高、句尾升降，以及其下若有音乐时仅该重叠段人声与音乐的积分响度及谁更响：`voice -14 LUFS, music -18 LUFS: voice 4 dB over music`、`…: music 4 dB over voice`，或 0.5 dB 内 `…: level with each other`。鼓算作音乐；均在单声道下混上测量。词间停顿 ≥0.4 s 保留 `pause` 类并说明其间仍有何：`silent`（−55 dBFS 以下）、效果、音乐或环境及其时间，或无 bed 时录音电平。
- **effects**：每个事件标为 `effect`，不赋声音 kind。相似声归入组 `S1`、`S2` 等（`S1` 用得最多）。各事件保留时间、源 stem、频段、attack、tail、峰值、相对周围音乐的电平及在停顿内的位置。峰值取效果处整段录音最响 20 ms 的 dBFS，不依赖 stem 分离或编码；其后数字表参照：`+4 dB over music` 对效果前一秒音乐（若音乐与效果同起则对之后），`+12 dB over what played before` 对前半秒录音中位电平，或 `out of silence`。一声结束于下一声开始。同一声的快速连击合并为一行带计数；落在音乐节拍上的击打视为鼓而省略；比录音低 20 dB 以上的视为无人听见的分离残留而省略。组摘要给组 id 与计数，不给 sound kind。
- **music**：bed 在切断处拆分，每段命名片段、承载乐器与速度、是开始、中断后恢复、再现或全新，以及淡出位置。音乐与环境须 sustained：周围 2 s 内声音不足一半处（零散击打或短音桥入音乐）bed 改按 effects 读，音乐从声音能维持处开始。
- **ambience**：bed 中无检测到的音乐证据的时段，报 dBFS 电平，−45 dBFS 以下称 quiet。门限在该段内检测到节拍、集中 pitch-class 能量或多 leading stem 即视为音乐证据。这是信号启发式而非保证： tonal 或节奏噪声可算音乐，证据弱的音乐可算环境。仅在相邻音乐段之间报告间隙。

句子来自转写：`--transcript <file>`，或录音旁的 `<recording>.transcript.json`。无转写则 voice 行无词。

已知只含单层的文件用 `--layer music|sfx|voice` 整文件读取：不取 stem、数据不离机，无论 `--quality`。`music` 把文件当音乐 bed 读（sections、速度、电平），`voice` 从中读词与停顿，`sfx` 找其效果。JSON 记录声明的 `layer`；无标志时读取不变。

效果与音乐从 stem 读。`--quality best` 时用 HeyGen `/v3/audio/stems` 将录音分为人声、鼓、贝斯、吉他、钢琴与其他（需 HeyGen 凭证，见 [音频服务](#audio-services)）：以 192 kb/s MP3 经同源直传端点上传。分离请求等待 stem；进行中的响应或断连用同一幂等键重试（`HYPERFRAMES_AUDIO_STEMS_TIMEOUT_MS`，默认 30 分钟）。效果从鼓 stem 及另四 stem 中既非音乐也非环境处读，各 stem 单独以便音内的点击仍被发现；音乐与环境从那四 stem 读；页眉只列有声的 stem 及电平。无 stem 时从混音读效果且音乐不读；既无 stem 又无转写时 voice 与 effects 也不读，因混音本身无法区分语音与音乐。每种情况在警告中说明。

每文件内容算一次，缓存在项目下 `.hyperframes/read-audio`，含 stem；文本输出末尾是整段录音文本路径，`--json` 返回分析。

Read schema 版本 4 为 `effects.events[].peakDb`（dBFS）增字段；`riseDb` 现为相对效果前录音电平的峰值，前段静音时为 `null`；`overMusicDb` 测效果旁音乐而非其峰值下。句子增 `againstMusic: { voiceLufs, musicLufs } | null`，停顿增 `recordingDb`（停顿期间录音电平）。版本 3 分析从缓存 stem 重算。

Read schema 版本 3 将 `analysis.stems` 从名称改为 `{ name, db }[]`，按最响排序。仅列出帧 ≥−55 dBFS 的 stem；`db` 为这些帧的功率平均电平（非 dB 平均或含静音间隙）。`analysis.ambience` 含 `{ start, end, db }` 时段，未读 stem 时为 `null`。音乐能量与效果相对音乐的电平排除划为环境的时段。版本 2 缓存分析用已有 stem 重算；JSON 消费者须用 `stem.name` 而非把 stem 当字符串。

每项测量经提供方阶梯，按序尝试直至有答：

| 能力                                               | 阶梯                                     |
| -------------------------------------------------- | ---------------------------------------- |
| moments、onsets、loudness、silence、envelope、kind | `signal`                                 |
| beats、downbeats（故 bpm）                         | `api`、`apple-mu`、`beat-this`、`signal` |
| sections                                           | `api`、`apple-mu`、`signal`              |
| describe                                           | `api`、`apple-sound`                     |

- `api` 为 HeyGen `/v3/audio/analysis`，找到 HeyGen 凭证时使用（见 [音频服务](#audio-services)）。音频以 16 kHz 单声道 WAV 经同源公开资源直传与完成端点上传。每个解码信号上传一次；分析请求以 JSON 发送其 finalized 资源 ID。凭证需资源上传与音频权限。通道平均，除非对消去掉最响通道超 90% 能量则用该通道。每请求新 `Idempotency-Key`；应答可包在 `{ "data": … }`。它应答的每个 beat、downbeat 或 section 边界在 quarter beat 内有信号测量 beat 时挪到最近处；其余列在 `snap.unsnapped`，`snap.medianShiftMs` 说明挪动距离。
- `apple-mu` 为 Apple Music Understanding，需 macOS 27。尚未可用。
- `beat-this` 为 [Beat This!](https://github.com/CPJKU/beat_this)，当 `HYPERFRAMES_BEAT_THIS_PYTHON` 指向已装 `beat-this` 的 Python 且 `small0` 权重在盘（`HYPERFRAMES_BEAT_THIS_CHECKPOINT`，或 Torch hub 缓存中 `beat_this-small0.ckpt`）时使用。CLI 从不下载；一次性设置：

  ```bash
  uv init --bare ~/.beat-this
  uv add --project ~/.beat-this "beat-this @ git+https://github.com/CPJKU/beat_this" torch torchaudio soundfile
  ~/.beat-this/.venv/bin/python -c "from beat_this.inference import load_checkpoint; load_checkpoint('small0')"
  export HYPERFRAMES_BEAT_THIS_PYTHON=~/.beat-this/.venv/bin/python
  ```

- `apple-sound` 为 macOS 内置声音分类器，经 Xcode 命令行工具一次编译的小助手。

不能跑或失败的提供方会跳过并警告原因。`--quality local|best|fast` 限制可运行的提供方：`local`（默认）保持音频在本机；`best` 还可送到下述音频服务；`fast` 仅允许信号处理。因排除服务而未答的能力会警告 `--quality best` 可答。`--provider beats=signal` 将能力钉到单一提供方，`--full` 显示阶梯每步。
用 `--onset-method`、`--threshold`、`--band lo,hi`、`--hop-ms`、`--onset-ratio`、`--tail-db`、`--silence-db` 调分析。解码需 FFmpeg。

#### 音频服务

仅 `--quality best` 上传音频。Stem 与 `api` 提供方随后调用 HeyGen，可能计费，凭证与其他 HeyGen 命令相同（顺序见 [`hyperframes auth`](#hyperframes-auth)），
在设置时用 `HEYGEN_API_URL` 上的 API。API 密钥以 `x-api-key` 发送；OAuth 凭证以 bearer 发送。服务拒绝请求时分析带警告回退。无凭证时跳过 stem 并越过 `api`。在默认的 `local` 与 `fast` 不查凭证、数据不离机。此前 `--quality best` 读保存的 stem 在任何质量复用，但仅当本安装写入；随项目来的 stem 被忽略。Stem 仅在 `best` 经 HeyGen 描述。

要用其他服务，将 `HYPERFRAMES_AUDIO_STEMS_URL` 或 `HYPERFRAMES_AUDIO_API_URL` 设为完整 URL，并设以 `x-api-key` 发送的 `HYPERFRAMES_AUDIO_API_KEY`。HeyGen 凭证从不发到如此设置的 URL。将任一 URL 设为空字符串则关闭该服务，无论有何凭证。
