# Compositions

> HyperFrames 视频的基本构建单元。

Composition 是一份描述视频的 HTML 文件。你编写元素、加上 `data-*` 时间属性，框架再把它们变成帧。

`index.html` 是顶层 composition。它可以内嵌其他 composition。没有特殊的「根」类型——任何 composition 都可以被导入到另一个里。

## HTML 文件如何变成帧

下面是一整段视频：先 logo，再视频片段。

```html
<div id="root" data-composition-id="root" data-start="0" data-width="1920" data-height="1080">
  <img class="clip" src="assets/logo.png" data-start="0" data-duration="2" data-track-index="0" />
  <video
    class="clip"
    src="assets/video.mp4"
    data-start="2"
    data-duration="3"
    data-track-index="0"
  ></video>
</div>
```

两条规则让它成立：外层元素需要 `data-composition-id`；每个带时间的元素需要 `class="clip"`，这样运行时才能在它自己的时间窗外把它隐藏。

这些 clip 合计五秒。按默认 30 fps，就是 150 帧，编号 0 到 149：

```mermaid
flowchart TD
    A["index.html<br/>img: start 0, duration 2<br/>video: start 2, duration 3"]
    A --> B["一条时间线，5 秒<br/>30 fps = 150 帧"]
    B --> C["frames 0-59<br/>画面上是图片"]
    B --> D["frames 60-149<br/>画面上是视频，从它自己的第 0 秒播放"]
```

渲染时没有任何东西按实时播放。渲染器依次请求第 0 帧、第 1 帧，每次答案都是一张静止画面。这就是[渲染确定性](./determinism.md)的基础。

## 时间线上可以放什么

Clip 是带有时间属性的任意元素：

- `<video>` — 视频片段、B-roll、A-roll
- `<img>` — 静图与叠加层
- `<audio>` — 音乐与音效
- `<div data-composition-id="...">` — 嵌套在本 composition 内的另一个 composition

[Data attributes](./data-attributes.md) 页列出了全部时间属性。[HTML schema](../reference/html-schema.md) 给出完整约定。

## 把一个 composition 放进另一个

你可以指向单独文件，也可以把嵌套 composition 写在内联位置。需要复用时用单独文件。

### 外部文件

`data-composition-src` 指定文件。框架会拉取它，从 `<template>` 取出内容、挂载、运行脚本，并注册其时间线。

路径相对**项目根**解析，而不是相对引用它的文件。因此即使嵌套一层，仍写 `compositions/foo.html`，不要写 `../compositions/foo.html`。

```html
<div
  id="el-5"
  data-composition-id="intro-anim"
  data-composition-src="compositions/intro-anim.html"
  data-start="0"
  data-duration="4"
  data-playback-start="0"
  data-track-index="3"
></div>
```

被指向的文件把内容包在 `<template>` 里：

```html
<template id="intro-anim-template">
  <div data-composition-id="intro-anim" data-width="1920" data-height="1080">
    <div class="title">Welcome!</div>

    <style>
      [data-composition-id="intro-anim"] .title {
        font-size: 72px;
        color: white;
        text-align: center;
      }
    </style>

    <script>
      const tl = gsap.timeline({ paused: true });
      tl.from(".title", { opacity: 0, y: -50, duration: 1 });
      window.__timelines["intro-anim"] = tl;
    </script>
  </div>
</template>
```

`<template>` 前允许有前置 HTML 注释。用 `render -c compositions/intro-anim.html` 或 `keyframes compositions/intro-anim.html --shot scene.png` 定位该场景时，会复用它在 `index.html` 中的挂载（含项目的 library scripts）。

`data-playback-start` 指定子时间线先显示哪一时刻，默认 `0`。从左侧裁剪或拆分会按已过时间乘以 `data-playback-rate` 向前推进该偏移，嵌套动画继续走，而不是跳回开头。

子文件内的时间对该 composition 是本地的。若宿主从 `10` 开始、子视频从 `2` 开始，则该视频在根时间线上从 `12` 开始。旧项目若按根时间写媒体起点，可用 `data-hf-media-start-basis="global"` 显式保留；新 composition 应使用本地时间。

### 内联

把嵌套 composition 直接写进父级。只使用一次时更简单。

```html
<div id="root" data-composition-id="root" data-start="0" data-width="1920" data-height="1080">
  <!-- Inline nested composition -->
  <div
    id="el-5"
    data-composition-id="intro-anim"
    data-start="0"
    data-track-index="3"
    data-width="1920"
    data-height="1080"
  >
    <div class="title">Welcome!</div>
  </div>

  <script>
    // Timeline for the inline composition
    const introTl = gsap.timeline({ paused: true });
    introTl.from(".title", { opacity: 0, y: -50, duration: 1 });
    window.__timelines["intro-anim"] = introTl;
  </script>
</div>
```

这里没有 `<template>`，也没有 `data-composition-src`。

### 文件放在哪里

```text
project/
├── index.html
├── compositions/
│   ├── intro-anim.html
│   ├── caption-overlay.html
│   └── outro-title.html
└── assets/
    ├── video.mp4
    ├── music.mp3
    └── logo.png
```

## HTML 管时间，脚本管运动

HTML 通过 [data attributes](./data-attributes.md) 说明播什么、何时播、在哪条轨道。脚本负责创意部分：效果、转场、canvas、SVG、[GSAP](../guides/gsap-animation.md) 动画。

> **警告**
>
> 切勿用脚本来 play、pause 或 seek 媒体元素，也切勿按时间显示/隐藏 clip。框架已根据 data attributes 处理这些事；脚本再做一遍会与框架冲突。参见 [常见错误](../help.md)。

## 用不同内容复用同一 composition

同一源文件可在同一视频中出现多次，每次带自己的文案与颜色。HyperFrames 不会替你把 `data-var-*` 接到 DOM 或 CSS——你分三步完成：

1. 在子 composition 根上用 `data-composition-variables` 声明每个变量（id、type、default）。该根在完整文档 composition 中是 `<html>`，在 template 或 fragment 中是 `[data-composition-id]` 元素。
2. 在宿主元素上用 `data-variable-values` 传入每次的值。
3. 在 composition 内用 `window.__hyperframes.getVariables()` 读取；它会把宿主值叠在声明默认值之上，按副本分别处理。

```html
<div
  data-composition-id="card-pro"
  data-composition-src="compositions/card.html"
  data-start="0"
  data-duration="3"
  data-track-index="1"
  data-variable-values='{"title":"Pro","color":"#ff4d4f"}'
></div>
<div
  data-composition-id="card-enterprise"
  data-composition-src="compositions/card.html"
  data-start="card-pro"
  data-duration="3"
  data-track-index="1"
  data-variable-values='{"title":"Enterprise","color":"#22c55e"}'
></div>
```

第二张卡的 `data-start="card-pro"` 表示「在那一张结束时开始」。

两张卡共用的源文件：

```html
<html
  data-composition-variables='[
  {"id":"title","type":"string","label":"Title","default":"Fallback"},
  {"id":"color","type":"color","label":"Color","default":"#111827"}
]'
>
  <body>
    <div data-composition-id="card" data-width="1920" data-height="1080">
      <h1 class="title"></h1>

      <style>
        [data-composition-id="card"] .title {
          color: var(--card-color, #111827);
        }
      </style>

      <script>
        const { title, color } = __hyperframes.getVariables();
        const root = document.querySelector('[data-composition-id="card"]');
        root.querySelector(".title").textContent = title;
        root.style.setProperty("--card-color", color);
      </script>
    </div>
  </body>
</html>
```

[Variables](./variables.md) 覆盖类型、无需脚本的绑定、CLI 覆盖以及取值优先级。若基于 `@hyperframes/core` 做工具，`extractCompositionMetadata()` 会读取同一份 `data-composition-variables` 数组——浏览器编辑器正是据此构建编辑 UI。

## 从脚本加载 composition 自己的文件

Composition 挂载时，指向旁边文件的 `src` / `href` 会被改写到实际位置，因此 `<img src="assets/logo.png">` 仍可用。脚本拼出来的路径只是普通字符串，不会被改写，请用 `window.__hyperframes.assetUrl()` 解析：传入相对 composition 自身文件的路径，返回页面可加载的 URL（无论挂载、预览还是单独打开）。

若路径本意相对项目根——例如 composition 在 `compositions/intro.html`，图片在项目自己的 `assets/`——页面已能解析，保持普通字符串即可：`assetUrl()` 会在 composition 旁查找并找错。

```html
<div data-composition-id="globe" data-width="1920" data-height="1080">
  <script>
    const texture = new THREE.TextureLoader().load(__hyperframes.assetUrl("assets/earth.jpg"));
  </script>
</div>
```

单独的脚本文件（`<script src="...">`）没有自己的 composition 可相对解析。在 composition 的内联脚本里解析 URL，再交给外部文件（例如写到它读取的全局变量）。

## 查看项目中的全部 composition

```bash
npx hyperframes compositions
```

## 相关主题

- [Data attributes](./data-attributes.md)
- [确定性渲染](./determinism.md)
- [Variables](./variables.md)
- [用 GSAP 做动画](../guides/gsap-animation.md)
- [HTML schema 参考](../reference/html-schema.md)
- [从示例起步](../examples.md)
- [Composition（SDK）](../sdk/reference/composition.md)
- [openComposition](../sdk/reference/open-composition.md)
- [用 SDK 编辑 composition](../sdk/quickstart.md)

---

**原文：** [Compositions](https://hyperframes.heygen.com/concepts/compositions)  
**源文件：** `_raw/concepts__compositions.md`
