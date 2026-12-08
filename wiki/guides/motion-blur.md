# 运动模糊

> 让快速运动的元素沿路径拖影，浏览器编辑器预览与渲染皆可。默认关闭，直到你打开。

运动模糊给快速运动的元素真实的快门拖影。对每一帧，HyperFrames 读取每个运动体在快门区间内的位置，并沿该路径模糊。滑过画面的方块留下拖尾，而不是某一位置的清晰副本。

它是**可选启用**的。在构图根上加上 `data-motion-blur="on"` 之前，什么都不会模糊。

## 打开它

```html
<div
  id="root"
  data-composition-id="main"
  data-width="1920"
  data-height="1080"
  data-duration="10"
  data-motion-blur="on"
>
  ...
</div>
```

就这些。同一属性驱动浏览器编辑器预览与 `hyperframes render`。

| 属性                       | 默认    | 含义                                                                                                                                                                                                           |
| -------------------------- | ------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `data-motion-blur`         | 无      | `on` 启用模糊。`off` 在根或任意子树上退出。                                                                                                                                                                    |
| `data-motion-blur-shutter` | `240`   | 快门角度，单位度，0–720。越大拖影越长。                                                                                                                                                                        |
| `data-motion-blur-phase`   | 居中    | 快门打开时机，单位为帧的度数，-360 到 360。窗口从 `t + phase / 360 / fps` 开始，持续 `shutter / 360 / fps`。`0` 在帧上打开，拖影超前；未设则居中，等同于减去半个快门。与 After Effects 的 Shutter Phase 一致。 |
| `data-motion-blur-samples` | 至少 32 | 每帧固定采样数，2–64。未设时每个运动体至少 32，拖影更长时约每 2 px 一次，因此快速运动不会出现台阶。                                                                                                            |
| `data-motion-blur-events`  | off     | `on` 在模糊查找运动体时，以及回调改变元素内联样式或其盒子的每个采样时，运行时间线回调（`onUpdate` 等）。当运动由回调设定时需要，例如 `render(t)` 函数，否则模糊看不见。                                        |
| `data-motion-blur-tier`    | `auto`  | `auto` 与 `filter` 用 filter 档绘制；`capture` 请求 capture 档（见下）。                                                                                                                                       |

## 在浏览器编辑器中

浏览器编辑器右侧停靠栏的 **Blur** 选项卡用一个控件设置：**Off**、**Subtle** 或 **Strong**。Subtle 是默认模糊（240° 快门，采样按拖影定）。Strong 把快门开到 720°、采样到 64。面板把上述属性写到构图根，因此渲染用同一设置，且 Undo 可用。Subtle 与 Strong 也会打开 `data-motion-blur-events`，以便找到由 `render(t)` 回调设定的运动。Off 移除 `data-motion-blur` 与 `data-motion-blur-events`，其他属性保持不动。

## 它模糊什么

在 2D 中快速运动的元素：来自 GSAP、CSS 动画与过渡，以及 Web Animations API 的位置、缩放与旋转变化。慢速运动体与静态内容保持清晰。运动体的光晕与阴影随它移动，其背后的背景保持原位。

## 两种绘制方式

**Filter** 给每个运动体加 SVG filter：沿路径复制元素、平均，并沿运动软化。这是 `data-motion-blur-tier="auto"`（默认）的绘制方式。它在任何 Chrome 上、以及 WebGL canvas 上都能工作。在四次鞭状测试上，成本约等于无模糊的渲染；在两部真实影片上比 capture 更贵（见成本与限制）。转弯与缩放只被软化，不成拖尾。

**Capture** 用 `data-motion-blur-tier="capture"` 可选启用。它用 Chrome 的 [HTML in Canvas](./html-in-canvas.md) API 把每个运动体从页面拷出，并沿路径重绘。它真实绘制转弯与缩放：旋转的瓷砖沿弧拖影且中心保持清晰，缩放向外拖尾。它有自己的限制，列在这里（filter 档的限制在「成本与限制」下，少数如 `backdrop-filter` 对两者都适用），因此只在片子的旋转与缩放需要拖尾时才要求：

- 运动体前方的任何东西会丢失：静态面板、叠加层或盖在运动元素上的标题卡会被画在拖影后面。
- 运动体或其祖先上的 `mix-blend-mode` 与 `backdrop-filter` 不应用。
- 经父级到达根的 CSS 选择器，例如 `body > #root > .m`，一旦 capture 包装根就不再匹配。
- 滑入 `overflow: hidden` 或裁剪卡片的运动体会拖着裁剪边一起走，两个重叠运动体携带彼此的像素，越过画面边缘的内容留下细带。
- 预览中，每次播放后的第一帧会短暂发黑。

Capture 需要支持 HTML in Canvas 的浏览器。Chrome 157 与 158 构建在 headless 与 Chrome-for-Testing 中无需 flag 即暴露它；稳定版 Chrome 是否如此尚未核实。Chrome 155 及更早需要 `chrome://flags/#html-in-canvas`。

请求 capture 的页面在 capture 无法运行时改用 filter 档：

| 构图中发现                                                  | 为何 capture 无法绘制 |
| ----------------------------------------------------------- | --------------------- |
| 文档中任意处的 WebGL 或 WebGPU canvas                       | 捕获为冻结。          |
| 3D 上下文中的 `backface-visibility: hidden`（包括来自动画） | 镜像绘制。            |
| 根元素上的 transform                                        | 被 capture 忽略。     |
| 根元素上低于 1 的透明度，或 `mix-blend-mode`                | capture 不应用。      |
| 根中的 `iframe`、`object`、`embed` 或自定义元素             | 无法忠实捕获。        |
| 嵌套捕获 canvas，例如 VFX block                             | 挂起渲染器。          |
| 没有 HTML in Canvas 的浏览器，或连续三次捕获失败            | Capture 不可用。      |

这在第一帧为整份构图决定一次。扫描漏掉的缺陷（例如晚加入的 WebGL canvas）按帧捕获：该帧锐利渲染，并计入 `failedFrames`。

HDR 渲染与使用引擎自身子帧模糊的渲染上，模糊关闭且保持关闭。分布式渲染（`plan`、`renderChunk`、`assemble`，如 AWS Lambda 与 Google Cloud Run 适配器所运行）以及 `--start`/`--end` 范围渲染，模糊方式与整份本地渲染相同。传 `--page-motion-blur off`（或在分布式配置中 `pageMotionBlur: "off"`）以锐利渲染。

### 弄清正在用哪一种绘制

```bash
npx hyperframes check
```

| 发现                          | 严重性 | 含义                                                                                    |
| ----------------------------- | ------ | --------------------------------------------------------------------------------------- |
| `motion_blur_filter_fallback` | info   | 页面请求 capture，无法运行，因此用 filter 档绘制。消息点名原因。                        |
| `motion_blur_no_movers`       | info   | 模糊已开但没有东西运动得足够快。若运动由回调设定，加 `data-motion-blur-events="on"`。   |
| `motion_blur_unverified`      | info   | 页面请求 capture 且检查浏览器无法运行它，因此用 filter 档绘制。渲染一次以查看 capture。 |

在页面中，`window.__hfMotionBlur.report()` 返回 `state`、`tier`、`reason`、`reasonCode` 与 `movers`。渲染每会话记一行档位，当有帧回退为锐利（`failedFrames > 0`）时再记一行会话结束。

## 成本与限制

- **渲染时间。** 随片子变化。在带四次鞭状的 8 秒测试构图上，capture 渲染约 9.8 s，filter 档 5.2–5.4 s，无模糊 5.3–5.9 s（各两轮，含启动）。在两部真实 1080p 影片上，以整次渲染的 CPU 秒计（负载机器上墙钟时间噪声太大），filter 档比 capture 更贵：`spacex-launch`（77 个运动体，39.5 s）filter 档 547–552 CPU s，capture 302–320，无模糊 184–193（各三轮，为无模糊的 2.9 倍）；`k3-promo`（106 个运动体，16.5 s）为 236、205 与 117（每臂一轮，为无模糊的 2.0 倍）。两部片子不按运动体数排序，差异原因未隔离。filter 档每帧把每个运动体画成至少 32 个偏移副本；capture 给每个模糊帧加一次额外绘制。
- **分布式渲染。** 模糊在每个 chunk 中应用，在 `auto` 上用 filter 档绘制。在两部真实 1080p 影片上以 plan、`renderChunk` 与 assemble、每 chunk 240 帧测量，软件 GPU Chrome 153，机器上其他工作负载平均 12 到 25，每臂一轮：汇总 chunk CPU 秒从 155 到 246（1.6 倍）于 `k3-promo`，从 338 到 545（1.6 倍）于 `spacex-launch`；汇总 chunk 墙钟时间上升 1.2 与 1.4 倍。带 `data-motion-blur="on"` 的片子还会规划截图捕获而非 BeginFrame 捕获，测得成本包含该切换。
- **编辑。** filter 档从不包装任何东西。用 capture 时，根仅在播放或渲染时被包装；暂停时是普通 DOM，因此点击选择可用。
- **仅 Capture。** 重构图上模糊预览可能以一半帧率运行；经 capture 绘制的 `<video>` 在浏览器编辑器预览中比正常播放约暗 2–3%。渲染不受影响。
- **预览与渲染。** `auto` 在两者中以完整预览质量同样绘制。当宿主降低预览质量（Studio 的 `set-preview-quality` 消息）时，filter 档预览在 1/2 画 16 份副本，在 1/4 及以下画 8 份；渲染始终画 32。相对子帧参考评分，16 份与 32 份的差异小于模糊测试测到的最小可见缺陷。8 份在旋转内容上可见不同。请求 capture 的页面在没有 HTML in Canvas 的浏览器中用 filter 档预览，因此旋转或缩放在那里比渲染更软。
- **Worker 数。** 不同 worker 数之间输出不是比特相同（约 60 dB PSNR），大约相当于分块已造成的差异。
- **未处理。** CSS `zoom`、`position: fixed` 与 `foreignObject` 下的姿态错误；落在扫描采样之间的极短 Web Animations API 动画；大块半透明运动体（满帧半透明扫过），保持锐利而其快速子元素仍模糊。用 capture 时，运动体画在静态内容之上，因此本应盖住运动体的静态元素不会盖住。
- **Filter 档的限制**（默认），在单模式测试构图上测得：
  - 运动体盒子外的 `::before` 或 `::after` 内容被切掉。
  - 运动体自身的 `clip-path` 或 mask 得到硬边：拖影被裁到该帧的形状。
  - 经 `left` 移动的运动体的 `position: fixed` 子元素会跳动，因为 filter 使运动体成为其包含块。
  - 根子元素上的 `:last-child` 选择器也会匹配档位加到根上的 `<svg>`（`nth-last-*` 同理，但未测量）。
  - 快门窗口内的可见性切换以全强度绘制，而不是一半。
  - 运动体上的 `backdrop-filter` 在扫过中与 32 采样 oracle 不同（仅背景）。

## 相关主题

- [Motion Blur 组件](../catalog/components/motion-blur.md)
- [更新日志](../changelog.md)
- [从命令行渲染](./rendering.md)

---

**原文：** [Motion Blur](https://hyperframes.heygen.com/guides/motion-blur)  
**源文件：** `_raw/guides__motion-blur.md`
