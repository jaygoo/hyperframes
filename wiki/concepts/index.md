# HyperFrames 项目如何工作

> 理解 HyperFrames 视频背后的可编辑文件、composition、时间与工具。

HyperFrames 项目是一个文件夹：agent 可以创建，你也可以继续编辑。它的 HTML 就是视频：描述场景、时间、运动、媒体与可复用部分，由 HyperFrames 播放或渲染。

一整夹 HTML 就是整段视频。下面每种工具读写的是同一套文件——工具之间没有导出步骤，也没有项目的第二份副本。

```mermaid
flowchart TD
    S["你的项目文件夹<br/>HTML, CSS, media"]
    A["Agent<br/>故事与结构"] <--> S
    T["浏览器编辑器<br/>你能指到的东西"] <--> S
    C["CLI<br/>检查、预览、渲染"] <--> S
    K["SDK 与 Player<br/>嵌进你自己的产品"] <--> S
    S --> R["renders/final.mp4"]
```

## 源文件就是项目

Agent、浏览器编辑器、CLI、SDK 与 Player 不会各自生成视频的另一版本。它们处理同一套项目文件。

| 你想改什么                     | 最好从哪里开始 |
| ------------------------------ | -------------- |
| 故事、结构或若干场景           | 问 agent       |
| 能看到的文案、布局、时间或动画 | 浏览器编辑器   |
| 预览、检查、快照、渲染或自动化 | CLI            |
| 你自己产品里的 composition     | SDK 或 Player  |

![A HyperFrames project open in the browser editor with the source tree, canvas, controls, and timeline](https://static.heygen.ai/hyperframes-oss/docs/images/studio/overview-v1.jpg)

同一可编辑项目在浏览器编辑器中打开，含源码、画布、控件与时间线。

浏览器编辑器把支持的编辑写回源文件。Agent 可从这些文件继续，Git 可跟踪它们，渲染器看到同一结果。

## Agent 会创建什么

较大项目常见形态：

```text
project/
├── BRIEF.md              视频必须传达什么
├── STORYBOARD.md         规划序列与审阅状态
├── SCRIPT.md             锁定旁白（有旁白时）
├── frame.md              视觉方向（需要时）
├── index.html            主 composition
├── hyperframes.json      项目设置
├── compositions/         场景与可复用视觉部件
├── assets/               图片、视频、音频与字体
└── renders/              成品文件
```

只有项目源码是必需的。规划文件用来跨审阅与 agent 会话保留决策。简单标题卡可能只要 `index.html` 和一个资源；带旁白的发布片则受益于 brief、storyboard、script 与分场景。

## Composition 把视频串起来

**Composition** 是项目中有限、可 seek 的一块。主 composition 是完整序列。其他 composition 可以是场景、字幕、标题系统，或多次复用的视觉。

```mermaid
flowchart LR
    M["index.html<br/>主 composition"]
    M --> O["Opening<br/>0s - 4s"]
    M --> P["Product demo<br/>4s - 10s<br/>compositions/product-demo.html"]
    M --> C["Customer proof<br/>10s - 15s"]
    M --> Z["Closing<br/>15s - 18s"]
```

每一部分仍是 HTML。大项目仍可管理，因为场景可单独搭建与检查，再放到主时间线。

```html
<div
  data-composition-id="product-demo"
  data-composition-src="compositions/product-demo.html"
  data-start="4"
  data-duration="6"
  data-track-index="1"
></div>
```

场景本身应处处统一变更时，编辑嵌套 composition。仅本次出现要提前、加长或换层时，编辑主 composition 中的放置。

## 时间是源码的一部分

带时间的元素在 HTML 里携带起点、时长与轨道：

```html
<img
  id="product-shot"
  class="clip"
  data-start="2"
  data-duration="3"
  data-track-index="1"
  src="./assets/product.png"
/>
```

这张图从两秒开始，持续三秒，出现在轨道一。动画时间线暂停且可 seek，因此浏览器编辑器、Player 与渲染器都能请求精确时刻，而不必从头播放。

## Variables 让已批准部分可改

Variable 暴露本意可变的内容——标题、logo、颜色、价格或客户名——而不重建布局。一个 composition 可产出多个已批准版本，同时保留设计与运动。

结构应固定时用 variable。结构本身要变时做普通编辑。

## 项目如何推进

没有必须走完的七步仪式。项目只记录其规模与审阅流程需要的决策。

| 决策               | 通常落在哪里                             |
| ------------------ | ---------------------------------------- |
| 视频为谁、做什么   | 你的请求；更完整项目还有 `BRIEF.md`      |
| 发生什么、顺序如何 | `STORYBOARD.md` 与可选 `SCRIPT.md`       |
| 看起来怎样         | `frame.md`、项目资源与 composition 本身  |
| 可编辑结果         | `index.html`、`compositions/`、`assets/` |
| 已批准交付         | 检查加上 `renders/` 中的文件             |

先审阅信息与序列，再打磨单帧。项目看起来对了，就跑检查、渲染，并观看导出文件。

## 为什么渲染能重复同一时刻

HyperFrames 把 composition seek 到精确时间、捕获帧，再前进。媒体与音频遵循同一时间线。

对相同源、媒体与设置，精确时间戳应解析到相同项目状态。因此 composition 避开当前时钟、未设种子的随机，以及渲染时网络请求。

## 需要时再深入

- [用 variables 复用设计](./variables.md) — 在不打开布局的情况下暴露已批准内容。
- [完成并分享视频](../guides/export-and-share.md) — 审阅、检查、渲染、观看并交付同一项目。
- [Composition 结构](./compositions.md) — 嵌套 composition 与精确源属性。
- [HTML schema](../reference/html-schema.md) — 查阅完整技术 composition 约定。

## 相关主题

- [更深入控制已有项目](../studio-app/edit-with-the-agent.md)
- [查阅完整 HTML schema](../reference/html-schema.md)
- [选择开发者集成面](../developers/overview.md)
- [品牌、模板与分镜](../prompting/design-systems.md)
- [HyperFrames FAQ](../faq.md)

---

**原文：** [How a HyperFrames project works](https://hyperframes.heygen.com/concepts)  
**源文件：** `_raw/concepts__index.md`
