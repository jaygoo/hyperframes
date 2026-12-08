# 故障排除

> 按你看到的症状修复常见 HyperFrames 问题：Studio 应用、预览与浏览器编辑器、渲染失败或画面不对。

先对照你看到的现象。问题分三块：

- [Studio 应用内](#in-the-studio-app)：更新、登录、用量上限、被拦步骤、API key。
- [预览与浏览器编辑器内](#in-the-preview-and-browser-editor)：预览不刷新、选不中元素、媒体缺失、动画不对。
- [渲染与环境](#renders-and-setup)：渲染失败、与预览不一致、很慢，以及环境错误。

## Studio 应用内

<a id="in-the-studio-app"></a>

应用里多数问题来自它对接的 agent（Claude Code、Codex 等），而不是 HyperFrames 本身。

### 更新如何到达

应用打开时会检查新版本，之后每隔几分钟再查。有新版本时你会收到通知，右下角出现圆形更新按钮，Framey 会指向它：**There's a new update. Click here**。

1. 点更新按钮，下载时按钮会填满。
2. 只要没有任务在跑（agent 运行、导出或安装），应用会自动重启并重新打开你当时的项目，不会丢东西。

要手动检查，打开 **Settings** > **Updates**，选 **Check for updates**。Mac 上菜单栏 **HyperFrames** > **Check for Updates…** 同样有效。有些更新会短片展示新内容。

**Settings** > **Updates** 里的 **Automatic updates** 默认开启：你不在时应用会自行更新。关掉则只有你点击时才更新。

若提示 **The update is taking longer than it should** 或 **The update didn't finish**，点更新按钮选 **Try again** 取消并重试，或 **Download it instead** 到下载页取最新版。**Settings** > **Updates** 的 **Download the latest version** 也会打开下载页。若 **Could not check for updates**，先查网络再试。

### 应用要求登录 HyperFrames

发送请求需要 HeyGen 账号。选 **Continue with HeyGen**，10 分钟内在浏览器完成。若 **Couldn't renew your sign-in** 或 **Couldn't finish signing in**，检查网络（以及 VPN/代理是否覆盖所有应用）。若 **Sign-in timed out**、**Your sign-in expired** 或 **HeyGen didn't sign you in**，选 **Try again**。

### Claude Code 已登出

聊天会显示登录卡片，你的消息会保留。选 **Sign in**，在浏览器完成后消息会自动发送。若 Codex 已就绪，可选 **Use Codex instead** 用 Codex 发送。

Codex 会显示 **Codex is not signed in**。选 **Copy sign-in command**，在终端运行，再 **Try again**。

### Agent 碰到用量上限

聊天会提示例如 **Claude Code hit its usage limit. It resets** 及重置时间。这是你 agent 自己套餐的上限，不是 HyperFrames 的。等到重置后 **Try again**，若另一个 agent 已配置可选 **Switch to Codex**（或 **Switch to Claude Code**）。

若提示 agent **had a problem on its side**，说明对方服务繁忙或宕机，几分钟后再试。

### Claude Code 拦住某一步

**Settings** > **Agent** 里的 **Agent access** 决定 Claude Code 能做什么：

- **Auto**（默认）：在项目内工作并自行拦住有风险的操作。
- **Full access**：可安装、上网、运行任意命令，不做检查。

**Auto** 下若 Claude Code 拒绝，会在运行日志里标为 blocked。若改动依赖那一步，切到 **Full access** 再发一次请求。

### Agent 未安装或无法启动

聊天说 Claude Code **is not installed**。选 **Try again**，应用会替你安装。已安装却起不来时，在 **Settings** > **Permissions** 选 **Reinstall**。手动命令见 [连接你的 agent](./studio-app/connect-your-agent.md)。

### 其他提示

| 聊天提示                            | 做法                                |
| ----------------------------------- | ----------------------------------- |
| **… ran out of room in this chat**  | 选 **Start a fresh session**。      |
| **… needs an update to use** 某模型 | 点聊天里的更新按钮。                |
| **… could not reach the internet**  | 查网络后 **Try again**。            |
| **… could not finish this change**  | **Try again**，或换种说法描述改动。 |

### 工作保存在哪

- **项目**：用户主目录下隐藏的 `.hyperframes-studio` 文件夹。
- **导出视频**：Downloads 文件夹。
- **应用设置与登录**：Mac 为 `Library/Application Support/HyperFrames`，Windows 为 `%APPDATA%\HyperFrames`，Linux 为 `~/.config/HyperFrames`。

每个项目都是普通 HyperFrames 项目文件夹，也可在 [Studio 网页编辑器](./studio/index.md) 与 [命令行](./developers/cli.md) 中打开。

## 预览与浏览器编辑器

<a id="in-the-preview-and-browser-editor"></a>

### 选不中对的元素

- 暂停在它可见的一帧。
- 从 Layers 里选。
- 看是否属于 group 或嵌套 composition。
- 留意画外指示。

### 无法直接编辑

选中的元素可能是生成的、嵌套的，或该操作不支持。

试 Inspector、打开嵌套 composition、把上下文复制给 agent，或做有焦点的源码修改。

### 画布移动变成了动画

检查是否开了自动关键帧。撤销、关掉后再做版式改动。

### 时间线改动落在错误时间

撤销、放大时间线、更精确放 playhead 再试。看 snapping 是否把边界吸到附近 clip 或节拍。

### 预览没更新

- Preview 的 Code 编辑器与可视化控件会自动保存。若改动来自其他编辑器或 agent，确认外部文件已保存。
- 等待项目刷新。
- 看运行 `hyperframes preview` 的终端。
- 预览进程仍健康时可刷新浏览器编辑器。
- 服务停掉时重启 `npx hyperframes preview`。

### 媒体缺失或很慢

确认文件在项目内且路径正确。大媒体准备预览可能需要时间。远程文件可能因访问或跨域限制失败。

### 编辑保存失败

保留错误信息，避免在其上堆更多编辑，能撤销就先撤销。把操作步骤复制给 agent。

### 渲染失败

保留完整错误。跑项目检查，确认 FFmpeg 与源媒体可用，再重试：

```bash
npx hyperframes lint
npx hyperframes check
```

更底层失败继续看 [通用故障排除](./help.md)。

### 预览黑屏但能渲染

浏览器可能解不了源编码，而 FFmpeg 可以。

HyperFrames 通常会生成并使用兼容的预览代理。若仍黑屏：

1. 确认未关闭自动代理；
2. 运行 `npx hyperframes doctor`；
3. 运行 `npx hyperframes lint --verbose` 找受影响文件；
4. 确认源文件存在且可读。

### 视频、图片或音频缺失

优先用项目内本地资源。核对路径、文件名大小写、是否移动或改名。

远程媒体可能因权限、过期 URL 或跨域失败。

### 预览卡顿

常见原因：

- 超大源图；
- 多个大面积 `backdrop-filter` 模糊；
- 动画元素上昂贵的阴影或滤镜；
- 过多大尺寸重叠层。

看是否只发生在某一场景。先缩小过大的媒体、简化昂贵元素，再降低整片质量。

这些问题常出现在 agent 写的或手改过的源码里。

### 盒子在动、视频却冻住

不要直接在 `<video>` 上动画 `width`、`height`、`top`、`left`。

把视频放进 wrapper，动画 wrapper：

```html
<div id="video-wrapper">
  <video src="./assets/video.mp4" style="width:100%;height:100%"></video>
</div>
```

```javascript
tl.to("#video-wrapper", { width: 500, height: 280, x: 1200 }, 2);
```

### 媒体播放不同步

不要在 composition 脚本里调用 `play()`、`pause()` 或设置 `currentTime`。

HyperFrames 掌控媒体播放。用 timing 与 media 属性描述何时播放。

### 合成结束太早

检查解析后的 composition 时长：

```bash
npx hyperframes compositions
```

过短的动画时间轴会让项目在底层媒体结束前收尾。按该 composition 的正确模式延长根 `data-duration` 或时间轴。

### 定时元素一直可见

带定时的可见元素除 timing 属性外还需要 `class="clip"`。

```html
<h1 class="clip" data-start="2" data-duration="5" data-track-index="0">Hello</h1>
```

`npx hyperframes lint` 通常会抓到这一点。

### 动画是静态的

确认动画已 pause，并用准确的 composition ID 注册。

```javascript
const timeline = gsap.timeline({ paused: true });
window.__timelines = window.__timelines || {};
window.__timelines["my-video"] = timeline;
```

`my-video` 必须与 `data-composition-id="my-video"` 一致。

### 用变量改根时长无效

根渲染长度在 composition 脚本运行前就确定了。请直接编写或生成预期的根 `data-duration`。

clip 时长仍可变。见 [Variables](./concepts/variables.md) 了解哪些可安全修改。

### 预览检查了意外的端口范围

启动托管后台预览时，用显式端口指定发现范围：

```bash
npx hyperframes preview --background --port 4567
```

发现会检查 4567–4666。若本项目在范围外有已保存预览，会单独检查那个端口。要把已有托管预览迁到指定端口，加 `--force-new` 停止并替换。不设 `--port` 时，从已保存预览的端口开始发现。

`preview --status --port 4567` 用同样发现范围，范围外已保存端口单独检查。对本项目的多个预览，status 优先精确请求端口，其次已保存端口，再其他匹配。仅当所选服务器确认为该后台预览时，才显示已保存日志路径。若拿不到监听 PID，JSON 里 `pid: null`，文本输出省略 PID。

`preview --stop` 在有会话时只查本项目已保存端口，即使有显式 `--port`。无已保存会话时，`--stop --port 4567` 在 4567–4666 发现预览。关闭等待只检查正在停止的端口。

## 渲染与环境

<a id="renders-and-setup"></a>

### 先查基础项

**1. 查机器**

```bash
npx hyperframes doctor
```

检查运行时、浏览器、FFmpeg 等本地要求。

**2. 查项目**

```bash
npx hyperframes lint
npx hyperframes check
```

**3. 看可见结果**

打开浏览器编辑器或抓关键帧：

```bash
npx hyperframes snapshot --at 0,3,8
```

**4. 给 agent 有用上下文**

复制完整错误，加上你做了什么、期望什么、什么不能变。

选中、画布、时间线、自动保存与仅编辑器失败见 [浏览器编辑器故障排除](./help.md#in-the-preview-and-browser-editor)。

### “No composition found”

项目需要带有效 composition 根的 `index.html`，含 `data-composition-id`、width、height。

新建项目：

```bash
npx hyperframes init my-video
```

或对照当前源码与 [Compositions](./concepts/compositions.md)。

### “FFmpeg not found”

本地视频编码需要 FFmpeg。

```bash
brew install ffmpeg
```

```bash
sudo apt install ffmpeg
```

```powershell
# Download a 64-bit Windows build from:
# https://ffmpeg.org/download.html#build-windows
# Then add its bin directory to PATH.
```

用 `ffmpeg -version` 验证，再跑 `npx hyperframes doctor`。

### Docker 渲染起不来

运行 `docker info`。

确认 Docker 已装、守护进程在跑、用户有权限，且首次拉镜像能连 registry。

### “HyperFrames runtime failed”

启动错误若含 `[thrown at: ...]`，用那些脚本位置找失败代码。短堆栈显示错误起点，能识别时还有 composition 调用点。位置来自浏览器，可能指向打包代码。

### 渲染与预览不一致

查字体、远程媒体、浏览器专属效果，以及实际导出文件。

需要固定渲染环境时用 Docker：

```bash
npx hyperframes render --docker --output output.mp4
```

### 重复场景字体让导出 HTML 很大

嵌入本地字体前，渲染编译器会从生效且无条件的样式里去掉重复的顶层 `@font-face`，保留最后一份，相对其他字体的顺序不变。条件规则与 alternate 样式不动，源码场景文件也不改。

只有 family、`src` 与描述符完全相同的声明算重复。导出仍很大时，让各场景字体规则完全一致，或在共享根样式里只声明一次。

### 每次渲染都多等约 45 秒

从未注册 GSAP 时间轴的 composition 仍会让 producer 等待。Producer 轮询 `window.__timelines[<id>]`，直到 composition player 报告 ready，然后在 `player-ready-timeout`（默认 45 s）后放弃。这是每次渲染的固定成本，降质量或缩小媒体也不会缩短。

声明 composition 没有时间轴：

```html
<div
  data-composition-id="promo"
  data-no-timeline
  data-width="1920"
  data-height="1080"
  data-duration="6"
></div>
```

`npx hyperframes lint` 会把缺失属性报成 `missing_data_no_timeline`。已注册时间轴的 composition 不受影响：时间轴一出现轮询就返回，远早于超时。

若要注册时间轴而不是跳过等待，见 [GSAP animation](./guides/gsap-animation.md)。

### 渲染很慢

下面原因随项目规模变化。若每次都是固定惩罚，先查上面的时间轴轮询。

迭代时：

- 用 draft 质量；
- 全量渲染前先 snapshot；
- 缩小过大源媒体；
- 简化昂贵滤镜；
- 需要前勿提高分辨率或帧率。

调 worker 时可跑 `npx hyperframes benchmark`。

<a id="the-render-is-slow-under-wsl2"></a>

### WSL2 下渲染很慢

WSL2 能把显卡暴露给 Linux，但 headless Chrome 可能用不了，渲染会退到软件渲染，长片或重效果可能慢好几倍。日志会写：

```text
[hyperframes] browserGpuMode probe → software (WebGL unavailable)
[hyperframes] WSL: the GPU check found no hardware GPU, so this render uses software WebGL ...
```

后续行说明 HyperFrames 查了什么。若提示用户不在 `render` 组，加入后重启 WSL 再渲染：

```bash
sudo usermod -aG render $USER
# then, in Windows PowerShell:
wsl --shutdown
```

仍用不了 GPU 就在 Windows 上渲染。把项目拷到 Windows 盘（如 `C:\Users\you\renders\my-video`），在 PowerShell 跑同样命令，Chrome 经 Direct3D 用显卡：

```powershell
npx hyperframes render --output final.mp4
```

从普通 Windows 文件夹运行，不要用 `\\wsl.localhost\...` 路径。

### 期望 HDR 却收到 SDR

HDR 需要支持的输出与正确的源色彩元数据。MP4 是常见 HDR 路径；WebM、MOV 可能回退 SDR。

只有整条源与交付工作流都面向 HDR 时才用 `--hdr`。交付前读 [HDR rendering](./guides/hdr.md)。

## 仍然卡住

运行：

```bash
npx hyperframes info
```

然后搜 [GitHub issues](https://github.com/heygen-com/hyperframes/issues)，或开报告附上：

- 确切错误；
- 复现步骤；
- HyperFrames 版本与操作系统；
- 发生在预览、检查还是渲染；
- 能分享时请附小项目。

不要包含密钥、私有媒体或 access token。

<a id="share-feedback"></a>

## 分享反馈

有用的反馈说明你想要的成果，以及什么拦住了你。

### 与 HyperFrames 团队聊聊

你在用 HyperFrames 做什么？我们很想了解你在创作什么、卡在哪、哪里不该这么难。

[预约与 HyperFrames 团队 30 分钟轻松交流](https://calendar.google.com/calendar/u/0/appointments/schedules/AcZssZ2cSpKoDgmcmRrgekrnrgqmvPT8W6F2Zg6e7MY7IJqaZKwpn_I0NdTHkN390iguMepE_NVg8ezb?gv=true)。无需准备，这是产品调研，不是销售电话。

### 从命令行发反馈

在 HyperFrames 项目里运行：

```bash
npx hyperframes feedback --rating 7 --comment "The render finished, but the captions were missing."
```

评分 0–10。评论可选，具体例子通常比单分数更有用。

只有评论、没有评分时，相当于无分报告（HyperFrames 尚不能做的事），不计入评分：

```bash
npx hyperframes feedback --comment "MISSING FEATURE: trim a clip from the timeline | WORKAROUND: none"
```

### 报告可复现 bug

项目可公开分享时用 `--file-issue`：

```bash
npx hyperframes feedback \
  --rating 3 \
  --comment "The timeline freezes when this GSAP scene is opened." \
  --file-issue
```

> [!WARNING]
>
> 此流程上传前会确认，会把所选项目目录传到公开 URL。
> 不是隐私清理工具，可能包含该项目大部分内容。最稳妥是只把复现所需文件拷到干净文件夹，检查后用 `--dir` 指定。切勿公开私有媒体、客户数据、凭证或密钥。

HyperFrames 会在浏览器打开准备好的 GitHub issue。提交前请自行审阅，不会自动发帖。

也可 [直接开 GitHub issue](https://github.com/heygen-com/hyperframes/issues)。

### 附上足够证据

有用报告包含：

- 你想做什么；
- 用的操作或命令；
- 你期望什么；
- 实际发生什么；
- 确切错误信息；
- 是否每次如此；
- 视觉问题附截图或短视频；
- 安全时可附小项目。

不要包含 API key、access token、凭证、私有媒体或客户信息。

### 关于反馈数据

HyperFrames 可能在渲染后或 Studio 会话中偶尔弹出短评分提示，可忽略或关闭。

反馈可含评分、可选评论与用于理解问题的基本环境信息；不含 composition HTML、视频文件、项目名、文件路径，也不含环境变量值（[`telemetry`](./packages/cli.md#telemetry) 下列出的短 agent/应用名除外，如其他应用启动 CLI 时的 `client=example-app/1.2.3/stable`）。应用为已登录用户启动时，报告还可带应用通过 `HYPERFRAMES_FEEDBACK_EMAIL` 设置的邮箱，以及是人还是 agent 写的。

关闭 CLI telemetry：

```bash
npx hyperframes telemetry disable
```

同时也会停反馈提示，并让该安装退出任何 [canary rollout](./contributing/canary-rollouts.md)——不上报任何东西的安装不会被选进分阶段发布。

Studio 反馈与 CLI 设置分开控制。

## 相关主题

- [安装 Studio 应用](./studio-app/index.md)
- [完成并分享视频](./guides/export-and-share.md)
- [Figma 集成](./guides/figma.md)
- [通过 AI 聊天创作](./guides/mcp.md)
- [渲染视频为 MP4](./guides/export-and-share.md)

---

**原文：** [Troubleshooting](https://hyperframes.heygen.com/help)  
**源文件：** `_raw/help.md`
