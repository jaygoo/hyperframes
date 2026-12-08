# 确定性渲染

> 相同输入，相同输出。每一次都一样。

同一份 [composition](./compositions.md) 总是产出同一段视频。这是其他一切依赖的保证——自动化流水线、CI 测试与 AI 驱动剪辑之所以可信，正因如此。

## 为什么同一帧总是相同

渲染从不「播放」你的视频。它逐帧索取画面；「第 90 帧长什么样」只取决于会变化的那一个数：90。

```mermaid
flowchart TD
    F["Frame 90"] --> T
    L["第 0 帧之前已锁定：<br/>fps, width, height, variables"] --> T
    T["t = 90 / fps<br/>整数运算，从不看时钟"] --> S["每个动画都 seek<br/>到精确的 t"]
    S --> P["每次运行同一组像素"]
    S -.-> X["若某帧读取：<br/>Date.now、未设种子的 Math.random、<br/>或渲染中途 fetch，则会破坏"]
```

规则很短：

- **不用墙钟。** 不要 `Date.now()`，不要 `requestAnimationFrame`，不要系统定时器。
- **不要未设种子的随机。** 无种子的 `Math.random()` 每次运行帧都不同。
- **不要在渲染中途拉取。** 每个资源都在第一帧之前加载。
- **固定输出尺寸。** `fps`、`width`、`height` 在第 0 帧前锁定。
- **有限长度。** 每个 composition 有已知终点。

## 每一帧发生什么

**1. 帧时钟**

[Engine](../packages/engine.md) 用整数运算算时间：`time = floor(frame) / fps`。从不查阅实时。

**2. Seek**

[Frame adapter](./frame-adapters.md) 收到 `seekFrame(frame)`，把每个动画、DOM 变更与 canvas 绘制移到那一精确时刻。所有 [GSAP](../guides/gsap-animation.md) 时间线都是暂停后 seek，从不播放。

**3. 捕获**

Chrome 的 `HeadlessExperimental.beginFrame` 原子抓取像素。没有半绘帧。

**4. 编码**

FFmpeg 把捕获的帧做成 MP4，并混入 `<audio>` 与 `<video>` 的音频。

每个 [frame adapter](./frame-adapters.md) 都遵循同样规则。若自写 adapter，必须遵守[确定性约定](./frame-adapters.md#contract)：同一帧的 `seekFrame(frame)` 结果相同；seek 可任意顺序；帧提交后不再有未完成的异步；生命周期为 `init` → `seekFrame`（多次）→ `destroy`。

截图捕获时，Chrome 会完整重绘每个变更的栅格瓦片，因此一帧的像素不依赖页面此前画过什么。worker 数量、chunk 边界与 seek 顺序不会改变它们。[Motion blur](../guides/motion-blur.md#cost-and-limits) 是例外。

## 排除机器差异这个变量

字体与 Chrome 版本因电脑而异，本地渲染可能逐像素与另一台不同。需要精确可复现时用 Docker 渲染：

```bash
npx hyperframes render --docker --output output.mp4
```

Docker 固定 Chromium 版本、字体集与 FFmpeg 编码器，平台不再成为输入。[渲染指南](../guides/rendering.md)覆盖其余选项。

## 预览会与渲染一致吗？

两处每一帧看起来相同，因为都运行同一 `hyperframe.runtime`，[producer](../packages/producer.md) 的 seek 行为是唯一真相源，且 `__playerReady` 与 `__renderReady` 门闩会等 composition 完全加载后再捕获。

速度则不同。预览在浏览器里实时播放，受硬件限制。渲染按 seek 驱动、一次一帧，再贵也不会丢帧。预览卡顿的 composition 仍可完美渲染——见[性能](../guides/performance.md)。

## 相关主题

- [Frame adapters](./frame-adapters.md)
- [渲染为 MP4](../guides/rendering.md)
- [Compositions](./compositions.md)
- [@hyperframes/producer](../packages/producer.md)
- [破坏确定性的常见错误](../help.md)
- [用 GSAP 做动画](../guides/gsap-animation.md)

---

**原文：** [Deterministic Rendering](https://hyperframes.heygen.com/concepts/determinism)  
**源文件：** `_raw/concepts__determinism.md`
