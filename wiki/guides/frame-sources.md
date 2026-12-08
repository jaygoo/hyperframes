# Frame sources

> 在 HyperFrames 时间线上运行确定性的场景代码。

HyperFrames 可以驱动暴露时间函数的场景代码，而无需转换成 GSAP。在运行时初始化完成前，用 `window.__hyperframes.registerFrameSource` 把该函数注册到带时间的 host 上。

```javascript
const unregister = window.__hyperframes.registerFrameSource({
  element: document.getElementById("scene"),
  ready: initializeScene(),
  render: (sourceTime, signal) => drawScene(sourceTime, signal),
  dispose: () => releaseScene(),
});
```

Host 使用常规构图属性：`data-composition-id`、`data-start`、`data-duration` 与 `data-track-index`。声明根的尺寸、FPS 与时长。Frame source 不需要假的 GSAP timeline。给 host 加 `data-no-timeline`；若根也不注册 timeline，也给根加上；否则 `hyperframes lint` 会报 `missing_timeline_registry`，每次渲染会等 45 秒等待 timeline 注册。

回调收到的是源时间秒数：播放入点（`data-playback-start`）加上自 host 解析起点起、经速率调整的时间。可选 `sourceRange: { start, duration, fps }` 会加上原始源偏移，并把该时间钳到该区间内最后一帧。现有播放速率与 speed-ramp 语义仍然适用。每次 seek 都会重新读取时间，因此移动、修剪与速率编辑不必改写动画代码。每个重叠场景需要自己的 source 实例。

`ready` 负责初始化与导出捕获。绘制为异步时，从 `render` 返回 promise：捕获会在取像素前等待它。重复与乱序时间必须产出相同帧。播放由 HyperFrames 掌管；不要再开第二只时钟。

每个 source 的绘制是串行的。预览中快速 seek 会在绘制进行时合并；顺序导出 seek 会绘制每个请求帧。Setup 与绘制失败会送到捕获完成屏障。之后成功的 seek 可从帧失败中恢复。

替换 source 时调用 `unregister()`。移除其 host 或运行时拆除也会注销。回调的 `AbortSignal` 会被 abort，排队工作取消，捕获等待者释放，`dispose` 运行一次。请响应 signal 或在 `dispose` 中停止底层工作；取消无法强制打断同步 JavaScript。

注册不会把任意场景代码暴露为可编辑关键帧。手工元素编辑需要稳定身份与持久参数或覆盖。导入的 iframe source 还需要截图捕获与显式消息桥；本 API 不授予对沙箱 DOM 的访问。

## 相关主题

- [从 Remotion 迁到 HyperFrames](../prompting/remotion-migration.md)
- [什么是 HyperFrames？](../introduction.md)
- [HyperFrames 项目如何工作](../concepts/index.md)

---

**原文：** [Frame sources](https://hyperframes.heygen.com/guides/frame-sources)  
**源文件：** `_raw/guides__frame-sources.md`
