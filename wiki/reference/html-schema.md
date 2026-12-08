# HTML schema 参考

> HyperFrames composition 的当前契约。

HyperFrames 用普通 HTML 与 CSS 描述外观。一小套属性声明画幅尺寸、时长、片段、媒体与嵌套 composition。

更温和的说明从 [Compositions](../concepts/compositions.md) 与 [Data attributes](../concepts/data-attributes.md) 开始。

## 最小 composition

```html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=1920, height=1080" />
    <script src="https://cdn.jsdelivr.net/npm/gsap@3.14.2/dist/gsap.min.js"></script>
    <style>
      body {
        margin: 0;
      }
      #root {
        position: relative;
        width: 1920px;
        height: 1080px;
        overflow: hidden;
      }
      .clip {
        position: absolute;
        inset: 0;
        display: grid;
        place-items: center;
      }
    </style>
  </head>
  <body>
    <div
      id="root"
      data-composition-id="main"
      data-start="0"
      data-duration="5"
      data-width="1920"
      data-height="1080"
    >
      <section id="title-card" class="clip" data-start="0" data-duration="5" data-track-index="1">
        <h1 id="title">Hello HyperFrames</h1>
      </section>
    </div>

    <script>
      window.__timelines = window.__timelines || {};
      const timeline = gsap.timeline({ paused: true });
      timeline.fromTo(
        "#title",
        { y: 48, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6, ease: "power3.out" },
        0.2,
      );
      window.__timelines.main = timeline;
    </script>
  </body>
</html>
```

根是真实、显式尺寸的盒子。其 `data-composition-id` 与时间轴注册表键匹配。

## Composition 根

| 属性                          | 必需                   | 含义                                                                                                                                                                        |
| ----------------------------- | ---------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `data-composition-id`         | 是                     | 唯一 composition ID                                                                                                                                                         |
| `data-start="0"`              | 顶层根上必需           | composition 起点                                                                                                                                                            |
| `data-width` 与 `data-height` | 是                     | 创作画幅像素尺寸                                                                                                                                                            |
| `data-duration`               | 通常                   | 总渲染时长（秒）                                                                                                                                                            |
| `data-no-timeline`            | 仅无时间轴 composition | 告诉运行时不要等待时间轴。没有它时，从未注册时间轴的 composition 仍会在每次渲染等待 `player-ready-timeout`（默认 45 s）；`hyperframes lint` 报为 `missing_data_no_timeline` |

显式根 `data-duration` 是渲染长度。编译器在 composition 脚本运行前读取它，因此同一渲染中脚本或变量覆盖不能改变该值。

仅当 HyperFrames 能从已注册动画运行时或定时媒体推断有限时长时，根才可省略 `data-duration`。Three.js、无界动画与无时间轴 composition 需要显式时长。

## 定时片段

| 属性               | 必需                                                                            | 含义                                                                          |
| ------------------ | ------------------------------------------------------------------------------- | ----------------------------------------------------------------------------- |
| `id`               | 是                                                                              | 计时、编辑与动画的稳定标识                                                    |
| `data-start`       | 是                                                                              | 起点（秒）或相对计时表达式                                                    |
| `data-duration`    | DOM 与嵌套 composition 片段必需；图片可选（默认 3 s），视频与音频可选（源长度） | 可见槽位长度（秒）                                                            |
| `data-track-index` | 否                                                                              | 浏览器编辑器时间轴泳道，仅显示。渲染从不读取，也不防止重叠                    |
| `class="clip"`     | 建议用于创作的定时 DOM 与图片元素                                               | 布局与工具约定。可见性由 `data-start` 键控，但共享 `.clip` 规则提供全画幅盒子 |

`data-track-index` 不控制绘制顺序。前后分层用 CSS `z-index`。同一轨上两片段可时间重叠；泳道是浏览器编辑器显示行，不是调度约束。

负 `z-index` 是有效 CSS，但若不透明祖先背景的父级未创建层叠上下文，可能盖住片段。给该父级加 `isolation: isolate`，使负层在父背景之上、前景兄弟之下。见 [前后示例](../concepts/data-attributes.md)。`negative_z_index` lint 警告也会对已 isolate 的层触发，因为它检查 CSS 文本而非计算后的层叠上下文。

视频可见性按媒体管理，不需要 `class="clip"`。音频无视觉生命周期。

## 媒体

```html
<video
  id="demo"
  src="./assets/demo.mp4"
  data-start="0"
  data-duration="8"
  data-track-index="0"
  muted
  playsinline
></video>
```

| 属性                                       | 适用于                       | 含义                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| ------------------------------------------ | ---------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `data-media-start` / `data-playback-start` | 视频、音频、嵌套 composition | 源文件内偏移，用于裁切与分割。两组读取器不一致，正确名称取决于元素。**只读 `data-media-start`：** 计时编译器、HTML 解析器、`hyperframes validate`（只检查 `<audio>`），以及引擎音频混音器（喂 ffmpeg `-ss`）。**先读 `data-playback-start`，回退到 `data-media-start`：** 运行时播放器、浏览器编辑器（也会写入它），以及 `hyperframes snapshot`。因混音器只读 `data-media-start`，仅写 `data-playback-start` 的 `<video>` 会渲出裁切画面配未裁切音频。按种类设名：**`<video>` / `<audio>` → `data-media-start`**；**嵌套 composition → `data-playback-start`**——composition 宿主只被 playback-start-first 读取器检查（media-start-only 的都限定在 `<video>`/`<audio>`）。`data-media-start` 在那里仍可作回退，但 `data-playback-start` 是浏览器编辑器为新 composition 宿主写入并规范化的规范名，因此另一名称在编辑重写前仍可用（它是[子时间轴偏移](../concepts/compositions.md)）。 |
| `data-playback-rate`                       | 视频、音频、嵌套 composition | 播放倍率 `0.1`–`10`。`data-automation` 中的 `rate` 轨会覆盖它；见 [变速坡道](./speed-ramps.md)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| `data-volume`                              | 视频与音频                   | 静态增益。`1` 为 0 dB，`0` 为静音，高于 `1` 最多到 `3.98`（+12 dB）。与任何 volume 轨相乘，在片段上作用于其音频效果之前                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| `data-fade-in` / `data-fade-out`           | 视频与音频                   | 片段边缘淡入淡出（秒）：增益在前 `data-fade-in` 秒从 0→1，在末 `data-fade-out` 秒从 1→0。线性，锚定片段自身边缘（裁切后 fade-out 跟随），并乘在 `data-volume` 与任何 volume 轨之上。两者合计超过片段时长时缩放到在片段内相接。浏览器编辑器从音频片段顶角圆点拖动，或在 inspector 的 Fade 行输入                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| `data-has-audio="true"`                    | 视频                         | 声明视频贡献音频                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |

当固有时长已知且应播放剩余全部源时，视频与音频可省略 `data-duration`。

不要命令式调用 `play()`、`pause()` 或设置 `currentTime`。HyperFrames 拥有媒体播放与 seek。有声 `<video>` 声明 `data-has-audio="true"` 且不 muted。无声素材用 `muted`。每个定时 `<video>` 必须说其中之一（lint `video_missing_muted`）。

媒体可活在嵌套 composition 标记内。组装项目中保持元素 ID 唯一，因为渲染时帧注入以这些 ID 为目标。

## 调色与媒体效果

浏览器编辑器与 CLI 用 `data-color-grading` 在图片或视频上存储色彩校正、调色、收尾控制、LUT 与媒体效果：

```html
<video
  id="demo"
  src="./assets/demo.mp4"
  data-color-grading='{
    "preset": "clean-studio",
    "intensity": 0.8,
    "adjust": { "highlights": -0.08, "shadows": 0.06 },
    "details": { "grain": 0.12, "vignette": 0.08 },
    "effects": { "bloom": 0.12 },
    "colorSpace": "rec709"
  }'
></video>
```

当前效果族包括 essentials、retro 与 glitch、print，以及艺术处理。运行 `npx hyperframes media-treatment --capabilities --json` 获取当前机器可读表面，而不是硬编码旧效果列表。

调色管线适用于真实 `<img>` 与 `<video>` 元素。它不调完整 HTML 场景。常规创作用浏览器编辑器或 [`media-treatment`](../packages/cli.md)；工作流与当前 SDR/HDR 边界见 [调色](../guides/media-effects.md) 与 [媒体效果](../guides/media-effects.md)。

## 相对计时

非数字 `data-start` 引用同一 composition 中另一片段的结尾：

```html
<video
  id="intro"
  data-start="0"
  data-duration="4"
  data-track-index="0"
  src="./intro.mp4"
  muted
  playsinline
></video>

<section id="result" class="clip" data-start="intro + 0.5" data-duration="3" data-track-index="0">
  Result
</section>
```

支持形式为 `clip-id`、`clip-id + seconds` 与 `clip-id - seconds`。引用留在一个 composition 内，必须解析到已知时长，且不能成环。故意重叠放在不同轨上。

## 嵌套 composition

宿主声明固定时间轴窗口：

```html
<div
  id="pricing-scene"
  data-composition-id="pricing"
  data-composition-src="./compositions/pricing.html"
  data-start="4"
  data-duration="6"
  data-track-index="1"
  data-width="1920"
  data-height="1080"
></div>
```

宿主 `data-composition-id` 必须与源文件内 ID 及其时间轴注册表键匹配。宿主 `data-duration` 控制嵌套 composition 可见多久。更短的内部时间轴保持最终状态；更短的宿主时长切掉槽位。

嵌套 composition 文件通过 `<template>` 运送其活动标记。该 composition 需要的样式与脚本必须在 template 内：

```html
<template>
  <style>
    #root {
      position: absolute;
      inset: 0;
    }
  </style>

  <div id="root" data-composition-id="pricing" data-width="1920" data-height="1080">
    <!-- scene content -->
  </div>

  <script>
    window.__timelines = window.__timelines || {};
    const timeline = gsap.timeline({ paused: true });
    // scene animation
    window.__timelines.pricing = timeline;
  </script>
</template>
```

HyperFrames 独立 seek 嵌套时间轴。不要把子时间轴手动加到父 GSAP 时间轴。

## 变量

用 `data-composition-variables` 声明 schema，再经渲染或嵌套宿主传入值：

```html
<html
  data-composition-variables='[
    {"id":"title","type":"string","label":"Title","default":"Hello"}
  ]'
></html>
```

```html
<div
  data-composition-id="pricing"
  data-composition-src="./compositions/pricing.html"
  data-variable-values='{"title":"Built for teams"}'
  data-start="0"
  data-duration="6"
  data-track-index="1"
  data-width="1920"
  data-height="1080"
></div>
```

直接绑定用 `data-var-text`、`data-var-src` 或 CSS `var(--variableId)`。值影响逻辑时用 `getVariables()`。

## 动画契约

使用 GSAP 的 composition 必须：

- 用 `{ paused: true }` 创建一条有限时间轴；
- 在添加 tween 后注册到 `window.__timelines`；
- 使用与 `data-composition-id` 相同的键；
- 避免挂钟状态、无种子随机与无限重复。

HyperFrames 控制 seek。Composition 代码描述给定时间的视觉状态。

异步 setup（例如[测量文字前加载字体](../guides/gsap-animation.md)）受支持。在回调末尾、tween 加完后再注册完成的时间轴。不要在异步构建完成前注册空时间轴。

每个带 `data-composition-id` 的元素参与时间轴就绪。对静态嵌套段，用普通 `id`，或加 `data-no-timeline` 声明不会注册时间轴。否则渲染器会为该元素时间轴等到 player-ready 超时。`hyperframes lint` 将既无匹配时间轴注册、也无显式退出的裸 composition 宿主报为 `missing_data_no_timeline`。

## 校验

```bash
npx hyperframes lint
npx hyperframes check
```

`lint` 检查静态契约。`check` 在浏览器打开项目并检查运行时行为、布局、运动与对比度。把代表性快照与成品渲染作为最终视觉关卡。

## 相关主题

- [Compositions](../concepts/compositions.md)
- [用 data attributes 计时元素](../concepts/data-attributes.md)
- [Composition SDK](../sdk/reference/composition.md)（若存在）
- [变速坡道](./speed-ramps.md)
- [调色参考](./color-grading.md)

---

**原文：** [HTML schema reference](https://hyperframes.heygen.com/reference/html-schema)  
**源文件：** `_raw/reference__html-schema.md`
