# HyperFrames vs Remotion

> 同一条发布视频，分别由 agent 用 Remotion 与 HyperFrames 制作，并排对照；同一张标题卡的两种写法；以及对哪边更适合你项目的诚实比较。

两种工具都用网页做视频。都会打开真实浏览器、绘制每一帧并编码结果。差别在于你写什么。

Remotion 要你写 React 组件。HyperFrames 要你写 HTML 文件。

## 同一请求，两个 agent

我们给 Claude Code（Opus 5.5）同一段一段话请求两次：一次只装 Remotion 官方 agent skills，一次只装 HyperFrames 的。各跑一次，不重试，事后不编辑。

> Make a 15-second 1920x1080 launch video for a fictional note-taking app called Inkwell (tagline: "Write it down. Find
> it later."). Logo reveal, three short feature lines, then an end card with the tagline. No voice. Render the final MP4
> to out.mp4 in this folder. Don't ask me questions; make the choices yourself.

**Remotion**

<video aria-label="Inkwell, made with Remotion" src="https://static.heygen.ai/hyperframes-oss/docs/films/vs-remotion-v1.mp4" poster="/public/images/films/vs-remotion-v1.jpg" playsInline preload="metadata" />

**HyperFrames**

<video aria-label="Inkwell, made with HyperFrames" src="https://static.heygen.ai/hyperframes-oss/docs/films/vs-hyperframes-v1.mp4" poster="/public/images/films/vs-hyperframes-v1.jpg" playsInline preload="metadata" />

|                   | Remotion                        | HyperFrames                  |
| ----------------- | ------------------------------- | ---------------------------- |
| 渲染出 MP4 的时间 | 12 min 30 s                     | 11 min 50 s                  |
| 写出了什么        | 10 个 TypeScript 文件，1,037 行 | 4 个 HTML 文件，822 行       |
| 装进项目的内容    | 约 950 MB 的 `node_modules`     | 无                           |
| 声音              | 无                              | 它自选的一条音乐底与五个音效 |

两条都是好视频；单次运行不能裁定品质。真正持久的差别是你手里留下什么：一个继续用代码构建的 React 项目，还是可在浏览器打开、用 agent 编辑，或在 [Studio 应用](../studio-app/index.md)里继续改的 HTML 文件。

## 同一张标题卡，两种写法

下面是同样的三秒——标题淡入、停留、淡出——用两种方式写出。两版都没有为抬杠而注水或残废。

**Remotion。** 组件是当前帧号的函数。时序数学由你自己用帧来算。

```tsx
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";

export const TitleCard = () => {
  const frame = useCurrentFrame();

  // fade in over frames 0-15, hold to 75, fade out by 90
  const opacity = interpolate(frame, [0, 15, 75, 90], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{ backgroundColor: "#0a0a0a", justifyContent: "center", alignItems: "center" }}
    >
      <div style={{ fontSize: 160, fontWeight: 800, color: "#fff", opacity }}>HELLO</div>
    </AbsoluteFill>
  );
};
```

另一个文件里的 `<Composition>` 条目把它注册为 90 帧、30fps、1280×720。

**HyperFrames。** 标记声明东西何时在画面上。GSAP 时间线声明如何运动。两者都在一个文件里。

```html
<style>
  #stage {
    position: relative;
    width: 1280px;
    height: 720px;
    overflow: hidden;
    background: #0a0a0a;
  }
  .clip {
    position: absolute;
    inset: 0;
    display: grid;
    place-items: center;
  }
  #title {
    font-size: 160px;
    font-weight: 800;
    color: #fff;
    opacity: 0;
  }
</style>

<div
  id="stage"
  data-composition-id="title-card"
  data-start="0"
  data-width="1280"
  data-height="720"
  data-duration="3"
  data-fps="30"
>
  <div id="card" class="clip" data-start="0" data-duration="3" data-track-index="0">
    <div id="title">HELLO</div>
  </div>
</div>

<script src="https://cdn.jsdelivr.net/npm/gsap@3.14.2/dist/gsap.min.js"></script>
<script>
  // same fade, written in seconds instead of frames
  const tl = gsap.timeline({ paused: true });
  tl.to("#title", { opacity: 1, duration: 0.5, ease: "none" }, 0);
  tl.to("#title", { opacity: 1, duration: 2.0, ease: "none" }, 0.5);
  tl.to("#title", { opacity: 0, duration: 0.5, ease: "none" }, 2.5);

  window.__timelines = window.__timelines || {};
  window.__timelines["title-card"] = tl;
</script>
```

除了 `<head>` 样板外，这就是整个文件。三条规则让它可渲染：每个可见槽位带 `class="clip"` 以及 `id`、`data-start`、`data-duration` 与 `data-track-index`；时间线创建时**暂停**；并在 `window.__timelines` 下用与根元素相同的 id 注册。漏掉最后一条，你会得到静止帧、没有运动。[HTML schema](../reference/html-schema.md) 列出全部属性。

两个文件没有明显谁更好。Remotion 那份是你可以在脑子里推理的纯函数。HyperFrames 那份是你可以在浏览器打开并用开发者工具检查的页面。

## 它们真正不同之处

|              | HyperFrames                                                               | Remotion                                                                                       |
| ------------ | ------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------- |
| 你写什么     | HTML、CSS 与 JavaScript                                                   | React 与 TypeScript                                                                            |
| 运动如何定时 | 渲染器暂停你的动画并 _seek_——在捕获每一帧前跳到精确时刻                   | 你的代码读取帧号并返回该帧的值                                                                 |
| 既有网页素材 | HTML、CSS，以及 GSAP 或 Lottie 动画通常几乎可原样放入                     | 改写为 React 组件                                                                              |
| 许可证       | [Apache 2.0](https://github.com/heygen-com/hyperframes/blob/main/LICENSE) | 自有许可证——个人与最多三人公司免费，之上付费。查看[当前条款](https://www.remotion.pro/license) |

Seeking 模型是有意思的一点。因为 HyperFrames 驱动动画而不是盯着时钟，GSAP、Web Animations、Lottie 以及其他浏览器运行时可确定性渲染——同一帧每次结果相同。见 [Frame adapters](../concepts/frame-adapters.md) 与 [确定性渲染](../concepts/determinism.md)。

两个项目都附带可视化编辑器，且都把改动写回源码。[HyperFrames 浏览器编辑器](../studio/index.md) 编辑的是渲染器捕获的同一 DOM。Remotion Studio 编辑 React composition。它们不可互换，真正的结构改动也都不能替代编辑源码。

两者都可在 AWS Lambda 上渲染。HyperFrames 还可在本地、HeyGen 托管云与 Google Cloud Run 上渲染——见[渲染路径](../deploy/overview.md)。

## Remotion 做得更好的地方

说清楚，因为你今天若在选型，这很重要。

Remotion 更老、生态更成熟。它有更多模板、教程、已回答问题，以及远更长的生产历史。尤其 Remotion Lambda 是成熟、文档详尽的渲染系统；我们的更新。

若团队已经写 React，Remotion 直接给你组件、设计系统、图表库，以及带类型、经校验的 composition 输入。无需翻译。

而且其模型在脑子里确实更简单。帧号的一个纯函数，没有要注册的时间线，没有容易悄悄做错的契约。HyperFrames 要求你遵守规则——暂停的时间线、不用挂钟、不用未播种随机——不遵守时会安静地坏掉。

## HyperFrames 做得更好的地方

你不需要 React、构建步骤或组件改写。网站、HTML 原型、导出的设计，或既有浏览器动画，已经接近一份 composition。

它为 AI agent 创作而建。[agent skills](./skills.md) 编码了框架规则，因此 agent 写出有效 composition 而不是瞎猜，人类随后可在浏览器编辑器编辑同一文件。

并且 Apache 2.0 意味着没有席位计数，也没有许可证审查。

## 把 Remotion 项目迁过来

有真实迁移路径，不是空话。安装 skill：

```bash
npx skills add heygen-com/hyperframes --skill remotion-to-hyperframes
```

然后让 agent 移植 composition。它把 `useCurrentFrame` 与 `interpolate` 映射到时间线 tween，把 `Sequence` 映射到 clip，并把帧换算成秒。

更难的情况正是该 skill 的重点。它拒绝翻译装不下的东西：建在 `useState` 或 `useEffect` 上的 React 状态机、异步元数据、第三方 React UI 库。这些会被标出，而不是悄悄误译。它还会给自己的输出打分——渲染两个版本并逐帧比较，并写下它丢弃的任何内容。

因为源素材或团队更适合这边才迁移。不要因为某个框架看起来更新。

## 相关主题

- [HyperFrames composition 如何工作](../concepts/compositions.md)
- [安装并使用 agent skills](./skills.md)
- [选择渲染路径](../deploy/overview.md)
- [HyperFrames vs Remotion：成本、许可证与谁该选哪边](https://hyperframes.studio/vs/remotion)
- [HyperFrames FAQ](../faq.md)
- [从 Remotion 迁到 HyperFrames](../prompting/remotion-migration.md)
- [安装 HyperFrames 插件](./plugins.md)

---

**原文：** [HyperFrames vs Remotion](https://hyperframes.heygen.com/guides/hyperframes-vs-remotion)  
**源文件：** `_raw/guides__hyperframes-vs-remotion.md`
