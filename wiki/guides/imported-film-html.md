# 导入的 film HTML

> 把保留的 film-runner HTML 接到 HyperFrames 捕获。

运行时支持当前 Claude Motion HTML 导出所用的 `appifact-film:` 消息协议。保持原始 `film-runner` HTML 与场景模块完整。MCP importer 用 HyperFrames wrapper 打包它们；HyperFrames 控制时间，并用现有渲染器捕获所得像素。

创建并挂载带 `sandbox="allow-scripts"`、显式画面尺寸、无播放器控件的 iframe。给其带时间的 host，以及没有 GSAP timeline 的根，加上 Frame sources 所述的 `data-no-timeline`。然后在自行赋值任何 runner HTML 之前连接：

```javascript
const bridge = window.__hyperframes.createFilmBridge({
  iframe: document.getElementById("film-stage"),
  runnerHtml: preservedRunnerHtml,
  load: { script, modules, assets, look, faces },
});
const unregister = window.__hyperframes.registerFrameSource({
  element: document.getElementById("film-clip"),
  ready: bridge.ready,
  render: bridge.render,
  dispose: bridge.dispose,
});
```

`preservedRunnerHtml` 是原始 `film-runner` 脚本解码后的 JSON 值，不是外层 HTML 播放器。`load` 携带原始入口脚本、modules、look、字体与 asset 记录。提供现有协议的 asset buffers/URLs；bridge 做 structured-clone 而不转移所有权，允许多个 runner 实例复用。Asset 打包与 HTML 提取属于 importer。

Bridge 在设置 `srcdoc` 前安装监听器。它只接受来自该 iframe 窗口、opaque origin `"null"` 的消息。在 `hello` 之后发送 `load`，等待 `ready`，并用递增 sequence ID 发送显式 `frame` 请求。捕获等待匹配的帧确认；过期回复不会释放它。Wrapper 从不调用原始播放器的 autoplay 路径。

启动有 20 秒截止，单帧有 15 秒截止。启动、runner 与超时失败会 reject 捕获。单个 `frame-error` 可在下次 seek 恢复。Unregister 会 reject 未完成的 bridge 工作、移除监听器并清空 runner 文档。每个独立计时或重叠场景使用单独的 bridge 与 runner iframe。

iframe 像素请用截图捕获。该 bridge 不读沙箱 DOM、不把内部场景节点暴露为 Studio 层，也不提供混音与视频提取。字体/资源就绪依赖保留 runner 的 `ready` 与 `frame` 保证，并须按每个受支持导出版本检查。

兼容目标是当前协议，不是任意动画网页。与合作方预览的视觉对比，仍是 MCP 打包后的集成验收步骤。

## 可编辑的场景时间

要把各个场景暴露在 HyperFrames 时间线上，每个场景挂一个带时间的 host 与独立 runner iframe。每个 runner 可加载保留的完整 film。把原场景不可变的源区间与可编辑 host 时间分开注册：

```javascript
window.__hyperframes.registerFrameSource({
  element: sceneHost,
  ready: bridge.ready,
  render: bridge.render,
  dispose: bridge.dispose,
  sourceRange: { start: 3, duration: 4, fps: 60 },
});
```

对原先覆盖 `[3, 7)` 的场景，源时间为 `3 + data-playback-start + rateAdjustedLocalTime`。源区间把该结果钳在 3 与 7 前最后一源帧之间。移动 host 改变 `data-start`；修剪改变其时长与源入点；拉伸使用现有 playback-rate 属性。超出可用源素材时定格在最后一帧。仅改时长不会自动拉伸动画。

相邻片段使用半开时间线窗口。在最终构图瞬间，末场景定格其最后一帧。不同 source 实例允许重排或重叠场景请求不同的原始 film 时间，而不共享可变 runner 状态。

在 wrapper 的初始化数据中持久化保留的 runner/load 载荷与 `sourceRange`。Host 时间留在普通 HyperFrames 属性中，因此序列化、保存/重开、撤销与重做都能保留，无需改写场景模块。不要用原始播放器的 `recut` 字段替代 host 时间：该协议无法表示任意修剪、重排与重叠编辑。

这提供场景级时间与放置。文字、颜色与单个动画改动仍需编辑保留的场景模块。运行时不会把 iframe 内部暴露为可手工编辑的 Studio 对象或关键帧。

## 相关主题

- [Changelog](../changelog.md)
- [Thin Film](../catalog/blocks/thin-film.md)
- [Filmed Screen](../catalog/components/filmed-screen.md)

---

**原文：** [Imported film HTML](https://hyperframes.heygen.com/guides/imported-film-html)  
**源文件：** `_raw/guides__imported-film-html.md`
