# 用 GSAP 做动画

> 创建 HyperFrames 可 seek 到任意帧的 paused timeline。

GSAP 是 HyperFrames 构图的主要动画运行时。你编写运动；HyperFrames 掌管播放头。

<video aria-label="GSAP keyframes on screen, and the ease curve being shaped in the browser editor" src="https://static.heygen.ai/hyperframes-oss/docs/images/showcase/gsap-keyframes-demo-v2.mp4" poster="https://static.heygen.ai/hyperframes-oss/docs/images/showcase/gsap-keyframes-demo-v1.jpg" playsInline preload="metadata" />

片段里的代码是真的——带 `keyframes` 数组的 `gsap.to()`，同一段运动在浏览器编辑器里拖 ease 曲线重塑，而不是猜数字。

## 最小约定

给构图有限时长，创建 paused timeline，并按构图 ID 注册：

```html
<!doctype html>
<html lang="en">
  <head>
    <script src="https://cdn.jsdelivr.net/npm/gsap@3/dist/gsap.min.js"></script>
  </head>
  <body>
    <div
      id="root"
      data-composition-id="intro"
      data-start="0"
      data-duration="3"
      data-width="1920"
      data-height="1080"
    >
      <h1 id="title" class="clip" data-start="0" data-duration="3" data-track-index="0">
        HyperFrames
      </h1>
    </div>

    <script>
      const timeline = gsap.timeline({ paused: true });

      timeline.fromTo(
        "#title",
        { opacity: 0, y: 32 },
        { opacity: 1, y: 0, duration: 0.6, ease: "power3.out" },
        0,
      );

      window.__timelines = window.__timelines || {};
      window.__timelines.intro = timeline;
    </script>
  </body>
</html>
```

注册表键必须匹配 `data-composition-id`。

## 关键规则

1. 用 `{ paused: true }` 创建 timeline。
2. 注册到 `window.__timelines`。
3. 给重要 tween 显式 position。
4. 两端都重要时优先 `fromTo()`；向后或随机 seek 后仍可靠。
5. 用 transforms 与 opacity 做运动。避免反复动画 `top`、`left`、`width`、`height` 等布局属性。
6. 让 HyperFrames 控制片段可见性与媒体播放。

常规 timeline 方法是 `to()`、`from()`、`fromTo()` 与 `set()`。GSAP 支持许多 CSS 属性，但 [HyperFrames animation skill](https://github.com/heygen-com/hyperframes/tree/main/skills/hyperframes/animation) 收录了 agent 使用的渲染安全模式。

## 测量文字前先加载字体

下划线或按文字宽度计算的位置需要最终字体度量。HyperFrames 会在启动构图脚本前等待现有 markup 所用字体，但仅由脚本创建文字使用的字面可能仍未加载。

测量前用 `document.fonts.load()` 请求该字面。匹配文字的 font family、weight 与 size，并传入文字，以便浏览器加载所需字符范围。`document.fonts.ready` 等待已请求的字体；不会请求未使用的字面。

本例使用 `intro` 构图、带 `font: 700 64px "LocalFace"`（来自本地 `@font-face`）的 inline-block `#title`，以及块级 `#underline`：

```js
const title = document.getElementById("title");
const underline = document.getElementById("underline");
title.textContent = "Build with HyperFrames";

document.fonts.load('700 64px "LocalFace"', title.textContent).then(() => {
  underline.style.width = `${title.getBoundingClientRect().width}px`;

  const timeline = gsap.timeline({ paused: true });
  timeline.fromTo(
    ["#title", "#underline"],
    { opacity: 0, y: 32 },
    { opacity: 1, y: 0, duration: 0.6, ease: "power3.out" },
    0,
  );

  window.__timelines = window.__timelines || {};
  window.__timelines.intro = timeline;
});
```

下划线现在匹配已加载文字宽度。在回调末尾注册 timeline 前构建全部 tweens。在异步构建完成前注册空 timeline，可能让嵌套构图在动画还不存在时就看似就绪。

## 时长

显式根 `data-duration` 是构图的渲染长度：

```html
<div data-composition-id="demo" data-duration="12"></div>
```

这是完整构图最清晰的选择。若根省略 `data-duration`，页面初始化后 HyperFrames 可从已注册 timeline 与受支持媒体推断长度。

不要假设长源视频会自动延长更短的显式根时长。创作时长就是输出窗口。

## 媒体属于运行时

不要从 GSAP timeline 播放或 seek 媒体：

```js
// Do not do this.
document.querySelector("video").play();
document.querySelector("audio").currentTime = 5;
```

改用媒体时间属性。若视频需要移动或缩放，动画包裹它的 wrapper，而不是视频元素本身。

## 嵌套构图

每个嵌套构图拥有并注册自己的 timeline。父级通过 host 元素决定嵌套场景何时出现：

```html
<div
  data-composition-id="intro"
  data-composition-src="compositions/intro.html"
  data-start="2"
  data-duration="4"
></div>
```

不要把子 timeline 手工加到父 GSAP timeline。HyperFrames 把父播放头映射进嵌套场景。

## 验证运动

```bash
npx hyperframes lint
npx hyperframes check
npx hyperframes snapshot --at 0,0.6,2.9
```

检查首帧、运动中状态与结束状态。只在连续浏览器播放时看起来正确的 timeline，在渲染器直接 seek 到某帧时仍可能失败。

## 相关主题

- [在浏览器编辑器中编辑动画与关键帧](../studio/canvas.md#animate-with-keyframes)
- [理解确定性渲染](../concepts/determinism.md)
- [使用 HTML 构图 schema](../reference/html-schema.md)
- [Compositions](../concepts/compositions.md)
- [Lint rules](../reference/lint-rules.md)
- [Changelog](../changelog.md)

---

**原文：** [Animate with GSAP](https://hyperframes.heygen.com/guides/gsap-animation)  
**源文件：** `_raw/guides__gsap-animation.md`
