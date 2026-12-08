# 从命令行渲染

> 检查项目，并渲染 MP4、MOV、WebM、GIF 或 PNG 输出。

浏览器编辑器是导出项目最简单的地方。当 agent、脚本、CI 任务或高级交付流程需要控制渲染时，使用命令行。

<video aria-label="One command turns the project into an MP4" src="https://static.heygen.ai/hyperframes-oss/docs/images/showcase/render-loop-demo-v2.mp4" poster="https://static.heygen.ai/hyperframes-oss/docs/images/showcase/render-loop-demo-v2.jpg" playsInline preload="metadata" />

完整循环：项目、渲染命令、进度，以及成品文件播放。示例中的 flag 是人们真正会用到的——格式、分辨率、帧率、质量。

## 从 Studio 导出 GIF

打开 **Renders** 面板，选 **GIF**，设置循环次数，再点 **Export**。用 `0` 无限循环，或用 `1` 到 `65535` 的整数做有限循环。GIF 导出无音频，上限 30 fps；选中 GIF 时 60 fps 选项会禁用。完成的 GIF 可在渲染列表中预览、打开、下载或删除。

## 渲染普通视频

在项目文件夹中：

```bash
npx hyperframes render --output final.mp4
```

若省略 `--output`，HyperFrames 会把结果写到 `renders/` 下。

常规流程：

```bash
npx hyperframes lint
npx hyperframes check
npx hyperframes render --output final.mp4
```

`lint` 检查项目结构。`check` 在浏览器中打开项目，查找运行时、布局、运动、媒体与对比度问题。

## 选择格式

| 格式         | 用于                          |
| ------------ | ----------------------------- |
| MP4          | 常规分享、发布与交付          |
| MOV          | ProRes 工作流与透明剪辑中间件 |
| WebM         | Web 交付与透明叠加            |
| GIF          | Issue、PR 与文档中的短预览    |
| PNG sequence | 逐帧交接给合成软件            |
| HLS          | 从播放列表目录做 VOD 流       |

示例：

```bash
# 透明 Web 叠加
npx hyperframes render --format webm --output overlay.webm

# ProRes 剪辑文件
npx hyperframes render --format mov --output master.mov

# 短循环预览
npx hyperframes render --format gif --fps 15 --output preview.gif

# 目录中的 RGBA 帧
npx hyperframes render --format png-sequence --output frames

# 目录中的 HLS VOD 流
npx hyperframes render --format hls --output stream
```

GIF 无音频且透明度有限。正常播放优先用 MP4 或 WebM。

### 透明视频

用 WebM 做透明 Web 叠加，或用 MOV 做 ProRes 4444 剪辑中间件。输出需要保持透明的地方，不要给 composition 背景上色；不透明的 `html`、`body` 或全画幅背景会编码为可见像素。

```bash
npx hyperframes render --format webm --output overlay.webm
npx hyperframes render --format mov --output overlay.mov
```

MP4 是常规不透明交付格式。渲染透明度后，请在对比背景下检查文件，而不要信任总把 alpha 背后显示为黑色的播放器。

对 VP9 WebM，`ffprobe` 报 `pix_fmt=yuv420p` 本身并不表示透明度丢失。FFmpeg 默认 VP9 解码器也可能从含 alpha 的文件产出不透明图。检查某一帧时，在输入**之前**显式选择支持 alpha 的解码器：

```bash
ffmpeg -c:v libvpx-vp9 -i overlay.webm -frames:v 1 -pix_fmt rgba overlay-frame.png
```

在棋盘格或对比背景下查看 PNG。若仍不透明，与 composition 的 PNG-sequence 输出对比，确认透明度是否在视频编码前就已缺失。

### HLS 流输出

`--format hls` 将 HLS VOD 流写入输出**目录**：`master.m3u8`、`video.m3u8` 与 `video_NNNNN.ts`；若 composition 有音频，还有 `audio.m3u8` 与 `audio_NNNNN.ts`。视频与音频编码与 MP4 相同，仅交付容器不同；打包是流拷贝而非二次编码。

```bash
npx hyperframes render --format hls --output stream
npx hyperframes render --format hls --hls-segment-seconds 6 --output stream
```

除最后一段外，分段长度恰好为 `--hls-segment-seconds`（默认 4），且每段从关键帧开始。HLS 输出仅为 SDR，因此拒绝 `--hdr`；也拒绝 `--gpu`，因为 GPU 编码器会忽略固定长度分段所依赖的强制关键帧锁定。云渲染（`lambda`、`cloudrun`）尚不提供 HLS。

## 输入视频编解码器

浏览器编辑器、预览、`check` 与已发布项目通常会为 Chrome 无法可靠解码的本地视频（含常见 HEVC 与 ProRes）创建缓存的浏览器代理。原文件留在项目中，并仍是渲染源。

若片段仅在预览中黑屏，请保持自动代理开启，确认源在本地，并运行 `npx hyperframes check`。仅当浏览器已支持该源，或你在诊断代理本身时，才关闭代理。

## 选择质量与帧率

默认 `looks` 质量（CRF 16）适合大多数成片。MOV 是剪辑中间件：默认 ProRes 4444 带 alpha；除非 `--prores-profile` 选了更小的 4:2:2 配置（`hq`、`422`、`lt` 或 `proxy`），后者无 alpha，透明区域渲染为黑。`--crf` 与 `--video-bitrate` 不映射到 ProRes，MOV 会拒绝；需要这些控制时选 MP4 或 WebM。

```bash
npx hyperframes render --format mov --prores-profile hq --output edit.mov
```

交付给播放器或平台时，MP4 渲染还可设置关键帧间隔与峰值码率。`--keyframe-interval 2` 至少每两秒一个关键帧。`--max-bitrate 8M` 封顶峰值，质量目标仍决定其余部分；`--buffer-size`（默认两倍封顶）设定测量窗口。省略则编码不变。在 Lambda 上，间隔是上限（拼接分块会加关键帧），封顶按分块生效，因此拼接可能突发到一个 buffer。

```bash
npx hyperframes render --keyframe-interval 2 --max-bitrate 8M --output delivery.mp4
```

```bash
# 更快的审阅版
npx hyperframes render --quality draft --output review.mp4

# 更大的最终母带
npx hyperframes render --quality high --output master.mp4

# 显式帧率
npx hyperframes render --fps 60 --output final-60fps.mp4
```

仅在源或目标需要时提高帧率。帧更多，渲染更久。

CLI 在存在 `data-fps` 时使用 composition 的该值，否则默认 30 fps。

运动模糊没有开启 flag。在 composition 根上加 `data-motion-blur="on"`，每次渲染都会模糊；`--page-motion-blur off` 则清晰渲染。见 [运动模糊](./motion-blur.md)。

## 4:4:4 母带

MP4 输出在每个方向以半分辨率存储色彩（4:2:0）。细彩色文字、UI 描边与高饱和边缘可能发软或带边。对以文字与 UI 为主的母带，用全分辨率色彩渲染：

```bash
npx hyperframes render --chroma-subsampling 444 --output master.mp4
```

这会编码为 H.264 High 4:4:4 Predictive（yuv444p），并以无损 PNG 采集每一帧，因为 Chrome 的 JPEG 采集在 Linux 与截图采集上已是 4:2:0。渲染更慢：测试中文字与 UI composition 约是默认的两倍，全画幅素材约 3.5 倍，因为图像越细 PNG 编码越贵。

在相同 CRF 相对无损母带测量时，彩色文字的色度 PSNR 约升 16 dB，UI 屏录约升 13 dB，而相机素材与渐变无明显变化。素材主导的视频请保持默认。

`444` 仅支持软件编码器的 SDR MP4。与 `--gpu`、`--hdr` 及其他格式一起会被拒绝。分布式渲染（含 Lambda 与 Cloud Run）只编 4:2:0，并拒绝 `chromaSubsampling` 为 `"444"`。

许多播放器无法解码 4:4:4，因此用于母带与剪辑交接，而不是直接发布：

| 播放器                                   | 4:4:4 MP4                                 |
| ---------------------------------------- | ----------------------------------------- |
| Chrome 155 (Windows)                     | 可播                                      |
| Edge 155 (Windows)                       | 可播                                      |
| Firefox 157 (Windows)                    | 不可播（无 YUV 4:4:4 解码器）             |
| VLC 3.0 (Windows)                        | 可播                                      |
| Windows Media Player / Media Player 应用 | 不可播（“unsupported encoding settings”） |
| Safari (iOS 26.6)                        | 可播                                      |
| Safari 26.6 (macOS 26.6)                 | 可播                                      |
| QuickTime / AVFoundation (macOS 26.6)    | 可播                                      |

以上以 H.264 High 4:4:4 Predictive、8-bit、1920×1080 测试。默认 4:2:0 输出上述播放器均可播。

## 本地或 Docker

本地渲染是常规选择：

```bash
npx hyperframes render --output final.mp4
```

启动快，并可使用计算机的浏览器 GPU。在 WSL2 上 Chrome 可能够不到 GPU；见 [WSL2 下渲染很慢](../help.md#the-render-is-slow-under-wsl2)。

当需要受控的 Chrome、FFmpeg 与字体环境时用 Docker：

```bash
npx hyperframes render --docker --output final.mp4
```

Docker 增加启动与基础设施开销。对 CI 与可复现生产环境有用，不是每次最终渲染的硬性要求。

## 渲染另一个 composition

默认渲染根 `index.html`。要针对另一个独立 composition：

```bash
npx hyperframes render \
  --composition compositions/intro.html \
  --output intro.mp4
```

使用 `<template>` 包装的嵌套 composition 应通过包含它们的根 composition 渲染。

## 批量与云端

若有多个变量驱动的版本，用批量渲染。远程基础设施则用 HyperFrames cloud、AWS Lambda 或 Google Cloud Run。

这些流程涉及输出命名、凭证、并发与基础设施选择。从 [CLI 指南](../developers/cli.md) 起步；需要全部 flag 时用完整 [CLI 参考](../packages/cli.md)。

## 渲染溯源

渲染后的视频带有两个容器元数据标签，说明是哪个工具写的文件：

```bash
ffprobe -v error -show_entries format_tags -of json out.mp4
```

```json
{ "hyperframes_renderer": "hyperframes", "hyperframes_version": "0.7.107" }
```

仅此而已。标签只点名渲染器及其版本，不含文件路径、用户名、机器名、项目名或 composition 任何信息。它们是容器元数据，不是可见水印，因此视频像素不变。Matroska 读取时会把标签名大写，因此 `.webm` 会报 `HYPERFRAMES_RENDERER`。

随时可剥离：

```bash
ffmpeg -i out.mp4 -map_metadata -1 -c copy clean.mp4
```

> [!NOTE]
>
> 这些标签是未认证的诊断提示，不是来源证明。它们是普通未签名容器键，任何人都可用一条 `ffmpeg -metadata` 写出同样两个值：有标签只表示文件*声称*是 HyperFrames 输出，不表示 HyperFrames 写过它。无标签同样说明不了什么，因为重编码、remux 或丢弃未知键的工具都会剥掉它，旧版本渲染的文件也从未带过。把它当作支持与调试的“大概是谁产出的”提示，绝不要当作真实性、归属或许可检查。可验证溯源需要 C2PA 等签名声明。

## 让 agent 选对输出

上面的 flag 正是 agent 会替你设置的。在请求中说明需要什么，它会挑选。默认（MP4、1920×1080、30fps、`looks` 质量）刻意够好，所以多数技巧是知道何时*不要*再要更多。

### 质量档位

按名称说档位，agent 会选匹配的编码预设——你无需指定 CRF 或编码器速度：

| 这样说                   | 档位                    | 最适合                   |
| ------------------------ | ----------------------- | ------------------------ |
| "draft" / "quick render" | `draft`                 | 仍在判断剪辑时的快速迭代 |
| 什么都不说               | `looks`（默认，CRF 16） | 成片：1080p 视觉无损     |
| "final" / "high quality" | `delivery`              | 要交接的母带             |

档位用编码时间换保真度。`looks`（默认）在 1080p 已接近视觉无损，因此把 `delivery` 留给真正要交接的母带，迭代时放心用 `draft`。

- **避免：** `render everything at high quality`
- **改为：** `draft renders while we iterate, then one high-quality final` —— 慢编码只花一次，用在你已批准的剪辑上

### 格式

MP4 是默认，也几乎总是正确答案——到处都能播。仅当交付目标需要时才要别的容器：

> Render this as a transparent WebM overlay.

> Export a MOV I can drop into Premiere with the background knocked out.

透明度有容器层级，取舍真实存在：

| 要求               | 得到                 | 注意                                                                                |
| ------------------ | -------------------- | ----------------------------------------------------------------------------------- |
| "transparent MOV"  | ProRes 4444 带 alpha | 剪辑级选择（Premiere、Final Cut、Resolve、After Effects）。文件大——对中间件属预期。 |
| "transparent WebM" | VP9 带 alpha         | 小，但**只有浏览器解码 alpha**——每个视频编辑器都会把透明区域渲成黑。仅浏览器播放。  |
| "PNG sequence"     | 无损 RGBA 帧         | 用于 After Effects / Nuke / Fusion 合成。体积最大。                                 |

透明度也只有在设计留有可透视空白时才有意义。Lower third、订阅卡或 logo sting 多数是空画布——透明度让它叠在其他素材上。全画幅场景（边缘到边缘背景、满幅视频、自带底图的标题卡）没有可透明处；请求会产出与不透明版看起来相同、却更大且播放面更少的文件。

- **避免：** `render my full-screen product promo as a transparent WebM`
- **改为：** `render the promo as MP4; export just the lower-third overlay as transparent WebM` —— 透明度属于要*叠在*其他素材上的层，不是成品全画幅片子

<video aria-label="Overlay spotify preview" src="https://static.heygen.ai/hyperframes-oss/docs/images/prompting/overlay-spotify-preview.mp4#t=0.1" loop playsInline preload="metadata" />

_透明 VP9 WebM 叠加在棋盘格上预览。从 CLI 验证 alpha：VP9 把 alpha 存在带外，因此在 ffprobe 中找 ALPHA_MODE=1（只查 pix_fmt 会假阴性），或用 ffmpeg alphaextract 提取。_

> [!NOTE]
>
> 透明渲染还取决于 composition 未设置 `html` / `body` 背景——只有未上色处才透出来。skills 会处理；手工写叠加层时见本页 [透明视频](#透明视频)。

### 分辨率与帧率

默认 1920×1080、30fps。提高二者都会真实耗时，且常因习惯而非需要而提出。

**4K** 是渲染时 flag——composition 保持创作尺寸，Chrome 超采样到 3840×2160。这让任意缩放下的文字、SVG 与 CSS 更锐，但对已锁在像素网格上的内容无帮助：1080p `<video>`、固定尺寸 `<canvas>` 或低于 4K 的图片不会因此增加细节。也不是免费的——4K 渲染大约**每帧慢 4×**，文件大约**大 3–5×**。仅在交付面真正需要时（4K 显示、客户规格）再要求，不要条件反射。

> Render this at 4K for the trade-show display.

**帧率**同理：60fps 使引擎采集与编码的帧翻倍。对面向高刷新屏的快速 motion graphics 值得；对访谈或慢标题序列则浪费。

- **避免：** 对要上 Instagram 的片段说 `render in 4K 60fps` —— 平台反正会再转码，你白付了慢渲染
- **改为：** 社交什么都不说；仅当目标真正能解析时才点名 `4K`（或 `60fps`）

> [!WARNING]
>
> 若干 4K 约束会在开始前就阻止渲染（均见 [4K 指南](./4k-rendering.md)）：目标须与 composition 宽高比一致（任意比例：1080p→4K 为 2×，1440p→4K 为 1.5×），且**一次不能同时做 4K 与 HDR**。两者都要时，在 composition 分辨率渲 HDR，再单独放大。

### HDR

HDR 输出是 **HDR10 MP4**（H.265 10-bit，BT.2020），且*由源驱动*——仅当 composition 实际引用 HDR 媒体（标 BT.2020 且带 PQ/HLG 传递的视频，或 16-bit PNG）时才会走 HDR。文字、渐变与 GSAP 动画不是 HDR 源；全由它们构成的 composition 没有可渲的 HDR。

> This composition has an HDR drone clip — render it as HDR10.

默认会自动检测 HDR；项目中有真实 HDR 源时通常什么都不用说。仅在覆盖探测时才显式强制：

- "force HDR" → 即使未检测到 HDR 源也强制 HDR 路径
- "force SDR" → 即使有 HDR 源也强制标准范围

HDR **仅 MP4**（透明 MOV/WebM 请求会回退到 SDR），且 **Lambda 不可用**（分布式渲染仅 SDR）。源要求与验证见 [HDR 指南](./hdr.md)。

### 渲染跑在哪里

本地渲染是默认，也是整个迭代循环的正确选择。仅当单机成为瓶颈时再上云：

> Render this on Lambda.

这会走 HyperFrames 的 AWS Lambda 路径，把渲染扇出到许多并行 worker。适合**对单机过长或过大**的渲染——多分钟视频、4K 母带或大批并行批次——并需先配置好 AWS 凭证。开发循环请留在本地 `render`；往返比任何云派发都快。Lambda 仅 SDR（无 HDR），按算力时间计费；[AWS Lambda 指南](../deploy/aws-lambda.md) 覆盖设置、成本形态与保守并发默认。

- **避免：** `set up Lambda so I can preview edits faster` —— 云派发给本就很快的本地循环加延迟
- **改为：** `render the final 3-minute 4K cut on Lambda` —— 才是值得扇出的工作量

Lambda 不是唯一远程目标。**HeyGen 托管云渲染**（[指南](../deploy/cloud.md)）完全省去基础设施——无需配置 AWS 账户；**Google Cloud Run**（[指南](../deploy/gcp-cloud-run.md)）适合栈已在 GCP 上时。点名你要的那一个（“render this on Cloud Run”）；路由是显式的，从不推断。

### 在提交慢渲染前先预览

避免浪费 `high`/4K/HDR 渲染最便宜的办法，是先判断画面。skills 遵循的习惯：

1. 保持 `preview` 运行并 scrub 时间轴——与渲染同一运行时，所见即所得。
2. 需要真实文件检查时用 `draft` 渲染迭代。
3. 仅当剪辑锁定后，再要最终档位 / 分辨率 / 格式。

- **避免：** 对还没从头到尾看过的剪辑说 `render the final 4K HDR master`
- **改为：** `draft render so I can check timing` → 批准 → `now the 4K final`

> [!TIP]
>
> 渲染设计上由用户把关——agent 会在预览处暂停，仅在你批准后渲染。利用这个暂停在支付昂贵导出前锁定剪辑。

## 若渲染失败

运行：

```bash
npx hyperframes doctor
npx hyperframes lint
npx hyperframes check
```

保留第一条确切错误，而不只是最终的 “render failed”。下一步见 [故障排除](../help.md)。

渲染会拒绝任何大于 16 MB 的 composition HTML（入口或子 composition）。错误码为 `COMPOSITION_TOO_LARGE`。把图片、字体与数据放在单独文件并用路径引用，而不是内联。

同一错误也会拒绝子 composition 挂载合计超过 64 MB composition HTML、超过 10,000 次挂载，或这些挂载复制超过 100,000 个元素的渲染。每次挂载都计数，包括同一文件的每次重复以及嵌套挂载。为这些挂载生成的脚本与作用域样式另有 64 MB 上限。挂载文件中每个内联脚本都会包上几 KB 的作用域代码，每条样式规则会加上宿主的 `data-composition-id` 前缀。许多小内联脚本，或长 composition id 配许多样式规则，可能触顶。合并小脚本与规则，或保持 id 短。

Studio 预览以及组装项目的 CLI 命令（如 `validate` 与 `compare`）以相同错误码应用相同限制。Studio 会在预览位置显示错误。

渲染服务器在独立线程上编译每个 composition，超过 10 分钟会停止，错误码 `COMPILE_TIMEOUT`。重试同一 composition 会同样失败。真实 composition 几秒内编译完，因此通常意味着极大页面或极多样式规则/媒体标签。运维可用 `HYPERFRAMES_COMPILE_TIMEOUT_MS` 改限制。

当 composition 自身脚本在页面启动时抛错，且它发起的每个脚本与数据请求都已应答时，渲染服务器错误带码 `COMPOSITION_SCRIPT_FAILED`。再渲同一 composition 同样失败，因此请修脚本。当脚本未能加载，或该次渲染中 `fetch`/XHR 失败时，错误无码，因为文件可达后另一次渲染可以成功。缺失图片或字体不改变这一点。

当渲染仅被“再试也会同样失败”的正确性警告阻塞（读不了的音轨，或混音时磁盘满）时，错误带码 `RENDER_BLOCKED`。AWS Lambda 与 Cloud Run runner 在此码后不会再跑计划或分块。

当 composition 注册在 `window.__hf.buildReady` 上的 promise 拒绝时，错误可带码 `COMPOSITION_SETUP_REJECTED`。再渲同一 composition 同样失败，因此请修拒绝的 setup。在另一次渲染或另一台机器上可能成功时，错误无码：拒绝时另有 `buildReady` 仍在等待；任意请求（图片、字体或样式表也算）失败、以 HTTP 错误应答、仍未应答，或在拒绝被看到前刚应答；页面放弃了 `fetch`/XHR（页面取消的媒体加载不计）；浏览器拒绝或收回 WebGL 上下文；或页面请求了 WebGPU adapter。分布式渲染仅在首次 setup 给码：计划中已通过、或同分块更早通过、之后再拒绝则无码。分布式计划记录是否打开过 composition 且 setup 通过；若没有，该分块是首次 setup 并保留码。每个分块单独判断，因此同一渲染的其他分块通过 setup 后，某分块仍可保留码。AWS Lambda 与 Cloud Run runner 在此码后不会再跑计划或分块。本地渲染仅在探测浏览器中 setup 拒绝时，渲染服务器错误带码。CLI 管道输出时打印的 `@hf-diagnostic` 行也会在采集浏览器中 setup 拒绝时报告码，即使探测浏览器或更早一组采集浏览器已通过 setup；同组另一浏览器通过后再拒绝则无码。

三种情况与 composition 本身的错误无法区分：WebGL 上下文创建后在某一 GPU 上着色器编译失败、web worker 或 WebSocket 内失败，以及 setup 拒绝时仍未应答、但引擎首次查看页面前已应答的请求。

> [!TIP]
>
> 始终自己看导出文件。预览证明项目能播；输出文件证明交付正确。

## 相关主题

- [比较本地、托管与自管渲染](../deploy/overview.md)
- [从浏览器编辑器渲染与导出](../studio/export.md)
- [诊断失败的渲染](../help.md)
- [渲染 HDR 视频](./hdr.md)
- [修复慢预览或慢渲染](./performance.md)
- [4K 渲染](./4k-rendering.md)

---

**原文：** [Render from the command line](https://hyperframes.heygen.com/guides/rendering)  
**源文件：** `_raw/guides__rendering.md`
