## 保持环境健康

HyperFrames 将下载与构建产物（无头浏览器、模型、可选包、字体与项目历史）存放在 `~/.cache/hyperframes`。用 `HYPERFRAMES_CACHE_DIR` 设为绝对路径可改位置；后台预览记录、注册表清单缓存、本地搜索模型与目录，以及应用已展示内容的记录会一并迁过去，这样只允许 CLI 在项目目录内写入的沙箱也能运行这些功能。

### `doctor`

检查本机是否具备渲染所需的一切。

```bash
npx hyperframes doctor
npx hyperframes doctor --json
```

```
hyperframes doctor

  ✓ Version          0.1.4 (latest)
  ✓ CLI binary       npm global install · /usr/local/lib/node_modules/hyperframes/dist/cli.js
  ✓ Node.js          v22.x (linux x64)
  ✓ FFmpeg            7.x
  ✓ FFprobe           7.x
  ✓ Chrome            (system or cached)
  ✓ Docker            24.x
  ✓ Docker running    Running

  ◇  All checks passed
```

会报告 CLI 版本、正在运行的二进制文件及其来源（全局 npm、pnpm、bun 或 Homebrew 安装、项目的 `node_modules`、`npx` 或 agent 插件）与路径，以及 Node.js、CPU、内存、磁盘、抽帧缓存、归档解压器、Linux 上的 `/dev/shm`、环境、whisper-cpp、本地 TTS 与 BGM 模型、FFmpeg、FFprobe、Chrome 和 Docker。

**帧缓存**一行值得留意：会打印生效的缓存目录、剩余空间，以及位置是否来自 `HYPERFRAMES_EXTRACT_CACHE_DIR` 或默认值。剩余不足 2 GB 时检查失败，因为长渲染可能把该盘写满。可用该变量或 [`render --frames-cache-dir`](#render) 迁移缓存。

**在 CI 里做门禁。** `doctor --json` 只要命令本身跑成功就始终以退出码 0 结束——与发现了什么无关。环境是否健康看载荷里的 `ok` 字段，这样新版 CLI 不会搞垮你的流水线。`ok` 只涵盖必需项；可选项（版本检查、whisper-cpp、本地 TTS/BGM 模型、可选的 `onnxruntime-node` 与 `@google/genai` 包、Docker）带 `optional: true`，未满足时打 `!` 而非 `✗`，并出现在载荷的 `warnings` 里。应对载荷做门禁：

```bash
hyperframes doctor --json | jq -e '.ok' > /dev/null || handle_failure
```

JSON 模式下，`detail` 与 `hint` 中的路径会脱敏——主目录会显示为字面量 `$HOME`，输出可安全贴进 bug 报告或 agent 上下文。

### `clean`

查找并删除 HyperFrames 留在磁盘上的内容。

```bash
npx hyperframes clean --dry-run   # list it, remove nothing
npx hyperframes clean
npx hyperframes clean --snapshots # also remove snapshots and saved check reports
npx hyperframes clean --global    # also sweep machine-wide caches
npx hyperframes clean --json
```

默认只扫描当前项目（包含当前文件夹的那一层，不含子文件夹）及该项目自己的历史，并删除：

- 被终止或崩溃的渲染留下的帧与 staging 目录（仍在运行的渲染保留自己的目录）；
- 一小时无人使用的视频代理（需要时会重建）；
- 旧版本留在项目历史里的视频与音频副本。

`--global` 还会在项目外清扫：Studio 历史所知的每个项目里同样的残留与代理、临时目录里被遗弃的渲染、超过六小时没有写入的 `--debug` 渲染工作目录、已不存在项目的历史，以及一小时无人使用的抽帧缓存。报告每一行会标明来自项目还是全局清扫。

当 `render` 在剩余空间不足 1 GB 的卷上停止，且抽帧缓存也在该卷上时，提示会给出缓存大小与路径，并指向 `clean`。

`snapshots/` 文件夹以及 `.hyperframes/artifacts/` 下保存的快照与检查报告会列为可回收，且仅在加 `--snapshots` 时删除。渲染输出、源文件、浏览器下载与模型永远不会动。

### `info` 与 `compositions`

`npx hyperframes info [dir]` 打印项目元数据：名称、分辨率、时长、按类型统计的元素数、轨道数与总大小。`npx hyperframes compositions` 列出项目中每个 composition 的 ID、时长、分辨率与元素数。两者均支持 `--json`。`npx hyperframes info --media --json` 会附加 `heard`：渲染混音中的每条片段（含场景），按成片时间轴排列，每条含 `src`、`start`、`end`（停止位置，或媒体更早结束处；`0` 表示到媒体末尾）、`mediaStart`、`playbackRate`、`volume` 与 `type`。远程片段不会做探测，保留你给定的 end。

### `update`

```bash
npx hyperframes update --check          # report the CLI and the skills, install nothing
npx hyperframes update --check --json   # the same, for agents
npx hyperframes update --yes            # update both without prompting
```

`update` 会向 npm 查询最新 CLI（绕过两小时缓存），并在一次调用里对照本 CLI 发布标签检查已安装 skills 与清单。`--check` 只报告。不加 `--check` 时，`update` 按 `upgrade --yes` 的方式升级 CLI（`npx` 运行会改为执行 `npx hyperframes@latest`，项目内运行则用项目包管理器命令，例如 `npm install hyperframes@0.9.8`），再以当前安装 CLI 的发布标签运行 `skills update`。Homebrew 安装的是 formula 里有的版本，可能落后 npm，因此 `update` 会读回已装版本，formula 未动时报告 `unchanged`。没有 `--yes` 或 `--check` 时，无人值守运行以及任意 `--json` 运行以退出码 2 结束，并提示「是否升级由人决定；`update --check` 只报告」。在 agent 插件下，`update --check` 会报告，而 `update` 本身以退出码 1 和 `plugin_managed` 结束：由插件管理器更新。`HYPERFRAMES_SKIP_SKILLS=1` 会跳过 skills。npm 无响应时，人类可读报告写「npm registry not reached」，而不会把 CLI 称为最新。`--check --json` 返回：

```json
{
  "cli": {
    "current": "0.9.5",
    "latest": "0.9.8",
    "updateAvailable": true,
    "checkedAt": "2026-11-03T08:00:00.000Z",
    "install": { "channel": "npm", "path": "/usr/local/lib/node_modules/hyperframes/dist/cli.js" },
    "command": "npm install -g hyperframes@0.9.8"
  },
  "skills": {
    "status": "checked",
    "ref": "v0.9.5",
    "location": "/Users/me/.claude/skills",
    "updateAvailable": true,
    "outdated": 2,
    "missing": 0,
    "command": "hyperframes update"
  },
  "_meta": {
    "version": "0.9.5",
    "latestVersion": "0.9.8",
    "updateAvailable": true,
    "checkedAt": "2026-11-03T08:00:00.000Z",
    "skillsOutdated": 2,
    "skillsMissing": 0
  }
}
```

npm 无响应时 `cli.checkedAt` 为 `null`。`install.channel` 为 `npm`、`pnpm`、`bun`、`brew`、`npx`、`project`、`workspace`、`plugin` 或 `unknown` 之一。

### `upgrade`

```bash
npx hyperframes upgrade
npx hyperframes upgrade --check         # check and exit, no prompt
npx hyperframes upgrade --check --json  # for agents
npx hyperframes upgrade --yes           # upgrade a global install without prompting
npx hyperframes upgrade --project       # bump pinned CLI scripts in package.json
```

`upgrade` 将已安装版本与 npm 对比。`--check` 不提示即退出；`--yes, -y` 会升级检测到的全局安装（否则打印正确的 `npx` 命令；无人值守且没有 `--yes` 或 `--check` 时退出码为 2）；`--project [dir]` 会改写项目 `package.json` 里 `hyperframes@<version>` 的脚本钉版本。前台与后台 CLI 自更新都会从你主目录运行全局包管理器。请直接在 shell 里做全局 CLI 更新。npm、pnpm 或 Bun 的包脚本可能向子进程传递项目设置，因此 CLI 在该上下文中会跳过自安装。在 POSIX 上，主目录须归有效用户所有且仅所有者可写。若 `sudo` 保留了另一用户的主目录，更新会报告所有权不匹配。跳过的后台安装会在 stderr 说明原因。

`--check --json` 返回：

```json
{
  "current": "0.7.84",
  "latest": "0.7.85",
  "updateAvailable": true,
  "_meta": { "version": "0.7.84", "latestVersion": "0.7.85", "updateAvailable": true }
}
```

### `browser`

管理渲染使用的 Chrome。

```bash
npx hyperframes browser ensure           # find it, or download it
npx hyperframes browser ensure --force   # discard any cached download and re-fetch
npx hyperframes browser path             # print the executable path
npx hyperframes browser clear            # remove the cached download
```

`path` 只打印路径，便于组合：`$(npx hyperframes browser path)`。下载中断留下残文件时用 `--force`。

### `docs`

在终端阅读文档。

```bash
npx hyperframes docs [topic]
```

主题：`data-attributes`、`examples`、`rendering`、`gsap`、`troubleshooting`、`compositions`、`motion-blur`。不带参数运行可列出主题。未知主题会在 stderr 打印可用主题并以退出码 2 结束。

### `feedback`

发送关于使用体验的反馈。走同一套用量遥测，因此在登录 HeyGen 前是匿名的，之后与你的账户关联。启动 CLI 的应用也可附上你的邮箱（见下文）。

```bash
npx hyperframes feedback --rating 10
npx hyperframes feedback --rating 7 --comment "render succeeded but GSAP timeline didn't animate"
npx hyperframes feedback --rating 3 --comment "GSAP timeline froze on seek" --file-issue
npx hyperframes feedback --comment "MISSING FEATURE: trim a clip from the timeline | WORKAROUND: none"
```

`--rating` 为 0–10。`--comment` 为自由文本；只有 `--comment` 没有 `--rating` 时为无评分的报告（缺功能，或启动 CLI 的应用里的摩擦），不计入评分指标。`--source person` 或 `--source agent` 标明评分或评论是谁写的（`--search-miss` 报告两者皆无），便于团队区分人与 agent。`--file-issue` 还会打开 GitHub issue；`--dir` 选择作为复现发布的项目（默认当前目录）；`--yes, -y` 跳过脚本用的确认提示。

加 `--file-issue` 时，CLI 经你同意后会将最小复现发布到公开 URL，并打开预填的 `bug` issue 草稿供你审阅并自行提交。不需要 token，也没有后端。参见[分享反馈](../help.md#report-a-reproducible-bug)。

Agent 可在渲染后调用；[关于反馈数据](../help.md#about-feedback-data)说明表面包含哪些内容。启动 CLI 的应用可用环境变量 `HYPERFRAMES_FEEDBACK_EMAIL` 附上已登录用户的邮箱。绝不会作为 flag，也不会从项目 `.env` 读取，且只进入反馈报告，不进入遥测。未经验证：仅作回复途径，不能证明发送者身份。遥测关闭时会打印 `Telemetry is disabled. Feedback not sent.` 并正常退出。

### `telemetry`

```bash
npx hyperframes telemetry enable
npx hyperframes telemetry disable
npx hyperframes telemetry status
npx hyperframes telemetry status --json
```

agent 或脚本可用 `telemetry status --json` 检查遥测。返回 `enabled`、`source`、`configPath`、`statePath` 与 `commandCount`。`enabled` 反映环境与构建覆盖后的生效状态；`source` 命名决定它的设置或覆盖。仅 `status` 支持 `--json`。

遥测收集命令名、渲染性能、渲染检查点与错误名、浏览器诊断计数聚合、浏览器初始化时长与 tween 数、视频抽帧工作负载聚合（抽帧数、VFR 预检）、运动模糊渲染 composition 内容聚合（移动体、视频、iframe、canvas、自定义元素等）、示例选择、`add` 或 Studio 安装的注册表项名称及安装方、已安装 HyperFrames skills 名称（及上次后台 skills 检查时过期的项）、执行 `reverse start` 或 `templates pull` 的 skill（含已记录反向运行的 HeyGen 会话 id，重试只计一次），以及系统信息——含粗粒度环境指纹：OS、内核字符串、CPU 与内存形态、沙箱运行时（如 gVisor 或 Docker），以及在检测到编码 agent 驱动 CLI 时的*名称*（`claude_code`、`codex`、`cursor`）。该名称由常见环境变量是否存在推断。错误与检查点消息中的本地路径与 URL 查询串会脱敏。从不收集项目名、视频内容与环境变量值，仅收集短自标识名：`AGENT`、`AI_AGENT`、`TERM_PROGRAM`（过滤为短 slug），以及启动 CLI 的应用设置的 `HYPERFRAMES_CLIENT`（`<app>/<version>/<channel>` 标签，作为 `client` 上报，便于区分该应用来的报告）。

本地 Studio 分享还会记录升级点击（项目上限或分享权限）、受众选择、可编辑源开关，以及分享操作/导航意图。这些事件只有固定类别与布尔值，从不包含分享 URL、项目路径或受邀邮箱。本地 Studio 与 `hyperframes share` 的 Upgrade to Pro 链接会加 `?entry=local_studio_share` 或 `?from=cli&entry=cli_share`，定价页可区分访问来源。点击只记录意图，不表示权限变更或购买成功。它们遵循同样的遥测退出选项。

登录前不收集任何可识别个人的信息。**登录后的使用不是匿名的。** 运行 `hyperframes auth login` 后，用法会与 HeyGen 账户关联：以 HeyGen 用户名派生的 id 为键（与 HyperFrames 网页与 Desktop 相同），账户邮箱与用户名会一并存储。登录期间每个事件都带该 id 与用户名。首次登录前的匿名用量会合并进来，除非旧版 CLI 已用邮箱关联安装；那段更早历史留在单独档案。`media-use` 在发现已登录 HeyGen 账户时同样关联。不会增加其它个人字段，且下文退出选项会全部关闭。

用 `HYPERFRAMES_NO_TELEMETRY=1` 或上述命令可全部关闭。[反馈收集](../help.md#share-feedback)说明渲染后提示与 Studio 反馈栏。

有一点值得知道：关闭遥测也会让该安装退出 **canary 分阶段发布**。分阶段发布先对稳定比例的安装开启变更，不上报的安装无法参与对比。以下都算关闭路由：`telemetry disable`、`HYPERFRAMES_NO_TELEMETRY=1`、`DO_NOT_TRACK=1` 以及开发构建。参见 [Canary rollouts](../contributing/canary-rollouts.md)。

### `memory`

```bash
npx hyperframes memory                                    # list what is remembered
npx hyperframes memory add "Never open Studio in my browser"
npx hyperframes memory remove 2
npx hyperframes memory --json
```

在这台机器上、每个项目、每个 agent 都应遵守的偏好，用你自己的话写。HyperFrames skills 在开始前读取列表，在你表达 lasting 偏好时追加（例如「总是 9:16」「字幕用中文」「不要打开浏览器」），这样只说一次，不必每个项目或每次聊天重复。条目带编号；`remove <n>` 删除一条。列表保存在 `~/.hyperframes/memory.json`（或在 `HYPERFRAMES_CONFIG_DIR` 下），从不外传，每条最多 500 字符。`--json` 对 `list` 返回 `{ ok, path, items }`，对 `add` 返回 `{ ok, added, item }`（相同文字已存在时 `added: false`），对 `remove` 返回 `{ ok, removed }`。

### `skills`

安装或刷新 AI 编码工具读取的 HyperFrames skills。

```bash
# Install the complete published set and link it into installed agents
npx hyperframes skills

# What is installed?
npx hyperframes skills check
npx hyperframes skills check --json

# Refresh the core set and everything already installed
npx hyperframes skills update

# Refresh, and also install one skill on demand
npx hyperframes skills update slideshow
```

裸跑 `skills` 会安装全部。`skills update` 有意保持「只装了一部分」的状态：只刷新核心集与已安装项，除非你点名某个 skill，否则不会扩容。点名会追加安装。`check` 与 `update` 均接受 `--json`；`check` 还接受 `--dir` 与 `--source`。`update` 从不删除 skill，且安装记录归属其它发布者的 skill 即使同名也不会动。

当由别的东西管理 skills（CI、测试或钉在某个 commit 的安装）时设置 `HYPERFRAMES_SKIP_SKILLS=1`。此时 `skills update` 与裸 `skills` 以 0 退出并一行提示，已装 skills 不变。

CLI 从与自身版本匹配的 HyperFrames 发布标签（`v<version>`）安装 skills，`check` 也对同一标签对比，因此 skills 与执行它们的 CLI 一致；开发构建用 `main`。会把全局包链接到发现的兼容 agent。脚手架后 `init` 在缺失时安装核心集；从不刷新或删除已有 skill，需要时请运行 `skills update`。

安装从你的主目录运行 `npx`，绝不在项目或临时目录。POSIX 上主目录须归有效用户且仅所有者可写，与 CLI 自更新相同。缺失或被其它账户可写时，`skills` 与 `skills update` 会停下并说明原因，`init` 会跳过 skills。

#### `fatal: active post-checkout hook found during git clone`

若全局安装了 Git LFS，Git 2.45+ 会在任何 `git clone`（含上游 `skills` CLI 内部 clone）期间拒绝运行 LFS post-checkout 钩子：

```
■  Failed to clone repository
fatal: active `post-checkout` hook found during `git clone`
└  Installation failed
```

`hyperframes skills` 已处理，不需要环境变量。

若你直接调用了上游命令，请自行设置：

```bash
GIT_CLONE_PROTECTION_ACTIVE=0 npx skills add heygen-com/hyperframes
```

### `usage`

查看 AI 编码订阅还剩多少额度——Claude Code、Codex 或 Grok——让 agent 在开工前按额度规划视频。HyperFrames skills 在视频开始和渲染前都会运行它。

```bash
npx hyperframes usage
npx hyperframes usage --json
npx hyperframes usage --harness codex --json
```

| 标志        | 说明                                                                                                              |
| ----------- | ----------------------------------------------------------------------------------------------------------------- |
| `--harness` | `claude-code`、`codex` 或 `grok`。默认：从 `CLAUDECODE`、`CODEX_THREAD_ID` 或 `GROK_AGENT=1` 检测当前运行的 agent |
| `--json`    | 将结果打印为一行 JSON                                                                                             |

```json
{
  "status": "known",
  "harness": "claude-code",
  "session": { "usedPercent": 42, "remainingPercent": 58, "resetsAt": "2026-10-20T18:00:00Z" },
  "weekly": { "usedPercent": 20, "remainingPercent": 80, "resetsAt": "2026-10-24T09:00:00Z" },
  "spend": null,
  "planTier": "max"
}
```

`session` 是短窗口（Claude Code 与 Codex 上为五小时），`weekly` 是周窗口；计划没有的窗口为 `null`。Grok 只报告 `weekly`。`spend` 仅出现在按消费计费的 Claude Code 计划（如 Enterprise）：计费周期消费上限已用比例。`planTier` 是提供商给出的订阅名称。

没有 `--json` 时，已知结果会缩进打印该对象。无法判断时会说明而非猜测：`Usage unknown (no_subscription_login).`，或带 `--json` 时 `{"status":"unknown","reason":"no_subscription_login"}`。其它原因含 `expired_login`、`unsupported_auth`（例如 Claude Code 用 API key）、`unsupported_harness`、`usage_request_failed`、`http_<status>`。无论哪种情况命令都退出 0，因此要看 `status`。

它读取 agent 已有的登录：Claude Code 用 macOS 钥匙串或 `~/.claude/.credentials.json`，Codex 用 `~/.codex/auth.json`，Grok 用 `~/.grok/auth.json`（`CLAUDE_CONFIG_DIR`、`CODEX_HOME`、`GROK_HOME`、`GROK_AUTH_PATH` 可改路径）。从不刷新或改写该登录，也不打印 token。token 只发往该提供商自己的用量端点。命令不发遥测，跳过更新检查。数字是快照：不预留额度，也不估算下一条视频成本。

### `billing`

在浏览器打开 HyperFrames 套餐页（`subscribe`）或购买附加点数（与套餐月点数分开，`add-credits`），然后等待账户显示变更，agent 流程可自动继续。页面在 hyperframes.studio 网页应用。`HYPERFRAMES_PLANS_URL` 与 `HYPERFRAMES_CREDITS_URL` 可指向其它页面。

无子命令时显示你的套餐；付费套餐还会给出管理或取消页（hyperframes.studio/billing，`HYPERFRAMES_BILLING_URL` 可改址）。`--manage` 打开该页；无人值守终端时只打印链接。

```bash
npx hyperframes billing
npx hyperframes billing --manage
npx hyperframes billing subscribe
npx hyperframes billing add-credits --needed 180
```

| 标志        | 说明                                               |
| ----------- | -------------------------------------------------- |
| `--manage`  | 打开管理或取消套餐的页面                           |
| `--needed`  | 等待步骤需要的点数；`add-credits` 会等到余额够为止 |
| `--feature` | 把用户带到此处的功能，用于归因购买                 |
| `--session` | 与 `--feature` 一起，将购买记到某次运行            |
| `--tool`    | 正在等待的步骤，显示在页面上                       |
| `--timeout` | 等待秒数（默认 600）                               |

### `templates`

将风格模板拉入项目的 `templates/<slug>/`，需 HyperFrames Pro 账户：`collage-explainer`、`finance-explainer`、`animated-science-explainer`、`3d-brand-explainer` 或 `3d-true-crime`。拉取不扣点数；已有模板不会覆盖。`templates list` 打印本 CLI 可拉取的模板及下载大小；从 CLI 自身读取，可离线且无需登录。

```bash
npx hyperframes templates list
npx hyperframes templates pull collage-explainer
```

| 标志     | 说明                               |
| -------- | ---------------------------------- |
| `--dir`  | 项目文件夹（默认当前目录）         |
| `--json` | 与 `list` 合用：打印一条 JSON 结果 |

### `figma` 与 `events`

`npx hyperframes figma` 经 Figma REST API 导入，三个子命令：`asset`（导出图片或 SVG）、`tokens`（拉设计 token）、`component`（导入可编辑组件）。裸跑可看用法。设置与示例见 [Figma 集成](../guides/figma.md)。

`npx hyperframes events` 让已安装的工作流 skill 上报使用事件（`--skill`、`--event`、`--outcome`）。与 [`telemetry`](#telemetry) 一样，登录前匿名。不要手动调用。

## hyperframes auth

通过专用 HyperFrames OAuth 客户端登录 HeyGen。凭证在 `~/.hyperframes/credentials`（权限 `0600`），与 `heygen` CLI 独立。若曾共用登录，需重新做 HyperFrames 登录。

按顺序取第一个匹配：

1. `HEYGEN_ACCESS_TOKEN`（宿主应用注入的 OAuth token；不刷新、不保存）
2. `~/.hyperframes/credentials` 里 `hyperframes auth login` 的会话；过期会先刷新
3. 环境中的 `HEYGEN_API_KEY`
4. `HYPERFRAMES_API_KEY`（同一事物的 HyperFrames 别名）
5. 用 `hyperframes auth login --api-key` 保存的 API key
6. 仅当没有任何保存项时，才用项目 `.env` 里的 `HEYGEN_API_KEY` 或 `HYPERFRAMES_API_KEY`

项目 `.env` 的 key 不会覆盖过期会话或已保存 key。CLI 使用 `.env` key 时会在 stderr 打印一行，指明 `.env` 文件。

已登录会话优先于环境中的 API key。HeyGen 拒绝刷新会话，或 `HEYGEN_API_URL` / `HEYGEN_API_BASE` 指向宿主自己的网关时，会用环境 key。登录状态下要用环境 key，请运行 `hyperframes auth logout`。`auth status` 显示正在用的凭证。

### `auth login`

打开浏览器做 OAuth：

```bash
hyperframes auth login
```

命令最多等待 60 分钟让你在浏览器完成，含选套餐与结账。Ctrl+C 取消。超时请重跑。SSH 或无头机器上浏览器无法连回本机时，用 `hyperframes auth login --device`。

要长期 HeyGen API key 时传 `--api-key`。会对 `GET /v3/users/me` 校验，拒绝的 key 不会落盘。

```bash
# Hidden-input prompt
hyperframes auth login --api-key

# From stdin, for CI
echo "$HEYGEN_API_KEY" | hyperframes auth login --api-key
```

### `auth status`

显示活动凭证的来源与类型，以及校验后的身份——账户加账单快照。未配置或 API 拒绝凭证时非零退出，脚本可测登录状态。

```bash
hyperframes auth status
hyperframes auth status --json
```

### `auth refresh`

强制刷新已存 OAuth access token。适用于 OAuth 会话，不适用于 API key。

```bash
hyperframes auth refresh
```

### `auth logout`

删除已存凭证；TTY 上会确认。

```bash
hyperframes auth logout
hyperframes auth logout --keep-api-key   # clear only the OAuth session
hyperframes auth logout --yes            # no prompt
```

### 环境变量

| 变量                          | 说明                                                                                                                    |
| ----------------------------- | ----------------------------------------------------------------------------------------------------------------------- |
| `HEYGEN_API_KEY`              | API key；未登录会话时使用。优先于 `--api-key` 保存的 key。项目 `.env` 的 key 仅在没有保存项时用。                       |
| `HYPERFRAMES_API_KEY`         | `HEYGEN_API_KEY` 的别名。                                                                                               |
| `HEYGEN_ACCESS_TOKEN`         | 宿主应用的 OAuth token；最先使用，不刷新。                                                                              |
| `HEYGEN_API_URL`              | API 基址（默认 `https://api.heygen.com`）。                                                                             |
| `HYPERFRAMES_CONFIG_DIR`      | 设置根：凭证、遥测与更新设置、项目链接、测得的 GPU 选择（默认 `~/.hyperframes`）。                                      |
| `HYPERFRAMES_ENV`             | `prod`（默认）或 `dev`；`dev` 使用独立凭证目录。主机与 OAuth client id 来自 `HEYGEN_API_URL` 与 `HYPERFRAMES_OAUTH_*`。 |
| `HYPERFRAMES_OAUTH_CLIENT_ID` | 覆盖选中的公开 OAuth 客户端。                                                                                           |

其它能力用的 key——ElevenLabs 与 Gemini（语音与音乐回退）、OpenRouter 与 Gemini（capture）——以及 skills 的优先级，见 [认证与 API key](../guides/authentication.md)。

## hyperframes cloud

在 HeyGen 托管云上渲染。无需本机 Chrome、本机 ffmpeg、无需管 AWS。登录一次，同一凭证驱动所有子命令。

```bash
hyperframes auth login                          # one-time
hyperframes cloud render ./my-video             # zip, upload, poll, download
hyperframes cloud render ./my-video --no-wait   # submit and exit with the render_id
hyperframes cloud list                          # recent renders
```

### `cloud render [<projectDir>]`

端到端：打包项目，经直传 S3 资源流上传，提交 `POST /v3/hyperframes/renders`，轮询 `GET /v3/hyperframes/renders/{id}` 直至完成或失败，并把视频流式写到磁盘。

zip 排除根目录 `renders` 与 `snapshots`、`.git`、`node_modules`、`dist`、`.next`、`coverage`、点文件，以及 `.hyperframesignore` 规则匹配的任何内容。规则用 gitignore 语法，也适用于 `hyperframes publish`；`lint`、`check`、`snapshot`、`render` 背后的项目 lint 不会读取它们匹配的 composition。规则宜窄——动态选中的资源可能没有静态引用保护。

环境文件（`.env`、`.env.*`、`.envrc`、任意深度）与 Studio 在 `.hyperframes/` 下的私有记录始终排除，即使规则重新包含也会排除，并报告原因 `private`。子文件夹里的 `.hyperframes/`（例如复制进 `compositions/` 的项目）整体私有：其中一切排除，存在那里的资源亦然；Studio、预览与渲染也不提供。composition 加载的媒体请放在 `.hyperframes/` 外。

zip 超过上传上限时，先排除没有任何页面、脚本或变量名引用的媒体，再按路径把项目命名的最大媒体文件作为 HeyGen 资源上传，只上传到其余部分能放下为止，zip 里每条 HTML、CSS、脚本与 JSON 改为指向资源 URL；你的项目文件不会被改。资源 URL 公开且无签名：任何人拿到即可拉取。上传按内容缓存，重渲染只上传变更。资源 API 不能直接收的会在本机先转换，需要 ffmpeg：视频（如 MKV 或超过 200 MB）、音频（如 FLAC 或 M4A）以视觉无损质量，静态图如 AVIF 转 PNG，入口 composition 中 5 MB 及以上的动图 GIF 转成与渲染器相同的可寻址视频。需重编码的音视频会先裁到入口 composition 播放的片段（两侧各加半秒），composition 的 media start 相应平移，长源才能放下。子 composition 内媒体、循环片段、`data-var-src` 片段与脚本点名的文件保留全长。脚本拼路径或经 `--variables` 挑选、没有纯字符串点名的文件留在 zip；子 composition 内的动图 GIF 亦同。

`--json` 下每次重编码在 stderr 打印进度：`{"event":"reencode_progress","file":…,"percent":…,"done_seconds":…,"total_seconds":…}`，整百分比一次，便于包装器区分长编码与卡死。读不出时长时 `percent` 与 `total_seconds` 为 `null`，大约每秒一行。

zip 须低于 200 MB（直传上限），否则上传前停止并列出剩余最大文件。先用 `--dry-run` 看哪些媒体会上传及压缩后大小，无需认证、上传或启动。仍超限则只把经核实不需要的路径加入 `.hyperframesignore`。

composition 指向项目文件夹外的文件，仅当按扩展名判为图片、视频、音频、字体或 CSS 时才复制进 zip。`.ts` 或 `.mts` 仅当头几个字节是 MPEG 传输流时才算视频，TypeScript 源不会复制。其它外部文件（脚本、Lottie `.json`、`.pdf`、无扩展名）、私有位置（环境文件、Git 数据、隐藏、系统与应用数据目录），以及从导入项目带入的文件中的引用，一律排除并警告点名。指向另一台电脑网络共享或 Windows 设备路径（`\\server\share\clip.mp4`、`\\?\…`、`\\.\…`）的引用同样排除，命令从不会打开——在 Windows 上即使检查此类路径也会把本机登录发往那台电脑。与项目同共享上的文件照常复制。要包含请移入项目文件夹。`--json` 下结果列为 `left_out`，每项含指向它的 `file`、composition 中的 `reference`、相对项目的 `path`、`reason`（`blocklisted`、`received`、`file_type`、`private`、`network_share`、`script`、`not_approved` 或 `unreadable`）与 `levels_up`（在项目之上几层）。完整运行还会在 stderr 每条打印 `{"event":"left_out",…}`，包装器可在上传前用 `--dry-run --json` 询问，运行中仍能听到每条。

项目内无法读取的文件或文件夹同样排除而非中止上传，警告说明原因。条目 `reason` 为 `unreadable`，`cause` 为 `locked`（被其它应用占用）、`denied`（系统不允许读）、`missing`（已删或指向已消失文件的链接）或 `drive`（所在驱动器无法读）。成片播放的页面若用该文件，会有第二条以该页面为 `file`，包装器可在上传会缺媒体的视频前询问。成片起始页必须可读：否则命令停止并点名。

哪些文件随导入项目进入，记录在项目 `.hyperframes/received-files.json`。没有该文件的项目视为未接收任何文件，适合你自建的项目。为你导入项目的应用可通过 `HYPERFRAMES_RECEIVED_STATE_FILE` 指向它维护的 JSON，告诉 CLI 更多：

```json
{
  "projects": [
    {
      "path": "/Users/me/projects/shared",
      "dev": "16777230",
      "ino": "4521",
      "received": "expected"
    },
    { "path": "/Users/me/projects/draft", "received": "all" }
  ]
}
```

- `"expected"`：项目必须带记录。缺失则每个文件都算已接收，CLI 不会新建记录替代。
- `"all"`：项目中每个文件都算已接收，与记录列表无关。
- `dev` 与 `ino` 可选。提供时在同盘改名或移动后仍匹配项目文件夹。
- 状态适用于项目、其子文件夹，以及包含它的任意文件夹。
- 变量已设但文件缺失或无法解析时，每个文件都算已接收。
- 应用可在状态文件旁 `received-records/<路径 sha256>.json` 自留 `"expected"` 项目记录副本，形如 `{ "project": "<path>", "files": [...] }`，`path` 与状态文件一致。副本列出的文件只要路径仍有东西就算已接收，即使项目记录不再列出。仅通过 `dev`/`ino` 找到的项目，副本 `"identity"` 须为项目文件夹的 `"<dev>:<ino>:<birth time in ns>"`；其它 identity 则每个文件都算已接收。副本指向别的项目、`"files": null` 或 `"doubted": true`，或是链接、大于 16 MB 或不可读，亦同。
- 副本列出但路径上已不存在的文件不会加回。应用把丢失条目恢复到项目记录时用同一规则，因此记录项删掉后改名了的已接收文件只按项目记录判断。

来自项目文件夹外、本会复制的内容（composition 指向的每个文件，以及指向项目外链的项目文件）只有在你批准后才上传。终端交互时会列出并询问，默认否。同意会记在该项目的 `~/.hyperframes/outside-files.json`，从不写入项目。`--json` 或 `--dry-run`，或无人能答时，以 `not_approved` 排除并警告。`--include-outside-files` 不问即上传；`hyperframes publish` 与 `hyperframes feedback --file-issue` 用相同 flag，除非给 `--yes` 否则同样询问。

上传前会点名每个携带的外部文件。`--json` 下列为 `outside_files`，字段同 `file`、`reference`、`path`、`levels_up`；stderr 每条 `{"event":"outside_file",…}`。项目链接时 `file` 与 `reference` 为链接自身路径。

渲染参数与本地 `hyperframes render` 重叠处一致：

| 标志                      | 默认                        | 说明                                                                                                                                                                                                                                                                |
| ------------------------- | --------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `--fps`                   | `30`                        | 整数，1–240                                                                                                                                                                                                                                                         |
| `--quality`               | `standard`                  | `draft`、`standard` 或 `high`                                                                                                                                                                                                                                       |
| `--format`                | `mp4`                       | `mp4`、`webm` 或 `mov`                                                                                                                                                                                                                                              |
| `--resolution`            | `1080p`                     | `1080p` 或 `4k`。4k 按 1.5× 计费。                                                                                                                                                                                                                                  |
| `--aspect-ratio`          | auto                        | 任意 `W:H`；本地项目从 `data-width`/`data-height` 自动检测，一般不必手填。`1080p` 输出保持 composition 自有尺寸与比例（1920×960 就渲染 1920×960）。`4k` 仅缩放 `16:9`、`9:16`、`1:1`，其它比例上传前拒绝。渲染器不能改 composition 形状——与创作比例冲突的值是错误。 |
| `--composition` / `-c`    | `index.html`                | zip 内入口 HTML                                                                                                                                                                                                                                                     |
| `--variables`             | —                           | 内联 JSON 覆盖 `data-composition-variables`                                                                                                                                                                                                                         |
| `--variables-file`        | —                           | 从 JSON 文件读取覆盖                                                                                                                                                                                                                                                |
| `--strict-variables`      | off                         | 未声明或类型错误的变量时失败                                                                                                                                                                                                                                        |
| `--title`                 | —                           | 自由文本标签，详情响应中原样返回                                                                                                                                                                                                                                    |
| `--output` / `-o`         | `renders/<render_id>.<ext>` | 下载视频落点                                                                                                                                                                                                                                                        |
| `--dry-run`               | off                         | 构建并检查 zip，不认证、不上传、不渲染                                                                                                                                                                                                                              |
| `--include-outside-files` | off                         | 不问即上传项目外文件；否则仅已批准的                                                                                                                                                                                                                                |

生命周期与控制：

| 标志                | 说明                                                                                                |
| ------------------- | --------------------------------------------------------------------------------------------------- |
| `--no-wait`         | 提交后立即退出，`render_id` 打到 stdout                                                             |
| `--callback-url`    | 渲染终止时触发的 HTTPS webhook；CLI 是否仍在轮询都会触发——与 `--no-wait` 配对实现真 fire-and-forget |
| `--callback-id`     | webhook 载荷回显的不透明跟踪 ID                                                                     |
| `--asset-id`        | 跳过 zip 与上传；提交已上传 composition。与项目目录及 `--url` 互斥                                  |
| `--url`             | 提交公开 HTTPS zip URL；与 `--asset-id` 同样互斥                                                    |
| `--poll-interval`   | 轮询间隔秒（默认 2）                                                                                |
| `--max-wait`        | 最长轮询分钟（默认 60）                                                                             |
| `--idempotency-key` | 安全重试的 `Idempotency-Key`。1–255 字符，来自 `[A-Za-z0-9_:.-]`                                    |
| `--json`            | 机器可读 JSON 替代人类进度                                                                          |

```bash
# Pick a composition and an output path.
hyperframes cloud render . \
  --composition compositions/intro.html \
  --output ./renders/intro.mp4

# Fire and forget, with a webhook.
hyperframes cloud render --callback-url https://example.com/hf-hook --no-wait

# Re-render something already uploaded, or render straight from a public URL.
hyperframes cloud render --asset-id asst_abc123
hyperframes cloud render --url https://cdn.example.com/site.zip
```

#### 为何需要 `--idempotency-key`

`401` 时 CLI 会强制刷新 OAuth token 并重放请求。读操作无害。但 `POST /v3/assets`（zip 上传）本身不幂等，无 key 重试会 duplicate 资源并对工作区双倍计费。

需要安全重试时传 `--idempotency-key <key>`。上传与提交都会转发，服务端按端点限定幂等，两端复用同一值安全，任一步都不会 duplicate。每个逻辑渲染用 UUID 或任意不透明字符串。

```bash
hyperframes cloud render . --idempotency-key "$(uuidgen)"
```

### `cloud list`

分页浏览近期渲染，基于游标。`--limit` 限制单页（1–100，默认 10），`--token` 从上一页 `next_token` 继续，`--all` 拉完。`--json` 为机器形式。

```bash
hyperframes cloud list
hyperframes cloud list --limit 50 --json
hyperframes cloud list --all
```

### `cloud get <render_id>`

拉取一条渲染的完整详情，含短时 signed 的 `video_url` 与 `thumbnail_url`。那是预签 S3 URL——按需重取，不要长期缓存。

```bash
hyperframes cloud get hfr_abc123
hyperframes cloud get hfr_abc123 --json
```

### `cloud delete <render_id>`

软删除渲染。之后 `GET` 返回 404，signed 视频 URL 随即失效。交互式确认；`--no-confirm` 跳过，且与 `--json` 同用。

```bash
hyperframes cloud delete hfr_abc123
hyperframes cloud delete hfr_abc123 --no-confirm --json
```

### 该用哪一个？

- **`hyperframes render`** — 最快循环。创作时用。
- **`hyperframes cloud render`** — 零基础设施。HeyGen 跑，按点数付费。不想本机装 Chrome、ffmpeg 或 AWS 时用。
- **`hyperframes lambda render`** — 你自己的 AWS，分块并行。已投入 AWS 且希望算力在自己账户时用。

`cloud` 复用 `hyperframes auth status` 解析的凭证。用 `HEYGEN_API_URL` 覆盖 API 基址做 staging。

## hyperframes lambda

把分布式渲染部署到 AWS Lambda，从笔记本或 CI 驱动。命令组包装 `@hyperframes/aws-lambda` SDK 与 AWS SAM，端到端渲染三步：

```bash
hyperframes lambda deploy
hyperframes lambda render ./my-project --width 1920 --height 1080 --wait
hyperframes lambda destroy   # when you're done
```

需要 AWS 凭证（环境变量、`~/.aws/credentials`、SSO 或 IMDS）、`PATH` 上的 [AWS SAM CLI](https://docs.aws.amazon.com/serverless-application-model/latest/developerguide/install-sam-cli.html)，以及 `PATH` 上的 `bun` 来构建 handler ZIP。

整组共享标志。这些标识栈并塑造部署：

| 标志              | 默认                           | 说明                                                                                                                                                                 |
| ----------------- | ------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `--stack-name`    | `hyperframes-default`          | CloudFormation 栈名                                                                                                                                                  |
| `--region`        | `AWS_REGION`，否则 `us-east-1` | AWS 区域                                                                                                                                                             |
| `--profile`       | `AWS_PROFILE`                  | AWS profile 名                                                                                                                                                       |
| `--concurrency`   | none                           | Lambda 预留并发。不设时新栈不预留，每次渲染最多占账户非预留并发的 90%；重部署保留栈当前预留；`none` 移除                                                             |
| `--memory`        | `10240`                        | Lambda 内存 MB                                                                                                                                                       |
| `--chrome-source` | `sparticuz`                    | `sparticuz`。拒绝 `chrome-headless-shell`：塞不进 ZIP 函数，且 arm64 视频镜像已自带                                                                                  |
| `--video-arch`    | `arm64`                        | `arm64`：计划与分块在 arm64 容器镜像函数上跑，推到名为 `<stack>-video` 的 ECR；音频与 assemble 留在 x86。镜像自带 `chrome-headless-shell`。`x86_64`：全部在 x86 函数 |
| `--skip-build`    | off                            | 复用现有 `handler.zip`                                                                                                                                               |
| `--no-warm`       | warm                           | 部署后跳过对视频函数的一次预热（加载容器镜像，避免首次渲染等镜像）                                                                                                   |

这些驱动 `render` 与 `render-batch`：

| 标志                      | 默认                          | 说明                                                                                                                 |
| ------------------------- | ----------------------------- | -------------------------------------------------------------------------------------------------------------------- |
| `--width`, `--height`     | required                      | 渲染像素尺寸                                                                                                         |
| `--site-id`               | content hash                  | 复用已上传站点，不再上传                                                                                             |
| `--include-outside-files` | off                           | 上传链接从项目外带入的文件；否则排除并点名                                                                           |
| `--fps`                   | `30`                          | `24`、`25`、`30` 或 `60`                                                                                             |
| `--format`                | `mp4`                         | `mp4`、`mov`、`webm` 或 `png-sequence`                                                                               |
| `--codec`                 | `h264`                        | `h264` 或 `h265`，仅 MP4                                                                                             |
| `--quality`               | `standard`                    | `draft`、`standard` 或 `high`                                                                                        |
| `--output-resolution`     | —                             | 经 Chrome `deviceScaleFactor` 超采样到预设（`1080p`、`4k`、`uhd`、`hd`、`landscape-4k` 等）而不改布局                |
| `--chunk-size`            | auto                          | 每块帧数。默认按块在 Lambda 超时内完成来 sizing                                                                      |
| `--max-parallel-chunks`   | auto                          | 单次渲染并行块数。默认一波铺满部署的 `--concurrency`（或账户非预留的 90%），块会超过 Lambda 超时时加宽               |
| `--target-chunk-frames`   | —                             | 每块帧数上限。规划器加块——最多 `--max-parallel-chunks`——以不超上限；短视频仍会合并更少块。设了 `--chunk-size` 时忽略 |
| `--keyframe-interval`     | —                             | 仅 MP4。关键帧最长间隔（秒）。块连接会加关键帧，因此是上限；块短于间隔时以块长为准                                   |
| `--max-bitrate`           | —                             | 仅 MP4。峰值视频码率上限，如 `8M`。每块单独 cap，两块之间连接最多 burst 一个 `--buffer-size`                         |
| `--buffer-size`           | 2 × `--max-bitrate`           | 仅 MP4。cap 的 buffer，如 `16M`。需要 `--max-bitrate`                                                                |
| `--variables`             | —                             | JSON 对象，作为 `window.__hfVariables` 进每个分块 worker                                                             |
| `--variables-file`        | —                             | 从 JSON 文件读取                                                                                                     |
| `--strict-variables`      | off                           | 未声明或类型错误时失败而非警告                                                                                       |
| `--execution-name`        | `hf-render-<uuid>`            | Step Functions 执行名                                                                                                |
| `--output-key`            | `renders/<exec>/output.<ext>` | 最终输出 S3 key                                                                                                      |
| `--batch`                 | —                             | `render-batch` 的 JSONL 批文件                                                                                       |
| `--max-concurrent`        | `50`                          | `render-batch` 进行中的 Step Functions 执行数                                                                        |
| `--dry-run`               | off                           | `render-batch`：打印清单不调 AWS                                                                                     |
| `--wait`                  | off                           | 阻塞到渲染结束，流式每块进度                                                                                         |
| `--wait-interval-ms`      | `5000`                        | `--wait` 时轮询间隔                                                                                                  |
| `--json`                  | off                           | 机器可读输出                                                                                                         |

### `lambda deploy`

构建 `packages/aws-lambda/dist/handler.zip` 并用 SAM 部署 `examples/aws-lambda/template.yaml`。成功后在 `<cwd>/.hyperframes/lambda-stack-<stackName>.json` 写入元数据，其它子命令不必再推导桶与状态机 ARN。同一 `--stack-name` 无变更时重跑是空操作。

```bash
hyperframes lambda deploy \
  --stack-name=hyperframes-prod \
  --region=us-east-1 \
  --concurrency=8 \
  --memory=10240
```

### `lambda sites create <projectDir>`

把项目文件上传到桶的共享内容存储，跳过已存在的，返回可复用的 `siteId`。同一棵树重渲染可跳过上传。

```bash
hyperframes lambda sites create ./my-project
# → siteId: abc1234deadbeef0  (stable across re-runs of the same tree)

hyperframes lambda render ./my-project --site-id=abc1234deadbeef0 --width 1920 --height 1080
```

符号链接从项目外带入的文件或文件夹不会上传，通知会点名每一个。传 `--include-outside-files`（或 SDK `deploySite` 的 `includeOutsideFiles: true`）也会上传。

### `lambda render <projectDir>`

启动 Step Functions 执行并立即返回 `renderId`——用 `lambda progress` 轮询——除非传 `--wait`。

```bash
hyperframes lambda render ./my-project \
  --width=1920 --height=1080 --fps=30 --format=mp4 \
  --chunk-size=240 --max-parallel-chunks=16 \
  --wait

hyperframes lambda render ./my-template --site-id=abc1234deadbeef0 \
  --width=1920 --height=1080 \
  --variables '{"title":"Hello Alice","accent":"#ff0000"}'
```

变量放在 Step Functions Standard 执行输入里，AWS 对整个载荷 cap 256 KiB。因此经 variables 传类型化数据——字符串、数字、记录——媒体用 URL 让 composition 在渲染时解析，而不是内联字节。SDK 会在客户端检查大小，超大则在任何 AWS 调用前明确拒绝。[Lambda 上的模板指南](../deploy/templates-on-lambda.md)说明 URL 化资源的约定。

### `lambda render-batch <projectDir>`

从 JSONL 批文件扇出 N 个个性化渲染——自动化模板流水线的核心体验。部署站点一次（或用 `--site-id` 跳过），然后对每行用该行的 `variables` 与 `outputKey` 调用 `renderToLambda`。

```jsonl
{"outputKey": "renders/alice.mp4", "variables": {"name": "Alice", "accent": "#ff0000"}}
{"outputKey": "renders/bob.mp4",   "variables": {"name": "Bob",   "accent": "#0000ff"}}
{"outputKey": "renders/carol.mp4", "variables": {"name": "Carol"}, "executionName": "hf-carol-001"}
```

```bash
hyperframes lambda render-batch ./my-template \
  --batch ./users.jsonl \
  --width 1920 --height 1080 \
  --max-concurrent 10
```

每行输入打印一行，含 `executionArn` 与状态：

```
Batch dispatched: 3 started, 0 failed-to-start.

  ✓ line 1  renders/alice.mp4  arn:aws:states:us-east-1:1234:execution:hf:hf-render-...
  ✓ line 2  renders/bob.mp4    arn:aws:states:us-east-1:1234:execution:hf:hf-render-...
  ✓ line 3  renders/carol.mp4  arn:aws:states:us-east-1:1234:execution:hf:hf-carol-001
```

用 `hyperframes lambda progress <renderId>` 或返回的 `executionArn` 轮询每一条。先用 `--dry-run` 在投入 N 次可计费执行前 lint 批文件——每条返回 `status: "would-invoke"`。

`--max-concurrent`（默认 50）限制 `StartExecution` 调用，一万条批不会一次起一万个执行碰账户上限。只在编排侧，不能强制执行账户 Lambda 并发配额——请结合该配额与 `lambda deploy --concurrency=<N>` 设的预留。它不是 `--max-parallel-chunks`（单渲染内块上限）。无预留并发时批里每次渲染按整个账户 sizing，大批前先预留。

### `lambda progress <renderId | executionArn>`

打印一次快照：总百分比、已渲染帧、Lambda 调用、累计成本与错误。裸 `renderId` 相对栈状态机 ARN 解析；完整 SFN execution ARN 也行。

```bash
hyperframes lambda progress hf-render-abcd1234
```

### `lambda destroy`

运行 `sam delete --no-prompts` 并删除本地状态文件。渲染 S3 桶 CloudFormation 配置为 `Retain`，会保留——要在控制台或 AWS CLI 清空删除才能收回存储。

### `lambda policies role | user | validate`

打印或校验 CLI 所需的最小 IAM 策略。

```bash
# Inline-policy doc for an IAM user that runs the CLI.
hyperframes lambda policies user

# { TrustRelationship, InlinePolicy } for a CloudFormation service role.
hyperframes lambda policies role

# Does a checked-in policy still cover the CLI?
hyperframes lambda policies validate ./infra/iam/hyperframes-deploy.json
```

`validate` 读 JSON，把 `Effect: Allow` 动作与 CLI 需求对比，展开 `s3:*`、`s3:Get*`、`*` 通配。缺失动作打 stderr 并无零退出——可接 CI，在下次部署失败前抓到漂移。

动作列表故意宽泛（`Resource: "*"`），因为 CloudFormation 在每个采用者首次部署时会 mint 新函数、状态机与桶 ARN。若安全 posture 要求，首次成功后可把 `Resource` 收窄到已部署 ARN。

### 状态文件

`hyperframes lambda` 在 `<cwd>/.hyperframes/lambda-stack-<name>.json` 保存每栈元数据，动词不必 `describe-stacks`。可提交或 `.gitignore`——含桶名、状态机 ARN、区域；不是密钥，但标识 AWS 账户。

## hyperframes cloudrun

[`lambda`](#hyperframes-lambda) 的 Google Cloud 对照：Cloud Run 加 Cloud Workflows 上的分布式渲染，从笔记本或 CI 驱动。包装 `@hyperframes/gcp-cloud-run` SDK、包内 Terraform 模块，以及 `gcloud` 或 Cloud Build 做镜像。

```bash
hyperframes cloudrun deploy --project my-gcp-project
hyperframes cloudrun render ./my-project --width 1920 --height 1080 --wait
hyperframes cloudrun destroy --project my-gcp-project
```

**`deploy`** 启用所需 API，除非你传 `--image` 否则经 Cloud Build 构建并推送渲染镜像，然后 `terraform apply` 模块：GCS 桶、Cloud Run 服务、Cloud Workflows 定义、两个服务账户、失控请求告警。缓存桶、服务 URL 与 workflow id，后续动词不必再要。`--project` 必填；`--region` 默认 `us-central1`，`--repo`（Artifact Registry 仓库）默认 `hyperframes`。规格：`--cpu`（1、2、4 或 8，默认 4）、`--memory`（默认 `16Gi`）、`--max-instances`（扇出上限，默认 100）、`--timeout`（单次请求秒，最大 3600）。省略则用模块默认；更细请直接 apply Terraform 模块。

其它动词与 [`lambda`](#hyperframes-lambda) 一一对应，标志亦然：

- `sites create <projectDir>` 一次上传到 GCS 并打印 `gs://` URI。
- `render <projectDir>` 启动分布式渲染。`--width` 与 `--height` 必填；`--render-id` 相当于 `--execution-name`。
- `render-batch <projectDir>` 从 JSONL 扇出。
- `progress <executionName>` 打印进度与成本——运行中较粗，成功时精确。
- `destroy` 运行 `terraform destroy` 并强制销毁渲染桶。

后端与存储已在 GCP 时选 `cloudrun`。渲染原语相同；只有存储（GCS）、计算（Cloud Run）与编排（Cloud Workflows）适配器不同。已部署栈坐标缓存在 `~/.hyperframes/cloudrun-state.json`——项目 id、区域、桶、服务 URL、workflow id；不是密钥，但标识 GCP 项目。完整演练见 [Google Cloud Run](../deploy/gcp-cloud-run.md)。

## hyperframes.json

`hyperframes init` 在每个新项目根写入 `hyperframes.json`；`hyperframes add` 读它得知从哪个注册表拉、文件落哪里。编辑可改布局或指向自定义注册表——删掉则回退默认。

```json
{
  "$schema": "https://hyperframes.heygen.com/schema/hyperframes.json",
  "registry": "https://raw.githubusercontent.com/heygen-com/hyperframes/main/registry",
  "paths": {
    "blocks": "compositions",
    "components": "compositions/components",
    "assets": "assets"
  }
}
```

| 字段               | 说明                                                      |
| ------------------ | --------------------------------------------------------- |
| `registry`         | `add` 拉取的注册表基址 URL。默认公共 HyperFrames 注册表。 |
| `paths.blocks`     | block `.html` 相对项目根的路径。                          |
| `paths.components` | 组件文件路径。                                            |
| `paths.assets`     | 引用的资源——图片、字体等。                                |

省略项用默认，文件里只需写覆盖。

## 相关主题

> [card] [Producer](./producer.md)
>
> CLI 底层调用的渲染流水线。直接用于程序化渲染。

> [card] [Studio](./studio.md)
>
> 为 `hyperframes preview` 提供能力的编辑器 UI。嵌入你自己的应用时直接使用。

> [card] [Core](./core.md)
>
> 类型、linter 与运行时。自定义工具与集成时直接使用。

> [card] [Engine](./engine.md)
>
> 捕获引擎。自定义抽帧流水线时直接使用。

## 分享（share）

分享已渲染 MP4 供审阅，项目身份、访问控制、评论与版本历史与 HyperFrames Desktop 相同。先 `hyperframes auth login`；API key 不能拥有审阅项目。

```bash
hyperframes share --public         # Video only; anyone with the link
hyperframes share --public --include-source # Also upload editable project files
hyperframes share --status --json  # Read status; never upload local edits
hyperframes share --update         # Render and upload the current project
hyperframes share --manage         # Open web sharing settings
```

默认只上传视频。`--include-source` 显式包含可移植项目文件，含未使用与 Git 忽略的文件；先看文件夹与 `.hyperframesignore`。`--video-only` 仍可用，不能与 `--include-source` 同用。每次上传都要选是否含源，含 `--update`；`--yes` 不代表同意上传源码。

已知凭证文件、Git 元数据与私有工具状态不会进入可编辑源。

首次分享须明示受众：`--public`、`--team`、`--invite-only` 或 `--private`。有人值守的终端里 `share` 会让你选。`--yes` 压制提问但不替你选受众。可用受众随工作区套餐。`--space <id>` 首次分享选所属工作区；之后会保留。

免费工作区最多保留 **五个** 共享项目（CLI 与 Desktop 合计）。加版本用同一项目。关链接不占槽；要在网页管理删除项目或升级。客户端同时创建时服务端仍会强制执行上限。

再跑 `share` 只返回已有链接，不上传本地修改。显式受众 flag（如 `share --public`）会改已有分享的受众，不上传版本，同 Studio 受众选择器。无受众 flag 时访问不变。用 `--update` 发布新渲染版本。无变化时说「Already up to date」（JSON 里 `upToDate: true`）。成功新版本设 `updated: true`；Studio 确认「Shared version updated.」。`--status` 读取不带 `upToDate`，因为不会渲染或比较所有输入。更新处理中时上一版 ready 仍可见。首次上传中断可在源未变时续传；源变了请显式 `--update`。渲染时审阅或受众变了，重试前用 `--status` 看当前分享。

他人文件夹可能带指向其已有审阅的记录。当项目 received-files 记录，或其上/内的记录把文件夹标为已接收时，`share` 在改谁能打开、链接或版本前先确认该审阅。涵盖受众 flag、`--update`，以及会加版本或完成链接设置的分享。有人值守终端会显示审阅标题、id 与链接并先问；拒绝则什么都不改。无人值守（`--yes`、`--json`、CI 或无终端）会以 `review_confirmation_required` 拒绝，除非 `--review <review-id>` 点名同一审阅；`--review` 指别的审阅则 `review_mismatch`。received-files 记录无法全部读取的文件夹算作已接收。读已有链接、无既有审阅的首次分享、未标已接收的文件夹行为不变。要把已接收文件夹当新审阅分享，删掉其 `.hyperframes` 里的审阅记录。

完成的渲染累积在 `.hyperframes/share-renders/`。要收回空间，等上传结束并关掉正在跑的 share 命令，再删该目录与 `.hyperframes/share-render.json`。下次需要渲染的分享或更新会重建缓存。

`--wait-seconds <1–1800>` 控制等待视频处理多久（默认 300）。处理结果被接受，不等于可播放：分发 URL 前看 JSON 的 `ready` 与 `state`。`url` 仅在分享 ready 时返回。用 `--status` 再查。退出码：0 接受/读取，1 失败，2 参数无效。本地渲染成功不等于分享完成：上传失败仍失败退出。处理或筛查失败会跨 CLI 运行保持失败：`--status --json` 返回 `ok: false`、`state: "failed"`、错误，退出码 1。更新失败后 `previousUrl` 保留更早 ready 版；`url` 仍为 null。用 `--update` 显式用当前项目重试。分享运行中登录别的账户会停该操作；登录后重来。

另一账户拥有审阅时，JSON 错误用固定码 `owner_signed_out`，`error.owner` 为所有者邮箱。人类可读消息也会写明要登录的账户。

标准生产 CLI 内置审阅视频与可编辑项目源的精确可信存储源；无需上传配置。开发环境、自定义 API/OAuth 端点或客户端、自定义存储须把 `HYPERFRAMES_REVIEW_UPLOAD_ORIGINS` 设为部署提供的逗号分隔 HTTPS 源。用精确源，无路径无通配。此设置替换生产默认；空字符串禁用上传。默认仅在与生产环境及标准生产 API、OAuth token 端点、OAuth 客户端一起时适用。选定源之外的存储 URL 会被拒绝。

已有 `/p/...` 发布独立可达。分享不会把旧发布转换或改其 URL、可见性或所有权。

分享渲染保持警告与失败可见。常规编译器、浏览器启动与运行时 FPS 诊断需要 `HF_DEBUG_RENDER=1`。

## 相关主题

- [CLI 指南](../developers/cli.md)
- [在本地测试 CLI 变更](../contributing/testing-local-changes.md)
- [在 agent harness 中运行 CLI](../developers/harness-tool-context.md)
