# CLI

> 在命令行中创建、预览并渲染 HTML 视频成片。

本页列出全部命令与标志。若还在斟酌要用哪条命令，可先看较短的 [CLI 指南](../developers/cli.md)。

已安装版本始终是权威来源。运行
`npx hyperframes help <command>`（或 `npx hyperframes <command> --help`）可查看
当前副本实际接受的语法与选项。命令或标志拼错会以退出码 2 结束，并提示
最接近的一个：`Did you mean 'hyperframes render'?`。

```bash
# 无需安装
npx hyperframes <command>

# 或一次性全局安装
npm install -g hyperframes
```

## 查找命令

| 你想…              | 用                                                                                                                                                                                                                                                                                |
| ------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 启动一个项目       | [`init`](#init)、[`add`](#add)、[`catalog`](#catalog)                                                                                                                                                                                                                             |
| 引进源材料         | [`capture`](#capture)、[`media-use`](#media-use)、[`transcribe`](#transcribe)、[`tts`](#tts)、[`remove-background`](#remove-background)、[`media-treatment`](#media-treatment)、[`beats`](#beats)、[`audio`](#audio)、[`normalize-audio`](#normalize-audio)、 [`models`](#models) |
| 看看，或者分享一下 | [`share`](#share)、[`preview`](#preview)、[`present`](#present-and-play)、[`play`](#present-and-play)、[`publish`](#publish)、[`open`](#open-and-catch-up)、[`catch-up`](#open-and-catch-up)                                                                                      |
| 发现问题           | [`lint`](#lint)、[`check`](#check)、[`snapshot`](#snapshot)、[`keyframes`](#keyframes)、[`compare`](#compare-and-grade-compare)、[`grade-compare`](#compare-and-grade-compare)                                                                                                    |
| 重建视频           | [`reverse`](#reverse)，[`measure`](#measure)，[`diff`](#diff)                                                                                                                                                                                                                     |
| 从终端编辑         | [`timeline`](#timeline)，[`history`](#history)，[`auto`](#auto)                                                                                                                                                                                                                   |
| 制作文件           | [`render`](#render), [`benchmark`](#benchmark)                                                                                                                                                                                                                                    |
| 在其他地方渲染     | [`cloud`](#hyperframes-cloud)，[`lambda`](#hyperframes-lambda)，[`cloudrun`](#hyperframes-cloudrun)                                                                                                                                                                               |
| 修复您的设置       | [`doctor`](#doctor)、[`browser`](#browser)、[`update`](#update)、[`upgrade`](#upgrade)、[`docs`](#docs)、[`info`](#info-and-compositions)、[`compositions`](#info-and-compositions)、[`clean`](#clean)                                                                            |
| 连接其他工具       | [`auth`](#hyperframes-auth)、[`billing`](#billing)、[`templates`](#templates)、[`skills`](#skills)、[`usage`](#usage)、[`figma`](#figma-and-events)、[`events`](#figma-and-events)、[`telemetry`](#telemetry)、[`memory`](#memory)、 [`feedback`](#feedback)                      |

`validate`、`inspect` 和 `layout` 仍然有效，但
[已弃用](#deprecated-validate-inspect-and-layout)。请改用 `check`。

## 各命令共用约定

阅读一遍并跳过下面的重复部分。

**项目目录。** 大多数命令将其作为第一个参数并
默认为当前目录：`npx hyperframes check ./my-video`。几个
将其作为标志 - `add`、`transcribe`、`feedback`、`skills`、`history` 和
`timeline`编辑命令使用`--dir`。

**控制字符在几行打印中。** `figma component`（
`imported component` 行), `usage` (`Usage unknown` 行的原因),
`measure hands`（其通知）和`compare`和`keyframes`（通知
关于遗漏的文件）将重复值中的控制字符打印为可见
文本，例如 `\x1b` 和 `\x07`，并将值保留在其行上，并换行
显示为`\x0a`。 [`capture`](#capture) 对其警告和失败执行相同的操作
原因。重复出现问题原因的通知也是如此：
`preview` 的 `[studio]` 行、`Error:` 行及其提示 `auth login`
未设置登录时打印 `Browser close failed` 和
`Browser shutdown failed` 行、端口和 `--remote-debugging-port` 消息
`play`和`present`，以及有关遥测设置、项目的通知
历史记录、接收文件记录、预览前媒体扫描、桌面
应用程序项目文件、渲染优先级、无法保存的文件审批以及
`HF_TOOL_CONTEXT` 事件。
当这些行重复从文件中读取的名称、路径或值时，也会这样做：
`timeline` 编辑命令的结果、拒绝和差异行、范围
`check` 的注释，在 `diff` 的人员行上命名的剪辑，进程 ID
`preview --list`，`telemetry status`中的计数，自动更新和
过时的技能通知、FFmpeg 安装提示中的路径、
`data-fps`云渲染警告，`capture`字体摘要，通知
密钥来自文件夹的 `.env`，以及运行的简单进度线
没有连接终端。
为另一个程序读取的命令写入的输出保持原样：
`--json` 输出，路径 `browser path` 回答，以及文件内容
`history peek` 写道。
相同的行显示了切换文本方向的 Unicode 标记
（U+202A 到 U+202E 和 U+2066 到 U+2069）以及行和段落分隔符
（U+2028 和 U+2029）作为可见文本，例如 `\u202e`。从右到左的字母，
标记 U+200E、U+200F 和 U+061C，以及零宽度字符（U+200B 到 U+200D）
和 U+FEFF）按原样打印：它们重新排序并且不隐藏任何内容，并且普通
阿拉伯语、希伯来语、波斯语和表情符号文本需要它们。这些行遵循所有
这些规则适用于您键入的文本或提供的项目，其他规则不会更改
这里： `Unknown command:` 行及其下面的建议，
`Unknown flag:` 行、 `Missing value for --<flag>` 行、
`Unexpected extra argument` 行，启动时的 `.env:` 通知，以及
将打印 `measure <file>` 快捷方式。命令打印的其他行与它们一样
是。
`--json` 输出不会因此改变。
当 `--json` 运行失败时，它应答的 `error.message` 带有重复的
给出的值，而不是可见文本形式； `lambda`、`cloudrun` 和
`beats` 也这样做。**`--json` 用于代理和脚本。** 大多数命令在之前或之后接受它
命令名称：`hyperframes --json info` 与运行相同
`hyperframes info --json`。没有 JSON 输出的命令会拒绝它
任一位置，无需运行：它们将 `json_unsupported` 错误打印为 JSON
然后退出 2。这些是 `init`、`auth login`、`auth logout`、`auth refresh`、
`billing`、`browser`、`docs`、`events`、`feedback`、`figma` 子命令，
`play`、`present`、`publish` 和 `templates`，以及五个命令字运行时无需
子命令： `auth`、`cloud`、`figma`、`media-use` 和 `skills` （所以
`skills --json` 不安装任何内容； `skills check` 和 `skills update` 接受
标志）。 `--` 之后的 `--json` 是
参数，而不是标志，因此它不会转换 JSON 输出或 a 的 JSON 形式
失败。有效负载用 `_meta` 字段包装
因此脚本可以从任何命令的输出中发现过时的 CLI，而无需
第二次通话：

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

版本号来自最多每两个小时刷新一次的缓存，以
后台进程，并且永远不会在 CI 或 `HYPERFRAMES_NO_UPDATE_CHECK=1` 下。
`checkedAt` 当 npm 回答时说。缓存的最新版本早于正在运行的 CLI
被忽略并在下次运行时重新检查。 `skillsOutdated` 计算已安装的
此 CLI 版本背后的 HyperFrames 技能，以及 `skillsMissing`
未安装的核心技能，来自相同的背景检查；两者都是
一旦该版本超过一天，该版本的检查运行之前将不存在
（当 `HYPERFRAMES_NO_UPDATE_CHECK=1` 停止检查时），并且在
`HYPERFRAMES_SKIP_SKILLS=1`。 `--json` 从不发出自己的网络请求。
已弃用的命令添加 `_meta.deprecated: true`。

`updateNotice` 是代理在以下情况下传递给该人的一句话：
CLI 或技能落后于：什么是更新的以及更新它的命令。
该人决定是否运行它。该命令移动安装
运行：

| 安装                            | CLI 背后                                                                                     | 技能落后太多，还是只有他们                                                            |
| ------------------------------- | -------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------- |
| npm、pnpm、bun 或 Homebrew 全局 | 经理的命令 (`npm install -g hyperframes@0.9.8`, `brew upgrade hyperframes`, …)               | `hyperframes update`（全局 CLI 自己的；`npx hyperframes` 将运行项目的副本或新的副本） |
| 项目 `node_modules`             | 项目经理，通过锁定文件：`npm install`、`pnpm add`、`bun add` 或 `yarn add hyperframes@0.9.8` | 那么 `npx hyperframes update`;仅技能：`npx hyperframes update`                        |
| `npx`                           | `npx hyperframes@latest update`（npx 的缓存可能保存旧的 CLI）                                | 相同;仅技能：`npx hyperframes update`                                                 |

当没有技能落后或低于时，技能的一半会被忽略
`HYPERFRAMES_SKIP_SKILLS=1`。该通知每个项目每天最多出现一次，
而数字字段保留在每个结果上。它永远不会添加到 CI 下，
`HYPERFRAMES_NO_UPDATE_CHECK=1`，或代理插件（`HYPERFRAMES_PLUGIN_VERSION`），
`update`、`upgrade` 和 `skills` 的输出将其忽略。

`--json` 下的失败总是在 stdout 上打印一个 JSON 对象，并带有
机器可读的 `code`，并且当有下一步时，`hint`：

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

有些命令在 `error` 旁边添加自己的字段，例如 `findings`
`lint` 或 `reason` 和 `fix` 来自被拒绝的 `timeline` 编辑。没有自己的代码的故障是 `runtime_error`，或者 `usage_error` 表示错误
命令行。这些原因都有其自身的原因，因此脚本可以在不读取的情况下进行分支
`message`：

| `code`                     | 原因                                              |
| -------------------------- | ------------------------------------------------- |
| `chrome_not_found`         | `render` 发现没有 Chrome 可以使用，或者无法安装   |
| `ffmpeg_not_found`         | `render` 没有找到 FFmpeg                          |
| `ffprobe_not_found`        | `render` 找不到 FFprobe                           |
| `render_locked`            | `render --no-wait` 而另一个渲染器持有此帐户的插槽 |
| `node_version_unsupported` | CLI 在 22 岁以上的 Node.js 上启动                 |

**项目 `.env`.** 当前目录中的 `.env` 仅设置 CLI 自己的
设置：`HEYGEN_API_KEY`、`HYPERFRAMES_API_KEY`、`ELEVENLABS_API_KEY`、`FIGMA_TOKEN` 和
视觉键、模型、顶点设置和超时，以及遥测选择退出 `HYPERFRAMES_NO_TELEMETRY` 和 `DO_NOT_TRACK`。环境中已有的变量获胜。任意
文件中的其他键将被忽略，stderr 上的一行将命名它们。仅使用 `.env` 中的 HeyGen 密钥
当未保存登录名或 API 密钥时（请参阅 [`auth`](#hyperframes-auth)）。

**标志，而不是提示。** 缺少必需的标志会立即失败并使用
示例而不是等待输入。这些命令可以在 TTY 上提问：
`init` 提示输入项目名称和示例，除非您通过
`--non-interactive`、`catalog --human-friendly` 打开一个选择器，`share` 询问首次共享受众，并在来自其他人的文件夹中确认将更改的现有评论。没有别的了
提示，除了确认之外，您还可以使用 `--yes` 或 `--no-confirm` 跳过。

**无人值守运行永远不会提示。** 当标准输入或标准输出不存在时，运行是无人值守的
终端，在 CI 下，在编码代理内，或使用 `HYPERFRAMES_AGENT=1`。
那里有一个要求确认的命令，例如 `publish` 或 `upgrade`，
退出 2 并命名要传递的标志 (`--yes`)，并且旋转器仅打印
他们的最后一行，在 stderr 上。

**`npx` 在 CLI 运行之前安装。** 一旦 CLI 运行，上述保证就会开始
正在运行，并且 `npx` 保留它：没有终端，npm 会跳过它
`Ok to proceed?` 提示，打印警告，然后安装。 `npx` 添加的是
自行安装。未版本控制的 `npx hyperframes` 向注册表询问
每次运行时都会安装最新版本，并在新版本出现时安装它，因此有两项工作
一起启动可能会在 npm 的缓存中发生冲突（`_cacache` 用于获取，
`_npx` 安装：`EEXIST` 或 `ENOTEMPTY`；重试成功），并且一个新的
默默地释放变化
相同的命令会呈现什么。在脚本和 CI 中，运行 `npm run` 脚本
脚手架项目船（`npm run render` 是 `npx --yes hyperframes@X.Y.Z`，
固定到创建项目的版本），或者自己以相同的方式固定。
已安装的二进制文件（`npm i hyperframes@X.Y.Z`，然后
`node_modules/.bin/hyperframes`，或全局安装）会跳过获取
完全。之前使用 `ffprobe` 检查渲染的尺寸和持续时间
下游的任何东西都会消耗它。

**退出代码。** `0` 表示命令成功，`1` 表示运行但失败，并且
`2` 表示命令行本身错误：未知命令或标志，或者
值缺失或无效。**版本通知。** 拥有的安装（npm、bun、pnpm）会自行更新
在后台安静地运行，并在下一次运行时打印一行：
`hyperframes auto-updated to v0.1.5`。它永远不会跨越主要版本（之前
1.0，次要版本：0.8 到 0.9 是通知，而不是安装）。任何地方
它无法安装 - Homebrew（自己运行 `brew upgrade hyperframes`）、`npx`、
未知安装程序 — 您会收到一条通知：

```
  Update available: 0.1.4 → 0.1.5
  Run: npx hyperframes@latest
```

两者都在无人值守的运行中保持沉默，并且后台安装永远不会启动
那里。安装正在进行时，不会显示通知。
`HYPERFRAMES_NO_UPDATE_CHECK=1` 关闭检查、安装和
通知； `HYPERFRAMES_NO_AUTO_INSTALL=1` 仅关闭安装。

**技能通知。** 当安装的HyperFrames技能已过时或丢失时，
命令以 stderr 上的一行结尾，命名为 `npx hyperframes skills update`。
每个项目每天最多显示一次。在无人值守运行中，它仅在以下情况下显示
缺少核心技能；过时的技能以 `_meta.skillsOutdated` 的形式到达特工处
和 `_meta.updateNotice` 代替。 `HYPERFRAMES_SKIP_SKILLS=1` 将其关闭。没有通知
出现使用错误。

## 创建项目

### `init`

从示例中构建一个新的组合项目。

```bash
# Default: centered Inter blank. Non-TTY skips the wizard.
npx hyperframes init my-video

# Start from a video file
npx hyperframes init my-video --video video.mp4 --non-interactive

# With the Tailwind browser runtime
npx hyperframes init my-video --tailwind
```

| 标志                | 说明                                                                                                                                                                                                                                                                                                                                                                                                   |
| ------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `--example, -e`     | 以脚手架为例。默认为居中空白。完整列表请参见 [Examples](../examples.md)。                                                                                                                                                                                                                                                                                                                              |
| `--resolution`      | 画布预设：`landscape` (1920×1080)、`portrait` (1080×1920)、`landscape-4k` (3840×2160)、`portrait-4k` (2160×3840)、`square` (1080×1080)、`square-4k`(2160×2160)、`landscape-1440p`(2560×1440)、`portrait-1440p`(1440×2560)、`square-1440p`(1440×1440)。别名: `1080p`、`4k`、`uhd`、`1440p`、`qhd`、`1080p-square`、`square-1080p`、`4k-square`、 `1440p-portrait`，`1440p-square`。默认：保留模板尺寸。 |
| `--video, -v`       | 视频文件的路径（MP4、WebM、MOV）                                                                                                                                                                                                                                                                                                                                                                       |
| `--audio, -a`       | 音频文件的路径（MP3、WAV、M4A）                                                                                                                                                                                                                                                                                                                                                                        |
| `--tailwind`        | 将 Tailwind CSS 浏览器运行时支持添加到脚手架 HTML                                                                                                                                                                                                                                                                                                                                                      |
| `--non-interactive` | 从不提示。对于代理和 CI。                                                                                                                                                                                                                                                                                                                                                                              |
| `--skip-transcribe` | 跳过自动 Whisper 转录                                                                                                                                                                                                                                                                                                                                                                                  |
| `--keep-original`   | 按原样复制 `--video` 文件，而不是将非 Web 编解码器转换为 H.264 MP4                                                                                                                                                                                                                                                                                                                                     |
| `--model`           | 该转录的耳语模型（例如 `small.en`、`medium.en`、`large`）                                                                                                                                                                                                                                                                                                                                              |
| `--language`        | 转录语言代码（`en`、`es`、`ja`、...）。过滤掉其他语言的语音。                                                                                                                                                                                                                                                                                                                                          |
| `--skip-skills`     | 不用管人工智能编码技能：`init` 不安装核心集。 `HYPERFRAMES_SKIP_SKILLS=1` 的作用相同。                                                                                                                                                                                                                                                                                                                 |

传递 `--video` 或 `--audio`，CLI 将使用 Whisper 转录音频并
为您将字幕修补到作文中。 `--skip-transcribe` 转
那个关闭。每个必须是一个独立的媒体文件； HLS 播放列表和
连接列表被拒绝。

`--tailwind` 注入固定的 Tailwind v4 浏览器运行时并公开
`window.__tailwindReady` 承诺在捕获第 0 帧之前渲染等待。
`/hyperframes-cli`技能的`references/init-and-scaffold.md`（顺风）
涵盖编辑这些项目，因此代理遵循 v4 CSS-first 模式
v3 `tailwind.config.js` 模式。浏览器
运行时适用于脚手架项目和快速迭代 - 用于离线或
锁定生产渲染，将 Tailwind 编译为 CSS 并链接样式表。

每个新项目都会有一个 `AGENTS.md` 和一个相同的 `CLAUDE.md`：它们告诉一个
编码代理 HyperFrames 是什么以及哪些命令预览、检查、快照和
渲染视频。搭建完成后，`init` 检查并安装任何缺失的
来自当前 GitHub 源的核心 AI 技能。他们在全球范围内安装到
`~/.claude/skills` 和 `~/.agents/skills`，所以机器上的每个项目都使用
它们，甚至具有自己的 `hyperframes` 依赖项；将 `--skip-skills` 传递给
别管他们了。请参阅[`skills`](#skills)。

### `add`

将注册表中的一项安装到您已有的项目中。
[`init`](#init) 搭建整个项目； `add` 掉落在**块**（
子合成场景）或**组件**（效果或片段）。

```bash
npx hyperframes add claude-code-window          # a block
npx hyperframes add shader-wipe                 # a component
npx hyperframes add captions                    # every block with this tag
npx hyperframes add shader-wipe --dir ./my-video
npx hyperframes add shader-wipe --no-clipboard --json   # headless / CI
```

位置名称是一个注册表项，或者一个标签——标签安装每个块
携带它。 `--dir` 选择项目目录，`--json` 打印写入的内容
文件并粘贴片段，并且 `--no-clipboard` 跳过 CI 的剪贴板副本。如果标签中的任何块安装失败，`add` 会保留成功的安装并
退出并显示代码 1。对于 `--json`，`ok` 是 `false` 和 `errors` 列出每个失败
块的`name`和`error`； `installed` 列出了成功的块。

每次安装都会生成文件以及**粘贴片段**：`<iframe>` 标签
块，或组件的片段路径。它通过以下方式转到您的剪贴板
默认。命名示例而不是注册表项 (`add warm-grain`) 得到
你有一个明显的错误指向`init --example`。

`add` 读取 [`hyperframes.json`](#hyperframes-json) 以了解要使用哪个注册表
文件从何处拉出以及在何处落地。如果缺少但该目录有
`index.html`，第一次使用时会写入默认值。

当项目声明 `registryDependencies` 时，`add` 安装其依赖项
首先，传递地解决它们。在安装任何项目文件之前，它会检查
`minCliVersion` 每个已解决的项目并报告升级指南
CLI 不兼容。 `deprecated` 消息会产生警告而不阻塞
安装。

块或组件永远不会安装 TypeScript、JSX 或 CommonJS 文件
(`.ts`、`.tsx`、`.mts`、`.cts`、`.jsx`、`.cjs`)。 `.js` 或 `.mjs` 文件，例如
作为供应商的浏览器库，始终从公共注册表安装。来自
您在 `hyperframes.json` 中设置的注册表，它会安装，除非项目文件夹
或者其上方的文件夹有一个 `package.json` 且不止一个 `init` 写入
（例如，依赖项或测试脚本）：项目自己的 Node
工具可以拾取该文件。拒绝安装失败并显示 `Unsafe target`
在写任何东西之前。工作室保存遵循更严格的规则。

### `catalog`

浏览注册表。

```bash
npx hyperframes catalog                          # table of everything
npx hyperframes catalog --type block --tag social
npx hyperframes catalog --json
npx hyperframes catalog --human-friendly         # picker; installs on select
```

使用 `--type`（`block` 或 `component`）和 `--tag`（`social` 进行过滤，
`transition`、`text`、……）。默认输出是名称、类型、描述的表，
和标签，为代理解析而设计； `--json` 是结构化形式。每个
`--json` 行包含项目的名称、类型、标题、描述和标签，以及其
尺寸、持续时间和 `preview`（`video` 和 `poster` URL）（如果有的话）。
`--human-friendly` 打开一个选择器，在您选择的任何内容上运行 `add`。

`--query "<what you want>"` 按描述而不是列表搜索
一切，以及 `--on-device` 切换搜索从单词匹配到含义
一次性下载 33 MB 后进行搜索。各自的作用、下载内容以及
您的机器上保留的内容：[目录搜索的工作原理](../developers/catalog-search.md)。

## 导入源素材

### `capture`

将真实网站拉入代理可以从中构建的工作文件夹中。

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

网站捕获接受没有 URL 凭据的公共 HTTP(S) 目标。
浏览器流量通过每次捕获代理，资产下载使用
相同的检查地址政策。每个连接都使用经过验证的数字 IPv4
地址；再次检查重定向和后续请求。私有、环回、
链接本地地址和特殊用途地址被拒绝。目前仅支持 IPv6 的站点
不支持。拒绝普通 WebSocket 升级；缓慢或拒绝资源
捕获中可能不存在。

默认情况下，捕获需要直接访问互联网并忽略 `HTTPS_PROXY` 和
`HTTP_PROXY`：它自己的代理拨打每个检查的公共地址本身。哪里的
唯一的出路是出口代理，如在某些沙箱、托管代理和
公司网络，将 `HYPERFRAMES_CAPTURE_PROXY` 设置为该代理的 `http://`
URL（URL 中的凭据以 `Proxy-Authorization` 形式发送）：

```bash
HYPERFRAMES_CAPTURE_PROXY=http://127.0.0.1:3128 npx hyperframes capture https://stripe.com
```

然后每次连接捕获都会产生浏览器的页面流量和每个
资产、字体、Lottie 和视频下载，包括 `capture --video` — 转到
该代理，按主机名：`CONNECT host:443` 对于 HTTPS，绝对 URL 请求
对于 HTTP。捕获本身不解析任何名称。它仍然拒绝非 HTTP(S) URL，
URL 凭证、文字私有、环回、链路本地和特殊用途 IPv4
地址和本地名称（`localhost`、`.local`、`.internal`、...）
在联系代理之前，HTTPS 证书仍然经过验证
穿过隧道结束。移动到代理的是 DNS 检查：没有
设置，捕获解析名称，检查每个答案并连接到该答案
检查号码，因此 DNS 重新绑定不能在两者之间插入私有地址。与
它，代理解析并连接，因此代理必须拒绝私有和
内部目的地本身，解决、检查和连接作为一个步骤。一个
代理拒绝会导致该页面或资产像任何其他无法访问的内容一样失败
资源。空或未设置的值保持默认行为；一个值是
不是 `http://` URL stops `capture` with an error. `.env` 文件无法设置它。
可选的AI图像字幕通过Node自己的`fetch`调用其视觉API，
该设置不会改变；使用 `--skip-vision` 或节点的
`NODE_USE_ENV_PROXY=1` 那里。

捕获使用禁用非代理 WebRTC UDP 的临时浏览器配置文件。
当浏览器关闭时，配置文件和代理将被删除。 Chromium 沙箱
在 macOS 和 Windows 上保留； Linux保留容器兼容性
例外。

Ancestor `.env` 文件可以提供支持的视觉 API 密钥、模型、顶点
凭据/位置和视觉超时。他们无法更改浏览器路径，
可执行文件发现、TLS、代理或进程运行时设置。套装
`HYPERFRAMES_NO_CAPTURE_DOTENV=1` 在调用环境中跳过这些文件。
继承的 `HYPERFRAMES_BROWSER_PATH` 仍然选择浏览器。

`Dropped` 是页面引用的资产数量**不**在
文件夹，以及原因。仅当它非零时才打印，并且 `--json` 始终
将其作为 `dropped` 对象进行携带。如果没有它，就会捕获一个备用页面和一个
捕获截断的限制是相同的三行摘要，并且唯一
区分它们的方法是自己打开页面。|原因 |这意味着什么 |
| - | - |
| `size-floor` |获取，然后判断太小而不是真正的资产而不是间隔或跟踪像素。 |
| `budget-exhausted` | `--capture-budget` 在达到这一目标之前就已经用完了。提高它，或者通过`--skip-vision`来争取时间。 |
| `cap-reached` |已满足每次运行或每个系列的限制：每个系列 30 个内联 SVG、30 种字体、6 个面孔。 |
| `unavailable` |请求或写入失败：网络错误、超时、拒绝地址、状态错误、磁盘。还有一个不仅仅是普通图像的内联 SVG（它带有脚本、事件处理程序、嵌入的 HTML、链接或对另一个文件的引用）：它保留在 `extracted/page.html` 中，但不会在 `assets/svgs/` 下保存为文件。 |

其中三个是捕获做出的决定，一个是捕获失败的决定，所以
具有全零 `dropped` 的精简运行是一个精简页面，并且运行是
薄薄的指望它被剪短了。

```json
{
  "assets": 45,
  "dropped": { "size-floor": 6, "budget-exhausted": 0, "cap-reached": 3, "unavailable": 0 }
}
```

| 标志                | 说明                                                                                                     |
| ------------------- | -------------------------------------------------------------------------------------------------------- |
| `--output, -o`      | 输出目录。默认为 `./capture`，然后是 `./capture-2/`、`./capture-3/`、...（如果该名称已被使用）。         |
| `--timeout`         | 页面加载超时（以毫秒为单位）或持续时间，例如 `30s` 或 `2m`（默认 120000）                                |
| `--capture-budget`  | 页面加载后所有内容的预算（以毫秒为单位）（默认 120000）。合作-它停止新的工作，但不能中断已经运行的工作。 |
| `--skip-assets`     | 请勿下载图像和 SVG                                                                                       |
| `--skip-vision`     | 不要运行 AI 图像字幕                                                                                     |
| `--max-screenshots` | 最大页面捕获文件数，包括整版版；派生的接触表被排除在外。正整数；默认值 21。值为 1 仅捕获顶部视口。       |
| `--json`            | 供编程使用的结构化输出                                                                                   |
| `--local-file`      | 捕获本地 HTML 文件或目录的 `index.html`，而不是 URL。请参阅[Local HTML files](#local-html-files)。       |
| `--local-root`      | 使用 `--local-file`：页面可以从中读取本地文件的目录。默认值：文件的目录。                                |
| `--video <folder>`  | 针对捕获的文件夹的清单切换到视频下载模式。与 `--list`、`--index` 或 `--video-url` 配对。                 |

你得到`AGENTS.md`，`CLAUDE.md`，`meta.json`，滚动截图，提取
HTML 和 CSS、可见文本、设计标记、字体文件、图像、SVG、动画
元数据和联系表 — 以及 Lottie、视频和 WebGL 上下文
页面暴露了。它是制剂的原材料，而不是成品组合物；
当真实产品必须出现在屏幕上时，`/hyperframes` 技能会使用它。动态站点、受保护的页面和不寻常的媒体加载器会产生
部分结果，因此请阅读`dropped`、警告和之前的联系表
你建造。

每个警告以及 `Capture failed:` 行上的原因都打印在一个警告上
line：文本内的换行符显示为 `\x0a` 而不是开始新的换行符
终端线。 `--json` 输出未更改并包含全文。的
捕获期间打印的 `Design style extraction failed` 行遵循相同的规则
规则。当由于 Linux ARM64 上无法设置浏览器而导致捕获失败时，
原因保留在 `Capture failed:` 行，设置命令跟随它
他们自己的台词，准备复制。下载的字体保存在`assets/fonts/`下，其CSS引用点
到那些本地文件。不同的 URL，例如 `demo.woff2?v=1` 和
`demo.woff2?v=10` 保留单独的文件。字体下载失败会留下原来的字体
网址不变。

对于 AI 图像描述，请在 `.env` 文件中设置 `GEMINI_API_KEY`
(\~\$0.001/image) 或 `OPENROUTER_API_KEY` 来路由任何视觉模型
[OpenRouter](https://openrouter.ai) — 如果两者都设置了，则获胜，并且
`HYPERFRAMES_OPENROUTER_MODEL` 覆盖模型。

已接收项目的 `.env`（其已接收文件记录列表之一）从不
替换您在 shell 或您自己的 shell 中设置的愿景或 Gemini 凭证
项目的 `.env`：其竞争键被忽略，并带有命名文件的注释。
您自己或克隆项目的 `.env` 中的密钥按设置使用。当捕获或`snapshot --describe`使用
来自项目的 `.env` 的视觉密钥，在命名文件之前打印一条注释
第一个请求。

#### 本地 HTML 文件

`--local-file` 捕获磁盘上的 HTML 文件而不是 URL，例如
有人上传的页面。传递一个目录以打开其`index.html`。

```bash
npx hyperframes capture --local-file ./upload/index.html -o upload-capture --json
npx hyperframes capture --local-file ./site/pages/about.html --local-root ./site
```

URL 参数仍然只接受公共 HTTP(S) URL；那里有一个 `file://` URL
和以前一样被拒绝。使用 `--local-file`，CLI 提供文件目录
（或 `--local-root`，它必须包含该文件）在环回端口上
捕获的长度，Chrome 从中加载页面。仅常规文件
其真实路径位于所提供的根目录内，HTML 文件包括：`../`
留下答案 404 的路径和符号链接，一个符号链接的 HTML 文件，指向
外部被拒绝，页面无法读取 `file://` URL。每隔一个
请求，无论是远程还是私有，都会通过捕获代理和
上面的公共地址政策，因此对私人地址的引用仍然被拒绝
并计为 `unavailable`。复制本地图像、字体和样式表
像远程捕捉一样进入捕捉； `--skip-assets` 跳过图像和 SVG
与 URL 完全相同。临时服务器永远不会出现在
输出：JSON结果中的`url`，`meta.json`（`source`，以及以`id`命名的
文件或其文件夹），`AGENTS.md` 和提取的文件均使用 `file://`
根目录内相同路径的 URL。设置 `HYPERFRAMES_CAPTURE_PROXY` 后，
本地文件仍然是直接读取；所有其他请求都会发送到该代理。

### `transcribe`

将音频或视频转换为单词级时间戳，或导入您的转录文本
已经有了。

每个命名文件必须是一个独立的媒体文件； HLS 播放列表和连接列表被拒绝。

`````bash
# Local transcription
npx hyperframes transcribe audio.mp3
npx hyperframes transcribe video.mp4 --model medium.en --language en

# Import from another tool
npx hyperframes transcribe subtitles.srt
npx hyperframes transcribe openai-response.json

# Export a caption sidecar, from a transcript or straight from the media
npx hyperframes transcribe transcript.json --to srt
npx hyperframes transcribe video.mp4 --to vtt
```| 标志 | 说明 |
| - | - |
| `--dir, -d` |项目目录（默认：当前目录） |
| `--engine, -e` | ASR 引擎：`auto`（默认 — 如果安装了 Parakeet，并且语言是其 25 种语言之一，则为耳语），`parakeet`（如果 Parakeet 丢失、损坏或缺少 `--language`，则失败）或 `whisper`。在`auto`或`parakeet`下，除英语之外的`--language`在安装时会运行耳语，请注意，因为Parakeet会检测语言本身|
| `--model, -m` | Whisper 型号（默认 `small.en`）：`tiny.en`、`base.en`、`small.en`、`medium.en`、`small`、`medium`、`large-v3` |
| `--language, -l` |语言代码（`en`、`es`、`ja`、...）。 Whisper 转录为这种语言； Parakeet 会检测语言本身，因此在未安装 Whisper 时只需要非英语 `--language`。 |
| `--to` |编写 `srt` 或 `vtt` sidecar：从它导出而不是导入的转录文件中；从音频或视频中，它写在 `transcript.json` 旁边，带有没有空格分组的语言提示，稍后导出 `transcript.json` 可能会以不同方式分割 |
| `--output, -o` |导出的 SRT/VTT 去了哪里 |
| `--preserve-cues` |将每个转录条目保留为自己的标题提示，跳过单词级分组 |
| `--optional` |当whisper-cpp不可用时跳过并退出0，而不是失败。适用于无需字幕即可继续运行的管道。一个损坏的 Parakeet 安装是一个真正的失败：即使耳语-cpp 丢失，它也会退出 1。 |
| `--timeout` | Whisper 生成超时（以毫秒为单位），覆盖自动缩放的默认值。在慢速或模拟 CPU 上提高它，其中大型模型每音频每秒需要很多秒。仅耳语——长尾小鹦鹉有自己的。最低 5000。环境：`HYPERFRAMES_TRANSCRIBE_TIMEOUT_MS`。 |
| `--json` |将结果输出为 JSON |

该命令会计算出您给出的内容。音频和视频均已转录
本地 — 安装后的 Parakeet (`hyperframes models install parakeet`;
更快、更准确），否则为耳语.cpp。长尾小鹦鹉涵盖 en、es、fr、
de、bg、hr、cs、da、nl、et、fi、el、hu、it、lv、lt、mt、pl、pt、ro、sk、sl、sv、
俄罗斯和英国； `auto` 对任何其他 `--language` 使用耳语。如果 Parakeet 在以下情况下失败
`auto`，运行说明原因，命名修复命令，并使用耳语。导入转录文件并
规范化替代：whisper.cpp JSON、OpenAI Whisper API JSON with word
时间戳、SRT 和 VTT 都作为相同的 `[{text, start, end}]` 字数组
在`transcript.json`中。如果项目有 HTML 标题，则会对其进行修补
自动。

单词级转录本在句子边界被分组为可读线索。
直接从 `.srt` 或 `.vtt` 导出会保留该文件的提示边界。
当源 `transcript.json` 已完成时添加 `--preserve-cues`
没有内部空格的提示 — 单个单词或 CJK 标题。

> **提示**
>
> 对于音乐或嘈杂的音频，`--model medium.en` 明显更准确。对于
> 制作内容，通过 OpenAI 或 Groq Whisper API 转录并导入
> JSON。

### `models`

列出每个设备上的型号、使用它的命令以及是否已下载；
或者安装Parakeet，它仅在询问时下载。

```bash
npx hyperframes models list                      # every on-device model, its command, and its state
npx hyperframes models list --json               # { ok, models: [{ engine, model, usedBy, installed, runner, path, unsupported }] }
npx hyperframes models install parakeet          # progress on stderr
npx hyperframes models install parakeet --json   # one JSON result
````engine` 是 `parakeet` 或 `whisper` (`transcribe`)、`kokoro` (`tts`)、`u2net`
(`remove-background`)、`bge` (`catalog search`)、`mediapipe` (`measure hands`) 或
`opencv` (`measure face`); `usedBy` 命名该命令。 `list` 将长尾小鹦鹉报告为
仅当 `transcribe` 使用它时才安装，通过 CLI 自己的运行时或
`parakeet-mlx` (`runner`)，并给出本机无法运行的原因
(`unsupported`)。一旦 `transcribe` 下载 Whisper 模型就会出现。的
其他模型在其命令首次运行时下载； `list` 计为 1 已安装
当每个缓存文件都以其固定大小存在时。

`parakeet` 从 npm 和 NVIDIA 的 Parakeet TDT 安装 sherpa-onnx 运行时
0.6B v3语音模型（int8，约640 MB，CC-BY-4.0）转化为
`~/.cache/hyperframes`。每个文件都会根据固定大小进行检查，并
sha256。重新运行会在单独的进程中加载运行时并重新检查每个进程
模型文件的 sha256，重新安装失败的那个，并且在良好的情况下不进行任何更改
安装。它在 macOS 上运行
（arm64、x64）、Windows（x64、ia32）和 Linux（x64、arm64、glibc 2.32 或更高版本）、
并在其他任何地方预先拒绝。 Ctrl-C 停止下载并保留 no
部分文件。

### `tts`

使用本地模型 (Kokoro-82M) 生成语音。没有 API 密钥，什么都没有留下
机。

```bash
npx hyperframes tts "Welcome to HyperFrames"
npx hyperframes tts "Intro" --voice bf_emma --output narration.wav
npx hyperframes tts "Slow and clear" --speed 0.8
npx hyperframes tts script.txt
npx hyperframes tts --list
`````

读取命名现有本地 `.txt` 文件的单个参数；任何东西
其他的都说了。以两个斜杠或反斜杠开头的 `.txt` 路径
(`\\server\share\script.txt`) 被拒绝：读取网络共享上的文件，
使用 `--text-file` 传递它。

| 标志           | 说明                                                                                                                                        |
| -------------- | ------------------------------------------------------------------------------------------------------------------------------------------- |
| `--text-file`  | 读取此文件中的文本，无论其路径是什么样的                                                                                                    |
| `--output, -o` | 输出路径（默认`speech.wav`在当前目录）。已具有该名称的文件或链接将被新文件替换。                                                            |
| `--voice, -v`  | 语音识别。运行 `--list` 查看全部。                                                                                                          |
| `--speed, -s`  | 速度倍增器（默认1.0）                                                                                                                       |
| `--lang, -l`   | Phonemizer 语言环境：`en-us`、`en-gb`、`es`、`fr-fr`、`hi`、`it`、`pt-br`、`ja`、 `zh`。当您省略语音 ID 时，可以从该语音 ID 中推断出该 ID。 |
| `--list`       | 列出声音并退出                                                                                                                              |
| `--json`       | 将结果输出为 JSON                                                                                                                           |

语音 ID 的第一个字母是其语言：`a` 美国、`b` 英国、
`e` 西班牙语、`f` 法语、`h` 印地语、`i` 意大利语、`j` 日语、`p` 巴西语
葡萄牙语、`z`普通话。所以 `--voice ef_dora` 已经会说西班牙语了。伸手去拿
`--lang` 只是为了故意使它们不匹配 - 英文文本与法文文本
Phonemizer，用于风格化的口音。

> **提示**
>
> 要一次性获得旁白*和*字幕计时：使用 `tts` 生成音频，
> 然后对结果运行 [`transcribe`](#transcribe)。

### `remove-background`

使用本地 AI 模型从视频或图像中剪切背景。输出是
您可以直接将透明介质放入 `<video>` 或 `<img>` 中。无绿色
屏幕。输入必须是单个独立的媒体文件； HLS 播放列表和
连接列表被拒绝。

````bash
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
```| 标志 | 说明 |
| - | - |
| `--output, -o` |输出路径。格式遵循扩展名：`.webm`（默认）、`.mov`、`.png`。 |
| `--background-output, -b` |第二个输出：反阿尔法板，主体区域透明，周围区域不透明。必须是 `.webm` 或 `.mov`。它是一个孔切开的，而不是修补的——在下面复合了一些东西。 |
| `--device` |执行提供程序：`auto`（默认）、`cpu`、`coreml`、`cuda` |
| `--quality` | WebM 预设：`fast` (crf 30)、`balanced` (crf 18，默认)、`best` (crf 12)。较高可以使剪切图的 RGB 更接近源，当您将其叠加到其自己的素材上时，这一点很重要。仅`.webm`。 |
| `--info` |打印检测到的执行提供者并退出 |
| `--json` |将结果输出为 JSON |

您想要哪种格式？

|格式|使用案例 |尺寸（4s @ 1080p）|
| - | - | - |
| `.webm`（VP9 阿尔法）|放入 `<video>` 进行 HTML5 原生透明播放 | \~1 MB |
| `.mov` (ProRes 4444) |在 Premiere / Resolve / DaVinci 中编辑往返 | \~50 MB |
| `.png` |单图像剪切 |变化 |

型号为 `u2net_human_seg`（Apache-2.0，\~168 MB ONNX）。它下载到
首次运行时 `~/.cache/hyperframes/background-removal/models/` 并重复使用
之后。峰值推理 RAM 约为 1.5 GB。

`--device auto` 选择 Apple Silicon 上的 CoreML、CUDA（如果可用）、CPU
否则。第一次运行将 `onnxruntime-node` 的 CPU 版本安装到
`~/.cache/hyperframes/optional/`（stderr 上一行，一次，无提示）；对于 CUDA，设置
`HYPERFRAMES_CUDA=1` 并提供支持 GPU 的构建。与
`HYPERFRAMES_NO_OPTIONAL_INSTALL=1` CLI 在首次使用时不会安装任何内容（此
包、`@google/genai` 或缺少 `sharp`) 并且命令失败，命名包；
以逗号分隔的列表，例如 `HYPERFRAMES_NO_OPTIONAL_INSTALL=sharp` 仅关闭那些。

> **提示**
>
> Chrome 的 `<video>` 仅当 WebM 为 `yuva420p` 时才支持 alpha 平面
> `alpha_mode=1` 元数据标签。 CLI 设置两者。如果您重新编码输出
> 你自己，保留它们。

[Remove background guide](../guides/remove-background.md) 具有整个
工作流程——在合成中使用透明视频、每个平台的性能、
`u2net_human_seg` 掉落的地方，以及免费的替代品。

### `media-treatment`

读取或编辑图像和视频中存储的颜色和效果处理。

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
````

| 标志                   | 说明                                                                 |
| ---------------------- | -------------------------------------------------------------------- | ----------------------------------------------------------------- |
| `--capabilities`       | 打印简明的功能概述                                                   |
| `--capability <id>`    | 检查一个族、控件、效果、预设或调色板                                 |
| `--all`                | 打印详尽的功能目录                                                   |
| `--project <dir>`      | 项目目录（默认：当前目录）                                           |
| `--file <path>`        | 作文文件；省略在已安装的场景中查找选择器                             |
| `--selector <css>`     | CSS 选择器；每个匹配的 `<img>`、`<video>` 或 `<canvas>` 都会获得补丁 |
| `--selector-index <n>` | 从零开始的匹配索引仅修补多个匹配中的一个                             |
| `--grading <json>`     | 经过验证的颜色分级补丁                                               |
| `--apply`              | 应用补丁                                                             |
| `--analyze`            | 测量选定的本地介质并提出有限修正建议                                 |
| `--clear`              | 从目标中删除颜色分级                                                 |
| `--dry-run`            | 无需书写即可验证并报告                                               |
| `--json`               | 代理可读的 JSON                                                      | 如果没有 `--file`，该命令将搜索 `index.html` 及其安装的每个场景， |

包括嵌套在另一个场景的 `<template>` 内的场景。它编辑文件
包含匹配的剪辑。如果选择器在多个文件中匹配，
通过 `--file` 选择一项。

`--dry-run` 接受不带 `--apply` 的 `--grading` 且不写入任何内容。 JSON 包括 `count`、`attribute`、应用的精确标准化 `value`（或 `null` 将其删除）和 `lint`、颜色分级 lint 判决和建议 HTML 的结果。当选择器匹配多个元素时，每个元素都会将补丁合并到自己的当前分级中，并且 JSON 将它们列在 `targets` 下（每个元素都有自己的 `value`），而不是单个 `value`；首先运行 `--clear` 以获得相同的外观。匹配项来自主文档，或者如果没有，则来自第一个具有与 Studio 源编辑相同范围规则的 `<template>`。

该命令写入 `data-color-grading` — 相同的合同 Studio、预览和
渲染所有内容，因此两者永远不会不一致。它不识别主题
或隔离图像的一部分；效果覆盖整个媒体层。

### `media-use`

获取音乐、音效、图像、图标、徽标、画外音和颜色等级
需要一个视频，保存为项目内的文件。每项资产都会被记录，因此
再次请求相同的东西会重用该文件，而不是获取两次。
`media-use`技能驱动此命令；您也可以自己运行。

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
`resolved sfx_001 → .media/audio/sfx/sfx_001.mp3 (sfx, 0.6s)`，或整个
用`--json`记录。它永远不会编辑您的合成 HTML；你参考了
给自己归档。

| 子命令              | 它有什么作用                                                                                                                                                                                                                                                           |
| ------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------ | ---- | ---- |
| `resolve`           | 查找、制作或导入一项资产。拿下下面的每一个标志                                                                                                                                                                                                                         |
| `candidates`        | 列出项目中已有的资源以及 `--type` 的全局缓存，首先是 `--intent` 的最佳匹配。不下载任何内容，也不改变任何内容。与 `resolve --candidates`                                                                                                                                | 相同                     |
| `adopt`             | 记录 `assets/` 中已有的文件，以便以后的请求找到它们，并由 `ffprobe`                                                                                                                                                                                                    | 读取持续时间和大小。     |
| `analyze`           | 测量图像或视频并打印建议的曝光和色彩校正，不保存任何内容。需要`--type grade --for <file>`                                                                                                                                                                              |
| `voices`            | 列出您登录的 HyperFrames 帐户上的语音克隆，例如 `generate` 中的 `--voice`。永远不会列出单独的 `heygen` CLI 帐户                                                                                                                                                        |
| `avatars`           | 列出您登录的 HyperFrames 帐户上的头像外观，如 `{avatars: [{avatar_id, name, avatar_type, group_id, gender, status, default_voice_id, preview_image_url}]}`，对于 `generate --type avatar` 中的 `--avatar`。 `--limit`（默认 20）。永远不会列出单独的 `heygen` CLI 帐户 |
| `doctor`            | 检查 ffmpeg、ffprobe、Node.js、捆绑的声音库和 `heygen` CLI（已安装，v0.3.0 或更高版本，已登录）。没有任何改变                                                                                                                                                          |
| `stats`             | 计算项目 `.media/` 和全局 `~/.media/`                                                                                                                                                                                                                                  | 的请求、未命中和重用情况 | 标志 | 说明 |
| -                   | -                                                                                                                                                                                                                                                                      |
| `--type`            | 媒体类型，如下表所示。除 `doctor`、`stats` 和 `adopt` 之外的每个子命令都是必需的                                                                                                                                                                                       |
| `--intent`          | 你需要什么，用简单的话来说。对于 `voice` 和 `video` 来说，它是要说话的文本                                                                                                                                                                                             |
| `--entity`          | 品牌等名称 (`linkedin`)，因此稍后对同一事物的请求会重用该文件                                                                                                                                                                                                          |
| `--project, -p`     | 项目目录（默认：当前目录）                                                                                                                                                                                                                                             |
| `--candidates`      | 列出可重用资产而不是解析。 `--dry-run` 的作用相同                                                                                                                                                                                                                      |
| `--reuse <sha>`     | 通过 `candidates` 打印的内容哈希或前缀，将一项全局缓存资产复制到此项目中                                                                                                                                                                                               |
| `--from <file>`     | 导入本地文件或直接公共媒体 URL。 YouTube 链接等页面被拒绝                                                                                                                                                                                                              |
| `--params <json>`   | 从显式值构建 LUT，例如 `'{"contrast":0.2}'`。仅限 `lut` 和 `grade`                                                                                                                                                                                                     |
| `--for <media>`     | 测量该图像或视频并将建议的修正添加到等级中。仅`grade`                                                                                                                                                                                                                  |
| `--analyze`         | 使用 `--type grade --for`，打印测量值并停止                                                                                                                                                                                                                            |
| `--local-only`      | 跳过每个网络提供商。仅使用本机上安装的缓存和工具                                                                                                                                                                                                                       |
| `--provider <name>` | 仅使用此提供程序并跳过重用：例如 `heygen`、`codex`、`mflux`、`kokoro`。未知名称失败并列出有效名称                                                                                                                                                                      |
| `--voice-id`        | `voice` 和 `video` 的 HeyGen 语音（默认：目录列出的第一个语音）                                                                                                                                                                                                        |
| `--avatar-id`       | `video` 的 HeyGen 头像（默认：第一个公开头像）                                                                                                                                                                                                                         |
| `--days <n>`        | 对于 `stats`，仅计算最后 `n` 天                                                                                                                                                                                                                                        |
| `--json`            | 打印 JSON 而不是一行                                                                                                                                                                                                                                                   |

每种类型的来源，按顺序尝试，直到成功为止：

| `--type` | 你得到                       | 来源                                                              |
| -------- | ---------------------------- | ----------------------------------------------------------------- | ------------------------------------------------------------------------- |
| `bgm`    | 背景音乐                     | HeyGen 音乐目录                                                   |
| `sfx`    | 音效                         | Openverse（CC0 或 CC BY，无帐户），然后是一个可以离线工作的捆绑库 |
| `image`  | 照片和背景                   | HeyGen 资产搜索，然后由本机上的 mflux 生成，然后由 `codex` CLI    | 生成                                                                      |
| `icon`   | 图标                         | HeyGen 资产搜索                                                   |
| `logo`   | 官方品牌标志                 | theSVG，然后是 GitHub 组织头像，然后是网站的图标                  |
| `voice`  | `--intent` 文本的语音        | HeyGen 文本转语音，然后 Kokoro 在这台机器上                       |
| `video`  | 一个头像会说 `--intent` 文字 | HeyGen 头像视频，然后在本机上启用 LTX                             |
| `brand`  | 品牌颜色、字体和徽标         | 项目自己的`frame.md`或`design.md`。从来没有网络                   |
| `grade`  | `data-color-grading`         | 的颜色分级块内置预设、外观库 LUT 或根据 `--intent`                | 中的单词构建的 LUT                                                        |
| `lut`    | `.cube` LUT 文件             | 一个外观库 LUT，或者由 `--intent`                                 | 中的单词构建的一个在获取任何内容之前， `resolve` 重用之前的精确匹配：相同 |

本项目中的 `--type` 和 `--intent` （或 `--entity`），`assets/` 中的文件
其名字与意图共享一个词，则在全局中相同的请求
缓存在 `~/.media/`。 `--provider` 跳过此操作。新文件登陆
`.media/<kind>/`，列在`.media/manifest.jsonl`和`.media/index.md`中，
并复制到 `~/.media/` 以便其他项目可以重用它们。音效
根据 CC BY 将其信用写入 `.media/audio/sfx/CREDITS.md`。

**什么需要账户，什么需要花钱。** HeyGen 来源运行
通过单独的 `heygen` 可执行文件，使用选择的登录名
`hyperframes auth login`。它接收临时访问令牌凭证并
无法读取单独的 HeyGen 登录或刷新 HyperFrames 授权。
服务器决定功能资格和费用。显式 API 密钥凭证
使用 API 密钥计费。当一个
主机应用程序设置 `HEYGEN_API_BASE` 和 `HEYGEN_API_KEY`，HeyGen 调用会经过该设置
改为主机并按其密钥收费。 `codex` 图像后备使用您的
ChatGPT 订阅。 Openverse、theSVG、GitHub、favicons、颜色等级和
当地发电机不需要任何成本。 `doctor` 仅当 ffmpeg、ffprobe 或
捆绑的声音丢失； HeyGen 问题已列出并包含修复程序，但不会失败。

`media-use` 发送使用事件 - 媒体类型、哪个来源获胜，以及
无论它是否重复使用文件，而不是您的意图文本或路径 - 并遵循相同的原则
选择退出为 [`telemetry`](#telemetry)。在您登录之前，他们都是匿名的
海根；之后它们会链接到您的帐户，如下所述
[`telemetry`](#telemetry)。

请参阅 [Voice, sound, and captions](../guides/voice-and-audio.md) 和
[Color grading](../guides/media-effects.md#fix-and-grade-the-color) 围绕这些资产的工作流程，以及
[Authentication](../guides/authentication.md) 用于 HeyGen 凭证。

### `beats`

找到乐曲音乐中的节拍并将其写在 Studio 期望的位置
他们。

```bash
npx hyperframes beats [dir]
npx hyperframes beats [dir] --json   # { ok, file, count, bpm }
npx hyperframes beats <file> --json  # { ok, file, count, bpm, beatTimes }
```

给定音频或视频文件而不是文件夹，`beats` 分析该文件
使用相同的跟踪器并打印结果；它什么也没写。

`beats` 查找音乐曲目 — 一个 `<audio>` 元素
`data-timeline-role="music"`，或像 `music`、`bgm` 或 `soundtrack` 这样的 id —
使用 ffmpeg 对其进行解码，运行 Studio 使用的相同节拍跟踪器，然后写入
`beats/<audio-path>.json`：

```json
{
  "version": 1,
  "audio": "music.wav",
  "beats": [{ "time": 2.027, "strength": 0.924 }]
}
```

在创作时运行它，以便文件在 Studio 打开之前存在 - Studio
按原样加载此文件，并且仅在不存在时生成一个。 `time` 是秒
进入音频； `strength` (0–1) 是相对响度。您添加、移动或
在 Studio 中删除并保存回同一文件。

没有稳定节拍的曲目（环境、自由节奏、太短）不会获得节拍文件：
该命令回答空结果（`count: 0`，退出 0）并且不写入任何内容
而不是发明网格。结果与 Studio 的结果在一两帧内匹配 — Studio 通常在浏览器中进行解码
以不同的采样率，这可能会稍微改变节拍。

### `audio`

测量声音如何随时间移动，以便剪辑或动画可以落在其上。

每个命名文件必须是一个独立的媒体文件； HLS 播放列表和连接列表被拒绝。

```bash
npx hyperframes audio sfx/whoosh.mp3                  # one file, in file seconds
npx hyperframes audio sfx/hit.wav sfx/whoosh.mp3      # several files, one report
npx hyperframes audio sfx/hit.wav --place-at 4.2      # not in the film yet: where it lands if it starts at 4.2 s
npx hyperframes audio --element '#riser'              # one clip of the film, in film seconds
npx hyperframes audio --at 12                         # every sound playing at 12 s
npx hyperframes audio --range 10,14 --only onsets     # every hit between 10 and 14 s
```

每个声音报告：\* **时刻**：开始的位置（RMS 首先达到峰值的 20%），
上升最快、声音最大的点，以及尾部衰减到峰值以下 40 dB 的位置。
短暂的冲击强调了它的顶峰；在其最陡峭的上升过程中，会发出缓慢的嗖嗖声。

- **攻击**：每次攻击，其强度相对于最强者。
- **响度**：综合和短期最大 LUFS（ITU-R BS.1770，匹配
  FFmpeg 的 `ebur128` 至 0.1 LU)、样本和真实峰值、削波。
- **静音**：`--silence-db` (−50 dBFS) 下的安静范围。
- **kind**：对 `sfx`、`voice` 或 `music` 的初步猜测，及其背后的功能。
- **包络**：随时间变化的电平，每个声音大约 2,000 个值。

胶片查询 (`--element`、`--at`、`--range`) 读取项目
当前目录或 `--dir`，找到 `<audio>` 并 `<video>` 剪辑它
覆盖 - 包括嵌套组合 - 并仅分析每个文件的部分
那个播放。 `--json` 返回每个剪辑放置的时间（以文件秒为单位）
(`start`、`mediaStart`、`playbackRate` 和 `dataStart`，元素自己的
`data-start`，其成分局部），所以电影时间是
`start + (t − mediaStart) / playbackRate`;文本输出打印胶片时间。
仅当该文件位于项目内部而不是以下文件之一时，它才会读取该剪辑的文件
它的私有文件，或者本地渲染器也可以读取它的外部文件；任何其他
剪辑报告为 `file not found`。读取您在命令行中命名的文件
无论他们在哪里。

对于电影中尚未出现的文件，`--place-at <s>` 会回答，就好像它从该文件开始一样
电影第二； `--skip-file-seconds <s>` 从文件开头剪切这么多
首先，当剪切部分达到文件最响亮的时刻时，结果会发出警告。

`--only` 还询问音乐的结构，除非询问，否则不会测量音乐的结构：

- **beats**: 节拍时间，或无 `reason` (`no steady beat`，或太短
  告诉）当音乐没有节奏可循时。
- **强拍**：每个小节的第一个节拍，带有 `meter`（3 或 4）。来自
  信号处理这些是猜测（`confidence: "low"`）。
- **bpm**：读取节拍（中位间隔）的速度，每隔一个 `curve`
  4 秒用于加速或减慢的音乐。它始终来自提供商
  回答`beats`。
- **部分**：声音保持相似的范围，每个部分都有一个字母；一部分
  返回的内容会获取其较早的字母。
- **描述**：音频内容的标签，每个标签都有一个分数。

此处不存在字计时：使用 [`transcribe`](#transcribe)。

#### 读取整个录音

`--read` 将一段录音（一集、参考视频）变成
代理可以读取或 grep 带时间戳的行，而不是测量一种声音：

````bash
npx hyperframes audio refs/episode.mp4 --read                 # the whole recording
npx hyperframes audio refs/episode.mp4 --read --range 60,70   # only what overlaps 60–70 s
```* **语音**：每句话一行及其文本，相对于语速
  录音的平均音高，当偏离中值 3 个半音或更多时，a
  上升或下降的结尾，以及在其下播放音乐的地方，声音和
  音乐的综合响度超过重叠部分，哪个更大声：
  `voice -14 LUFS, music -18 LUFS: voice 4 dB over music`，`…：音乐超过 4 dB
  声音`, or `…：相互保持水平，误差在 0.5 dB 以内。鼓算作音乐；
  两者都是在单声道缩混上测量的。单词之间保持 0.4 秒或更长时间的停顿
  `pause` 种类并说出仍然通过它们发挥作用的内容：其中的效果，
  音乐或氛围随时间变化，没有床时录音的音量
  读取，或 -55 dBFS 下的 `silent`。
* **效果**：每个事件都标记为 `effect`，而不指定声音类型。
  类似的声音属于 `S1`、`S2` 等组（`S1` 是最常用的）。
  每个事件都保留其时间、源干、频段、起音、尾部、峰值、
  高于周围音乐的水平，并位于暂停内。峰值是
  效果中整个录音中最响亮的 20 毫秒（以 dBFS 为单位），因此
  不依赖于词干的分离或编码方式；名称后面的数字
  其参考：`+4 dB over music` 针对第二个音乐的级别
  在效果之前（在效果之后，当音乐开始时），`+12 dB
  之前播放过“半秒内录音的中位电平”
  之前，或`out of silence`。一个声音在下一个声音开始的地方结束。快
  一个声音的运行是带有计数的单行；符合音乐节拍
  是音乐本身的鼓，录音下超过20分贝的声音是
  分离残渣没人听见；两者都被排除在外。小组总结给出了
  组 ID 和计数，而不是声音类型。
* **音乐**：床在切口处裂开，每个部分都命名其作品，
  承载它及其节奏的乐器，无论它是否开始，在一段时间后恢复
  断裂、返回或新的，以及消失的地方。音乐和氛围一定要
  持续的：声音填充不到周围 2 秒一半的时间，如
  分散的歌曲或短音桥入音乐中，床被阅读
  相反，音乐从声音所在的地方开始。
* **氛围**：据报道，没有检测到音乐证据的床铺区域
  其电平为 dBFS，低于 -45 dBFS 称为安静。门数一
  在该伸展范围内检测到的节拍、集中的音级能量或多个
  主干作为音乐的证据。这是一个信号启发式方法，而不是保证：音调或
  有节奏的噪音可以算作音乐，证据薄弱的音乐也可以算作
  氛围。仅报告相邻音乐片段之间的中断。

句子来自转录：`--transcript <file>`，或
录音旁边的`<recording>.transcript.json`。无一、语音线路
没有言语。

您知道包含一层的文件可以使用 `--layer music|sfx|voice` 进行整体读取：
无论 `--quality` 说什么，都不会提取任何词干，也不会离开机器。
`music` 读取文件作为音乐床（部分、速度、级别），`voice` 读取
单词并从中停顿，`sfx` 找到了它的效果。 JSON结果记录了
声明 `layer`;如果没有该标志，则读取内容不会改变。效果和音乐是从词干读取的。在 `--quality best` 处
录音分为人声、鼓、贝斯、吉他、钢琴等
HeyGen 的 `/v3/audio/stems`，以及您的 HeyGen 凭证（请参阅
[audio services](#audio-services))：通过 192 kb/s MP3 上传
同源的直接上传端点。分离请求等待
茎；正在进行的响应或断开的连接重试相同的请求
使用相同的幂等密钥（`HYPERFRAMES_AUDIO_STEMS_TIMEOUT_MS`，30 分钟
默认情况下）。效果已读取
来自鼓杆和其他四个杆，无论它们都没有固定
音乐也不是氛围，每个主干都是独立的，因此音调内的咔嗒声仍然存在
发现；音乐和氛围是从这四个词干中读出的；标题
仅列出携带声音的茎及其级别。没有茎，效果是
读从混合外部语音和音乐不读；既没有茎也没有
也不读取文字记录、声音和效果，因为单独的混音就可以
无法区分言语和音乐。每个案例都在警告中如此说明。

每个文件内容计算一次结果并保存在 `.hyperframes/read-audio` 中
在项目下，有茎；文本输出以路径结束
整个录音的文本，`--json` 返回分析结果。

读取模式版本 4 添加了 `effects.events[].peakDb` (dBFS)； `riseDb` 现在是
效果前录音电平的峰值，以及效果后的`null`
无声，并且 `overMusicDb` 测量效果旁边的音乐，而不是其下方的音乐
高峰。句子获得`againstMusic: { voiceLufs, musicLufs } | null`，并暂停
增益 `recordingDb`，暂停期间的录音电平。第 3 版分析是
从缓存的词干重新计算。

读取架构版本 3 将 `analysis.stems` 从名称更改为 `{ name, db }[]`，
首先命令声音最大的。仅列出框架等于或高于 -55 dBFS 的茎；
`db` 是这些帧的舍入功率平均电平，而不是 dB 平均值
值或跨越无声差距的水平。 `analysis.ambience` 包含
`{ start, end, db }` 延伸，或 `null` 当未读取词干时。音乐能量
音乐的效果级别不包括被归类为氛围的延伸。版本2
使用现有的缓存词干重新计算缓存的分析； JSON 消费者必须
使用 `stem.name` 而不是将每个词干视为字符串。

每个测量都来自提供商阶梯，按此顺序进行尝试，直到出现一个
答案：

|能力|梯子|
| - | - |
|时刻、开始、响度、沉默、信封、善良 | `signal` |
|节拍、强拍（以及 bpm）| `api`、`apple-mu`、`beat-this`、`signal` |
|部分| `api`，`apple-mu`，`signal` |
|描述| `api`, `apple-sound` |* `api` 是 HeyGen 的 `/v3/audio/analysis`，当 HeyGen 凭证被使用时使用
  找到（参见[audio services](#audio-services)）。音频以 16 kHz 单声道上传
  WAV 通过同源的公共资产直接上传和完成端点。
  每个解码信号上传一次；分析请求以 JSON 形式发送其最终资产 ID。
  该凭证需要资产上传和音频权限。频道将被平均，除非取消消除了超过 90% 的最大声音
  通道的能量，在这种情况下使用该通道。每个请求都携带一个新的`Idempotency-Key`；答案可能包含在 `{ "data": … }` 中。每一次节拍，
  它回答的强拍或部分边界移动到最近的拍信号
  处理测量，当一个在四分之一节拍内时；其余的列在
  `snap.unsnapped` 和 `snap.medianShiftMs` 表示移动的距离。
* `apple-mu` 是 Apple 的 Music Understanding，需要 macOS 27。它不是
  尚未可用。
* `beat-this` 是 [Beat This!](https://github.com/CPJKU/beat_this)，当
  `HYPERFRAMES_BEAT_THIS_PYTHON` 命名安装了 `beat-this` 的 Python 并
  它的 `small0` 权重在磁盘上（`HYPERFRAMES_BEAT_THIS_CHECKPOINT`，或者
  `beat_this-small0.ckpt` 在 Torch 中心缓存中）。 CLI 永远不会下载它们；
  设置一次：

  ```bash
  uv init --bare ~/.beat-this
  uv add --project ~/.beat-this "beat-this @ git+https://github.com/CPJKU/beat_this" torch torchaudio soundfile
  ~/.beat-this/.venv/bin/python -c "from beat_this.inference import load_checkpoint; load_checkpoint('small0')"
  export HYPERFRAMES_BEAT_THIS_PYTHON=~/.beat-this/.venv/bin/python
````

- `apple-sound` 是 macOS 内置的声音分类器，通过一个小的 Swift
  使用 Xcode 命令行工具编译一次帮助程序。

无法运行或失败的提供程序将被忽略，并显示一条警告：
为什么。 `--quality local|best|fast` 限制哪些提供商可以运行：`local`，
默认情况下，保留本机上的音频； `best` 还将其发送到音频
以下服务； `fast` 仅允许信号处理。当能力消失时
由于遗漏了某项服务而未得到答复，警告称 `--quality best` 可能
回答它。 `--provider beats=signal` 将一项功能固定给一个提供商，并且
`--full` 显示每个梯形图步骤。
使用 `--onset-method`、`--threshold`、`--band lo,hi` 调整分析，
`--hop-ms`、`--onset-ratio`、`--tail-db` 和 `--silence-db`。解码需求
FFmpeg。

#### 音频服务

仅在 `--quality best` 处上传音频。然后茎和 `api` 提供者
致电 HeyGen，这可能会使用与其他帐户相同的凭据向您的帐户收取费用
HeyGen 命令（请参阅 [`hyperframes auth`](#hyperframes-auth) 了解命令），
在 API 上
`HEYGEN_API_URL` 设置时。 API 密钥以 `x-api-key` 形式发送； OAuth 凭据
作为不记名令牌发送。如果服务拒绝请求，分析就会失败
带着警告回来。如果没有凭证，则会跳过词干，并且 `api` 为
过去了。在 `local` 处（默认值）和在 `fast` 处，不查找任何凭证
机器什么也没有离开。由先前的 `--quality best` 读取保存的词干是
以任何质量重用，但仅当此安装写入它们时；到达的茎
与项目被忽略。词干仅通过 HeyGen 在 `best` 处进行描述。

要使用其他服务，请设置`HYPERFRAMES_AUDIO_STEMS_URL`或
`HYPERFRAMES_AUDIO_API_URL` 到其完整 URL 以及
`HYPERFRAMES_AUDIO_API_KEY`，以 `x-api-key` 形式发送。你的HeyGen
凭证永远不会发送到以这种方式设置的 URL。将任一 URL 设置为空
无论存在什么凭证，字符串都会关闭该服务。

## 查看与分享

### `normalize-audio`

使用准确的本地媒体字节将一个创作的音频剪辑与参考进行匹配
以及 FFmpeg 的集成 EBU R128 响度测量。

```bash
# Measure only (the default)
npx hyperframes normalize-audio --reference target-audio --target user-audio

# Persist the computed gain on #user-audio
npx hyperframes normalize-audio --reference target-audio --target user-audio --write

# Agent-readable result
npx hyperframes normalize-audio --reference target-audio --target user-audio --json
```

`--reference` 和 `--target` 是 `<audio>` 元素 ID，带或不带 `#`。
该命令在`index.html`及其安装的场景中找到它们，包括场景
嵌套在另一个场景的 `<template>` 中。在多个文件中声明的 id
被拒绝； `--write` 仅更改包含目标剪辑的文件。

参考文献保持不变；该命令考虑了两个剪辑的当前
`data-volume` 并写入目标的绝对匹配增益。它测量
`data-media-start` 和 `data-duration` 并拒绝远程或项目外源。
如果完整匹配将超过 Studio 的 +12 dB 上限或 -1.5 dBTP，则会应用
most 适合并表示距目标值低于参考值多远。试运行
有意：在通过 `--write` 之前检查测量结果。使用
`--tolerance <LU>` 更改默认的 0.5 LU 无操作阈值。

### `preview`

通过热重载启动实时预览服务器。

```bash
npx hyperframes preview [dir]
npx hyperframes preview --port 4567
npx hyperframes preview --background     # keep running after the command exits
npx hyperframes preview --foreground     # stay attached in a non-interactive shell
npx hyperframes preview --status --json  # inspect a managed preview from an agent
npx hyperframes preview --list           # every running preview
```

| 标志                                 | 说明                                                                                           |
| ------------------------------------ | ---------------------------------------------------------------------------------------------- |
| `--port`                             | 服务器端口（默认3002）                                                                         |
| `--open` / `--no-open`               | 在浏览器中打开 Studio，或将其关闭（默认：见下文）                                              |
| `--background`                       | 命令退出后保持嵌入式预览运行                                                                   |
| `--foreground`                       | 即使 shell 是非交互式的，也可以保持预览状态                                                    |
| `--json`                             | 为托管启动、状态、停止、列表和全部终止操作发出一个版本化的 JSON 结果                           |
| `--browser-gpu` / `--no-browser-gpu` | 用于 Studio 缩略图和帧捕获的硬件 GPU，或确定性 SwiftShader（默认：自动检测）                   |
| `--proxy` / `--no-proxy`             | 自动将浏览器恶意的编解码器（HEVC、ProRes、AV1）转码为缓存的创作代理（默认：打开）              |
| `--browser-path`                     | 打开特定的浏览器。 `--user-data-dir`、`--remote-debugging-port` 和 `--browser-no-gpu` 需要它。 |

要管理正在运行的服务器： `--status` 和 `--stop` 作用于该项目的
背景预览， `--list` 和 `--kill-all` 作用于所有这些，并且
`--force-new` 为已有的项目启动第二台服务器。每个
之后立即退出。

Bare `preview` 为其调用者选择最安全的生命周期：它停留在
人类交互终端中的前台，而非交互或代理
shell 启动托管后台预览。重新运行相同的命令
项目重用了健康预览。

终端预览每次都会在浏览器中打开 Studio。背景
预览仅在第一次打开此计算机上的项目文件夹，因此
重新启动预览的代理不会继续将窗口拉到前面；
之后它会打印链接。 `--open` 或 `--browser-path` 无论如何都会打开它，
`--no-open` 永远不会这样做，并且 `--json` 启动结果报告 `browserOpened`。
已打开的文件夹保存在`~/.hyperframes/studio-opened.json`中。每个启动或状态结果都包括
准确的 Studio 项目 URL 以及底层服务器 URL，以便代理可以
无需从端口猜测即可交付预期项目。要从脚本读取正在运行的 Studio： `--selection` 打印选定的
element 和 `--context` 打印代理可读的上下文，两者都带有 `--json`。
使用 `--context-fields` 缩小上下文 (`server`, `selection`, `lint`,
`capabilities`）和`--context-detail`（`compact`或`full`）。

您的作品在 HyperFrames Studio 中打开，并编辑为 `index.html` 及其
子作品实时刷新。预览和渲染共享相同的运行时。

在浏览器选项卡中自行打开的预览地址或项目文件，外部
Studio，在沙盒页面中播放：它无法调用 Studio API，也不是
可从该选项卡进行编辑。打开要编辑的 Studio 项目 URL。

服务器自行选择三种模式之一：**嵌入式**（默认为
`npx` — Studio 捆绑在 CLI 中，没有额外的依赖项），**本地工作室**
（使用完整的 HMR 进行 Vite，来自 `@hyperframes/studio` 源结帐），或
**monorepo**（工作室开发服务器，当您从源存储库运行时）。本地
仅当项目解析为与以下相同的 Studio 结账时，工作室模式才会运行
CLI 本身，或者当您设置 `HYPERFRAMES_LOCAL_STUDIO=1` 时；的一个工作室
否则不使用项目自己的 `node_modules`。
`--background` 仅适用于嵌入式服务器。

预览服务器仅应答其服务的主机名。要通过打开它
隧道、Codespaces 或反向代理、主机名称
`HYPERFRAMES_PREVIEW_ALLOWED_HOSTS`（逗号分隔）。被拒绝的请求
使用名为主机和此变量作为修复来回答 403：

```bash
HYPERFRAMES_PREVIEW_ALLOWED_HOSTS=demo.tunnels.example hyperframes preview
```

CLI 附带 GSAP、CustomEase 和 MotionPathPlugin，因此 GSAP 脚本
Studio 添加来自预览服务器本身的预览负载，而不是来自 jsDelivr。
要使用您自己的镜像，请在开始之前设置 `HYPERFRAMES_GSAP_BASE_URL`
服务器。参见
[Where Studio loads GSAP from](./studio-server.md#where-studio-loads-gsap-from)
了解查找顺序、镜像布局以及设置未涵盖的内容。

> [!注意]
>
> 实时预览播放，因此大量绘画的作品可能会在您的
> 机器。渲染一次寻找并捕获一帧，因此通常相同的工作
> 意味着更长的渲染而不是丢帧。浏览器、字体和 GPU
> 差异仍然会移动精确的像素 - 判断渲染的文件。参见
> [Performance](../guides/performance.md)。

### `present` 和 `play`

`present` 提供幻灯片放映并打开其演示者视图。主持人和
只要命令运行，受众视图就会保持同步。

```bash
npx hyperframes present [dir]
npx hyperframes present [dir] --port 3004
```

`--port` 默认为 3004。 `--open` / `--no-open` 控制浏览器，并且
`--browser-path` 打开一个特定的 - `--user-data-dir` 和
`--remote-debugging-port` 都需要它。

`play` 在轻量级播放器而不是 Studio 中打开合成 — 否
编辑器，只是播放。相同的标志，`--port` 默认为 3003，加上 `--proxy` /
`--no-proxy`。

两者都会监听每个网络接口，因此您的电话或另一台计算机
网络可以通过本机的 LAN 地址或 `.local` 名称打开它们。他们
回答`localhost`，环回地址，以及本机自己的地址和
名称。任何其他主机名，例如隧道、Codespaces 或反向代理，
得到一个 403 直到你在 `HYPERFRAMES_PREVIEW_ALLOWED_HOSTS` 中命名它，同样
设置 `preview` 使用：

````bash
HYPERFRAMES_PREVIEW_ALLOWED_HOSTS=demo.tunnels.example hyperframes present
```没有页面的任何路径，以及带有 `code` 或 `state` 的任何地址
参数，获取无法构建或编写脚本的纯文本 `Not found`，因此
返回到其端口的登录不会留下项目自己的脚本可以读取的任何内容。

### `publish`

**`hyperframes publish` 对于新项目已弃用。** 对于新视频审核，
运行 [`hyperframes share`](#share) 并选择谁可以打开链接。遗留的源代码发布仍然存在
自发布通知之日起 60 天内可提供通知。那
发布日期尚未确定。窗口后，新建`publish`运行引导
您到`share`，您可以在其中选择新的受众；古老的标志从不悄无声息
翻译的。现有已发布的 URL 和旧版更新仍受支持
单独的退休计划。出现窗口后，使用 `hyperframes auth login` 登录
更新现有出版物；注销和 API 密钥发布不能
保留其所有权。旧服务器对丢失更新目标的处理没有变化。

上传项目并获取稳定的 `hyperframes.studio` URL。

```bash
npx hyperframes publish [dir]
npx hyperframes publish --yes
npx hyperframes publish --update <url-or-id>
npx hyperframes publish --space <space-id>
````

| 标志                      | 说明                                                                                  |
| ------------------------- | ------------------------------------------------------------------------------------- |
| `--yes, -y`               | 跳过确认提示。无人值守运行时需要                                                      |
| `--public`                | 让任何人都可以看到所声明的项目                                                        |
| `--update <url-or-id>`    | 就地更新现有项目。需要登录。                                                          |
| `--space <space-id>`      | 发布到共享团队空间。需要登录。                                                        |
| `--proxy` / `--no-proxy`  | 为浏览器敌对的编解码器烘焙 H.264 代理，或跳过它们                                     |
| `--include-outside-files` | 无需询问即可从项目文件夹外部上传文件。否则他们需要你的批准，而 `--yes` 将他们排除在外 |

`publish` 压缩项目，上传它，并打印解析为存储的 URL
内容 — 因此在 CLI 退出后它仍然可以工作。没有本地服务器保持活动状态，
并且没有隧道被打开。

您可以在注销时发布。然后打印的 URL 带有一个声明令牌：
无论谁在 `hyperframes.studio` 上打开它，都可以登录、认领该项目并保留
在网络应用程序中编辑。

当您想要一个拥有的、稳定的
您可以再次发布的链接。 `--update` 和 `--space` 都需要
所有权。

### `open` 和 `catch-up`

`open` 在 HyperFrames 桌面应用程序中打开一个项目并将其添加到主页。

```bash
npx hyperframes .               # the project in the current directory
npx hyperframes ./my-video      # any folder that isn't a command name
npx hyperframes open            # the same, naming the command
npx hyperframes open --json     # for agents
```

| 标志     | 说明                   |
| -------- | ---------------------- |
| `[dir]`  | 项目目录（默认：当前） |
| `--json` | 机器可读的结果         |

当它在 Claude Code、Codex 或 Grok 下运行时，应用程序的聊天会显示该信息
谈话。当无法打开应用程序时，例如因为应用程序未打开
安装后，`open` 退出 1 并打印下载链接。使用 `--json`，结果
命名为 `reason` 和 `downloadUrl`。交接适用于 macOS、Windows
和Linux。应用程序无法在项目预览运行时对其进行编辑，因为
预览保存项目的编辑历史记录。因此 `open` 首先停止该项目
`preview --background`服务器并这么说。它让任何其他预览运行，
例如在终端中启动，并打印 `preview --stop` 命令
相反。对于 `--json`，`preview` 字段报告 `none`、`stopped` 或
`left-running`。 `left-running` 预览带有其 `stopCommand`。那就是
`null` 当无法为每个 Windows shell 安全地打印文件夹名称时，
然后 `stopCommandFromProject` 保存从内部运行的命令
项目文件夹。

`catch-up` 是交接的另一半。当该人回来时运行它
在您更改任何内容之前，从桌面应用程序中：它列出了他们要求的内容以及
自您上次查看以来应用程序发生了什么变化，以及文件自您上次查看以来发生了变化
那么。

```bash
npx hyperframes catch-up
npx hyperframes catch-up ./my-video
npx hyperframes catch-up --json
```

| 标志     | 说明                   |
| -------- | ---------------------- |
| `[dir]`  | 项目目录（默认：当前） |
| `--json` | 机器可读的结果         |

每次运行都会标记所显示的内容，因此下一次运行仅列出新内容。
从未从这里交给应用程序的项目没有什么可追赶的
上。

## 检查工作成果

### `lint`

阅读 HTML 并报告常见错误。没有浏览器，所以速度很快。

```bash
npx hyperframes lint [dir]
npx hyperframes lint [dir] --verbose   # include info-level findings
npx hyperframes lint [dir] --json
```

```
◆  Linting my-project/index.html

  ✗ missing_gsap_script: Composition uses GSAP but no GSAP script is loaded.
  ⚠ video_missing_muted [clip-1]: <video id="clip-1"> has data-start but declares neither muted nor data-has-audio. If the file has sound, add data-has-audio="true" (the sound stays on this clip). If it is silent, add muted.

◇  1 error(s), 1 warning(s)
```

渲染前必须修复错误 (`✗`) — 缺少适配器库、无效
属性。警告 (`⚠`) 可能是问题。信息 (`ℹ`) 通知被隐藏
除非您传递 `--verbose`，这会使代理和 CI 的输出保持干净。
`--lint-verbose`，`render`、`preview` 和 `publish` 用于相同的愿望，在这里和 `check` 上也有效。
`--json` 添加 `errorCount`、`warningCount`、`infoCount` 和 `findings` 数组。

仅对项目使用的组合进行 linted： `index.html` 及其挂载的每个文件
`data-composition-src`，依次查看它们挂载的文件。 `compositions/` 下的文件
没有遗漏任何安装（您尚未放置的已安装块），一行说明了如何安装
许多人是； `--include-unmounted` 也会对它们进行 lint 处理。 `--json` 在 `unmountedCompositions` 中列出它们。
`check` 以相同的方式进行 lint 处理并采用相同的标志。

linter 捕获丢失的属性、丢失的适配器库（GSAP、Lottie、
三.js），以及结构问题。 [Troubleshooting](../help.md)
解释每条规则。

### `check`

浏览器门。一切都是旧的 `validate` → `inspect` → `snapshot` 循环
在一个命令和一个浏览器会话中完成了。

```bash
npx hyperframes check [dir]
npx hyperframes check [dir] --json         # {ok, browserSkipped, scope, lint, runtime, layout, motion, contrast, craft, audio, hdr, snapshots}
npx hyperframes check [dir] --snapshots
npx hyperframes check [dir] --at 1.5,4,7.25
npx hyperframes check [dir] --strict       # warnings fail too
```

当 `check` 或已弃用的 `validate` 由于无法设置浏览器而失败时
在 Linux ARM64 上，原因在于故障行和设置命令
按照自己的思路进行操作，准备复制。 `--json` 输出不变。

`check` 首先运行 linter。 lint 错误导致检查失败但不会停止
it：浏览器检查仍然运行并且都会报告，除非出现 lint 错误
没有留下要加载的组合（没有 `data-composition-id` 的根）。
然后它加载捆绑的合成一次并扫描单个搜索网格，
对每个样本运行每次审核：运行时控制台错误和失败的请求，
布局缺陷（溢出、裁剪、重叠、遮挡、坐标系
漂移）、`*.motion.json` 断言、WCAG AA 对比和工艺警告
（参见[Craft warnings](#craft-warnings)）。

`audio` 部分在浏览器运行时读取渲染混合的每个剪辑：
没有音轨或无法读取为音频的源（错误：渲染
停止）、从其文件末尾开始的剪辑、播放部分为
无声（警告），以及一部完全没有声音的电影（信息）。

`check` 未打开远程媒体。未探测远程 `src` 的音频或 HDR：
远程 `<video>` 渲染器可能会听到计数声音，并且 `hdr.remoteNotInspected`
列出未读取 HDR 色彩空间的远程视频和图像。

当浏览器从未运行时（没有要加载的组合、linter 崩溃或
浏览器启动失败），`browserSkipped` 是 `true` 和 `layout`、`motion` 和 `contrast`
部分是空的，不干净。

范围检查将 `scope` 添加到 JSON 报告中，并包含请求的范围和
组件、隐藏发现计数和范围注释。组件过滤变化
仅返回的查找数组；节计数，`ok`，退出代码仍然
涵盖全面检查的每一项发现。| 标志 | 说明 |
| - | - |
| `--json` |一个聚合信封。每个发现都带有一个选择器、`data-*` 标识、源文件、bbox 和采样时间。 |
| `--snapshots` |将五个已审核的帧保存在 `.hyperframes/artifacts/snapshots/` 下，加上每个错误发现的 `finding-NN-<code>.png` 裁剪，最多 12 个；从经过审核的框架中剪下对比裁剪|
| `--include-unmounted` |还 lint `compositions/` `index.html` 永远不会安装的文件（默认情况下省略，一行表示有多少个）|
| `--samples` |整个持续时间的中点样本（默认 9）|
| `--at` |显式时间戳（以秒为单位），以逗号分隔 |
| `--at-transitions` |还对每个补间开始和结束进行采样，以捕获过渡接缝处的瞬态重叠 |
| `--max-transition-samples` |限制过渡衍生的样本。当它截断时，会报告省略的计数。默认值：1000。
| `--range <start,end>` |仅对该间隔进行采样，以全局秒为单位。 Lint 保留在整个项目范围内；整个时间线运动、`sweep_static` 和工艺警告都会被跳过。 |
| `--components <selectors>` |仅报告涉及这些元素或其后代的发现。计数，`ok` 和退出代码仍然涵盖所有。 |
| `--max-issues` |静态崩溃后打印或返回的结果（默认 80）|
| `--collapse-static` / `--no-collapse-static` |将重复的静态结果折叠到一行（默认值：打开）|
| `--tolerance` |报告前允许以 px 为单位溢出（默认 2） |
| `--timeout` |渲染就绪预算（以毫秒为单位）；还将页面导航提升到 10 层以上（默认 45000，作为快照和渲染）|
| `--budget <ms\|90s\|8m>` |在启动后很长时间（至少 30 秒）停止整个检查并报告它发现的内容，并用 `check_budget_reached` 命名它所处的阶段。对于有自己的时间限制的主机。 |
| `--no-cache` |即使项目文件、标志、CLI 和浏览器自上次传递以来未发生更改，也可以运行检查。如果没有它，未更改的项目将在大约一秒内返回，并标记为已缓存；不会为此再次获取远程脚本和资产。失败永远不会被缓存，并且带有 `node_modules` 或链接目录的项目永远不会重播。 |
| `--no-contrast` |迭代时跳过 WCAG 遍 |
| `--no-craft` |跳过工艺通行证（死区、空白区、未读行、无声电影），这是完整检查中最长的部分。该报告将其标记为已跳过。将其用于渲染预检；在发布前将其保留以进行全面检查。 |
| `--strict` |出现警告时也退出非零（默认：仅错误）|
| `--caption-zone "<x0=..;y0=..;x1=..;y1=..>"` |选择加入带门。标记与分数带重叠的文本元素的 DOM 框。可选 `severity` 和 `seek`。 |
| `--safe-zone <tiktok\|reels\|shorts\|standard\|off>` |当文本（包括字幕）离开安全区域时发出警告：平台的 9:16 构图（默认值：全部三个），或任何帧上的 `standard` 标题安全边距（距每条边 10%）。永不失败 `--strict` |
| `--frame-check` |选择启用 `img`、`svg`、`video` 和 `canvas` 的帧外检测 |
| `--layout` |布局旋钮，当前为 `proseCoverageFloor=0.05`（0–1，默认 0.15）|
| `--browser-gpu` / `--no-browser-gpu` |硬件 GPU 捕获，或确定性 SwiftShader（默认：自动检测）|
| `--proxy` / `--no-proxy` |在检查之前自动转码浏览器敌对的编解码器（默认：打开）|
| `--prepare-media` |仅制作可浏览器播放的视频副本，然后退出：无浏览器，无报告。 `--json` 将每个文件列为 `ready`、`cached` 或 `failed`；如果失败则退出 1 |

Chrome 无法解码的视频（HEVC、ProRes）复制一次，第一个检查等待
最多 2 分钟；除此之外，检查会停止并显示 `media_copies_unfinished` 发现该名称
每个未完成的文件及其进度。运行`--prepare-media`（无时间限制）来完成它们。当合成中长视频的每次使用都有已知的 `data-duration`（在视频或为其计时的元素上，没有 `loop`）时，仅检查从文件开头延伸的副本，四舍五入为整个 15 秒片段，而不是整个文件。超过 22 秒的源会被复制成 15 秒的片段并保留，因此
停止的副本将在下一次运行时继续其完成的部分。当它起作用时，
检查每 10 秒将每个副本的进度打印到 stderr（stdout 在 `--json` 内保持干净），
并结束 3 分钟内没有任何进展的副本 (`HYPERFRAMES_PROXY_STALL_MS`)。
对于较长的项目，首先运行 `hyperframes check --prepare-media`，然后检查本身发现
每一份都准备好了。

如果 Chrome 在检查开始后 3 分钟尚未准备好，则会以
`check_deadline` 发现 Chrome 没有启动以及每个步骤花费了多长时间。首次运行 Chrome 时
可能仍在下载：运行 `hyperframes browser ensure` 一次，然后再次运行检查。一张支票使
2 分钟内没有进度，或者 `--timeout` 加上 10 秒（如果更长），也以
`check_deadline`，命名它所处的阶段和尚未完成的脚本。

`--caption-zone` 和 `--frame-check` 拒绝远程检查，当他们没有
配置的搜索样本位于 `--range` 内；请求的门永远不会默默地
无需运行即可通过。

`check` 读取纯文本填充、文本笔划和背景的透明度
在`lab()`、`lch()`、`oklab()`、`oklch()`和`color()`（包括`display-p3`）。
它可以将不可见文本标记为 `text_not_painted`，留下微弱的装饰文本
重叠检查，并区分透明覆盖层和背景
隐藏文本。

`<video>` 下的文本是根据视频在该样本中显示的帧来判断的。
不透明的视频覆盖了整个盒子，就像不透明的图像一样。一个视频与
透明度，例如 `remove-background` 切口，仅覆盖其所在的位置
alpha 是：主题后面的一个词是一个信息发现，其
`coveredFraction` 是被覆盖最多的单词的份额，并且一个单词 80% 隐藏或两个
相邻的单词每半隐藏都是一个错误。视频上的 CSS 背景
仍然覆盖整个盒子，并且在屏幕上读取镜像视频（`scaleX(-1)`）
侧面是涂漆的。当无法读取视频帧时，审核将处理
视频不透明并添加 `video_alpha_unread` 信息查找说明原因：无帧
尚未解码，搜索仍在着陆，跨源源，无帧大小，a
旋转、倾斜或 3D 转换的视频，或完全读回的帧
透明。完全透明的帧被故意视为未读，因为
失败的抽签看上去是一样的；标记位于主题之前的剪切下方的文本
输入 `data-layout-allow-occlusion`。绘制在不透明 `<video>` 前面的文本根据图像中的面孔进行判断
视频在示例中显示的帧。 `text_over_face` 是当
文字覆盖脸部 5% 或以上； `coveredFraction` 是脸部的份额
覆盖，`faceRect` 是画布像素中的脸部。它永远不仅仅是信息，
所以它永远不会失败`--strict`：探测器可以获取面部纹理。的
使用检测器在视频文件本身中找到面部
[`measure face`](#measure) 使用，因此只有从该项目提供的视频
看着。该检测器首次使用时下载 OpenCV；当下载还没有的时候
在 30 秒内回答，检查将继续，无需此通行证和 `faceCheck`
说为什么。旋转的视频和框架尚未旋转
跳过解码，查看文本和镜头之间的透明切口
通过，并且切口后面的文本仍由`text_occluded`进行判断。马克安
预期与文本或祖先上的 `data-layout-allow-on-face` 重叠。
JSON 中的 `layout.faceCheck` 表示是否查看了通行证，因此没有发现读取
除了不看之外： `{ "ran": true, "candidates": 3, "faces": 2 }` 计算
检查了视频上的文本样本，并发现了面部的不同视频帧
in (`unreadVideos`当某些文件无法读取时添加，`unreadTimes`当
样本要求超过300个视频时间，然后均匀地阅读），以及
`{ "ran": false, "reason": "..." }` 说明了为什么不能。

当跨越画布的不透明元素位于上方时， `canvas_covered` 是一个错误
影片大部分时间里每隔一个可见的剪辑（形状、图像、视频或文本），因此
框架仅显示它：通常是放置在 DOM 最后的全帧背景。它
命名覆盖元素；特意展示的全画幅卡片需要
`data-layout-allow-occlusion`。

对比失败就是错误，每一项都会报告采样的前景和
背景颜色、测量到的与所需颜色的比例以及
您可以使用兼容的颜色来代替。

代理线束可以在 `check-review` 中打开 `skipContrastInMotion`
[`HF_TOOL_CONTEXT`](../developers/harness-tool-context.md) 的能力。它离开
输出在文本或祖先上进行 GSAP 补间时测量的对比度失败
正在运行，或者当文本的不透明度增加其祖先时
低于 1。不报告故障，并且计数和 `ok` 将其忽略。
重复补间、无限重复时间线内的补间以及
4 秒或更长时间，例如缓慢的相机漂移，不算运动。不透明度
规则也适用于静态，包括故意半透明的文本，当补间
目标文本或祖先。像往常一样报告没有 GSAP 补间目标的文本。
丢弃的样本对持久性没有贡献：保留的失败可能会变成
当多个测量时间中只剩下一个不合格样本时发出警告。
默认关闭。

严重性是持久性感知的：单个样本的发现降级为信息，
发现持续存在的门控退出代码，以及 3 或更多的组合
当其帧永远不会改变且 GSAP 时间线或
补间，或者 CSS 或 Web 动画，在页面上同时保持，而无需
完成，所以寻求从未驱动它。
任何其他永不改变的框架，例如静止的标题卡，都是
`sweep_static` 警告（“屏幕上没有任何内容在搜索下移动”），也是如此
仅音频预演； `--strict` 均无法运行。一个组合物是
意味着仍然可以声明 `data-no-timeline` 来跳过守卫。

#### 工艺警告`craft` 部分报告了观看者随着时间的推移会注意到的内容以及单个

框架无法显示。每一次发现的工艺品都是一个警告，即使在`--strict`：
胶片可能会故意损坏。它的消息命名了修复和要阅读的技能参考。
它们是在整部电影中以 8 fps 的速度扫描进行测量的，每条短线的
边缘重新测量到大约 0.01 秒，并跳过 `--range` 检查。

| 代码                | 何时发出警告                                                                                                                                                                |
| ------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `line_unread`       | 一条阅读大小的线（30 像素或更高，1080）在屏幕上的显示时间小于其底线：一或两个单词为 0.4 秒，否则为一个单词的四分之三 0.5 秒 + 0.3 秒。电影的最后一句台词需要2秒。           |
| `dead_stretch`      | 通过 `keepsMoving` 使用的相同分类器，屏幕上没有任何变化超过 3 秒。                                                                                                          |
| `text_below_floor`  | 低于框架短边 2.6%（1080 上为 28 像素）的文本会在屏幕上停留 0.5 秒或更长时间。每个文件的一个发现列出了每个这样的元素。                                                       |
| `first_frame_empty` | 第 0 帧只绘制背景（无文本、图像、视频、画布或 SVG），或者不透明元素覆盖所有其他剪辑并被命名。第一帧是社交玩家的缩略图。                                                     |
| `film_silent`       | 长度超过 15 秒的影片没有未静音的 `<audio>`，也没有 `<video>` 有声。                                                                                                         |
| `blank_span`        | 两次硬剪切之间的 0.5 秒或更长时间内没有任何可见内容：之前和之后的内容处于完全不透明状态，并且中间的每个样本仅渲染舞台颜色，根部下没有任何内容渲染，甚至在画布之外也是如此。 |

字幕轨道文本 (`data-track-kind="captions"`) 和 `data-layout-ignore`
文本不受文本规则的约束。 `dead_stretch`从不计算电影的
最后 3 秒（持有的终端卡）或标记为 `data-hold` 的元素打开的时间
屏幕，并且当 `sweep_static` 已经报告扫描或报告时保持安静
整体组合 `keepsMoving` 断言设置了自己的限制。
`blank_span` 永远不会计算影片开头或结尾的空白，即淡入淡出旁边的空白
（内容低于完全不透明度，超出其范围为 8 fps）、全出血卡片或封面
（任何渲染的背景），内容移出画布，或没有不透明的舞台
背景颜色。在两个切口之间故意标记空白
任何元素上的 `data-layout-allow-blank`。

#### 音频调查结果

`audio` 部分检查渲染混合的剪辑。即使 lint 也能运行
停止浏览器通行证，并且不会探测远程源。|代码|严重性 |触发时间 |修复 |
| - | - | - | - |
| `audio_source_unreadable` |错误|该文件无法作为音频读取，因此渲染混合失败并且渲染停止。 |将 `src` 指向带有音轨的文件，或重新导出它。 |
| `audio_source_rejected` |错误|该文件没有音轨，因此渲染在开始之前停止。 |将 `src` 指向带有音频的文件，或从 `<video>` 中删除 `data-has-audio="true"`。 |
| `audio_starts_past_source_end` |警告| `data-media-start` 等于或超过文件的长度，因此该剪辑不播放任何内容。 |将 `data-media-start` 降低到文件长度以下。 |
| `audio_clip_silent` |警告|该文件在剪辑播放的整个部分中都是静音的。 |检查文件是否有声音，或将 `data-media-start` 移动到有声音的位置。 |
| `audio_none` |信息 |没有剪辑播放音频，并且未静音的 `<video>` 没有音轨。 |无声电影没什么可说的；否则添加`<audio>`。 |
| `audio_check_unavailable` |信息 |音频检查本身失败，并且消息说明了原因，因此未检查剪辑。 |重新运行；如果重复，请运行 `hyperframes doctor`。 |
| `audio_src_not_found` |错误| `<audio src>` 命名的文件不在项目中，因此渲染是静默的。由`lint`报告。 |添加文件或修复路径。 |

每个媒体探针（音频元数据渲染使用，以及渲染的媒体类型规则）
每个文件最多运行一次；每次使用时都会探测 `<video>` 是否有声音。
检查与浏览器通行证一起运行，一次最多四个文件。一个剪辑
超过 3 秒的数据首先在三个 1 秒点进行采样并完整解码
除非三个人都保持沉默。

重叠是根据查看者可以看到的文本来判断的：文本块的一部分
溢出剪辑，`clip-path` 或渐变 `mask-image`（在文本或祖先上）
避免绘画不算。

#### 标记有意的布局选择

当由于布局是故意而导致审核错误时，请在 HTML 中说明并
重新运行。将`data-layout-allow-overflow`放在计划的画布外入口处，
`data-layout-allow-overlap` 在您想要堆叠的文本上，`data-layout-allow-occlusion`
在你想要隐藏在道具后面的文本上，以及 `data-layout-ignore` 在装饰上
根本不应该对其进行审计。溢出、遮挡和忽略标记是
继承，所以祖先工作。重叠标记是故意设置在本地的：放置它
在参与分层的特定文本块上，而不是在场景/根上
包装器，因此不相关的后代冲突仍然是可审计的。

对于 `--caption-zone` 下有意的下三分之一副本，请使用
`data-layout-allow-caption-zone`。它使 `caption_zone_collision` 静音并且
除此之外，溢出、重叠、遮挡和对比度仍然适用。穿上它
拥有乐队副本的最窄包装。

在 9 分 16 秒的构图中，对照每个文本块和标题行检查样本
TikTok、Instagram Reels 和 YouTube Shorts 的区域没有按钮，
字幕。每个留下一个的块都是一个 `outside_safe_zone` 警告，命名为
第一次看到它时，它的平台和它所穿过的边缘。这些区域是
各平台垂直广告规范的参考指南：TikTok 720x1280，带有
阶梯式右边缘，卷轴底部 35%、顶部 14% 和 6% 除外，短裤
1080x1920 不包括左侧 48 像素、右侧 192 像素、顶部 288 像素和底部 672 像素。 `--safe-zone standard` 检查标题安全边距，每个边距 10%
边缘，任何纵横比。标记可能位于其外部的文本
`data-layout-allow-safe-zone`。

#### 验证动作，而不仅仅是布局布局采样无法捕获渲染≠预览错误：搜索着陆的入口

过去，一个破碎的交错顺序，一个在补间中偏离帧的元素，一个镜头
那冻结了。运动断言可以。在旁边放置一个 `*.motion.json` sidecar
组成和 `check` 自动评估它 - 没有标志，不会改变你的
HTML。没有 sidecar，什么都不会改变。

```json
{
  "duration": 6,
  "assertions": [
    { "kind": "appearsBy", "selector": "#headline", "bySec": 0.5 },
    { "kind": "before", "a": "#headline", "b": "#cta" },
    { "kind": "staysInFrame", "selector": ".card" },
    { "kind": "keepsMoving", "withinSelector": ".scene" }
  ]
}
```

| 断言                           | 渔获量                                                                                                 |
| ------------------------------ | ------------------------------------------------------------------------------------------------------ | ------ |
| `appearsBy(selector, bySec)`   | 揭示搜索着陆过去 - 元素必须达到不透明度 ≥ 0.5 `bySec` (`motion_appears_late`)                          |
| `before(a, b)`                 | 错误的交错顺序 — `a` 必须首先严格出现在 `b` (`motion_out_of_order`)                                    | 之前。 |
| `staysInFrame(selector)`       | 离框漂移 — 一旦可见，盒子就永远不会离开画布 (`motion_off_frame`)                                       |
| `keepsMoving(withinSelector?)` | 冻结镜头 — 完全静态窗口长度不超过 `maxStaticSec`，默认 2 秒 (`motion_frozen`)；电影的最后3秒永远不算数 |

`keepsMoving` 使用与冻结扫描防护相同的运动分类器：框
几何形状、不透明度、文本和生成的内容、表单控制状态、绘制的 CSS
计数器、剪辑路径、可变字体轴、过滤器、颜色、背景、绘制
边框和阴影、可见画布/视频/img 元素的像素以及视频
播放时间都算作运动——因此播放的背景视频会保留一个范围
独立存在，甚至是一个颜色分级的，其图片被绘制到画布上。
音频播放时间在这里从不计算在内：它显示时间线已运行，但事实并非如此
一幅动人的画面。冰冻清扫守卫将仅音频进展报告为
警告而不是失败。下的元素
`data-layout-ignore` 范围内永远不会计数；选择退出不适用于
作用域元素本身，因为在断言中命名它的优先级高于它。内容
浏览器不绘制 (`display: none` 子树, `visibility: hidden`
框，跳过 `content-visibility` 内容）也永远不会算作运动，
除了视频的播放时间，因为运行时可能会绘制该视频的
图片别处。

`duration`、`keepsMoving.withinSelector` 和 `keepsMoving.maxStaticSec` 是
可选的。结果使用与布局结果相同的形状和信封，并且是
默认情况下会出现错误，因此失败的断言会导致运行失败。匹配的选择器
没有任何报告`motion_selector_missing`而不是静静地经过。

### `snapshot`

将特定帧捕获为 PNG，无需等待完整渲染。

每个子组合可以重用本地视频ID，例如`clip`。快照保留每个
场景的素材是分开的，无需您跨文件重命名这些 ID。

```bash
npx hyperframes snapshot my-project --at 2.9,10.4,18.7
npx hyperframes snapshot my-project --frames 10
npx hyperframes snapshot my-project --zoom '#headline'
npx hyperframes snapshot my-project --at 1.5,4.3 --against ref.mp4
npx hyperframes snapshot my-project --review --json
```

````
◆  Capturing 3 frames at [2.9s, 10.4s, 18.7s] from my-project

◇  3 snapshots saved to <project>/.hyperframes/artifacts/snapshots/<id>
   .hyperframes/artifacts/snapshots/<id>/frame-00-at-2.9s.png
   .hyperframes/artifacts/snapshots/<id>/frame-01-at-10.4s.png
   .hyperframes/artifacts/snapshots/<id>/frame-02-at-18.7s.png
```| 标志 | 说明 |
| - | - |
| `--at` |时间戳（以秒为单位），以逗号分隔 (`3.0,10.5,18.0`) |
| `--frames` |改为均匀间隔的帧（默认 5） |
| `--range <start,end>` |仅在根时间线秒内跨此间隔传播 `--frames`，不添加时间线结束帧 |
| `--composition <id>` |使用此 `data-composition-id` 将 `--frames` 分散到元素的可见区间。使用 `--at`、`--range` 或 `--composition` 之一。 |
| `--output, -o` | PNG 的去向（默认：每次运行一个新的 `<project>/.hyperframes/artifacts/snapshots/<id>`）|
| `--end` / `--no-end` |始终添加可读的时间线结束帧（默认值：打开）。 `--no-end` 仅捕获您的 `--at` 次。 |
| `--keep` |添加到 `--output` 而不是清除它，并根据时间命名每个静止图像：`at-0s.png`、`at-1.5s.png`、`at-12.25s.png`（无尾随零）。再次拍摄某一瞬间，仅取代那一瞬间。没有联系表。 |
| `--zoom` |使用提高的设备比例因子裁剪到 CSS 选择器或精确的 `x,y,w,h` 区域。布局保持不变——CSS 不会缩放或调整视口大小。不匹配任何内容的选择器是一个错误。 |
| `--against` |参考视频，例如您正在重建的素材。对于每个捕获的时间，还保存其精确帧（`ref-XX-…png`）和标记的渲染/参考对（`pair-XX-…jpg`）。 |
| `--zoom-scale` | `--zoom` 作物的像素密度（默认 3）|
| `--angle` |用于深度和遮挡检查的正交 3D 相机：`front`、`iso`、`top`、`side` 或 `yaw,pitch`（以度为单位）。倾斜整个舞台，这样您就可以获得真实的像素。 |
| `--review` |捕获随时间推移显示影片的帧，而不是均匀间隔的帧：`review-beats.jpg`（每个场景在其开头 + 0.3 秒和中间，每个定时 `data-beat="name"` 元素在其开头 + 0.3 秒）、`review-seam-NN.jpg`（每个剪辑周围−0.2 至 +0.2 秒）和 `review-phone.jpg` （节拍帧宽 360 像素）。场景是顶级定时剪辑和子合成宿主； `--composition` 范围为 1。 |
| `--json` |打印一个信封：`frames` 包含路径、时间和（在 `--review` 下）角色和标签、联系表，以及在 `--review` 下的场景、节拍和接缝。 stderr 取得了进展。 |
| `--describe` |默认关闭。将每一帧发送到 Gemini 并写入 `descriptions.md`。需要`GEMINI_API_KEY`或`GOOGLE_API_KEY`。裸露的 `--describe` 使用默认提示符； `--describe "<question>"`问你自己的。将项目目录放在裸露的 `--describe` 之前。 |
| `--timeout` | Ms等待运行时间（默认5000）|
| `--browser-gpu`, `--proxy` |与 [`check`](#check) | 上的含义相同

每个快照都是通过捆绑项目拍摄的 1920×1080 PNG，为其提供服务，
推出无头 Chrome，并寻求。对于视觉验证很有用
代理构建，例如 [product or website video](../guides/product-launch-video.md)。

在启用智能应用程序控制（或应用程序控制策略）的 Windows 上，Windows 可以拒绝加载
[sharp](https://sharp.pixelplumbing.com/) 的未签名本机库，`snapshot` 用于其
联系表。框架 PNG 仍然被写入。联系表和 `--against` 对表
会被跳过，并出现名为“应用程序控制”的警告。智能应用程序控制不能允许单个文件，并且
签署图书馆是很重要的。

### `keyframes`显示在合成中实际检测到的 GSAP、CSS 和 Anime.js 关键帧 —
或者对一个元素的运动进行洋葱皮诊断。

```bash
npx hyperframes keyframes [dir]
npx hyperframes keyframes [dir] --selector "#card" --shot card-motion.png
````

| 标志                 | 说明                                                                                                                                                                                                                   |
| -------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `--selector`         | 仅与此 CSS 选择器匹配的关键帧                                                                                                                                                                                          |
| `--runtime`          | 过滤器提示：`gsap`、`css`、`anime` 或 `all`                                                                                                                                                                            |
| `--json`             | 机器可读的结果                                                                                                                                                                                                         |
| `--shot`             | 编写在时间轴上采样的真实元素的洋葱皮 PNG。与 `--selector` 配对可聚焦一个元素。                                                                                                                                         |
| `--samples`          | 以相同的时间步长（1 到 60）（默认 9）对洋葱进行采样                                                                                                                                                                    |
| `--layout`           | `path` — 真实位置处的重影加上路径（默认） — 或 `strip`，用于就地或重叠运动。仅当 `--selector` 以 SVG 元素为目标时，`strip` 才是实时像素幻灯片；任何其他选择器（例如 DOM/子组合主机）都会获得一个实时帧加上矢量位置标记 |
| `--from`, `--to`     | 仅采样此时间范围（以秒为单位）                                                                                                                                                                                         |
| `--angle`            | 轨道相机：`front`、`iso`、`top`、`side`、`rear-iso` 或 `yaw,pitch`（以度为单位）                                                                                                                                       |
| `--fit` / `--no-fit` | 缩放运动以填充诊断框（默认值：打开）                                                                                                                                                                                   |
| `--ghost`            | 将真实的画布框架合成为半透明的幽灵，旧的较暗，而不是边界框标记。需要`<canvas>`。                                                                                                                                       |

使用 `--ghost` 进行画布 _内部_ 发生的运动，其中标记洋葱
没有什么可画的。

文件的 GSAP 时间线的读取上限：每个文件最多 64 个，当
脚本非常大，循环和助手只能扩展到固定的范围
每个文件的大小。每个被限制缩短的组合都会得到一条线，例如
`6 timelines not fully read`，以及 `timelinesNotFullyRead` 计数在 `--json` 中。

对于单个 `.html` 文件， `--shot` 仅提供该文件标记的文件，
样式表和子组合在其自己的文件夹中命名，并且只有类型
成分负载。其项目的 `index.html` 安装的场景由
项目代替。不提供脚本中页面构建名称的文件，
该命令打印一行，命名它遗漏的任何文件。通过项目
文件夹来保存所有内容。

### `compare` 和 `grade-compare`

`compare` 将两个或多个独立变体渲染为一个带标签的 PNG。

```bash
npx hyperframes compare ./variant-a ./variant-b --labels "A,B"
```

| 标志        | 说明                                                              |
| ----------- | ----------------------------------------------------------------- |
| `--at`      | 捕获前寻找的时间轴时间（以秒为单位）                              |
| `--labels`  | 以逗号分隔的标签，每个输入路径一个                                |
| `--out`     | 输出路径（默认`./compare.png`）                                   |
| `--cols`    | 网格列（默认：sqrt 启发式，最多 4）                               |
| `--timeout` | 每个变体的渲染就绪超时（以毫秒为单位）；必须是正整数（默认 5000） |
| `--json`    | 机器可读的结果                                                    |

变体也可以是单个 `.html` 文件。然后只有文件的标记，
提供其自己文件夹中的样式表和子组合名称，并且仅提供
类型组合加载。脚本中的页面构建名称不是文件
服务，并且该命令打印一行，命名它遗漏的任何文件。通过一个
项目文件夹保存所有内容。

`grade-compare` 对颜色执行相同的操作：应用于的候选成绩或 LUT
一个参考系。

````bash
npx hyperframes grade-compare --for frame.png --luts warm.cube,cool.cube
```| 标志 | 说明 |
| - | - |
| `--for` |必需的。在零秒采样的图像或视频。 |
| `--grades` | `{ label, grading }` 候选者的 JSON 数组 |
| `--luts` |逗号分隔的 `.cube` LUT 文件 |
| `--project` |相对路径的基目录 |
| `--out` |输出 PNG（默认 `<project>/grade-compare.png`）|
| `--baseline` / `--no-baseline` |将未分级的帧包含为 `original` 单元格（上）|
| `--timeout` |渲染就绪超时（以毫秒为单位）或持续时间，例如 `30s`（默认 5000 毫秒）|
| `--json` |机器可读的结果 |

### 已弃用：`validate`、`inspect` 和 `layout`

所有三个仍然运行，并且所有三个都在 stderr 上打印一条弃用行并设置
`_meta.deprecated: true` 在 `--json` 输出中。 `validate` 是仅运行时
浏览器检查； `inspect`（及其别名 `layout`）是布局扫描和
运动边车通行证。 [`check`](#check) 在一个浏览器中完成了他们所做的一切
会议，这就是新工作应该去的地方。 `validate`等级对比方式
`check` 的作用：在同一时间两次或多次采样时 WCAG AA 失败的文本
组合错误并退出 1；某一时刻的失败仍然是一个警告。
通过`--no-contrast`跳过审核。他们的标志没有改变——运行
`npx hyperframes inspect --help` 如果您正在维护自动化，那么仍然
打电话给他们。

## 重建已有视频

这些命令服务于 `reverse-any-video` 技能：测量视频、使用 HeyGen
起草它的时间表，然后根据它对你的重建进行评分。

### `reverse`

`reverse start` 打开 `reverse-any-video` 运行。登录后，它会告诉 HeyGen
运行开始并将 HeyGen 返回的会话保存在项目的
`hyperframes.json`; [`cloud render`](#hyperframes-cloud) 然后发送该会话
与渲染。然后它打印视频的 [`measure probe`](#measure) JSON，
带有 `reverse` 字段：无论您是否已登录，计划（`free`、`pro` 或
`null` 当未知时），会话，以及释放 `upgrade_url` 和
`subscribe_command`（[`billing subscribe`](#billing) 具有功能和会话），信用
购买本次运行（当 HeyGen 表示目前无法购买任何计划时，均 `null`）。它停止了
仅当 HeyGen 阻止其使用免费帐户时才运行：然后使用该命令以非零值退出，或者，
如果没有，则表示目前无法购买计划。已注销、离线或在服务器上没有
路由，它会跳过会话并仍然进行探测； `--dir` 仍然是用
`hyperframes.json`为技能命名。 `init` 接受已包含视频的文件夹
这是给出的`--video`。

```bash
npx hyperframes reverse start ref.mp4 --dir my-rebuild
npx hyperframes reverse start original.mp4   # resume inside the project
````

| 标志    | 说明                                                                              |
| ------- | --------------------------------------------------------------------------------- |
| `--dir` | 保存会话的项目文件夹（缺席时创建；`init` 保留它）。默认：当前文件夹，当它是项目时 |

### `measure`

测量视频文件并打印 JSON。每个测量都是一个子命令；跑
`npx hyperframes measure <subcommand> --help` 为其标志。

```bash
npx hyperframes measure probe ref.mp4
npx hyperframes measure cuts ref.mp4
npx hyperframes measure frames ref.mp4 --events
npx hyperframes measure face ref.mp4 --start 1 --end 2.5
```

| 子命令    | 报告内容                                                   |
| --------- | ---------------------------------------------------------- |
| `probe`   | 显示大小、帧速率、持续时间、声音以及重建前需要修复的内容   |
| `cuts`    | 帧与帧之间的差异以及它们之间的镜头的硬剪辑                 |
| `events`  | 剪切、闪烁、出现、消失、保持； `--map` 添加声音的点击      |
| `frames`  | 框架作为图片：选定的时刻、概述表、范围或围绕事件的条带     |
| `extract` | 静态图像或从视频中剪切的剪辑，裁剪到某个区域，作为项目媒体 |
| `curve`   | 一个元素的每一步：开始、持续时间、超调和最接近的 GSAP 缓和 |
| `energy`  | 两个剪辑移动了多少，以及是否在同一时刻                     |
| `look`    | 单独或与另一个视频对比时的亮度、对比度、饱和度和温暖度     |
| `face`    | 脸部的大小和在窗户上的位置                                 |
| `hands`   | 伸展的每一帧中手掌、食指指尖或捏的位置                     |
| `sync`    | 嘴巴动作和声音之间的滞后                                   |

在 `cuts` 中，在至少一个其他镜头（广角镜头、特写镜头）之后返回到早期摄像机设置的镜头
切入它，再次宽镜头）携带 `continues`：恢复镜头的 `shots` 中的索引，因此一次拍摄可以
两者都喂。没有任何恢复的镜头没有`continues`。

### `diff`

根据原始数据对渲染或未渲染的项目文件夹进行评分
逐帧视频：SSIM、最糟糕的时刻、错过的和额外的剪辑、持续时间
以及声音的偏移。当分数低于条形时，它会以非零值退出。

```bash
npx hyperframes diff original.mp4 renders/final.mp4
npx hyperframes diff original.mp4 . --at 0.5,2.4,3.1
npx hyperframes diff original.mp4 renders/final.mp4 --segments segments.md --sbs
```

| 标志                                      | 说明                                                         |
| ----------------------------------------- | ------------------------------------------------------------ |
| `--at`                                    | 仅比较这些秒                                                 |
| `--range`                                 | 比较 `start,end` 秒范围内的每一帧                            |
| `--offset`                                | 将原始画面在 t 与你在 t + offset 秒的画面比较                |
| `--segments`                              | 对文件中每个 `## S01 · a–b s` 分段给出判定                   |
| `--drawn`                                 | 单独对一个绘制元素的框 `x,y,w,h[,a-b]` 评分（可重复）        |
| `--hide`                                  | 对项目的层（CSS 选择器）按其新增内容评分                     |
| `--min-mean` / `--min-p05` / `--min-cell` | 要通过的 SSIM 阈值                                           |
| `--sbs`                                   | 同时写出原片与你成片并排的视频                               |
| `--out`                                   | 工作表与日志的输出文件夹（默认 `.hyperframes/diff/<yours>`） |
| `--json`                                  | 打印一份 JSON 结果                                           |

`--offset` 需要几秒钟，当你的运行时间领先于原始值时，为负数。每个
然后从您的位置读取每帧得分、剪切和缺失内容跨度
t + offset，并且在这些时间捕获项目文件夹。比较保持
到两侧都有框架的拉伸： `window` 报告它并 `warnings`
当框架被遗漏时说。 `frames.tsv`将原始时间保留在`t`中；
你的时间是 t + offset 。声音保持其自己的偏移测量，
持续时间被报告为未测量，并且 JSON 结果回显 `offset`。安
修复后会拒绝不留下重叠的偏移。

`--hide ".cap"` 再次捕获项目文件夹，并隐藏该层。
两次捕获的不同之处在于图层的足迹，以及每个时刻的覆盖范围
分数 `benefit = 1 − MAE(original, with) / MAE(original, without)`: 1 匹配
原来，0 并不比忽略该层好，低于 0 更糟。每个
时刻也适合图层的原始副本所在的位置以及它的大小
(±40 px, 80–120%) 并将其作为指令说出来，例如“向下移动 10 px，使其
缩小 15%`。好处与背景的匹配程度有关，所以比较一下
一次运行中的时刻。保留图层的地方已经与原始图层匹配
（带有原件自己的字幕的片段），该时刻不计分。的
结果的 `layer` 报告时刻；它不会改变`pass`。

## 在终端编辑

### `timeline`

打印项目的轨道和剪辑，或编辑一个剪辑。

```bash
npx hyperframes timeline [dir]
npx hyperframes timeline --json
```

```text
timeline 10s

graphics (3)
  |████████████████████████████████████████| #title title 0-10s
  |████████████                            | #intro intro 0-3s
  |                    ████████████        | #outro outro 5-8s
```

| 标志     | 说明                                             |
| -------- | ------------------------------------------------ |
| `[dir]`  | 项目目录（默认：当前）                           |
| `--json` | 每个曲目和剪辑及其开始时间、持续时间、文件和曲目 |

编辑命令采用剪辑引用，例如 `#outro`，并将更改写入
保存剪辑的文件：

```bash
npx hyperframes timeline move '#outro' +1 --plan   # show the result and diff, write nothing
npx hyperframes timeline move '#outro' after:#intro
npx hyperframes timeline trim '#intro' --duration 2
npx hyperframes timeline split '#outro' 6.5
npx hyperframes timeline set '#music' volume=0.5
npx hyperframes timeline duplicate '#intro' --at 3
npx hyperframes timeline delete '#outro' --json
npx hyperframes timeline delete '#outro' --start 6 --end 7   # cut one second out
```

| 命令                        | 它有什么作用                                                                                                                |
| --------------------------- | --------------------------------------------------------------------------------------------------------------------------- | ------------------ |
| `move <ref> <time>`         | 从 `<time>` 开始剪辑，保持其长度                                                                                            |
| `trim <ref>`                | 更改剪辑的 `--start`、`--end` 或 `--duration`（至少一个）                                                                   |
| `split <ref> <time>`        | 在 `<time>`                                                                                                                 | 将剪辑切成两半     |
| `delete <ref>`              | 删除剪辑，或仅删除其 `--start` 到 `--end` 范围，保留                                                                        | 之前和之后的部分。 |
| `set <ref> <field>=<value>` | 设置`volume`、`rate`（播放速率）或`track`（整数）                                                                           |
| `duplicate <ref>`           | 将剪辑复制到 `--at <time>`（默认：剪辑后面）                                                                                |
| `apply <file>`              | 应用 JSON 编辑数组，例如 `[{"verb": "move", "ref": "#intro", "time": "+1"}]`，全部或全部不应用。传递 `-` 从标准输入读取它。 |
| `undo <receipt>`            | 从其收据（JSON 或其文件）恢复编辑更改的文件                                                                                 |
| `ids`                       | 在时间线的剪辑上标记稳定的 ID                                                                                               |

`duplicate` 将同一轨道上插入时间或插入时间之后的剪辑移动
复制剪辑的长度。视频和音频剪辑可以使用其源长度
不带 `data-duration`，包括因插入而移动的剪辑。
对于带有 `data-end` 的剪辑，副本和任何移位的剪辑的长度保持不变
随着他们的开始而移动他们的结束。

时间为秒 (`4.5`)，距剪辑开头的偏移量 (`+1`、`-0.5`)，
帧 (`30f`)、`end` 或另一个剪辑上的锚点：`after:#intro`，
`before:#intro`、`start-of:#intro` 或 `end-of:#intro`。编辑命令不包含的标志
在写入任何内容之前，将拒绝使用。

| 标志          | 适用于                                                         | 说明                                                                                                    |
| ------------- | -------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------- |
| `--plan`      | `move`、`trim`、`split`、`delete`、`set`、`duplicate`、`apply` | 打印结果和差异，无需写入。 `apply --plan` 仅打印计数 (`planned 1 file`)；添加 `--json` 作为结果和差异。 |
| `--overwrite` | `move`, `trim`                                                 | 允许剪辑与其轨道上的相邻剪辑重叠                                                                        |
| `--snap`      | `move`、`trim`、`split`、`delete`、`duplicate`                 | 整帧时间。项目需要 `data-fps`。                                                                         |
| `--at`        | `duplicate`                                                    | 副本从哪里开始                                                                                          |
| `--dir`       | 所有编辑命令                                                   | 项目目录（默认：当前）                                                                                  |
| `--json`      | 所有编辑命令                                                   | 机器可读的结果，带有收据 `undo` 需要                                                                    |

被拒绝的编辑，例如与邻居重叠的移动，不会写入任何内容，
退出 2 并说明如何修复它。

### `history`

列出、撤消和恢复项目记录的更改。每次更改都是一个条目
是谁制作的、标签以及它所接触的文件。

````bash
npx hyperframes history                              # newest 20 entries
npx hyperframes history --since mine --who claude    # what changed since your last entry
npx hyperframes history begin --who claude --label "Bigger title"
npx hyperframes history end
npx hyperframes history undo --who claude            # undo your newest turn
```| 标志 | 说明 |
| - | - |
| `--dir` |项目目录（默认：当前）|
| `--json` |机器可读的结果 |
| `--since` |仅条目 ID、时间或 `mine` | 之后的条目
| `--who` |你的名字，`--since mine` |
| `--limit` |显示的最新条目（默认 20）|

|命令|它有什么作用 |
| - | - |
| `show <ref> [--diff]` |一个条目的文件，之前和之后。 `--diff` 打印文本差异（需要 `git`）。 |
| `undo [ref]` |撤消一个条目，或者使用 `--who <name>` 且没有引用，从该名称的最后一个回合起仍然有效的任何内容（如果从未使用过 `begin`，则为最新条目）。如果该回合中的任何内容仍然有效，则它会拒绝而不是撤消较旧的回合。 |
| `restore <ref> [--who]` |使文件保持在条目、时间或 `start` | 之后的原样。
| `peek <ref> [path]` |列出某个条目、某个时间或 `start` 处的文件，而不进行任何更改；带有路径，打印该文件 |
| `pin <ref> [--off]` |当旧历史被修剪时，保留一个条目及其需要的内容。 `--off` 取消固定它。 |
| `begin --who --label` |开始一轮：您的写入直到 `end` 成为您名下的一个条目。另一个特工的开放回合首先结束，或者使用 `--exclusive` 命令拒绝。 |
| `end` |结束回合并打印其条目。 `--who <name>` 拒绝，除非开放回合是该名字的；当没有回合开放时，`--if-open` 成功。 |

每个命令还采用 `--dir` 和 `--json`。 ref 是一个条目 id 或一个唯一的
一的前缀；时间是本地日期或日期时间，例如 `2026-09-24T14:30`。

如果没有运行预览，`history` 会将其数据保留在 `~/.cache/hyperframes/history` 下，或
`HYPERFRAMES_HISTORY_ROOT` 设置后，可以使代理运行或测试与您自己的运行或测试分开
历史。该路径被解析为绝对路径，项目中的每个代理都必须共享它：
锁存在于那里，而转向标记存在于项目中。正在运行的预览服务器记录到
它自己的位置。

`history`、`render`、`check` 和 `snapshot` 通过探测本地端口查找预览服务器
3002-3101 和 5190。设置 `HYPERFRAMES_NO_PREVIEW_DISCOVERY=1` 跳过探测，例如
出站连接被隔离并报告每个被拒绝的探测：然后历史记录始终打开
直接，就像没有运行预览时一样。 `--selection` 和 `--context` 仍在寻找预览。

当条目中的文件此后发生更改时， `undo` 不写入任何内容，退出 2 并
列出较新的条目。使用 `--just-this` 再次运行它以仅恢复该内容
条目的文件覆盖较新的编辑，或 `--back-to-before` 返回之前
它，也撤消较新的条目。

`undo` 和 `restore` 仅放回 Studio 本身可能写入的文件。套餐
和锁定文件、工具和代理配置、节点工具可能运行的脚本，
隐藏或私人文件保留其当前内容。改变你的那些
编辑。Studio 从不编写 TypeScript、JSX 或 CommonJS 文件（`.ts`、`.tsx`、`.mts`、
`.cts`、`.jsx`、`.cjs`）。它写入 `.js` 和 `.mjs` 文件，以及没有
扩展名，仅当其文件夹或其上方的任何文件夹中没有 `package.json` 时
不仅仅是运行 `hyperframes` CLI。在这样的`package.json`下它也
拒绝名称加上模块扩展名的文件旁边的文件，例如
`db.utils` 位于 `db.utils.js` 旁边，因为 Node 首先加载确切的名称。
文件夹不受影响。 `hyperframes init` 的项目保持其组成
脚本可编辑。一旦 `package.json` 添加自己的脚本、入口点或
依赖项，在编辑器中编辑该项目的脚本。

### `auto`

根据谈话内容选择效果和字幕
并显示。每个效果都作为现场合成写入 `index.html`
剪辑；没有任何内容被渲染。当您需要文件时进行渲染。

```bash
npx hyperframes auto run clip.mp4 --library .hyperframes/effects --json
npx hyperframes auto run clip.mp4 --library .hyperframes/effects --style cobalt --note "keep it calm"
````

剪辑的检查方式与 `check` 和 `snapshot` 检查视频的方式相同：常规文件
在项目内部，而不是私人项目，读取为媒体。自动拒绝任何
解码或发送任何内容之前的其他剪辑。

`--library` 是一个效果文件夹（每个效果都有 `effect.json`、`SKILL.md` 和
`template/`)，对于 `looks/`、`styles/`，对于 `--style <id>`，预设为
`presets/<id>/`。 `run` 读取机器上的剪辑（文字、剧照、
头部、镜头和手（仅在选择的效果跟随它们的情况下），询问
HeyGen 的 Auto 服务可以选择并适应效果，并发送秒数
需要你切到HeyGen。每个效果的布局都会在无头页面中检查
并放在可以的地方的代码中。然后将每个效果安装在一个简短的
循环，最多四轮或一分钟：模型编辑其页面，查看框架
电影的代码以及其中测量的代码，并说明何时完成或需要
效果关闭，秒数已满。代码中的最后一步保留了文字
进入他们的盒子和框架并取出仍然有问题的东西。 `--no-look`
跳过循环并再次询问适合布局检查发现的内容。与其他系统一样，它使用您的 HeyGen 登录信息
云命令，并在您的计划上花费积分。

使用 `--json`，`run` 每行打印一个事件：

| 活动                                                                                                                                                   | 当                                                                                 |
| ------------------------------------------------------------------------------------------------------------------------------------------------------ | ---------------------------------------------------------------------------------- | --------- |
| `{"type":"step","step":"read" \| "plan" \| "place" \| "cutouts" \| "layout" \| "look","message":"…"}`                                                  | 一个阶段开始了                                                                     |
| `{"type":"layers","captions":N,"effects":[{"id","effect","start","end","live"}]}`                                                                      | `index.html` 已更改                                                                |
| `{"type":"done","captions":N,"effects":[…],"left_out":[{"id","effect","start","end","reason"}],"run_id":"…","library_version":"…","library_serial":N}` | 所有的切口都回来了，跑步结束了；库的版本和序列号来自其根部的 `manifest.json`，没有 | 则为 null |
| `{"type":"error","code":"insufficient_credits" \| "refused" \| …,"message":"…"}`                                                                       | 跑步停止了                                                                         |
| `{"type":"beat","seconds":N}`                                                                                                                          | 运行期间每 10 秒                                                                   |

相同的步骤运行，每次离线，其输入和输出文件在一个工作中
文件夹，用于使模型调用自身的服务器。工作文件夹是
项目内部； Auto 在每个系统上都会拒绝它之外的一个。一步跑自
不包含工作文件夹的文件夹需要 `--project <dir>`：|步骤|阅读 |写 |
| - | - | - |
| `auto read <clip> --library <dir> [--style <id>] [--note <text>] --out .hyperframes/auto/` |项目| `plan-ask.json` |
| `auto parts --plan .hyperframes/auto/plan.json --work .hyperframes/auto/ [--project <dir>] [--library <dir>]` |计划答案| `fit-ask-<k>.json` 或 `refused` 以及原因 |
| `auto place --fit .hyperframes/auto/fit-<k>.json --work .hyperframes/auto/ [--last] [--project <dir>] [--library <dir>]` |一个合适的答案| `index.html` 中的效果； `cutouts: [{id, source}]` |
| `auto cutout --id <id> --file <webm> --work .hyperframes/auto/ [--project <dir>] [--library <dir>]` | `source` | 的剪裁`index.html` | 中的效果
| `auto layout --work .hyperframes/auto/ [--no-look] [--project <dir>] [--library <dir>]` |项目|布局放在代码中；与 `--no-look`、`layout-ask-<id>.json` 一起放置，与 `place --again <id>` 放置，然后 `layout --recheck` |
| `auto look --work .hyperframes/auto/ [--project <dir>] [--library <dir>]` |项目| `look-ask.json`：每个安装效果都会调用一次外观，也`look-ask-<id>.json`；答案在 `look.json` 中为 `{"<id>": answer}` |
| `auto faults --work .hyperframes/auto/ [--project <dir>] [--library <dir>]` | `look.json` |外观进行了编辑，再次检查，仍然有问题的地方被去掉； `looked.json` |
| `auto finish --work .hyperframes/auto/ [--project <dir>] [--library <dir>]` | `look.json`，如果 `faults` 未运行 | `done` 事件 |

每一步都会打印一个 JSON 对象：`{"ok":true,…}`，或者
`{"ok":false,"refused":"…"}` 当模型的答案在某种程度上是错误的
应该说出问题。 `--last` 接受一个会被拒绝的答案，当
它来自最后一个模型。

`read` 之后的一步从 `--project` 获取项目和库，并
`--library` 给出时。如果没有 `--project`，它将使用项目 `read`
仅当工作文件夹是该项目的`.hyperframes/auto`时才记录。
如果没有`--library`，则仅当它是真实文件夹时才使用录制的库
项目内部。否则，该步骤将停止并请求标志，因为
别人项目附带的工作文件夹可以命名任何文件夹。

相同的步骤也作为一个捆绑文件 `auto-steps.mjs` 提供，运行为
`node auto-steps.mjs <step> [flags]`。它启动一个 HyperFrames CLI
快照、文字记录和剪纸。 `HF_AUTO_CLI` 将该 CLI 命名为
绝对路径（`.js` 文件在同一节点下运行）或作为程序名称。
如果没有它，捆绑包将使用 `hyperframes`。程序名称仅在以下位置查找
项目外部的绝对 `PATH` 文件夹。 CLI 必须位于
项目和工作文件夹，并且 `.cmd` 或 `.bat` 文件被拒绝。当没有 CLI 时
如果符合条件，该步骤会以一条消息结束，而不是仅通过名称开始。

## 渲染为文件

### `render`

将合成渲染为 MP4、WebM、MOV、GIF 或 RGBA PNG 序列。

```bash
# Fast iteration
npx hyperframes render --output output.mp4

# Deterministic output
npx hyperframes render --docker --output output.mp4

# Transparent, for overlays and lower thirds
npx hyperframes render --format webm --output overlay.webm

# HLS VOD stream (output is a directory of playlists and .ts segments)
npx hyperframes render --format hls --output stream

npx hyperframes render --output output.mp4 --fps 60 --quality high
npx hyperframes render --gpu --output gpu.mp4
```

最常出现的标志：

| 标志                | 默认值                                            | 说明                                                                                                                                                                                                                                                             |
| ------------------- | ------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `--output, -o`      | `renders/<project>_<YYYY-MM-DD>_<HH-MM-SS>.<ext>` | 输出文件路径                                                                                                                                                                                                                                                     |
| `--composition, -c` | `index.html`                                      | 渲染不同的合成文件。使用 `<template>` 包装器的子组合必须通过 `data-composition-src` 从 `index.html` 引用。                                                                                                                                                       |
| `--format`          | `mp4`                                             | `mp4`、`webm`、`mov`、`gif`、`png-sequence` 或 `hls`。 WebM和MOV带来透明度； `png-sequence` 将 RGBA 帧写入目录； `hls`写入VOD播放列表目录。                                                                                                                      |
| `--fps, -f`         | 根 `data-fps`，否则 30                            | 1–240，或 ffmpeg 有理数，如 `30000/1001` 为 29.97                                                                                                                                                                                                                |
| `--quality, -q`     | `looks`                                           | `draft`、`looks`（CRF 16，默认）、`delivery`（= `high`）、`standard` 或 `high`。 MOV 始终使用固定的 alpha 保留 ProRes 4444 配置文件。                                                                                                                            |
| `--resolution`      | 构图的大小                                        | 通过Chrome的`deviceScaleFactor`渲染为预设，包括`landscape-1440p`、`portrait-1440p`、`square-1440p`（别名`1440p`、`qhd`）。长宽比必须匹配；任何比例都可以，因此 720p、1080p 和 4K 都会渲染为 1440p。不适用于`--hdr`。请参阅[4K 渲染](../guides/4k-rendering.md)。 |
| `--docker`          | 关闭                                              | 在 Docker 内渲染 [deterministic output](../concepts/determinism.md)                                                                                                                                                                                              |
| `--variables`       | —                                                 | JSON 对象合并到组合的 `data-composition-variables` 默认值                                                                                                                                                                                                        |
| `--variables-file`  | —                                                 | 相反，从 JSON 文件读取这些覆盖                                                                                                                                                                                                                                   |
| `--batch`           | —                                                 | 从 JSON 数组或 `{ "rows": [...] }` 对象为每个变量行渲染一个输出                                                                                                                                                                                                  |
| `--json`            | 关闭                                              | 使用 `--batch`，打印一个最终 JSON 结果文档而不是进度                                                                                                                                                                                                             |

| 质量和文件大小：        | 标志              | 默认值                                                                                                                                                                                                                                                       | 说明 |
| ----------------------- | ----------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ---- |
| `--crf`                 | 来自 `--quality`  | 覆盖 MP4/WebM 编码器 CRF，0–51。越低，质量越好。不适用于 `--video-bitrate`； MOV 被拒绝。                                                                                                                                                                    |
| `--video-bitrate`       | 来自 `--quality`  | 目标 MP4/WebM 比特率，例如`10M` 或 `5000k`。不适用于 `--crf`； MOV 被拒绝。                                                                                                                                                                                  |
| `--keyframe-interval`   | 编码器默认        | 仅限 MP4。至少每 N 秒一个关键帧，例如`2`，因此玩家可以以该间距寻找或切换演绎。                                                                                                                                                                               |
| `--start`, `--end`      | 整部电影          | 仅以任何格式渲染它们之间的秒数，作为从 0 开始的带有该部分音频的剪辑。                                                                                                                                                                                        |
| `--max-bitrate`         | 不封顶            | 仅限 MP4。峰值视频比特率上限，例如`8M`，与 `--crf` 或 `--quality` 目标并排放置，而不是替换它。                                                                                                                                                               |
| `--buffer-size`         | 2×`--max-bitrate` | 仅限 MP4。测量盖子的缓冲液，例如`16M`。需要`--max-bitrate`。                                                                                                                                                                                                 |
| `--vp9-cpu-used`        | 编码器默认        | libvpx-vp9 WebM 的速度/质量权衡，-8 到 8。环境：`PRODUCER_VP9_CPU_USED`。                                                                                                                                                                                    |
| `--chroma-subsampling`  | `420`             | MP4 色度：`420` 或 `444`。 `444` 为薄彩色文本和 UI 保留全分辨率颜色（yuv444p，无损 PNG 捕获，速度较慢）。仅带软件编码器的 SDR MP4；拒绝使用 `--gpu`、`--hdr` 和其他格式。许多玩家无法解码 4:4:4。请参阅[4:4:4 masters](../guides/rendering.md#444-masters)。 |
| `--gif-loop`            | `0`               | GIF 循环计数，`0` 永远。范围 0–65535，仅限 `--format gif`。                                                                                                                                                                                                  |
| `--hls-segment-seconds` | `4`               | HLS 目标段长度（以整秒为单位），1–60。仅`--format hls`。还修复了编码器 GOP，以便每个片段都从关键帧开始。                                                                                                                                                     |
| `--video-frame-format`  | `auto`            | 如何提取源视频帧：`auto`、`jpg`、`png`。使用 `png` 进行 UI 录制、屏幕截图和其他颜色敏感的素材。                                                                                                                                                              |
| `--hdr`                 | 关闭              | 即使没有 HDR 源，也强制使用 HDR。仅限 MP4。请参阅[HDR rendering](../guides/hdr.md)。                                                                                                                                                                         |
| `--sdr`                 | 关闭              | 即使检测到 HDR 源也强制执行 SDR                                                                                                                                                                                                                              |
| `--page-motion-blur`    | 创作设定          | 通过 `off` 禁用页面运动模糊，而无需编辑合成。适用于本地、批处理和 Docker 渲染。省略保留创作行为。                                                                                                                                                            |

| 它如何使用机器，以及何时放弃：                           | 标志                                       | 默认值                                                                                                                                                                                                                                                                                                                        | 说明 |
| -------------------------------------------------------- | ------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---- |
| `--workers, -w`                                          | 汽车                                       | 1-24 名工人。每个都是一个单独的 Chrome，大约 256 MB。自动权衡核心、内存、帧数和成本。 N是上限：一个渲染drawElement可以捕获仍然使用一个worker。                                                                                                                                                                                |
| `--low-memory-mode` / `--no-low-memory-mode`             | 自动在 8 GB RAM 或更少                     | 安全配置文件：一名工人，屏幕截图，无需工人校准。请参阅下面的注释。                                                                                                                                                                                                                                                            |
| `--gpu`                                                  | 关闭                                       | 硬件 FFmpeg 编码（NVENC、VideoToolbox、AMF、VAAPI、QSV）                                                                                                                                                                                                                                                                      |
| `--browser-gpu` / `--no-browser-gpu`                     | 本地自动，在 Docker 中关闭                 | 用于 Chrome 和 WebGL 捕获或软件渲染的主机 GPU。自动探测 WebGL 一次并回退。当校准发现 GPU 速度较慢时，如果速度较快，自动还会对软件捕获和软件渲染进行计时。 `render` 每台机器、GPU 驱动程序和 HyperFrames 版本（即使使用 `--workers`）测量一次，将答案保留在 `HYPERFRAMES_CONFIG_DIR` 下的 `gpu-choice.json` 中，并重复使用它。 |
| `--page-side-compositing` / `--no-page-side-compositing` | 上                                         | 用于 mp4、hls 和 gif 格式的 SDR 着色器转换的页面端 WebGL，速度提高约 6 倍。 webm和mov使用分层路径； gif 始终使用页面端 WebGL，即使使用 `--no-page-side-compositing`。                                                                                                                                                         |
| `--experimental-fast-capture`                            | 可以参与哪些领域                           | Chrome 的绘制元素捕获速度快 2 倍；自行退回到屏幕截图。环境：`PRODUCER_EXPERIMENTAL_FAST_CAPTURE`。                                                                                                                                                                                                                            |
| `--frames-cache-dir`                                     | `<tmpdir>/hyperframes-extract-cache-<uid>` | 提取的源帧缓存在哪里。 `off`、`none`、`false` 或 `0` 禁用它。 `doctor` 报告实时值。                                                                                                                                                                                                                                           |
| `--max-concurrent-renders`                               | `2`                                        | Producer 服务器上的并发作业，1–10                                                                                                                                                                                                                                                                                             |
| `--best-effort` / `--no-best-effort`                     | 上                                         | 以捕获就绪警告结束，或者在介质丢失或未准备好时失败                                                                                                                                                                                                                                                                            |
| `--wait` / `--no-wait`                                   | 上                                         | 每个用户帐户一次进行一个本地渲染：等待另一个运行，或者立即失败。 Env: `HYPERFRAMES_RENDER_LOCK=off` 并排渲染。                                                                                                                                                                                                                |
| `--strict` / `--strict-all`                              | 关闭                                       | 因 lint 错误或错误和警告而失败                                                                                                                                                                                                                                                                                                |
| `--strict-variables`                                     | 关闭                                       | 对未声明或输入错误的变量键失败而不是发出警告                                                                                                                                                                                                                                                                                  |
| `--include-outside-files`                                | 关闭                                       | 还运行项目从其文件夹外部引用的 `.js` 和 `.mjs` 脚本。请参阅下面的注释。                                                                                                                                                                                                                                                       |
| `--refuse-outside-files`                                 | 关闭                                       | 忽略项目从其文件夹外部引用的每个文件。请参阅下面的注释。                                                                                                                                                                                                                                                                      |
| `--batch-concurrency` / `--batch-fail-fast`              | `1` / 关                                   | 一次批量处理行，以及第一个失败是否会停止其余行                                                                                                                                                                                                                                                                                |
| `--debug`                                                | 关闭                                       | 在 Producer `.debug` 目录下保留中间体并写入诊断信息                                                                                                                                                                                                                                                                           |
| `--quiet`                                                | 关闭                                       | 产量减少                                                                                                                                                                                                                                                                                                                      |
| `--skill`                                                | —                                          | 在使用遥测中记录启动此渲染的创作工作流程                                                                                                                                                                                                                                                                                      |

源视频在处理器上解码，macOS 除外，其中 VideoToolbox
当 FFmpeg 有它时对其进行解码。在具有 NVIDIA GPU 的 Linux 上，
`PRODUCER_LINUX_NVDEC=true` 使用 CUDA 解码没有 alpha 的 SDR 源（`-hwaccel
cuda`），当 FFmpeg 列出它时。 CUDA 解码失败的源将在以下位置再次解码
处理器。本地渲染引入项目所需的图像、视频、音频、字体和 CSS
来自其文件夹外部的引用。它省略了来自外部的脚本
文件夹，警告每个人的名字，因为脚本在渲染器中运行
浏览器，可以读取和发送渲染可以到达的任何内容。移动一个脚本给你
信任该项目，或传递 `--include-outside-files` 在其所在位置运行它。
需要遗漏脚本的合成会因脚本加载错误而停​​止。

收到的文件记录列出了来自某人的文件夹中的文件
否则。当项目中或其上方的文件夹中的记录列出除
媒体、字体和图像，渲染会忽略外部的每个文件
项目文件夹并警告每个人的名字。当您删除列出的文件时
Studio 不是媒体、字体或图像的第一个字节，它的线条保持不变，
您重命名为媒体名称的文件的旧行也是如此。不管是什么
后来写在它的地方仍然算作已收到，并且警告说
文件不见了。要清除它，请从接收到的文件记录中取出该行
列出它，它是项目的 `.hyperframes/received-files.json` 或一个
项目上方或内部的文件夹。
`--docker` 渲染在您的计算机上进行此检查，其中项目上方的文件夹可见，并通过
`--refuse-outside-files` 进入容器，因此它会遗漏相同的文件
本地渲染会。

并行开始的渲染会导致 CPU 和 GPU 资源匮乏，直到帧停止
登陆，因此来自同一用户帐户的第二个本地或 `--docker` 渲染等待
对于第一个，并说明它正在等待哪个渲染（pid 和项目）。的
slot 是该帐户的 HyperFrames 缓存文件夹中的锁定文件，因此渲染为
不同的用户帐户不会排在彼此后面；设置
`HYPERFRAMES_RENDER_LOCK_DIR` 到每个帐户的同一文件夹中给他们
一个插槽。该文件夹仅保存锁定记录：第一个渲染创建它
每个帐户均可写，但具有粘性，因此任何帐户都无法删除或替换
别人的记录。命名另一个帐户的实时进程的记录
算作正在运行的渲染，因此组中的帐户可以通过
命名一个永无止境的过程； `HYPERFRAMES_RENDER_LOCK=off` 渲染时没有
插槽。不要在帐户之间共享 `HYPERFRAMES_CACHE_DIR`：它持有
每个帐户运行的浏览器、软件包和帮助程序。超帧从不
运行另一个帐户可以写入的缓存：它安装自己的副本，
在 `~/.cache/hyperframes` 下，当另一个帐户可以写入缓存文件夹时
本身（包括 `/tmp` 等共享文件夹），并因错误而停止
而不是安装到另一个帐户拥有的文件夹中。相同的规则涵盖了它的内容
来自缓存的信任：缓存的注册表清单、设备上的搜索模型和目录
矢量、拉取模板的文件列表、云渲染资源链接和准备好的 GIF 视频是
只能读取和写入文件夹，其他帐户无法更改，因此共享缓存文件夹是
被忽略为每用户一个。当不存在私人文件夹时，设备上的搜索会显示哪个文件夹
另一个帐户可以更改并保持关闭状态。进程死亡的渲染会自行释放其插槽。 `--workers` 是
不受影响：它设置运行的一个渲染内的并行性。

低内存检测读取**主机** RAM，而不是 cgroup 或容器限制，因此
容器化调用者 - 包括 `--docker` - 应该设置
`PRODUCER_LOW_MEMORY_MODE` 明确。`--docker` 在 Docker 的默认网络上运行渲染容器，可以
到达您的机器、本地网络和互联网。它不限制
除非您要求，否则呈现的页面会加载什么。当你设置
shell 中的 `PRODUCER_RESTRICT_PAGE_NETWORK` 或 `PRODUCER_NON_PUBLIC_CIDRS`
运行 `hyperframes render --docker`，CLI 将它们传递到容器中，
因此那里的渲染拒绝与本地渲染相同的地址。参见
[the producer docs](./producer.md) 限制允许的内容。

Chrome 渲染器在 macOS、Windows 和 Linux 上保留其沙箱一段时间
容器外部的非 root 用户。它在 Docker 中无需 root 即可运行，
Podman 或 Kubernetes，在 AWS Lambda 和 Cloud Run 上以及 Linux 限制的地方
非特权用户命名空间（Ubuntu 23.10 及更高版本）。如果是沙盒 Linux
启动仍然失败，渲染打印警告并继续，但不执行
沙箱。将 `HYPERFRAMES_CHROME_SANDBOX=0` 设置为始终在没有它的情况下运行，或将 `1` 设置为
需要它：使用 `1`，Chrome 拒绝启动失败而不是回退。

Chrome 仅以它使用的环境变量启动：系统路径、
主目录和临时目录、区域设置和时区、显示和会话总线、字体、
`LD_LIBRARY_PATH`、GPU 驱动程序设置（Mesa、Vulkan、NVIDIA）、代理和 CA
捆绑包以及 Windows 和 macOS 系统变量。其他变量，例如
云凭证和 API 密钥，请继续使用 CLI。如果您的 Chrome 需要
未传递的变量，列出其名称
`HYPERFRAMES_CHROME_ENV_PASSTHROUGH`，以逗号分隔，例如
`HYPERFRAMES_CHROME_ENV_PASSTHROUGH=KRB5CCNAME,RADV_PERFTEST`。

#### 当渲染超时时

三个单独的预算可能会过期，错误消息会告诉您哪个。全部
三个具有需要**毫秒**的环境回退，即使标志
没有。

- **页面从未加载。** `--browser-timeout` 是 Puppeteer 导航
  条目 HTML 的预算，标志需要**秒**（默认 60，范围
  0.001–86400）。当作品包含许多视频、字体或资源时，请提高它
  请求无法及时到达`domcontentloaded`。环境：
  `PRODUCER_PAGE_NAVIGATION_TIMEOUT_MS`。
- **玩家从未准备好。** 导航后，`window.__hf` 准备就绪
  有自己的预算：`--player-ready-timeout`，以毫秒为单位，默认45000。环境：
  `PRODUCER_PLAYER_READY_TIMEOUT_MS`。
- **单个 CDP 调用挂起。** `--protocol-timeout` 是每次调用预算
  查找、绘制和屏幕截图往返，以毫秒为单位，默认 300000。这是
  落后于`Runtime.callFunctionOn timed out`和`Target closed`。将其升起
  具有 8 GB RAM 或更少且资产较多的主机。默认
  根据输出像素区域自动缩放，上限为 30 分钟；明确的价值
  成为地板并禁用其下方的缩放。环境：
  `PRODUCER_PUPPETEER_PROTOCOL_TIMEOUT_MS`。

#### 长渲染和捕获路径

捕获的帧要么在到达时流入 FFmpeg，要么首先登陆到磁盘上
作为原始 RGBA，其成本为 `frames × width × height × 4` 字节 — 每个大约 25 GB
分钟，1080p30。流式传输是单工作 mp4/mov 渲染的默认设置
**在任何持续时间**：旧的四分钟上限保护着 FFmpeg 超时，
现在是每帧而不是整体渲染，因此它不再适用。多工作器 mp4/mov 也会在 Linux 上运行 BeginFrame 的地方渲染流：
捆绑的 `chrome-headless-shell`，DPR 1，没有强制截图。在其他地方，
包含启用 BeginFrame 的 Windows，多工作人员捕获仍会写入
帧到磁盘，除非您选择使用 `HF_CAPTURE_PARALLEL_STREAM=true`。那
路径现在重试停滞的工作池或新的中流编码器退出
屏幕截图会话，将交错渲染丢弃给一名工作人员，而不是
渲染失败；它保持选择加入状态，直到其错误率与磁盘匹配
路径的.

在 Windows 上，`PRODUCER_WINDOWS_BEGINFRAME=true` 要求使用 BeginFrame 捕获
捆绑 `chrome-headless-shell`，如在 Linux 上。在测量时选择加入
更多 GPU 和驱动程序。当浏览器启动和关闭时，渲染会检查 BeginFrame
如果浏览器拒绝启动或检查，则返回屏幕截图
失败，渲染摘要命名所使用的路径。超采样渲染和
无论哪种方式，都可以通过屏幕截图捕获子帧运动模糊。分布式渲染
plan 记录了设置，因此每个工人都以相同的方式进行捕获。

当输出为 `png-sequence` 或 `gif` 时，渲染仍然落在磁盘路径上，
当 HDR 或着色器过渡分层正在进行时，以及当流式传输时
关闭。如果渲染在预检时失败，需要数十 GB 的临时空间
帧存储，消息命名应用的条件以及采取该条件的条件
从磁盘渲染。 `--workers 1` 仅适用于多工作人员渲染
工人会流动；它速度较慢，因此它是该渲染的修复，而不是默认值。
对于 `png-sequence` 或 `gif` 输出，或在流关闭的情况下，一名工作人员
也存储帧：释放磁盘、渲染为 mp4 或撤消切换。

| 环境变量                                         | 默认                       | 效果                                                                                                  |
| ------------------------------------------------ | -------------------------- | ----------------------------------------------------------------------------------------------------- |
| `PRODUCER_ENABLE_STREAMING_ENCODE`               | `true`                     | `false` 将每个渲染发送到磁盘路径                                                                      |
| `HF_CAPTURE_PARALLEL_STREAM`                     | 适用于 Linux 的 BeginFrame | `true` 还流式传输其他多工作人员捕获； `false` 完全禁用路由器                                          |
| `PRODUCER_STREAMING_ENCODE_DURATION_CAP_ENABLED` | `false`                    | `true` 将持续时间上限恢复到以下                                                                       |
| `PRODUCER_WINDOWS_BEGINFRAME`                    | `false`                    | `true` 要求在 Windows 上进行 BeginFrame 捕获，并以屏幕截图捕获作为后备                                |
| `PRODUCER_STREAMING_ENCODE_MAX_DURATION_SECONDS` | `240`                      | 上限值；惰性，除非 `PRODUCER_STREAMING_ENCODE_DURATION_CAP_ENABLED` 为 `true`，包括 `0`（“从不”）设置 |

#### 分段捕获

对于长渲染，捕获可以分为固定大小的片段，每个片段都经过编码
通过它自己的 ffmpeg 并在最后进行流复制。需要花费一定的速度
针对单编码器流渲染，并购买三样东西：\* Scratch 是任何持续时间的编码视频而不是原始帧。

- 浏览器在段边界重新启动，因此会话永远不会累积
  Chrome 开始失去目标的数万帧。
- 一次崩溃通常会花费一段时间。 `--resume` 重新运行渲染并重用
  重新验证每个段后，上一次尝试完成的段。一个
  恢复的渲染与同一捕获模式下的不间断渲染相匹配。当
  之前的尝试退回到屏幕截图，简历继续
  屏幕截图模式，因此它的帧可能与保留的新鲜渲染不同
  drawElement 或 BeginFrame 捕获。简历重复使用
  仅当它可以在捕获之前判断运行哪种捕获模式时才进行分段
  会使用。当它不能时，它会再次捕获每个片段，每个片段也是如此
  后来简历就说不出来了。当drawElement 设置等待时会发生这种情况
  对于捕获阶段，当探测页面留下一些帧进行截图时
  捕获，并在 `HF_FORCE_DRAWELEMENT` 下渲染屏幕截图。

段位于 `segments/<project-key>/<plan-hash>/` 下的本地 HyperFrames 缓存中。
使用相同的渲染设置从同一项目位置运行 `--resume`。
移动项目、更改其设置或从存储的版本升级
项目中的各个部分开始重新捕捉。失败的渲染保留其
检查站。成功的渲染会删除它们，除非您通过 `--keep-segments`。
使用新版本成功渲染后，您可以删除旧版本
`renders/.hf-segments/` 目录以回收磁盘空间。如果你设置
`HYPERFRAMES_CACHE_DIR`，选择项目外的私有目录。
每个文件的分段和多块连接需要 FFmpeg 5.0 或更高版本
连续列表中的选项。如果 FFmpeg 报告未知的 `option` 指令，
更新用于渲染的二进制文件。

`--resume` 仅重复使用您在本机上完成的片段。他们的记录是
使用从您的每用户预览令牌派生的密钥进行签名，这是一个私有文件
您的主文件夹（`~/.local/state/hyperframes/auth`，或
`%LOCALAPPDATA%\hyperframes` 在 Windows 上），因此复制了 `.hf-segments` 文件夹
从另一台机器或在项目内部收到的信息将被再次捕获。如果那样的话
无法读取或创建令牌，例如在只读主文件夹中，
`--resume` 再次发出警告并捕获每个片段。每个重用段必须
也与完成时记录的大小和 SHA-256 相匹配。记录的片段
旧的 HyperFrames 版本会再次捕获一次。

仅限 mp4 和 mov； png-sequence、gif、webm、HDR 和着色器过渡渲染
保留现有路线。

默认情况下，在捕获之前提取每个源视频的每一帧
开始。使用 `HF_VIDEO_FRAME_WINDOW=true`，每个段仅提取
它显示的源框架并在关闭时删除它们。要知道的事情
打开之前：

- 段文件一旦加入就会被删除，除非 `--keep-segments`
  已设置。因此，连接后失败将重新捕获 `--resume` 上的所有内容。
- 只有 mp4 和 mov 会渲染该片段，以体现该标志。运动模糊，可变
  帧速率源和 HDR 转换源保持完全提取。的
  渲染日志显示标志何时被拒绝以及有多少视频完全保留
  提取的。
- 源帧磁盘使用大致受工人 x `HF_SEGMENT_FRAMES` 限制
  帧，并且仅适用于可以窗口化的视频。
- 窗口渲染会跳过提取缓存，因此重新导出不会
  热缓存加速。|环境变量 |默认 |效果|
  | - | - | - |
  | `HF_SEGMENTED_CAPTURE` |取消设置 | `true` 分段任何符合条件的渲染； `false` 是终止开关 |
  | `HF_SEGMENTED_MIN_SECONDS` |关闭 |片段渲染至少有这么长。未设置意味着持续时间永远不会自行路由 |
  | `HF_SEGMENT_FRAMES` | `3000` |每段帧数（30 fps 时约 100 秒）；最少 30 |
  | `HF_SEGMENT_BROWSER_RECYCLE` | `3` |每N段重新启动一次浏览器； `0` 为整个渲染保留一个会话 |
  | `HF_VIDEO_FRAME_WINDOW` |取消设置 | `true` 在启动时提取每个片段的源帧并在关闭时删除它们 |

#### 用不同的内容渲染相同的构图

在组合根上声明变量，在其中读取它们，然后
在渲染时覆盖它们。

```html index.html
<html
  data-composition-variables='[
    {"id":"title","label":"Title","type":"string","default":"Hello"},
    {"id":"theme","label":"Theme","type":"enum","options":[
      {"value":"light","label":"Light"},
      {"value":"dark","label":"Dark"}
    ],"default":"light"}
  ]'
>
  <script>
    const vars = window.__hyperframes.getVariables();
    document.getElementById("hero").textContent = vars.title;
    document.body.dataset.theme = vars.theme;
  </script>
</html>
```

```bash
# Declared defaults — preview uses these too
npx hyperframes render --output default.mp4

# Override; missing keys fall through to the defaults
npx hyperframes render --variables '{"title":"Q4 Report","theme":"dark"}' --output q4.mp4

npx hyperframes render --variables-file ./vars.json --output out.mp4
```

`getVariables()` 返回声明的默认值与任何覆盖合并，因此
相同的构图在预览和生产中运行不变。对于许多输出
`--batch` 立即渲染 JSON 数组的每一行一个文件。参见
[Variables](../concepts/variables.md) 整个模型。

#### 用于覆盖的透明 WebM

`--format webm` 生成带有 alpha 通道的 VP9 — 标准格式
可叠加视频。

```bash
npx hyperframes render --format webm --output captions.webm

ffmpeg -c:v libvpx-vp9 -i captions.webm -i background.mp4 \
  -filter_complex "[1:v][0:v]overlay=0:0" -y composited.mp4
```

> **提示**
>
> 为了保持透明度，您的构图的根元素需要
> `background: transparent`。 WebM 渲染捕获 PNG 帧而不是 JPEG
> 保留 Alpha 通道。

[渲染指南](../guides/rendering.md) 涵盖上下文中的每种模式。

### `benchmark`

找到适合该机器的良好渲染设置。

```bash
npx hyperframes benchmark [dir]
```

它运行多种配置——不同的 fps、质量和工作人员数量——并且
比较时间和文件大小。 `--runs` 设置每个配置的运行（整个
数字从 1 到 20，默认 3)； `--json` 将结果打印为 JSON。

## 保持环境可用

HyperFrames 保留其下载和构建的内容（无头浏览器、模型、可选包、字体和项目）
历史）在`~/.cache/hyperframes`下。将 `HYPERFRAMES_CACHE_DIR` 设置为绝对路径以将其保存在其他位置；
后台预览记录、注册表的清单缓存、本地搜索模型和目录以及
应用程序已经显示的内容也可以移到那里，因此只允许 CLI 在您的项目中写入的沙箱可以
运行它们。

### `doctor`

检查机器是否有渲染所需的一切。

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

它报告 CLI 版本、正在运行的二进制文件以及来自何处（全局 npm、
pnpm、bun 或 Homebrew 安装、项目的 `node_modules`、`npx` 或代理
插件）及其路径、Node.js、CPU、内存、磁盘、提取的帧缓存，
Linux 上的存档提取器、`/dev/shm`、环境、whisper-cpp、本地 TTS
和 BGM 模型、FFmpeg、FFprobe、Chrome 和 Docker。

**帧缓存**行值得了解：它打印有效缓存
目录、其可用空间以及该位置是否来自
`HYPERFRAMES_EXTRACT_CACHE_DIR` 或默认值。低于 2 GB 可用空间会失败，因为
长渲染可以从那里填满驱动器。使用该变量移动它或
[`render --frames-cache-dir`](#render)。

**对其进行门控 CI。** `doctor --json` 运行成功时总是退出 0 —
无论发现什么，该命令都有效。环境健康存在于有效载荷的内部
`ok` 字段，因此新的 CLI 版本永远不会破坏您的管道。 `ok` 涵盖
仅必需的检查：可选行（版本检查、whisper-cpp、
本地 TTS 和 BGM 模型，可选 `onnxruntime-node` 和 `@google/genai`
包，Docker）携带 `optional: true`，打印 `!` 而不是
`✗` 未满足时，在有效负载的 `warnings` 列表中命名。门上的
有效负载：

```bash
hyperframes doctor --json | jq -e '.ok' > /dev/null || handle_failure
```

在 JSON 模式下，`detail` 和 `hint` 内的路径被编辑 - 你的家
目录变为文字 `$HOME`，因此输出可以安全地粘贴到错误中
报告或代理上下文。

### `clean`

查找并删除磁盘上剩余的 HyperFrame。

```bash
npx hyperframes clean --dry-run   # list it, remove nothing
npx hyperframes clean
npx hyperframes clean --snapshots # also remove snapshots and saved check reports
npx hyperframes clean --global    # also sweep machine-wide caches
npx hyperframes clean --json
```

默认情况下，它仅在当前项目（包含当前文件夹的项目，而不是其子文件夹）和该项目自己的历史记录中查找，并删除：

- 被杀死或崩溃的渲染留下的帧和暂存文件夹（仍在运行的渲染保留其自己的）；
- 一个小时内没有人使用过的视频代理（它们根据需要重建）；
- 视频和音频副本保留在项目历史中的旧版本。

`--global` 也扫除项目之外：工作室历史记录中每个项目中的相同剩余物和代理、临时文件夹中的废弃渲染、`--debug` 渲染的工作文件夹在六个小时内没有写入任何内容、不再存在的项目的历史记录以及提取的视频帧在一个小时内没有人使用。报告中的每一行都说明了它是来自项目还是全球扫描。

当 `render` 在可用空间小于 1 GB 的卷上停止并且提取的帧缓存位于该卷上时，该消息会给出缓存的大小和路径并指向 `clean`。

`snapshots/` 文件夹以及 `.hyperframes/artifacts/` 下保存的快照和检查报告也被列为可回收，并且只能使用 `--snapshots` 删除。渲染输出、源
文件、浏览器下载和模型永远不会被触及。

### `info` 和 `compositions`

`npx hyperframes info [dir]` 打印项目元数据：名称、分辨率、
持续时间、按类型划分的元素计数、轨道计数和总大小。
`npx hyperframes compositions` 列出了项目中的每个作品及其
ID、持续时间、分辨率和元素计数。两者都采用`--json`。
`npx hyperframes info --media --json` 添加 `heard`：渲染混合的每个剪辑（包括场景）在电影时钟上，
每个都有 `src`、`start`、`end`（停止的位置，或者如果更快，其介质用完的位置；`0` 运行到介质的末尾），
`mediaStart`、`playbackRate`、`volume` 和 `type`。远程剪辑不会被探测，因此它会保留给出的结果。

### `update`

```bash
npx hyperframes update --check          # report the CLI and the skills, install nothing
npx hyperframes update --check --json   # the same, for agents
npx hyperframes update --yes            # update both without prompting
```

`update` 向 npm 询问最新的 CLI（超过两小时的缓存）并检查
一次调用即可根据此 CLI 的发布标签处的清单安装技能。
`--check` 仅报告。如果没有它，`update` 会以这种方式升级 CLI
`upgrade --yes` 确实（`npx` 运行得到 `npx hyperframes@latest` 来运行，
和项目本地运行项目经理的命令，例如
`npm install hyperframes@0.9.8`)，然后在发布时运行 `skills update`
现在安装的 CLI 的标签。 Homebrew 安装任何其公式
有，它可以跟踪 npm，因此 `update` 读回已安装的版本并
当公式未移动时报告 `unchanged`。没有 `--yes` 或
`--check`，无人值守运行和任何 `--json` 运行退出 2，带有提示
“更新是人的决定；`update --check` 仅报告。”代理下
插件，`update --check` 报告，并且 `update` 本身退出 1
`plugin_managed`：插件管理器更新它。 `HYPERFRAMES_SKIP_SKILLS=1`
留下技能。当 npm 没有回答时，人类报告说
“未到达 npm 注册表”而不是调用最新的 CLI。
`--check --json` 返回：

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

当 npm 没有回答时，`cli.checkedAt` 是 `null`。 `install.channel` 是其中之一
`npm`、`pnpm`、`bun`、`brew`、`npx`、`project`、`workspace`、`plugin` 或 `unknown`。

### `upgrade`

```bash
npx hyperframes upgrade
npx hyperframes upgrade --check         # check and exit, no prompt
npx hyperframes upgrade --check --json  # for agents
npx hyperframes upgrade --yes           # upgrade a global install without prompting
npx hyperframes upgrade --project       # bump pinned CLI scripts in package.json
```

`upgrade` 将您安装的版本与 npm 进行比较。 `--check` 退出时不
提示，`--yes, -y` 升级检测到的全局安装（否则它会打印
右侧的 `npx` 命令；没有 `--yes` 或 `--check` 退出的无人值守运行 2)，
和 `--project [dir]` 重写
`hyperframes@<version>` 脚本固定在项目的 `package.json` 中。
前台和后台 CLI 更新从您的主目录运行全局包管理器。
直接从 shell 运行全局 CLI 更新。 npm、pnpm 或 Bun 包脚本可以将项目设置传递给其子项，因此 CLI 会在该上下文中跳过自安装。
在 POSIX 系统上，主目录必须属于有效用户，并且仅允许其所有者写入。如果 `sudo` 保留不同用户的住宅，则更新会报告所有权不匹配。跳过的后台安装会在 stderr 上报告其原因。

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

`path` 仅打印路径，因此它组成：
`$(npx hyperframes browser path)`。下载时使用 `--force`
中断并留下部分文件。

### `docs`阅读终端中的文档。

```bash
npx hyperframes docs [topic]
```

主题：`data-attributes`、`examples`、`rendering`、`gsap`、`troubleshooting`、
`compositions`，`motion-blur`。直接运行它来列出它们。未知话题
将可用主题打印到 stderr 并以代码 2 退出。

### `feedback`

发送有关进展情况的反馈。它使用相同的遥测技术，所以它是
匿名，直到您登录 HeyGen 并链接到您的帐户。安
启动 CLI 的应用程序还可以附加您的电子邮件（如下）。

```bash
npx hyperframes feedback --rating 10
npx hyperframes feedback --rating 7 --comment "render succeeded but GSAP timeline didn't animate"
npx hyperframes feedback --rating 3 --comment "GSAP timeline froze on seek" --file-issue
npx hyperframes feedback --comment "MISSING FEATURE: trim a clip from the timeline | WORKAROUND: none"
```

`--rating` 为 0–10。 `--comment` 添加自由文本；没有 `--rating` 的 `--comment` 是没有分数的报告（缺少功能，或启动 CLI 的应用程序中存在摩擦），不包含在评级指标中。 `--source person`
或 `--source agent` 表示谁撰写了评级或评论报告（`--search-miss` 报告
两者都不携带），因此团队可以区分一个人的反馈和座席的反馈。 `--file-issue`
还打开了一个 GitHub 问题，`--dir` 选择发布的项目作为其重现
（默认：当前目录），并且 `--yes, -y` 跳过同意提示
脚本。

使用 `--file-issue`，CLI 将最小重现发布到公共 URL — 包含
您的同意 - 并打开一份预先填写的 `bug` 问题草稿供您审阅并
提交你自己。没有令牌，没有后端。参见
[Share feedback](../help.md#report-a-reproducible-bug)。

代理可以在渲染后调用它；
[About feedback data](../help.md#about-feedback-data) 涵盖了
表面包括。启动 CLI 的应用程序可以附加其登录信息
具有 `HYPERFRAMES_FEEDBACK_EMAIL` 环境变量的人员的电子邮件。它
从来不是一个标志，也从来没有从项目 `.env` 中读取，并且它只进入
反馈报告，而不是遥测。它未经验证：将其视为一种方法
回复，不作为发送报告者的证明。与
遥测禁用它打印
`Telemetry is disabled. Feedback not sent.` 并干净地退出。

### `telemetry`

```bash
npx hyperframes telemetry enable
npx hyperframes telemetry disable
npx hyperframes telemetry status
npx hyperframes telemetry status --json
```

使用 `telemetry status --json` 检查来自代理或脚本的遥测数据。它
返回 `enabled`、`source`、`configPath`、`statePath` 和 `commandCount`。
`enabled`反映环境后的有效状态
和构建覆盖，并且 `source` 命名确定它的设置或覆盖。
`--json` 仅受 `status` 支持。遥测收集命令名称、渲染性能、渲染检查点和
错误名称、聚合浏览器诊断计数、浏览器初始化
持续时间和补间计数，聚合视频提取工作负载计数（提取
帧、VFR 预检）、运动模糊渲染的合成内容的聚合计数
（移动器、视频、iframe、画布、自定义元素等）、示例选择、注册表项的名称 `add` 或
Studio 安装以及两者中的哪一个安装、安装的 HyperFrames 技能的名称（以及哪些不在
截至最后一次背景技能检查，哪个技能运行了 `reverse start` 或 `templates pull`（带有
记录的反向运行的 HeyGen 会话 ID（因此重试算一次）和系统信息 — 包括粗略信息
环境指纹：操作系统、内核字符串、CPU 和内存形状、沙箱
运行时（例如 gVisor 或 Docker），以及驱动该程序的编码代理的*名称*
检测到一个时的 CLI（`claude_code`、`codex`、`cursor`）。那个名字是
推断存在哪些众所周知的环境变量。本地路径和 URL 查询字符串已从错误中删除，
检查点消息。项目名称、视频内容、环境变量
除了简短的自识别名称之外，永远不会收集值：`AGENT`，
`AI_AGENT` 和 `TERM_PROGRAM` （过滤为短段），以及 `HYPERFRAMES_CLIENT`，
`<app>/<version>/<channel>` 标记启动 CLI 集的应用程序，发送为
`client` 因此可以区分来自该应用程序的报告。

本地Studio共享还记录升级点击（项目限制或共享权限），
受众选择、可编辑源切换以及共享操作/导航意图。
这些事件包含固定类别和布尔值，从不共享 URL、项目路径、
或受邀者地址。本地 Studio 和 `hyperframes share` 的升级到 Pro 链接添加
`?entry=local_studio_share` 或 `?from=cli&entry=cli_share`，因此定价页面可以分辨出哪个
访问来自的链接。单击记录意图，而不是成功的权限更改或购买。
他们遵循相同的遥测选择退出。

在您登录之前，不会收集任何个人身份信息。 **登录使用情况
不是匿名的。** 当您运行 `hyperframes auth login` 时，您的使用情况会被链接
从那时起到您的 HeyGen 帐户：它以从您派生的 ID 为密钥
HeyGen 用户名（与 HyperFrames Web 应用程序和桌面使用的 ID 相同），以及您的
帐户电子邮件和用户名与其一起存储。当您登录时，每个
事件携带该 ID 和您的用户名。第一次之前的匿名用法
登录已合并，除非较旧的 CLI 版本已链接安装
到您的电子邮件；早期的历史保留在它自己的档案中。 `media-use` 当找到一个时以相同的方式链接
登录 HeyGen 帐户。未添加任何其他个人信息，并且选择退出如下
还是把它全部关掉。

使用 `HYPERFRAMES_NO_TELEMETRY=1` 或上面的命令将其全部关闭。
[Feedback collection](../help.md#share-feedback) 解释了渲染后提示和
工作室反馈栏。

一个值得了解的后果：关闭遥测也会选择退出安装
**金丝雀推出**。分阶段发布可以对稳定的部分进行更改
安装，并且没有报告任何内容的安装无法与
任何东西。每条路线都很重要 - `telemetry disable`,
`HYPERFRAMES_NO_TELEMETRY=1`、`DO_NOT_TRACK=1` 和开发版本。参见
[Canary rollouts](../contributing/canary-rollouts.md)。

### `memory`

````bash
npx hyperframes memory                                    # list what is remembered
npx hyperframes memory add "Never open Studio in my browser"
npx hyperframes memory remove 2
npx hyperframes memory --json
```您希望每个代理在这台机器上的每个项目上保留的首选项
你自己的话。 HyperFrames 技能在开始之前会阅读列表并添加
当你陈述一个持久的偏好时（“总是 9:16”、“字幕
中文”、“不要打开我的浏览器”），所以你说一次而不是每次一次
项目或聊天。物品已编号； `remove <n>` 忘记了一个。清单已保留
在 `~/.hyperframes/memory.json` 中（或在 `HYPERFRAMES_CONFIG_DIR` 下），从未发送
任何地方，每项最多 500 个字符。 `--json` 返回 `{ 好的，
路径，项目 }` for `列表`, `{ 好的，添加，项目 }` for `添加` (`添加： false`
相同的单词已经存在），`{ ok, removed }` 表示 `remove`。

### `skills`

安装或刷新 AI 编码工具读取的 HyperFrames 技能。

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
````

裸 `skills` 安装所有内容。 `skills update` 故意保留部分内容
部分安装：它刷新核心集以及已经存在的内容
安装，并且永远不会超出范围，除非您指定了一项技能。命名一个
补充道。 `check` 和 `update` 都接受 `--json`，并且 `check` 也接受
`--dir`和`--source`。 `update` 永远不会删除技能，并且它会留下技能
将记录属性单独安装到另一个发布者，即使名称匹配
我们的一员。

当其他东西管理技能（CI、测试、
或固定到一次提交的安装）。 `skills update` 和裸 `skills` 然后退出 0
一行通知并保持已安装的技能不变。

CLI 从与其自身匹配的 HyperFrames 版本标签中安装技能
版本 (`v<version>`) 和 `check` 与相同的标签进行比较，因此技能
匹配运行它们的 CLI；开发版本使用`main`。它链接全球
捆绑到它找到的任何兼容代理中。搭好脚手架后，`init`
如果缺少核心集，则安装该核心集。它永远不会刷新或删除你已经拥有的技能；为此运行 `skills update` 。

安装从您的主目录运行 `npx`，而不是从项目或临时目录运行
文件夹。在 POSIX 系统上，主目录必须属于有效用户并允许
仅由其所有者写入，对于 CLI 更新。当它丢失或另一个帐户可以
写下来，`skills`和`skills update`因此停止，`init`跳过技能。

#### `fatal: active post-checkout hook found during git clone`

如果全局安装了 Git LFS，Git 2.45+ 将拒绝运行 LFS
任何 `git clone` 期间的结帐后挂钩 — 包括上游的克隆
`skills` CLI 内部执行以下操作：

```
■  Failed to clone repository
fatal: active `post-checkout` hook found during `git clone`
└  Installation failed
```

`hyperframes skills` 已经处理了这个问题。你不需要环境
变量。

如果您直接调用上游命令，请自行设置：

```bash
GIT_CLONE_PROTECTION_ACTIVE=0 npx skills add heygen-com/hyperframes
```

### `usage`

查看您的 AI 编码订阅还剩多少 — Claude Code、Codex 或
Grok - 因此代理可以在开始之前将视频调整到允许的范围。的
HyperFrames 技能在视频开始时运行它并在渲染之前再次运行。

```bash
npx hyperframes usage
npx hyperframes usage --json
npx hyperframes usage --harness codex --json
```

| 标志        | 说明                                                                                                           |
| ----------- | -------------------------------------------------------------------------------------------------------------- | ------ |
| `--harness` | `claude-code`、`codex` 或 `grok`。默认值：运行命令的代理，从 `CLAUDECODE`、`CODEX_THREAD_ID` 或 `GROK_AGENT=1` | 检测到 |
| `--json`    | 将结果打印为一行 JSON                                                                                          |

`````json
{
  "status": "known",
  "harness": "claude-code",
  "session": { "usedPercent": 42, "remainingPercent": 58, "resetsAt": "2026-10-20T18:00:00Z" },
  "weekly": { "usedPercent": 20, "remainingPercent": 80, "resetsAt": "2026-10-24T09:00:00Z" },
  "spend": null,
  "planTier": "max"
}
````session` 是短窗口（Claude Code 和 Codex 为 5 小时）并且 `weekly`
每周一次；该计划没有的窗口是`null`。仅 Grok 报告
`weekly`。 `spend` 仅针对按支出计量的 Claude Code 计划出现，例如
企业：已使用的计费周期支出限额的份额。
`planTier` 是提供商给出的订阅名称。

如果没有 `--json`，已知结果会缩进打印该对象。当它不能时
告诉，它是这么说的，而不是猜测：`Usage unknown (no_subscription_login).`，
或 `{"status":"unknown","reason":"no_subscription_login"}` 与 `--json`。其他原因包括
`expired_login`、`unsupported_auth`（例如 API 密钥上的克劳德代码），
`unsupported_harness`、`usage_request_failed` 和 `http_<status>`。命令
无论哪种方式都会退出 0，因此请检查 `status`。

它读取您的代理已经拥有的登录信息：对于 Claude Code，macOS 钥匙串或
`~/.claude/.credentials.json`，对于 Codex `~/.codex/auth.json`，对于 Grok
`~/.grok/auth.json`（`CLAUDE_CONFIG_DIR`、`CODEX_HOME`、`GROK_HOME` 和
`GROK_AUTH_PATH`移动它们）。
它永远不会刷新或重写该登录，也永远不会打印令牌。代币
仅到达该提供商自己的使用端点。该命令不发送遥测数据
并跳过更新检查。这些数字只是一个快照：它们不保留
津贴或估计下一个视频的费用。

### `billing`

打开 HyperFrames 计划页面 (`subscribe`) 或购买附加积分的页面，这些积分是
在浏览器中与计划的每月积分 (`add-credits`) 分开使用，然后等到
帐户显示更改，因此代理的运行会自行进行。页面已打开
hyperframes.studio 上的网络应用程序。 `HYPERFRAMES_PLANS_URL` 和
`HYPERFRAMES_CREDITS_URL` 将其指向另一页。

无需任何操作，它就会显示您的计划，如果是付费计划，则会显示您管理或取消该计划的页面
（hyperframes.studio/billing，`HYPERFRAMES_BILLING_URL` 将其指向其他地方）。 `--manage` 打开该页面；
当没有人在终端时，它会打印链接。

```bash
npx hyperframes billing
npx hyperframes billing --manage
npx hyperframes billing subscribe
npx hyperframes billing add-credits --needed 180
`````

| 标志        | 说明                                              |
| ----------- | ------------------------------------------------- |
| `--manage`  | 打开页面来管理或取消您的计划                      |
| `--needed`  | 记下等待步骤的需要； `add-credits` 等待余额覆盖它 |
| `--feature` | 该功能将用户发送到此处，因此购买将计入该用户      |
| `--session` | 将购买记入贷方的运行，带有 `--feature`            |
| `--tool`    | 正在等待的步骤，显示在页面上                      |
| `--timeout` | 等待秒数（默认 600）                              |

### `templates`

将样式模板拉入项目的 `templates/<slug>/` 中，用于 HyperFrames
专业帐户：`collage-explainer`、`finance-explainer`、`animated-science-explainer`、
`3d-brand-explainer` 或 `3d-true-crime`。拉取不需要积分，并且已经存在的模板将被保留。
`templates list` 打印此 CLI 可以提取的模板及其下载大小；它从 CLI 本身读取它们，所以
它可以离线工作，无需登录。

```bash
npx hyperframes templates list
npx hyperframes templates pull collage-explainer
```

| 标志     | 说明                            |
| -------- | ------------------------------- |
| `--dir`  | 项目文件夹（默认：当前文件夹）  |
| `--json` | 使用 `list`：打印一个 JSON 结果 |

### `figma` 和 `events`

`npx hyperframes figma` 通过 Figma REST API 导入，包含三个
子命令：`asset`（导出图像或 SVG）、`tokens`（拉设计标记）、
和 `component`（导入可编辑组件）。裸运行以供使用。参见
[Figma 集成](../guides/figma.md) 用于设置和示例。`npx hyperframes events` 让已安装的工作流程技能发出使用事件
(`--skill`、`--event`、`--outcome`)。与[`telemetry`](#telemetry)的其余部分一样，
在您登录之前，它是匿名的。没有任何东西可以手动调用它。

## hyperframes auth

通过专用的 HyperFrames OAuth 客户端登录您的 HeyGen 帐户。
凭证独立存在于 `~/.hyperframes/credentials`（模式 `0600`）中
`heygen` CLI 的。之前的共享登录需要重新登录 HyperFrames。

第一场比赛获胜：

1. `HEYGEN_ACCESS_TOKEN`（主机应用程序注入的 OAuth 令牌；从不刷新或保存）
2. 您在 `~/.hyperframes/credentials` 中的 `hyperframes auth login` 会话。首先刷新过期的会话。
3. `HEYGEN_API_KEY` 在您的环境中设置
4. `HYPERFRAMES_API_KEY`（同一事物的 HyperFrames 别名）
5. 使用 `hyperframes auth login --api-key` 保存的 API 密钥
6. 项目 `.env` 中的 `HEYGEN_API_KEY` 或 `HYPERFRAMES_API_KEY`，仅当未保存任何内容时

项目 `.env` 密钥永远不会替换过期的会话或已保存的密钥。当 CLI
使用一个，它会在 stderr 上打印一行，命名 `.env` 文件。

登录会话将赢得环境中的 API 密钥。环境关键
当 HeyGen 拒绝刷新会话时，或者当 `HEYGEN_API_URL` 或
`HEYGEN_API_BASE` 指向主机应用程序自己的网关。使用环境密钥
登录后，运行 `hyperframes auth logout`。 `auth status` 显示哪个
凭证正在使用中。

### `auth login`

打开 OAuth 浏览器：

```bash
hyperframes auth login
```

该命令将在浏览器中等待长达 60 分钟才能完成，包括
选择一个计划并检查。按 Ctrl+C 取消。如果超时，则运行
再来一次。在 SSH 或无头机器上，浏览器无法访问此地址
机，使用 `hyperframes auth login --device`。

当您想要长期有效的 HeyGen API 密钥时，请传递 `--api-key`。关键是
在命令报告成功之前，根据 `GET /v3/users/me` 进行验证，因此
被拒绝的密钥永远不会留在磁盘上。

```bash
# Hidden-input prompt
hyperframes auth login --api-key

# From stdin, for CI
echo "$HEYGEN_API_KEY" | hyperframes auth login --api-key
```

### `auth status`

显示活动凭证的来源和类型，以及经过验证的身份 —
帐户加账单快照。当未配置任何内容时，它以非零值退出或
API 拒绝凭据，因此脚本可以测试登录状态。

```bash
hyperframes auth status
hyperframes auth status --json
```

### `auth refresh`

强制刷新存储的 OAuth 访问令牌。适用于 OAuth 会话，不适用于
API 密钥。

```bash
hyperframes auth refresh
```

### `auth logout`

删除存储的凭据，并通过 TTY 进行确认。

```bash
hyperframes auth logout
hyperframes auth logout --keep-api-key   # clear only the OAuth session
hyperframes auth logout --yes            # no prompt
```

### 环境变量

| 变量                          | 描述                                                                                                                      |
| ----------------------------- | ------------------------------------------------------------------------------------------------------------------------- |
| `HEYGEN_API_KEY`              | API 密钥，在未登录会话时使用。赢得使用 `--api-key` 保存的密钥。仅当未保存任何内容时才使用项目 `.env` 键。                 |
| `HYPERFRAMES_API_KEY`         | `HEYGEN_API_KEY` 的别名。                                                                                                 |
| `HEYGEN_ACCESS_TOKEN`         | 来自主机应用程序的 OAuth 令牌；第一次使用，从未刷新。                                                                     |
| `HEYGEN_API_URL`              | API 基本 URL（默认 `https://api.heygen.com`）。                                                                           |
| `HYPERFRAMES_CONFIG_DIR`      | 设置根目录：凭据、遥测和更新设置、项目链接、测量的 GPU 选择（默认 `~/.hyperframes`）。                                    |
| `HYPERFRAMES_ENV`             | `prod`（默认）或`dev`； `dev` 使用单独的凭证目录。主机和 OAuth 客户端 ID 来自 `HEYGEN_API_URL` 和 `HYPERFRAMES_OAUTH_*`。 |
| `HYPERFRAMES_OAUTH_CLIENT_ID` | 覆盖选定的公共 OAuth 客户端。                                                                                             |

对于其他功能使用的按键 — ElevenLabs 和 Gemini 用于语音和音乐
用于捕获的回退、OpenRouter 和 Gemini - 以及技能的优先顺序
他们，请参阅[身份验证与 API 密钥](../guides/authentication.md)。

## hyperframes cloud

在 HeyGen 的托管云上渲染。没有本地 Chrome，没有本地 ffmpeg，没有 AWS
管理。登录一次，相同的凭据将驱动每个子命令。

```bash
hyperframes auth login                          # one-time
hyperframes cloud render ./my-video             # zip, upload, poll, download
hyperframes cloud render ./my-video --no-wait   # submit and exit with the render_id
hyperframes cloud list                          # recent renders
```

### `cloud render [<projectDir>]`

端到端：压缩项目，通过直接到 S3 的资产流上传，
提交`POST /v3/hyperframes/renders`，投票
`GET /v3/hyperframes/renders/{id}` 直到完成或失败，并流式传输
视频到磁盘。

该 zip 不包括根 `renders` 和 `snapshots`、`.git`、`node_modules`、`dist`、
`.next`、`coverage`、点文件以及您的 `.hyperframesignore` 规则的任何内容
比赛。这些规则使用 gitignore 语法，也适用于 `hyperframes publish`，并且
`lint`、`check`、`snapshot` 和 `render` 后面的项目 lint 不会读取它们匹配的组合。
保持范围狭窄——动态选择的资源可能没有静态引用
保护它。
Env 文件（`.env`、`.env.*`、`.envrc`，任意深度）和 Studio 的私人记录
`.hyperframes/` 下的内容始终被忽略，即使规则重新包含它们，并且
每一项都被报告为被遗漏，原因是 `private`。一个`.hyperframes/`
子文件夹中的文件夹（例如复制到 `compositions/` 中的项目）是私有的
作为一个整体：其中的所有内容都被忽略，其中存储的资产包括在内，并且
Studio、预览和渲染也不服务它。保持媒体组合
加载到 `.hyperframes/` 之外。

当 zip 超过上传限制时，媒体没有页面、脚本或变量
首先省略名称，然后是项目按路径命名的最大媒体文件
上升为 HeyGen 资产，足以容纳其余部分，以及每个 HTML、CSS 的 zip 副本，
脚本和 JSON 文件改为指向资产 URL；您的项目文件没有更改。
资产 URL 是公开且未签名的：任何拥有该 URL 的人都可以获取
媒体。上传内容按内容缓存，因此重新渲染仅上传更改的内容。
资产 API 不采用的媒体首先在您的计算机上进行转换，
需要 ffmpeg：视频（例如 MKV，或超过 200 MB）和音频（例如
例如 FLAC 或 M4A）以视觉无损的质量，静态图像（例如 AVIF）
参赛作品中的 PNG 和 5 MB 或以上的动画 GIF 相同
渲染器根据它们制作可搜索的视频。必须的视频或音频文件
被重新编码首先被剪切到条目乐曲所演奏的部分（加上一半
两侧都有第二个），并且合成的媒体开始移动以匹配，因此
长源适合。子合成内的媒体、循环剪辑、剪辑
`data-var-src` 和文件的脚本名称保持其完整长度。文件号
纯字符串名称，例如脚本构建的路径或从中选择的路径
`--variables`，保留在 zip 中，就像子组合中的动画 GIF 一样。

在 `--json` 下，每次重新编码都会在 stderr 上打印其进度：
`{"event":"reencode_progress","file":…,"percent":…,"done_seconds":…,"total_seconds":…}`,
每个整数百分比一次，因此包装器可以区分长编码和停滞编码。当
无法读取文件长度，`percent` 和 `total_seconds` 为 `null` 并出现一行
大约每秒一次。

zip 文件大小必须低于 200 MB（直接上传上限）或命令
在上传之前停止并命名剩余的最大文件。使用`--dry-run`
首先查看要上传的媒体以及压缩的大小，无需
验证、上传或启动任何内容。如果结束了，只添加
`.hyperframesignore` 不需要您已验证的路径。将合成指向的项目文件夹外部的文件复制到其中
仅当 zip 是图像、视频、音频、字体或 CSS 文件时，根据其判断
扩展。仅当 `.ts` 或 `.mts` 文件的第一个字节为
MPEG 传输流，因此不会复制 TypeScript 源。任何其他外部
文件（一个脚本，一个 Lottie `.json`，一个 `.pdf`，一个没有扩展名的文件），一个
私有位置（env 文件、Git 数据、隐藏、系统
和应用程序数据文件夹），并且从带有
导入的项目被忽略，并带有警告命名每个项目。对另一个的引用
计算机的网络共享或 Windows 设备路径 (`\\server\share\clip.mp4`,
`\\?\…`, `\\.\…`) 以同样的方式被省略，并且该命令永远不会打开它，因为
Windows 甚至会检查此类路径，从而向该计算机发送您的登录信息。上的一个文件
像任何其他项目一样复制与项目相同的共享。要包括这样一个
文件，将其移动到项目文件夹中。在 `--json` 下，结果列出了那些
为 `left_out`，每个都有指向它的 `file`，`reference` 为
写入，其`path`来自项目文件夹，`reason`（`blocklisted`，
`received`、`file_type`、`private`、`network_share`、`script`、`not_approved`或`unreadable`）和`levels_up`，项目上方有多少个文件夹
是的。完整运行还会将每个打印为 `{"event":"left_out",…}`
stderr 上的行，因此包装器可以在上传之前询问 `--dry-run --json`
并且在跑步过程中仍然可以听到每个人的情况。

项目中无法读取的文件或文件夹以同样的方式省略
而不是停止上传，并发出警告说明原因。它的条目有
原因`unreadable`和`cause`：`locked`（另一个应用程序已打开），`denied`
（电脑不允许读取），`missing`（已删除，或者是
链接到已消失的文件）或 `drive` （其驱动器无法读取它）。当一个
视频播放的页面使用该文件，第二个条目将该页面命名为 `file`，
因此，包装器可以在上传可能会错过的视频之前进行询问。该页面
视频起始位置必须可读：如果不是，命令将停止并为其命名。

导入项目中包含的哪些文件保留在项目的
`.hyperframes/received-files.json`。没有该文件的项目将被读取为
没有收到任何东西，这适合你自己做的项目。一个应用程序
导入项目，您可以通过指向 CLI 来了解更多信息
`HYPERFRAMES_RECEIVED_STATE_FILE` 在它保存的 JSON 文件中：

````json
{
  "projects": [
    { "path": "/Users/me/projects/shared", "dev": "16777230", "ino": "4521", "received": "expected" },
    { "path": "/Users/me/projects/draft", "received": "all" }
  ]
}
```* `"expected"`：项目必须携带记录。如果丢失，则每个文件
  计为已接收，并且 CLI 不会在其位置开始新记录。
* `"all"`：项目中的每个文件都算作已接收，无论其记录如何
  列表。
* `dev` 和 `ino` 是可选的。当给出时，它们也匹配项目文件夹
  重命名或移动到同一磁盘后。
* 该状态适用于项目、其子文件夹以及包含该项目的任何文件夹。
* 如果设置了变量但文件丢失或无法解析，则每个文件
  视为已收到。
* 应用程序可以在 `"expected"` 项目记录中保留自己的副本
  `received-records/<sha256 of path>.json` 在状态文件旁边，如
  `{ "project": "<path>", "files": [...] }` 与 `path` 与状态文件完全相同
  给它命名。复制列表中的文件在某些内容存在时仍算作已接收
  它的路径，即使项目的记录不再列出它。对于找到的项目
  仅通过 `dev` 和 `ino`，副本的 `"identity"` 必须是
  项目文件夹的`"<dev>:<ino>:<birth time in ns>"`；与另一个的副本
  身份对收到的每个文件进行计数。命名另一个项目的副本，
  具有 `"files": null` 或 `"doubted": true`，或者是大于 16 MB 的链接，或者
  unreaded 还会将每个文件视为已收到。
* 副本列出的不再位于其路径中的文件不会被添加回来。当
  该应用程序将丢失的条目恢复到项目记录中，它使用相同的规则，因此
  删除记录条目后重命名的接收文件判断为
  仅该项目的记录。

将复制的项目文件夹外部的文件（每个文件
组成指向，并且每个项目文件都是到外部文件的链接
项目）仅在您批准后才会上传。在终端中运行，
命令列出这些文件并询问，默认为“否”。回答“是”会被记住
该项目在 `~/.hyperframes/outside-files.json` 中，而不是在项目中。下
`--json` 或 `--dry-run`，或者当没有人能回答时，他们会被排除在外
`not_approved` 原因和警告命名每一个。 `--include-outside-files`
未经询问就上传它们； `hyperframes publish` 和 `hyperframes feedback --file-issue` 采用相同的标志并以相同的方式询问，除非给出 `--yes`。

在上传之前，该命令会对它携带的每个外部文件进行命名。下
`--json`，结果列出它们为`outside_files`，具有相同的`file`，
`reference`、`path` 和 `levels_up` 字段，每个字段都打印为
stderr 上的 `{"event":"outside_file",…}` 行。对于项目链接，`file` 和
`reference` 是链接自己的路径。

渲染参数在重叠处镜像本地 `hyperframes render`：| 标志 | 默认值 | 说明 |
| - | - | - |
| `--fps` | `30` |整数，1–240 |
| `--quality` | `standard` | `draft`、`standard` 或 `high` |
| `--format` | `mp4` | `mp4`、`webm` 或 `mov` |
| `--resolution` | `1080p` | `1080p` 或 `4k`。 1.5 倍的 4k 钞票。 |
| `--aspect-ratio` |汽车 |任何 `W:H`，从本地项目的 `data-width` 和 `data-height` 自动检测到，所以你很少需要它。在 `1080p` 处，输出保持合成本身的大小，无论其比例如何（1920×960 合成渲染 1920×960）。 `4k` 仅缩放 `16:9`、`9:16` 和 `1:1` 组合，并在上传前拒绝任何其他比例。渲染器无法重塑合成——与创作比例不一致的值是一个错误。 |
| `--composition` / `-c` | `index.html` | zip 内的 HTML 文件 |
| `--variables` | — |内联 JSON 覆盖 `data-composition-variables` |
| `--variables-file` | — |从 JSON 文件读取这些覆盖 |
| `--strict-variables` |关闭 |当变量未声明或类型错误时失败 |
| `--title` | — |自由文本标签回显详细回复 |
| `--output` / `-o` | `renders/<render_id>.<ext>` |下载的视频在哪里 |
| `--dry-run` |关闭 |构建并检查 zip，无需进行身份验证、上传或渲染 |
| `--include-outside-files` |关闭 |无需询问即可从项目文件夹外部上传文件。否则只有获得批准的人才能去|

生命周期和控制：

| 标志 | 说明 |
| - | - |
| `--no-wait` |立即提交并退出，将 `render_id` 打印到 stdout |
| `--callback-url` |渲染终止时触发 HTTPS webhook。无论 CLI 是否仍在轮询，它都会触发 — 与 `--no-wait` 配对以实现真正的“即发即忘”。 |
| `--callback-id` | Webhook 有效负载中回显不透明的跟踪 ID |
| `--asset-id` |跳过压缩并上传；提交已上传的作文。与项目目录和 `--url` 互斥。 |
| `--url` |提交公共 HTTPS zip URL。与 `--asset-id` 相同的互斥。 |
| `--poll-interval` |轮询节奏（以秒为单位）（默认 2） |
| `--max-wait` |最大轮询持续时间（以分钟为单位）（默认 60） |
| `--idempotency-key` | `Idempotency-Key` 用于安全重试。 `[A-Za-z0-9_:.-]` 中的 1–255 个字符。 |
| `--json` |机器可读的 JSON 代替人类进步 |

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
````

#### 为什么你想要 `--idempotency-key`

在 `401` 上，CLI 强制刷新 OAuth 令牌并重播请求。对于
读起来是无害的。但是 `POST /v3/assets` — zip 上传 — 不是
其本身具有幂等性，因此在没有密钥的情况下重试会创建重复的资产
并对工作区进行两次计费。

每当您想要安全重试时，请传递 `--idempotency-key <key>`。已转发
上传和提交，以及服务器范围幂等性
端点，因此在两个步骤中重用一个值是安全的，并且可以防止
重复于任一处。每个逻辑渲染使用 UUID，或任何不透明字符串。

```bash
hyperframes cloud render . --idempotency-key "$(uuidgen)"
```

### `cloud list`

基于光标的最近渲染的页面。 `--limit` 一页上限（1–100，
默认 10)，`--token` 从之前的 `next_token` 恢复，并且 `--all` 行走
直到筋疲力尽。 `--json` 为机器可读形式。

```bash
hyperframes cloud list
hyperframes cloud list --limit 50 --json
hyperframes cloud list --all
```

### `cloud get <render_id>`

获取一个渲染的完整详细记录，包括短暂的签名
`video_url`和`thumbnail_url`。这些是预先签名的 S3 URL — 重新获取
需求而不是缓存它们。

```bash
hyperframes cloud get hfr_abc123
hyperframes cloud get hfr_abc123 --json
```

### `cloud delete <render_id>`

软删除渲染。稍后 `GET` 调用返回 404 和签名的视频 URL
不久后停止工作。交互提示； `--no-confirm` 跳过
，并且与 `--json` 一起需要。

```bash
hyperframes cloud delete hfr_abc123
hyperframes cloud delete hfr_abc123 --no-confirm --json
```

### 您应该使用哪一个？

- **`hyperframes render`** — 最快的循环。创作时使用它。
- **`hyperframes cloud render`** — 零基础设施。 HeyGen 运行它，你付费
  每学分。当您不想在您的计算机上使用 Chrome、ffmpeg 或 AWS 时，请使用它
  机。
- **`hyperframes lambda render`** — 您自己的 AWS，并行分块。使用它
  当您已经投资了 AWS 并希望在您的帐户上进行工作时。

`cloud` 重用 `hyperframes auth status` 解析的任何凭据。覆盖
用于使用 `HEYGEN_API_URL` 进行暂存的 API 基础。

## hyperframes lambda

将分布式渲染部署到 AWS Lambda 并从您的笔记本电脑或 CI 驱动它。
命令组包装了 `@hyperframes/aws-lambda` SDK 和 AWS SAM，因此
端到端渲染是三个命令：

```bash
hyperframes lambda deploy
hyperframes lambda render ./my-project --width 1920 --height 1080 --wait
hyperframes lambda destroy   # when you're done
```

您需要 AWS 凭证（环境变量、`~/.aws/credentials`、SSO 或 IMDS），
[AWS SAM CLI](https://docs.aws.amazon.com/serverless-application-model/latest/developerguide/install-sam-cli.html)
在 `PATH` 上，以及 `PATH` 上的 `bun` 来构建处理程序 ZIP。

标志在整个组中共享。这些识别堆栈并塑造
部署：

| 标志              | 默认值                         | 说明                                                                                                                                                                                   |
| ----------------- | ------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `--stack-name`    | `hyperframes-default`          | CloudFormation 堆栈名称                                                                                                                                                                |
| `--region`        | `AWS_REGION`，否则 `us-east-1` | AWS 区域                                                                                                                                                                               |
| `--profile`       | `AWS_PROFILE`                  | AWS 配置文件名称                                                                                                                                                                       |
| `--concurrency`   | 无                             | Lambda 保留并发性。如果没有它，新堆栈不会保留任何内容，并且每次渲染都会运行高达帐户未保留并发量的 90%；重新部署保留堆栈的当前预留； `none` 删除它                                      |
| `--memory`        | `10240`                        | Lambda 内存 (MB)                                                                                                                                                                       |
| `--chrome-source` | `sparticuz`                    | `sparticuz`。 `chrome-headless-shell`被拒绝：它不适合ZIP功能，并且arm64视频图像已经运行它                                                                                              |
| `--video-arch`    | `arm64`                        | `arm64` 在arm64容器镜像函数上运行计划和块，推送到名为`<stack>-video`的ECR存储库；音频和汇编留在 x86 上。该图像运行其自己的`chrome-headless-shell`。 `x86_64` 在 x86 函数上运行所有内容 |
| `--skip-build`    | 关闭                           | 重用现有的 `handler.zip`                                                                                                                                                               |
| `--no-warm`       | 温暖                           | 部署后跳过对视频函数的一次预热调用，该调用会加载其容器图像，因此第一个渲染不是等待它的渲染                                                                                             |

| 这些驱动 `render` 和 `render-batch`： | 标志                          | 默认值                                                                                                                                   | 说明                       |
| ------------------------------------- | ----------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------- | -------------------------- |
| `--width`，`--height`                 | 必填                          | 渲染尺寸（以像素为单位）                                                                                                                 |
| `--site-id`                           | 内容哈希                      | 重复使用已上传的网站，而不是再次上传                                                                                                     |
| `--include-outside-files`             | 关闭                          | 上传链接从项目文件夹外部引入的文件。没有它，他们就会被排除在外并被命名                                                                   |
| `--fps`                               | `30`                          | `24`、`25`、`30` 或 `60`                                                                                                                 |
| `--format`                            | `mp4`                         | `mp4`、`mov`、`webm` 或 `png-sequence`                                                                                                   |
| `--codec`                             | `h264`                        | `h264` 或 `h265`，仅限 MP4                                                                                                               |
| `--quality`                           | `standard`                    | `draft`、`standard` 或 `high`                                                                                                            |
| `--output-resolution`                 | —                             | 通过 Chrome `deviceScaleFactor` 超级采​​样到预设（`1080p`、`4k`、`uhd`、`hd`、`landscape-4k`、...），无需更改布局                        |
| `--chunk-size`                        | 汽车                          | 每个块的帧数。默认情况下，每个块的大小都会在 Lambda 超时内完成                                                                           |
| `--max-parallel-chunks`               | 汽车                          | 每次渲染的块。默认情况下，部署的 `--concurrency` 中的一波（或帐户未保留并发的 90%）会在某个块超出 Lambda 超时时加宽                      |
| `--target-chunk-frames`               | —                             | 每个块的帧数上限。规划者会添加块（最多 `--max-parallel-chunks`）以保持在其之下，而短视频仍然会缩减到更少。设置 `--chunk-size` 时被忽略。 |
| `--keyframe-interval`                 | —                             | 仅限 MP4。关键帧之间的最长间隔（以秒为单位）。 Chunk join 添加关键帧，所以这是最大值；如果块比间隔短，则块长度获胜。                     |
| `--max-bitrate`                       | —                             | 仅限 MP4。峰值视频比特率上限，例如`8M`。每个块都有自己的上限，因此两个块之间的连接最多可以爆发一个 `--buffer-size`。                     |
| `--buffer-size`                       | 2×`--max-bitrate`             | 仅限 MP4。盖子的缓冲液，例如`16M`。需要`--max-bitrate`。                                                                                 |
| `--variables`                         | —                             | JSON 对象以 `window.__hfVariables`                                                                                                       | 的形式到达每个块工作器     |
| `--variables-file`                    | —                             | 从 JSON 文件中读取这些内容                                                                                                               |
| `--strict-variables`                  | 关闭                          | 对未声明或输入错误的密钥失败而不是发出警告                                                                                               |
| `--execution-name`                    | `hf-render-<uuid>`            | Step Functions 执行名称                                                                                                                  |
| `--output-key`                        | `renders/<exec>/output.<ext>` | 最终输出S3键                                                                                                                             |
| `--batch`                             | —                             | `render-batch`                                                                                                                           | JSONL 批处理文件           |
| `--max-concurrent`                    | `50`                          | `render-batch`                                                                                                                           | 的动态 Step Functions 执行 |
| `--dry-run`                           | 关闭                          | 对于`render-batch`：打印清单而不调用AWS                                                                                                  |
| `--wait`                              | 关闭                          | 阻塞直到渲染完成，流式传输每个块的进度                                                                                                   |
| `--wait-interval-ms`                  | `5000`                        | 设置 `--wait` 时的轮询节奏                                                                                                               |
| `--json`                              | 关闭                          | 机器可读的输出                                                                                                                           |

### `lambda deploy`

构建 `packages/aws-lambda/dist/handler.zip` 并 SAM 部署堆栈
`examples/aws-lambda/template.yaml`。成功时它写道
`<cwd>/.hyperframes/lambda-stack-<stackName>.json`，所以其他子命令也是如此
不必重新派生存储桶和状态机 ARN。重新运行相同的
当没有任何改变时，`--stack-name` 是一个无操作。

```bash
hyperframes lambda deploy \
  --stack-name=hyperframes-prod \
  --region=us-east-1 \
  --concurrency=8 \
  --memory=10240
```

### `lambda sites create <projectDir>`

将项目的文件上传到存储桶的共享内容存储，跳过任何内容
文件已经存在，并返回一个可以重复使用的 `siteId`。重新渲染
同一棵树然后跳过上传。

````bash
hyperframes lambda sites create ./my-project

# → siteId: abc1234deadbeef0  (stable across re-runs of the same tree)

hyperframes lambda render ./my-project --site-id=abc1234deadbeef0 --width 1920 --height 1080
```符号链接从项目外部引入的文件或文件夹被忽略
上传的内容，以及每一项的通知名称。通过 `--include-outside-files` （或
`includeOutsideFiles: true` 到 SDK 的 `deploySite`) 也可以上传它们。

### `lambda render <projectDir>`

启动 Step Functions 执行并立即返回 `renderId` — 轮询它
与 `lambda progress` — 除非您通过 `--wait`。

```bash
hyperframes lambda render ./my-project \
  --width=1920 --height=1080 --fps=30 --format=mp4 \
  --chunk-size=240 --max-parallel-chunks=16 \
  --wait

hyperframes lambda render ./my-template --site-id=abc1234deadbeef0 \
  --width=1920 --height=1080 \
  --variables '{"title":"Hello Alice","accent":"#ff0000"}'
````

变量在 Step Functions Standard 执行输入内传输，AWS
整个有效负载的上限为 256 KiB。因此通过变量传递类型化数据 -
字符串、数字、记录 - 以及通过 URL 进行参考的媒体
在渲染时解析，而不是内联字节。 SDK检查大小
客户端并在任何 AWS 调用之前拒绝过大的输入并出现明显错误
运行。 [templates-on-lambda guide](../deploy/templates-on-lambda.md) 解释了
URL-你的资产约定。

### `lambda render-batch <projectDir>`

从 JSONL 批处理文件中扇出 N 个个性化渲染 — 标题
符合人体工程学的自动化模板管道。它部署站点一次（或跳过
与 `--site-id`)，然后使用该行的每行调用 `renderToLambda`
`variables`和`outputKey`。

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

它为每个输入行打印一行，并带有 `executionArn` 和状态：

```
Batch dispatched: 3 started, 0 failed-to-start.

  ✓ line 1  renders/alice.mp4  arn:aws:states:us-east-1:1234:execution:hf:hf-render-...
  ✓ line 2  renders/bob.mp4    arn:aws:states:us-east-1:1234:execution:hf:hf-render-...
  ✓ line 3  renders/carol.mp4  arn:aws:states:us-east-1:1234:execution:hf:hf-carol-001
```

使用 `hyperframes lambda progress <renderId>` 轮询每个，或使用返回的
`executionArn`。首先使用 `--dry-run` 运行它以在之前检查批处理文件
承诺 N 次可计费执行 - 每个条目都返回为
`status: "would-invoke"`。

`--max-concurrent`（默认 50）上限 `StartExecution` 调用，因此 10,000 个条目
批处理不会尝试生成 10,000 次执行并触发您的帐户限制。它
仅适用于 Orchestrator 端，无法强制执行您账户的 Lambda 并发性
配额 — 从该配额和您设置的预留并发中选择一个值
`lambda deploy --concurrency=<N>`。它不是 `--max-parallel-chunks`，它上限
一个渲染中的块。如果没有保留并发性，则每次渲染时
批量大小本身适合整个帐户，因此在大批量之前预留一个。

### `lambda progress <renderId | executionArn>`

打印一张快照：总体百分比、渲染的帧、Lambda 调用、
应计成本以及任何错误。裸露的 `renderId` 根据堆栈的
状态机 ARN；完整的 SFN 执行 ARN 也适用。

```bash
hyperframes lambda progress hf-render-abcd1234
```

### `lambda destroy`

运行 `sam delete --no-prompts` 并删除本地状态文件。渲染S3
存储桶配置有 CloudFormation `Retain`，因此它可以生存 — 空且
如果您想要恢复存储，请通过控制台或 AWS CLI 将其删除。

### `lambda policies role | user | validate`

打印或验证 CLI 所需的最低 IAM 策略。

```bash
# Inline-policy doc for an IAM user that runs the CLI.
hyperframes lambda policies user

# { TrustRelationship, InlinePolicy } for a CloudFormation service role.
hyperframes lambda policies role

# Does a checked-in policy still cover the CLI?
hyperframes lambda policies validate ./infra/iam/hyperframes-deploy.json
```

`validate` 读取 JSON 文档并检查其 `Effect: Allow` 的并集
针对 CLI 需要的操作，扩展 `s3:*`、`s3:Get*` 和 `*`
通配符。缺少的操作打印到 stderr 并且它以非零值退出 - 将其连接到
CI 在下一次部署失败之前捕获偏差。

操作列表故意广泛 (`Resource: "*"`) 因为 CloudFormation
在每个采用者的第一个上创建新函数、状态机和存储桶 ARN
部署。如果您的设备在第一次成功后将 `Resource` 缩小到已部署的 ARN
安全态势需要它。

### 状态文件`hyperframes lambda` 将每个堆栈元数据保存在

`<cwd>/.hyperframes/lambda-stack-<name>.json`，所以动词永远不必调用
`describe-stacks`。根据您的喜好提交它或 `.gitignore` 它 - 它包含
存储桶名称、状态机 ARN 和区域。没有一个是秘密，但都可以识别
您的 AWS 账户。

## hyperframes cloudrun

[`lambda`](#hyperframes-lambda) 的 Google Cloud 对应项：分布式
在 Cloud Run 和 Cloud Workflows 上进行渲染，由笔记本电脑或 CI 驱动。它
包装 `@hyperframes/gcp-cloud-run` SDK 以及 `terraform`（模块发货
与包）和 `gcloud` 或图像的 Cloud Build。

```bash
hyperframes cloudrun deploy --project my-gcp-project
hyperframes cloudrun render ./my-project --width 1920 --height 1080 --wait
hyperframes cloudrun destroy --project my-gcp-project
```

**`deploy`** 启用所需的 API，通过以下方式构建和推送渲染图像
Cloud Build 除非您传递 `--image`，则 `terraform apply` 是
提供 GCS 存储桶、Cloud Run 服务、Cloud Workflows 定义、两个
服务帐户和失控请求警报。它缓存存储桶、服务 URL、
和工作流程 ID，因此后面的动词不再需要它们。 `--project` 为必填项；
`--region` 默认为 `us-central1` 和 `--repo`（工件注册表存储库）
至 `hyperframes`。大小为 `--cpu`（1、2、4 或 8；默认 4）、`--memory`
（默认 `16Gi`），`--max-instances`（扇出上限，默认 100），以及
`--timeout`（每个请求秒数，最大 3600）。省略一项，模块默认
站；对于更精细的事情，请直接应用 Terraform 模块。

其他动词一一对应 [`lambda`](#hyperframes-lambda)，也是如此
他们的标志：

- `sites create <projectDir>` 将项目上传到 GCS 一次并打印
  `gs://` URI。
- `render <projectDir>` 启动分布式渲染。 `--width` 和 `--height`
  是必需的，`--render-id` 代表 `--execution-name`。
- `render-batch <projectDir>` 从 JSONL 文件扇出。
- `progress <executionName>` 打印进度和成本 — 运行时粗略，
  准确的成功。
- `destroy` 运行 `terraform destroy` 并强制销毁渲染桶。

当您的后端和存储已位于 GCP 上时，请选择 `cloudrun`。渲染
原语是相同的；仅存储 (GCS)、计算 (Cloud Run) 和
编排（云工作流）适配器有所不同。部署的堆栈
`~/.hyperframes/cloudrun-state.json` 中的坐标缓存 — 项目 ID、区域、
存储桶、服务 URL、工作流 ID。没有一个是秘密，但都可以识别您的 GCP
项目。 [Google Cloud Run](../deploy/gcp-cloud-run.md) 有完整的演练。

## hyperframes.json

`hyperframes init` 在每个新项目的根目录写入 `hyperframes.json`，
和 `hyperframes add` 读取它以了解从哪个注册表中提取以及从哪里提取
文件去。编辑它以重塑您的布局或指向自定义注册表 - 或
删除它即可恢复默认设置。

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

| 领域               | 描述                                                             |
| ------------------ | ---------------------------------------------------------------- |
| `registry`         | 注册表的基本 URL `add` 从中提取。默认为公共 HyperFrames 注册表。 |
| `paths.blocks`     | 块 `.html` 文件所在位置，相对于项目根目录。                      |
| `paths.components` | 组件文件所在的位置。                                             |
| `paths.assets`     | 引用的资产（图像、字体）所在的位置。                             |

您遗漏的任何内容都会获得默认值，因此该文件只需要您的覆盖。

## share

共享渲染的 MP4 以供审阅，具有相同的项目标识、访问控制、
评论和版本历史记录为 HyperFrames Desktop。登录方式
`hyperframes auth login` 首先； API 密钥不能拥有审核项目。

```bash
hyperframes share --public         # Video only; anyone with the link
hyperframes share --public --include-source # Also upload editable project files
hyperframes share --status --json  # Read status; never upload local edits
hyperframes share --update         # Render and upload the current project
hyperframes share --manage         # Open web sharing settings
```

默认情况下共享仅上传视频。 `--include-source` 明确包含可移植项目文件，包括未使用的文件和 Git 忽略的文件；首先查看您的文件夹和 `.hyperframesignore`。 `--video-only` 仍然可用，并且不能与 `--include-source` 组合。每次上传都必须选择源包含，包括`--update`； `--yes` 不同意源码上传。

已知的凭证文件、Git 元数据和私有工具状态不属于可编辑源。

第一个分享需要明确的受众：`--public`、`--team`、
`--invite-only` 或 `--private`。在有人值守的终端中，`share` 要求您
选择。 `--yes` 禁止提出问题，但不选择受众。可用
观众遵循您的工作空间计划。 `--space <id>` 选择所属工作区
首次分享；稍后运行保留它。

免费工作区在 CLI 和桌面上最多保留**五个共享项目**。
添加版本使用相同的项目。关闭其链接并不会释放插槽；
在Web管理中删除项目或在工作空间已满时升级。
即使客户端同时创建项目，服务器也会强制执行该限制。

再次运行 `share` 返回现有链接而不上传编辑。明确的
受众群体标志（例如，`share --public`）更改现有共享的受众群体
无需上传版本，就像 Studio 的受众选择器一样。没有
观众标志，访问保持不变。使用
`--update` 发布新的渲染版本。如果没有任何改变，命令会说
“已经是最新的”（JSON 中的 `upToDate: true`）。成功的新版本
设置`updated: true`； Studio 确认“共享版本已更新”。状态读取
省略 `upToDate` 因为它们不会渲染或比较所有输入。之前的就绪版本仍然存在
更新过程中可见。中断的首次上传可以在以下情况下恢复
来源不变；如果更改，请显式使用 `--update`。如果
渲染时项目的评论或受众发生变化，请检查当前共享
在重试之前使用 `--status`。

来自其他人的文件夹可以包含一条以他们的名字命名的评论记录
现有审查。当项目的接收文件记录，或上面或里面的一项
它，将文件夹标记为已接收，`share` 在更改之前确认审核
谁可以打开它、它的链接或其版本。这涵盖了观众标志，
`--update`，以及将添加版本或完成链接设置的共享。在有人值守的终端中，它显示
评论的标题、id 和链接并首先询问；下降并没有改变什么。安
无人值守运行（`--yes`、`--json`、CI 或无终端）被拒绝
`review_confirmation_required` 除非 `--review <review-id>` 名称相同
审查；指定另一评论的 `--review` 会被拒绝，并显示 `review_mismatch`。
无法全部读取已接收文件记录的文件夹将计为已接收。
读取现有链接、没有现有评论的第一个共享以及文件夹
未标记为已收到的未更改。将收到的文件夹共享为新评论
相反，请删除其 `.hyperframes` 文件夹中的审阅记录。已完成的渲染累积在 `.hyperframes/share-renders/` 中。为了收回那
空间，等待上传完成并关闭所有正在运行的共享命令，然后
删除该目录和`.hyperframes/share-render.json`。下一个分享或
需要渲染的更新将重建缓存。

`--wait-seconds <1–1800>` 控制命令等待视频的时间
处理（默认 300）。处理结果已被接受，但尚未准备好播放：
在分发 URL 之前检查 JSON 中的 `ready` 和 `state`。 `url` 仅
返回准备好的共享。运行`--status`再次检查。退出代码为 0
对于接受/读取操作，1 表示失败，2 表示无效参数。
成功的本地渲染未完成共享：上传失败仍然返回
失败退出代码。失败的处理或筛选尝试仍然失败
CLI 运行： `--status --json` 返回 `ok: false`、`state: "failed"`，错误，
和退出代码 1。 `previousUrl` 在
更新失败； `url` 保持为空。使用 `--update` 显式重试
当前项目。共享运行时登录不同的帐户
停止该操作；登录后再次启动。

当另一个帐户拥有该评论时，JSON 错误使用固定代码
`owner_signed_out`，所有者电子邮件地址为 `error.owner`。人类可读的
消息还标识要登录的帐户。

标准生产 CLI 包括精确的可信存储源以供审核
视频和可编辑的项目源；无需上传配置。
开发环境、自定义 API/OAuth 端点或客户端以及自定义
存储设置必须将 `HYPERFRAMES_REVIEW_UPLOAD_ORIGINS` 设置为
由其部署提供的以逗号分隔的 HTTPS 来源。使用确切的来源
没有路径或通配符。此设置替换生产默认值；
将其设置为空字符串会禁用上传。默认值仅适用于
生产环境和标准生产 API、OAuth 令牌端点以及
OAuth 客户端。选定来源之外的存储 URL 将被拒绝。

现有的 `/p/...` 出版物仍然是独立且可访问的。共享不
转换旧出版物或更改其 URL、可见性或所有权。

共享渲染使警告和失败保持可见。常规编译器、浏览器启动、
和运行时 FPS 诊断需要 `HF_DEBUG_RENDER=1`。

## 相关主题

- [CLI 指南](../developers/cli.md)
- [在本地测试 CLI 变更](../contributing/testing-local-changes.md)
- [在 agent harness 中运行 CLI](../developers/harness-tool-context.md)
- [Producer](./producer.md)
- [Studio](./studio.md)
- [Core](./core.md)
- [Engine](./engine.md)

---

**原文：** [CLI](https://hyperframes.heygen.com/packages/cli)
**源文件：** `_raw/packages__cli.md`
