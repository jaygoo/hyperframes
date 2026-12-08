# Frame adapters

> 把可 seek 的动画时间线接到自定义 HyperFrames host。

> **说明**
>
> 导出的 `FrameAdapter` 接口是实验性 v0 API。签名可能在 v1 前变更。

Frame adapter 只回答一个问题：第 N 帧时动画应处于什么状态？

多数 composition 作者不必实现此接口。HyperFrames 已通过浏览器运行时 seek 已注册的 GSAP、CSS、Anime.js、Lottie、Three.js、Web Animations 与 TypeGPU 动画。常规创作路径见 [GSAP 指南](../guides/gsap-animation.md)。若 Three.js 场景需要栅格预览与路径追踪导出，从 [path-traced 3D 示例](https://hyperframes.heygen.com/guides/path-tracing) 起步。

当你在可 seek 的动画对象外构建自定义 host 时，才使用 `FrameAdapter`。

渲染从不播放动画。它索取一帧、等待、捕获，再索取下一帧——因此同一帧总是相同。

```mermaid
sequenceDiagram
    participant R as Renderer
    participant A as Frame adapter
    participant T as Your timeline
    R->>A: getDurationFrames()
    A-->>R: 120
    loop every frame, in any order
        R->>A: seekFrame(90)
        A->>T: jump to 3.0s and settle
        T-->>A: state at 3.0s
        A-->>R: ready
        R->>R: capture the pixels
    end
    R->>A: destroy()
```

## 接口

```ts
import type { FrameAdapter, FrameAdapterContext } from "@hyperframes/core";

type FrameAdapter = {
  id: string;
  init?: (context: FrameAdapterContext) => Promise<void> | void;
  getDurationFrames: () => number;
  seekFrame: (frame: number) => Promise<void> | void;
  destroy?: () => Promise<void> | void;
};
```

上下文包含 composition ID、帧率、尺寸，以及可选根元素。

## 适配 GSAP 时间线

`@hyperframes/core` 提供面向类 GSAP 时间线的 helper：

```ts
import { createGSAPFrameAdapter } from "@hyperframes/core";

const adapter = createGSAPFrameAdapter({
  id: "intro",
  fps: 30,
  timeline,
});

await adapter.init?.({
  compositionId: "intro",
  fps: 30,
  width: 1920,
  height: 1080,
});

await adapter.seekFrame(90); // three seconds
```

该 helper 会暂停时间线、推导帧长度，并把每次帧请求换算成秒。

## 约定（Contract）

自定义 adapter 必须：

- 返回有限、非负的帧数；
- 支持向前、向后与随机 seek；
- 再次请求同一帧时返回相同状态；
- 避免墙钟定时器与未设种子的随机；
- 在帧被捕获前完成异步工作；
- 在 `destroy()` 中释放监听器与其他资源。

Host 仍拥有捕获与编码管线。Adapter 只拥有动画状态。

## 继续阅读

确定性规则见[确定性渲染](./determinism.md)；包导出见 [`@hyperframes/core`](../packages/core.md)。

## 相关主题

- [@hyperframes/core](../packages/core.md)
- [色彩、效果、3D 与生成艺术](../prompting/color-grading.md)
- [确定性渲染](./determinism.md)

---

**原文：** [Frame adapters](https://hyperframes.heygen.com/concepts/frame-adapters)  
**源文件：** `_raw/concepts__frame-adapters.md`
