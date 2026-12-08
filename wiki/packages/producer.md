# @hyperframes/producer

> 从 Node.js 渲染 HyperFrames 项目。

`@hyperframes/producer` 拥有完整渲染管线：编译项目、捕获帧、编码视频并混音。

当渲染属于你自有的 Node.js 服务或作业运行器时使用它。本地脚本或终端工作流请改用 [`npx hyperframes render`](../developers/cli.md)。

```bash
npm install @hyperframes/producer
```

## 渲染单个项目

`createRenderJob()` 描述渲染。`executeRenderJob()` 接收该 job、项目目录与输出路径。

```ts
import { createRenderJob, executeRenderJob } from "@hyperframes/producer";

const job = createRenderJob({
  fps: 30,
  quality: "standard",
  format: "mp4",
});

await executeRenderJob(
  job,
  "./my-hyperframes-project",
  "./renders/video.mp4",
  (currentJob, message) => {
    console.log(`${Math.round(currentJob.progress)}% ${message}`);
  },
);
```

入口文件默认为 `index.html`。项目使用不同入口 composition 时设置 `entryFile`。

```ts
const job = createRenderJob({
  fps: { num: 30000, den: 1001 },
  quality: "high",
  entryFile: "compositions/launch.html",
});
```

## 选择输出

| Format         | 最适合                   | 音频            |
| -------------- | ------------------------ | --------------- |
| `mp4`          | 默认交付与网页播放       | AAC             |
| `webm`         | 网页透明视频             | Opus            |
| `mov`          | 编辑器用透明 ProRes 4444 | AAC             |
| `gif`          | 小型无声预览             | 无              |
| `png-sequence` | 供下游管线的无损帧       | 需要时 AAC 副轨 |
| `hls`          | 从播放列表目录的 VOD 流  | AAC rendition   |

HDR 输出可通过 `hdrMode` 用于 MP4。透明格式以 SDR 渲染，因 HDR 与 alpha 并非一条受支持的输出路径。

`chromaSubsampling: "444"` 渲染全分辨率色彩的 SDR MP4 母版（H.264 yuv444p、无损 PNG 捕获）。它需要软件编码器，在 `useGpu`、HDR 输出、其他格式与分布式渲染时会被拒绝，且许多播放器无法解码。见 [4:4:4 母版](../guides/rendering.md#444-masters)。

```ts
const job = createRenderJob({
  fps: 30,
  quality: "high",
  format: "mp4",
  hdrMode: "auto",
});
```

源与交付约束见 [HDR 渲染](../guides/hdr.md)。

### HLS

`format: "hls"` 将 HLS VOD 流写入 `outputPath`（目录）：`master.m3u8`、`video.m3u8` 与 `video_NNNNN.ts`，composition 有音频时另有 `audio.m3u8` 与 `audio_NNNNN.ts`。编码与 MP4 相同（H.264 + AAC）— 封装步骤仅将其 stream-copy 进分片。

```ts
const job = createRenderJob({
  fps: 30,
  format: "hls",
  hlsSegmentSeconds: 4,
});
```

除最后一段外，各分片长度恰好为 `hlsSegmentSeconds`，因为编码器 GOP 锁定为 `round(fps × hlsSegmentSeconds)` 帧，使每段以关键帧开头。HLS 仅 SDR（拒绝 `hdrMode: "force-hdr"`），拒绝 GPU 编码（GPU 编码器忽略关键帧锁定），且不可用于分布式渲染、Lambda 或 Cloud Run。

## 要求特定输出尺寸

服务可在渲染配置或 HTTP 请求中设置 `expectedOutputDimensions: { width: 1280, height: 720 }`。producer 在打开捕获浏览器前检查编译后的 composition 与任何输出分辨率缩放。不匹配会以 `OUTPUT_DIMENSIONS_MISMATCH` 失败；该选项不会缩放 composition。

成功的 job 与 HTTP 完成响应在运行此检查时包含 `outputDimensionsChecked: true`。分布式规划接受同一选项，并通过 `onPlanned` 报告确认。要求此合约的调用方必须拒绝缺失的确认，包括对较旧 producer 版本的响应。

## 检查输出校验

输出时长匹配并不能证明每一预期帧都存在。WebM 与 HLS 常在元数据中省略帧计数。无可用计数时 producer 跳过帧计数检查，继续检查时长与请求尺寸。

在 `createRenderJob()` 中设置 `debug: true`，或使用 `npx hyperframes render --debug`，以在渲染工作目录保留 `render.log`。每当跳过此检查时，其 `artifact_frame_count_unavailable` 调试事件记录输出路径与预期帧数。正常输出保持安静；自定义 `logger` 也可通过其 `debug` 方法收集该事件。

## 参考背景

完成的 job 暴露 `reference_background`。进程内本地渲染结果、阻塞与流式 producer 响应，以及分布式 plan 与组装结果均携带同一附加字段：

```json
{ "reference_background": { "kind": "solid", "rgb": [10, 46, 138] } }
```

该值描述规范初始影片状态下 composition 根及其周围页面背景。它在透明捕获改变样式之前从 Chromium 的计算样式读取，而非从渲染帧或内层面板推断。分布式分块保留 plan 的参考；它们不在每个分块边界选择不同参考。

| Kind                    | 含义                                             |
| ----------------------- | ------------------------------------------------ |
| `solid`                 | 不透明计算背景，三个 0–255 的整数 sRGB 分量。    |
| `none`                  | 明确建立的 `background: none` 声明且无有效绘制。 |
| `unsupported_non_solid` | 有效背景图或渐变。                               |
| `unknown`               | 缺失、未解析、变化、半透明或其他不确定的背景。   |

单独的计算透明色**不能**建立 `none`。未声明背景、作者透明色，或无法证明缺失的不可访问样式表仍为 `unknown`。渐变与图像从不被替换为下层颜色。消费者必须保留不确定结果，而非当作默认色或空白帧证明。

进程内本地渲染从已打开的 session 读取。Docker CLI 包装器当前不返回子进程的结果元数据。分布式规划即使对时长已静态解析的 composition 也会打开仅用于检查的页面。它不要求 WebGPU、不运行 BeginFrame 存活检查，也不在该页面对账媒体。不可用浏览器或检查失败会产生 `unknown`，但不会拒绝其他有效的静态 plan。该值存储在执行计划制品中，不会加入哈希 v2 传输 manifest，因此较旧读取器与物化器保持兼容。

## 取消渲染

将 abort signal 传给最后一个参数：

```ts
const controller = new AbortController();

await executeRenderJob(
  job,
  "./my-hyperframes-project",
  "./renders/video.mp4",
  undefined,
  controller.signal,
);

// 从你的取消路径调用 controller.abort()。
```

已中止的渲染抛出 `RenderCancelledError`。启用 `strictness: "strict"` 时，正确性警告也可阻止渲染。

## 远程脚本与样式表

渲染前，producer 下载 composition 的远程 `<script src>` 文件，以及来自 Google Fonts 以外主机的样式表，并内联它们，使渲染不再依赖网络。一次编译最多下载 32 个不同脚本地址与 32 个不同样式表地址。链接更多任一类型的 composition 会在下载该类型任一文件之前被拒绝，错误会标明数量。样式表在读取内容前即计入，因此仅含布局规则的表也算。Google Fonts 链接由字体步骤处理且不计入。主机自行提供的脚本（如 `HYPERFRAMES_GSAP_VENDOR_DIR` 指向 GSAP 文件夹）仅当标签的 integrity 元数据与该副本不匹配且必须下载时才计入。

这些下载共享一个 60 秒窗口，从第一次下载开始。届时仍待处理的任一下载会像不可达文件一样失败，其标签保持原样。字体文件与其他资源保留各自的单请求时限。

## 构建渲染服务

包导出 Hono 应用与服务器辅助：

```ts
import { startServer } from "@hyperframes/producer";

await startServer({ port: 8080 });
```

浏览器请求（携带 `Origin` 或 `Sec-Fetch-Site` 头）仅在 IP 地址、`localhost` 或 `*.localhost` 名下被接受，因此将自有域名指向该服务器的页面无法启动渲染或 lint。若浏览器通过代理名访问服务器，在 `allowedHosts` 或逗号分隔的 `PRODUCER_ALLOWED_HOSTS` 中列出该名。无这些头的请求（如 curl 或其他服务）不受影响。

除 `/health` 外每条路由需要 `Authorization: Bearer <token>`。用 `authToken` 或 `PRODUCER_AUTH_TOKEN` 设置 token。若未设置，`startServer` 会为本次运行生成一个，写入 `~/.hyperframes/producer/<port>.token`（或 `authTokenFile`、`PRODUCER_AUTH_TOKEN_FILE`），仅运行服务器的账户可读，并记录该路径。任意本地账户、容器或程序可达 loopback 端口，因此服务器从不在无 token 时监听。除非传入 `hostname` 或设置 `PRODUCER_HOST`，否则监听 `127.0.0.1`，且除非你自行设置 token，否则拒绝任何其他地址。无 `authToken` 的 `createProducerApp` 与始终如此的 `createRenderHandlers` 不校验调用方：仅在你自有认证之后提供它们。

`startServer` 还在第二端口 `PRODUCER_HEALTH_PORT`（默认 `9848`）响应 `GET /health`，在独立线程中，以便渲染占用主线程时健康探测仍能得到应答。该端口与服务器本身监听同一地址，因此默认仅 loopback：来自其他主机的探测需要 `hostname` 或 `PRODUCER_HOST` 设为该主机可达的地址，且也需要 token。数秒内未发送完整请求或空闲的连接会被关闭，开放连接上限 64。设置 `PRODUCER_DISABLE_HEALTH_WORKER=1` 可关闭第二端口。

请求的 `projectDir`（含符号链接）必须解析到 `projectsDir`（`PRODUCER_PROJECTS_DIR`，默认：工作目录）内。其 `entryFile` 须留在该项目内，`outputPath` 须在 `rendersDir`（`PRODUCER_RENDERS_DIR`，默认：OS 临时目录中的新私有文件夹）内。除非设置 `allowDebug` 或 `PRODUCER_ALLOW_DEBUG=1`，否则拒绝 `debug: true`。`createProducerApp` 默认应用这些路径与 debug 检查。`createRenderHandlers`（用于在你可信服务内挂载 handlers）仅在 `confineRequests: true` 时应用它们。

更大 workload 时，`@hyperframes/producer/distributed` 入口暴露三项渲染活动 — `plan`、`renderChunk` 与 `assemble`。你的编排器仍负责调度、重试、存储与网络。

渲染他人项目的服务应设置 `PRODUCER_RESTRICT_PAGE_NETWORK=true`。渲染浏览器此时只能到达自有项目服务器与公网 IPv4：页面、frame、worker、WebSocket 与 WebRTC 等发送的其余流量经本地代理，该代理检查名称解析的每个地址并连接已检查的地址。被拒绝的请求像任何其他不可达资源一样失败。加载本机或自有网络资源的本地渲染可保持未设置。

若唯一出口是 egress 代理，将 `HYPERFRAMES_CAPTURE_PROXY` 设为其 `http://` URL（与 `capture` 相同）。本地代理随后按主机名将所有浏览器请求发往该代理，egress 代理必须自行拒绝私有与内部目标。

该设置接受 `true`、`1`、`yes` 或 `on`（任意大小写）开启限制，`false`、`0`、`no` 或 `off` 关闭。任何其他值会开启限制并记录警告，因此拼写错误不会让渲染服务保持开放。

限制开启时，视频或音频 URL 在 FFmpeg 读取前经相同地址检查下载。FFmpeg 以 URL 读取的文件（如项目视频的签名存储 URL）必须是 MP4、WebM 或 WAV 等自包含容器。媒体文件名下的播放列表、manifest 或 concat 列表会被拒绝。

若网络路由非 RFC 私有范围（如集群 pod 段），用 `PRODUCER_NON_PUBLIC_CIDRS`（逗号分隔列表，如 `192.160.0.0/16`）添加。资源下载与渲染浏览器也会拒绝这些地址。格式错误的条目会拒绝所有地址而非跳过，并记录警告。

`hyperframes render --docker` 在运行它的 shell 中已设置时，将两项设置传入渲染容器。未设置时，容器的渲染页可到达容器网络可达的任何地址，含私有地址。

## 相关主题

- [选择渲染基础设施](../deploy/overview.md) — 在本地、服务器、Temporal、AWS 或其他适配器间决策。
- [@hyperframes/engine](./engine.md) — 更低层的捕获与编码原语。
- [@hyperframes/core](./core.md)
- [@hyperframes/sdk](./sdk.md)

---

**原文：** [@hyperframes/producer](https://hyperframes.heygen.com/packages/producer)
**源文件：** `_raw/packages__producer.md`
