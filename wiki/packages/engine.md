# @hyperframes/engine

> 底层、可按帧 seek 的抓帧与编码原语。

`@hyperframes/engine` 是 [Producer](./producer.md) 之下的底层。它打开实现 HyperFrames seek 协议的页面，seek 到精确时间并捕获结果帧。

大多数集成应使用 CLI 或 Producer。仅当你需要自行掌控抓帧、编码、媒体抽取或浏览器管理时使用 Engine。

```bash
npm install @hyperframes/engine
```

## 与屏幕录制的区别

屏幕录制器等待墙钟，负载高时可能丢帧。Engine 要求页面 seek 到指定时间，再继续前进前捕获该状态。

这使帧调度可重复，并避免慢机器导致的丢帧。精确像素仍可能随 Chrome、字体、编解码器、GPU 行为与宿主环境变化。需要严格视觉可复现时请固定这些依赖。

## 捕获帧

`serverUrl` 上的页面必须暴露带 `duration` 与确定性 `seek(time)` 的 `window.__hf`。

```ts
import {
  captureFrame,
  closeCaptureSession,
  createCaptureSession,
  getCompositionDuration,
  initializeSession,
} from "@hyperframes/engine";

const fps = { num: 30, den: 1 };
const session = await createCaptureSession(serverUrl, "./frames", {
  width: 1920,
  height: 1080,
  fps,
  format: "jpeg",
});

try {
  await initializeSession(session);
  const duration = await getCompositionDuration(session);
  const totalFrames = Math.ceil(duration * 30);

  for (let frame = 0; frame < totalFrames; frame += 1) {
    const time = frame / 30;
    await captureFrame(session, frame, time);
  }
} finally {
  await closeCaptureSession(session);
}
```

下一阶段需要内存 buffer 而非文件时，使用 `captureFrameToBuffer()`。

## WebGPU 要求

标记为 `data-requires-webgpu` 的 composition 必须在捕获开始前能创建 WebGPU device。仅找到 adapter 不够：device 创建仍可能因浏览器或图形驱动失败。adapter 与 device 检查共享十秒超时，失败会以 `WebGpuUnavailableError` 停止捕获。

默认要求硬件 adapter。显式配置为软件 WebGPU 的启动可使用 SwiftShader，但也必须能创建 device。检查会释放临时 device；composition 仍会按渲染器需要的 feature 与 limit 创建自己的 device。

## 远程媒体下载

引擎在使用前将远程 `https://` 视频、音频、图片与字体源下载到渲染工作目录。每次下载有下列限制，环境变量可逐项修改：

| 限制                                 | 默认值   | 环境变量                                 |
| ------------------------------------ | -------- | ---------------------------------------- |
| 单文件最大体积                       | 8 GiB    | `HYPERFRAMES_MAX_DOWNLOAD_BYTES`         |
| 单次尝试最长时间（不论数据多快到达） | 30 分钟  | `HYPERFRAMES_MAX_DOWNLOAD_MS`            |
| 一分钟内最慢平均速度                 | 32 KiB/s | `HYPERFRAMES_MIN_DOWNLOAD_BYTES_PER_SEC` |
| 下载卷剩余空闲空间                   | 512 MiB  | `HYPERFRAMES_DOWNLOAD_MIN_FREE_BYTES`    |

大小单位为字节，时间限制为毫秒。速度或空闲空间值为 `0` 会关闭该项检查。

超过任一限制的下载会以错误停止。时间限制适用于每次尝试：停滞或过慢的尝试若重试会重新开始 30 分钟，因时间限制停止的尝试不会重试。

空闲空间检查会统计本进程内同时运行的所有下载的声明大小，因此一次渲染中的并行下载不能一起占满卷。同一主机上的独立渲染进程仅在再次测量空闲空间时（每收到 4 MiB）才能看到彼此的写入。在低于空闲磁盘阈值会驱逐工作负载的共享主机上，请将 `HYPERFRAMES_DOWNLOAD_MIN_FREE_BYTES` 设在该阈值之上。

## 包还暴露什么

| 表面       | 用途                                            |
| ---------- | ----------------------------------------------- |
| 浏览器管理 | 启动、池化与释放 Chrome                         |
| 编码器     | MP4、WebM、MOV、GIF、PNG 序列、mux 与 faststart |
| 媒体抽取   | 准备源视频帧与音轨                              |
| 并行捕获   | 在 worker 间分配帧范围                          |
| 诊断       | 捕获性能、媒体元数据与 GPU 一致性               |

传给 `encodeFramesChunkedConcat()` 与 `concatVideoFiles()` 的路径可为相对或绝对。相对路径从调用进程的工作目录解析。

`muxVideoWithAudio()` 不论大小写识别输出文件扩展名。WebM 输出（含 `.WEBM`、`.WeBm`）将音频转为 Opus 并复制视频流。

这些是渲染内部实现。不同操作的结果与错误约定不同：浏览器与捕获编排抛错，FFmpeg 封装一般返回结果对象，清理辅助避免掩盖原始失败。

浏览器与抓帧诊断（含 motion-blur 报告）写入 stderr，使 stdout 可用于机器可读结果，例如 `hyperframes benchmark --json`。

## 相关主题

- [@hyperframes/producer](./producer.md) — 无需自行拼装流水线即可得到成片。
- [确定性渲染](../concepts/determinism.md) — HyperFrames 控制什么、环境仍影响什么。
- [选择渲染路径](../deploy/overview.md)
- [Changelog](../changelog.md)

---

**原文：** [@hyperframes/engine](https://hyperframes.heygen.com/packages/engine)
**源文件：** `_raw/packages__engine.md`
