# 渲染 HDR 视频

> 在 10-bit H.265 MP4 中保留 BT.2020 PQ 或 HLG 源。

HyperFrames 在渲染时检测 HDR 媒体。当 MP4 项目含有 BT.2020 PQ 或 HLG 源时，输出使用 10-bit H.265 并保留 HDR 信号。无 HDR 媒体的项目保持 SDR。

<video aria-label="What HDR rendering produces, measured rather than simulated" src="https://static.heygen.ai/hyperframes-oss/docs/images/showcase/hdr-render-demo-v2.mp4" poster="https://static.heygen.ai/hyperframes-oss/docs/images/showcase/hdr-render-demo-v1.jpg" playsInline preload="metadata" />

你在 SDR 屏上阅读本文，因此上面无法展示 HDR 亮度——它也不尝试。它展示的是真实渲染上的 `ffprobe` 判定，以及亮度往返：创作 4000 nits，测回 4012。

## 渲染与验证

```bash
npx hyperframes render --output final-hdr.mp4
```

检查结果：

```bash
ffprobe -v error -select_streams v:0 -show_entries \
  stream=codec_name,pix_fmt,color_space,color_primaries,color_transfer \
  final-hdr.mp4
```

PQ 输出应报告等价于：

```text
codec_name=hevc
pix_fmt=yuv420p10le
color_space=bt2020nc
color_primaries=bt2020
color_transfer=smpte2084
```

HLG 的 transfer 报告为 `arib-std-b67`。

## 控制检测

| 命令                       | 何时使用                                                   |
| -------------------------- | ---------------------------------------------------------- |
| `hyperframes render`       | 让源元数据决定 HDR 还是 SDR                                |
| `hyperframes render --hdr` | 强制 HDR；未检测到 HDR 媒体时，HyperFrames 使用 HLG 并警告 |
| `hyperframes render --sdr` | 即使项目含 HDR 媒体也交付 SDR 版本                         |

源文件必须带正确色彩元数据。HyperFrames 识别标记为 BT.2020 且 transfer 为 PQ（`smpte2084`）或 HLG（`arib-std-b67`）的视频。也可经原生 HDR 图片路径保留受支持的 HDR 静图。

## 混合构图

可以在 HDR 素材上叠 HTML 文字、CSS 图形与 SDR 媒体。HyperFrames 把原生 HDR 层放在常规浏览器截图之外，把 SDR DOM 层转换到 HDR 色彩空间，再在编码前合成。

因此 lower third 或动画界面可以在 HDR 源上保持视觉一致，而不是把整个项目强制走 SDR 截图。

## 限制

- HDR 输出仅限 MP4。MOV、WebM、GIF、PNG sequence 与 alpha 输出会回退到 SDR。
- HDR 与 `--resolution` 超采样不能在同一次渲染中组合。按目标尺寸创作，或另一步缩放。
- 原生 HDR 静图最大 8192×8192 像素。其框大于视频帧的 HDR 图会缩小以适配，并保持宽高比。
- 分布式 AWS Lambda 与 Cloud Run 渲染当前为 SDR。
- 硬件 H.265 编码会携带色彩标签，但不含软件 `libx265` 路径同等的静态 mastering 元数据。HDR10 交付请用软件编码。
- 浏览器播放取决于宿主浏览器、显示器与操作系统；`<hyperframes-player>` 不自带 HDR 播放管线。

若文件看起来像 SDR，先对源与输出都跑 `ffprobe`，再改构图。源元数据缺失或不正确是最常见原因。

## 相关主题

- [从命令行渲染](./rendering.md)
- [打开全部渲染 flag](../packages/cli.md#render)
- [以 4K 渲染](./4k-rendering.md)
- [将视频渲染为 MP4](./export-and-share.md)
- [HyperFrames FAQ](../faq.md)

---

**原文：** [Render HDR video](https://hyperframes.heygen.com/guides/hdr)  
**源文件：** `_raw/guides__hdr.md`
