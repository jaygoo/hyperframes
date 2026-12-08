# 用 data-vfx-chain 做逐像素效果

> `data-vfx-chain` 属性：WebGL2 内核链，用于扭曲、位移与生成噪声，每次 seek 都确定性重绘。

`data-vfx-chain` 给元素一条逐像素 WebGL2 内核链——扭曲、位移图、生成噪声——运行时每次构图 seek 都从 `(t, params)` 重绘。它镜像已发布的音频效果架（`data-fx-chain`）：带版本的 JSON 链属性，静态参数在 JSON 中，动画参数为 CSS 自定义属性，由 GSAP 像其他 exporter 变量一样 tween。

当 CSS filter 或 SVG `<filter>` 表达不了逐像素处理时使用——例如波纹扭曲、自引用位移图，或生成的分形噪声纹理——并且需要同一 `t` 上两次得到字节相同像素。

## 元素

```html
<div
  id="rw-main-text"
  class="clip"
  data-start="0"
  data-duration="8.8"
  data-vfx-chain='{"version":1,"nodes":[{"type":"displacement-map","id":"n1","params":{"useH":1,"useV":2,"edge":0,"expand":true}},{"type":"wave-warp","id":"n2","params":{"waveType":1,"direction":0,"speed":1,"pinning":1,"phase":0}}]}'
  style="--vfx-n1-maxH:150;--vfx-n1-maxV:150;--vfx-n2-height:21;--vfx-n2-width:93.4"
>
  <canvas layoutsubtree class="hf-vfx-src"
    ><div class="hf-vfx-in">
      …layer content, with any PRECEDING CSS/SVG effects already applied on this wrapper…
    </div></canvas
  >
  <canvas class="hf-vfx-out"></canvas>
</div>
```

- `data-vfx-chain` 是 JSON，字段名与 `data-fx-chain` 相同：`version`、`nodes[]`，以及每个节点的 `type` / `id` / `enabled` / `params`。
- **静态参数**在 `params` 中。**动画参数**在宿主元素上名为 `--vfx-<nodeId>-<key>` 的 CSS 自定义属性中，由 GSAP 像其他 exporter 变量一样 tween。运行时每次绘制先读 CSS 变量，解析不到时回退到 `params`。
- `.hf-vfx-src`（`<canvas layoutsubtree>`）**仅**在某个节点的 def 需要读取除 `(x, y, t, params)` 以外的像素时存在——见下文[捕获](#捕获)。其唯一子元素 `.hf-vfx-in` 是纹理源。给 `.hf-vfx-in` 一个**显式像素盒**（`width`/`height`，即层自身尺寸）——`position:absolute; inset:0` 在 `layoutsubtree` canvas 内没有可解析的包含块，会塌成 0×0，捕获成功却画不出任何东西，且静默。
- 在 After Effects 顺序中链**之前**的效果应放在 `.hf-vfx-in`（捕获内）；链**之后**的效果放在宿主上（外侧，由普通页面合成器应用到 `.hf-vfx-out`）。链顺序即嵌套顺序。
- 若你不提供，运行时会创建 `.hf-vfx-out`。它是 `position:absolute; inset:0`，尺寸为宿主自身（未变换）布局盒——`offsetWidth`/`offsetHeight`——乘以 devicePixelRatio，而不是宿主的变换包围盒。宿主上的 GSAP scale 或旋转不会放大或拉伸捕获。

## 捕获

每个内核在其 **def** 上声明 `capture` 需求，而不是在元素上：

| capture    | 读取                              | 渲染捕获路径                  | 本计划是否提供                  |
| ---------- | --------------------------------- | ----------------------------- | ------------------------------- |
| `none`     | 仅 `(x, y, t, params)`            | 截图捕获，worker 不钉死       | `fractal-noise`                 |
| `self`     | 自身层像素，经 `drawElementImage` | 截图捕获，**钉死为 1 worker** | `wave-warp`、`displacement-map` |
| `backdrop` | 其下每一层                        | 截图捕获，钉死为 1 worker     | 尚未——后续阶段                  |

`self` 或 `backdrop` 节点会把整份构图放到截图捕获并钉死为单 worker（存在 `htmlInCanvas` 渲染模式提示，是因为并行浏览器实例间的 paint-cache 竞态是测到的失败，不是理论风险）。`none` 节点仍强制截图捕获——WebGL 内容不是快速 `drawElementImage` 路径能忠实回读的——但 worker 数仍自动解析。

相对把效果烘焙进 After Effects 再以视频交付，这都不是倒退：烘焙要先做完整 AE 渲染，产出无法再定时的胶片条。但与**没有**该节点的同一构图的 `drawElement` 渲染相比，`self` 与 `none` 捕获都更慢。为此做预算，不要给不需要逐像素处理的层加链。

## 确定性

同一后端、同一 `(u_t, params)` → 字节相同的 `.hf-vfx-out` 像素。内核只能读 `(u_size, u_t, u_fps, params, u_src)`——无 `Math.random`、无时钟、无跨绘制携带的状态。这使 `data-vfx-chain` 可在渲染中任意 seek（包括向后），仍得到与在浏览器编辑器中向前 scrub 到该处相同的帧。

## 浏览器编辑器与浏览器支持

`self` 与 `backdrop` 捕获依赖 `drawElementImage`，即 [HTML in Canvas](./html-in-canvas.md) 使用的同一实验性 Chromium API。在普通浏览器预览中，在兼容的 Chrome 或 Brave 构建启用 `chrome://flags/#canvas-draw-element` 并重启，再打开使用捕获链的构图。没有它——或在没有 WebGL2 的浏览器构建上——链会大声失败（控制台一行 `[HyperFrames] composition script error:` 点名该 flag），而不是静默渲出错误结果。`none` 捕获链（如 `fractal-noise`）只需 WebGL2，不需要该 flag。

## 已知约束

运行时实现发现，手写链前值得知道这些：

- **`.hf-vfx-in` 需要显式像素盒。** 见上文[元素](#元素)——跳过它会付出静默空捕获的代价。
- **只有 `layoutsubtree` canvas 的直接子元素可被捕获。** `drawElementImage` 对孙元素抛错。`.hf-vfx-in` 必须是 canvas 的唯一子元素。
- **输出尺寸跟随宿主布局盒，而不是其变换包围盒。** 宿主上的 GSAP `transform: scale()` 或旋转不影响 `.hf-vfx-out` 的分辨率。
- **链在 seek 时重绘，不是每个 animation-frame tick。** 每条渲染路径按帧 seek，因此这只影响浏览器编辑器中无 scrub 的连续播放：两次 seek 之间链不会重绘。
- **与页面侧 shader 转场的已知冲突。** 同时运行 `@hyperframes/shader-transitions` 的页面侧合成与捕获型 `data-vfx-chain` 节点时，链可能在转场自身活动窗口之外用过期纹理绘制。若构图同时用这两种功能，且链在转场外看起来不对，原因在此。

## 相关主题

- [HTML in Canvas](./html-in-canvas.md) — 同一 `drawElementImage` 捕获，用于把 DOM 合成进 3D 场景，而不是逐像素内核。
- [音频效果实现](../reference/audio-effects.md) — `data-vfx-chain` 镜像的 `data-fx-chain` 形状，用于音频架。
- [更新日志](../changelog.md)
- [Per Word Rise](../catalog/components/per-word-rise.md)

---

**原文：** [Per-pixel effects with data-vfx-chain](https://hyperframes.heygen.com/guides/vfx-chain)  
**源文件：** `_raw/guides__vfx-chain.md`
