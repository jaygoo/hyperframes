# 用 AI 制作讲解视频

> 把笔记、文章或难懂的想法变成可视化讲解，无需产品实拍。

从主题、文章或笔记起步。HyperFrames 会发明排版、示意图、抽象图形与数据可视化来讲解它。[HyperFrames Studio 中的动画讲解视频制作器](https://hyperframes.studio/tools/animated-explainer-video-maker) 还会加上旁白与字幕。

<video aria-label="One idea told four ways, with no footage to start from" src="https://static.heygen.ai/hyperframes-oss/docs/images/showcase/faceless-explainer-demo-v2.mp4" poster="https://static.heygen.ai/hyperframes-oss/docs/images/showcase/faceless-explainer-demo-v2.jpg" playsInline preload="metadata" />

动态文字、抽象图形、示意图与数据可视化——全部由文本发明。整条片子里没有源视频。

## 用 HyperFrames 做出的讲解片

任何风格都行。同一请求会按你给它看的参考，变成木刻版画、3D 教程或手绘示意图。

<video aria-label="The journey of k" src="https://static.heygen.ai/hyperframes-oss/homepage/showcase/hq/k-v1.mp4" poster="https://static.heygen.ai/hyperframes-oss/homepage/showcase/poster/k-v1.jpg" playsInline preload="metadata" />

**字母 “k” 的旅程**：一个字母如何漂洋过海。木刻版画，用 skills 制作。

<video aria-label="How phone GPS works" src="https://static.heygen.ai/hyperframes-oss/docs/films/gps-explainer-v1.mp4" poster="/public/images/films/gps-explainer-v1.jpg" playsInline preload="metadata" />

**手机 GPS 如何工作**：在 Studio 应用中从参考视频出发，按其风格制作。

<video aria-label="Axe chop" src="https://static.heygen.ai/hyperframes-oss/homepage/showcase/hq/axe-v1.mp4" poster="https://static.heygen.ai/hyperframes-oss/homepage/showcase/poster/axe-v1.jpg" playsInline preload="metadata" />

**劈斧**：分步 3D 操作指南。

## 开始制作

**从你喜欢的讲解片起步。** 在 Studio 应用中，打开 Home 上的 **Reference**，粘贴其链接（TikTok、Instagram 或 X），上传文件，或在 **Pick a reference** 下选择。然后说明你的主题：你会得到那种节奏与绘画风格，讲的是你的话题。不必全盘喜欢；喜欢其中一点就够起步。Reference 属于 HyperFrames Pro；没有 Pro 时，可用 HeyGen API 密钥付费代替。

**或在 Make something 中描述**，并附上或粘贴你的笔记：

```text
Turn these notes into a 60-second explainer for people new to the topic: [paste notes]
```

说明哪些事实或措辞必须保持精确。若不用应用而用自己的 agent，消息请以 `/hyperframes` 开头。

## 想法应如何落地？

- **理解一个概念** — 用有用的问题开场，再一层层揭示机制。
- **跟随一个流程** — 保持同一视觉舞台，按观众需要的顺序展示每一步。
- **记住三点** — 让想法并列、具体，并在视觉上足够不同以便日后回忆。
- **用故事学会** — 用一个案例从铺垫与张力走向普遍教训。

若你提供已批准的脚本，请说明 HyperFrames 可否重组，还是必须逐字保留。

当真实界面应提供证据时，用[产品与网站视频](./product-launch-video.md)。当既有素材应保留在底层时，用[字幕或设计叠加层](./captions-and-recuts.md)。

## 从信息到理解

HyperFrames 不会把每一段都变成一个场景。它找出教学主线，去掉旁枝，并围绕观众应记住的那一个想法构建序列。

视觉共享同一连贯语言，并随讲解展开。示意图应揭示机制；图表应证明主张；运动应展示什么在变化。

## 有效的提示词

把文本粘进一条消息即可。
这就足以做出完整讲解片。暂时还不需要站点、实拍或设计决策。

已验证，来自[示例](../prompting/examples.md)页——从粘贴文本得到约 60 秒竖屏讲解片：

> Turn this into a ~60-second 1080x1920 vertical explainer: \[paste your text]. One idea per scene, big typography, diagrams over stock footage, brand color #FF5533 on off-black. Male TTS voice, calm. Embedded captions, keywords highlighted in the brand color.

<video aria-label="Example explainer" src="https://static.heygen.ai/hyperframes-oss/docs/images/prompting/example-explainer.mp4#t=0.1" loop playsInline preload="metadata" />

_由上面的提示词制成。_

注意 `~`。当你提供脚本时，运行时跟随口述字词。所以请要求*大约*一分钟，而不是精确一分钟。其余骨架见[结构解剖](../prompting/overview.md#the-shape-of-a-strong-prompt)。

### 重要时请说这些

你可以在还不了解任何技法之前，用提示词引导下列全部项。

| 旋钮             | 怎么说                                                        | 为何重要                                                                             |
| ---------------- | ------------------------------------------------------------- | ------------------------------------------------------------------------------------ |
| **逐字 vs 概括** | "use my wording verbatim" 或 "restructure it freely"          | 逐字保留你的声音但锁死字数。概括允许为节奏删减与重排。                               |
| **时长**         | "\~60 seconds"，绝不要 "60 seconds"                           | 有脚本时，旁白决定真实长度。硬数字会迫使 agent 删词或注水。                          |
| **场景密度**     | "one idea per scene"                                          | 无脸场景只有一个被发明的焦点可做动画。两个想法就没有可围绕的运动，读起来像文字堆砌。 |
| **角度**         | "concept" / "how-to" / "listicle" / "story"                   | 角度决定故事形状。agent 会把文本重塑进该形状，而不是按段落顺序朗读。                 |
| **字幕样式**     | "embedded captions, keywords highlighted in the accent color" | 字幕烧录进画面。点名高亮色可把它们绑到你的色板，而不是默认胶囊。                     |
| **色板**         | "brand color #FF5533 on off-black"                            | 没有站点可借色，agent 会自选色板。点名强调色与底色可个性化。                         |
| **音色**         | "male TTS voice, calm" / "warm female voice"                  | 性别与语气是提示词用语。提供商由 agent 决定。                                        |

> **提示：**
>
> 场景密度是这里最大的质量杠杆。"One idea per scene" 把密段落变成有节奏的序列。agent 会重排并压缩文本以命中它。这正是讲解片在「教」而不是「背」的原因。

### 变体

<details>
<summary>30 秒横屏主题讲解（16:9）</summary>

> Make a ~30-second 1920x1080 explainer on how HTTPS keeps a request private, for a non-technical audience — the takeaway: your data is sealed before it leaves the browser. Concept angle: one idea per scene, big geometric type, a simple lock-and-key diagram as the centerpiece (swap the metaphor with the topic). Near-black ink on off-white with a deep-blue accent. Female TTS voice, warm and clear. Embedded captions, key terms highlighted in the accent color.

更短时长、面向 YouTube 或嵌入的横屏。更少场景意味着主题必须压缩。点名 takeaway 告诉 agent 该保留什么。

<video aria-label="Variant explainer landscape" src="https://static.heygen.ai/hyperframes-oss/docs/images/prompting/variant-explainer-landscape.mp4#t=0.1" loop playsInline preload="metadata" />

_用此提示词渲染，主题换成 HTTP 缓存（缓存示意图作隐喻），未编辑 — 26s，因为旁白决定长度。_

</details>

<details>
<summary>清单体（Listicle）</summary>

> Make a ~45-second 1080x1920 listicle: "5 habits of fast-shipping teams". Listicle angle — one habit per scene, each with a big number and a one-line label, escalating energy toward #1. Off-black with a lime accent. Male TTS voice, upbeat. Embedded captions, the habit label highlighted each scene.

清单角度让每项各占一景。每景复用同一数字+标签形状。结果读起来像倒计时，而不是一墙要点。

</details>

<details>
<summary>带示意图的 How-to</summary>

> Make a ~60-second 1920x1080 how-to on setting up a CI pipeline, for developers. How-to angle: one step per scene, each built around a simple node-and-arrow diagram that draws on as the narration explains it. Charcoal with a teal accent. Calm male TTS voice. Embedded captions, the step name highlighted.

How-to 依赖示意图作为承重视觉。按步骤描述示意图*形状*——「节点与箭头」，或「从左到右填满的流水线」。让 agent 发明具体细节。

</details>

### 常见错误

**写 “60 seconds” 而不是 “\~60 seconds”。** 与[产品发布页](./product-launch-video.md#prompts-that-work)同一规则。这里更伤，因为脚本就是整条视频。在 TTS 渲染前，你无法知道所供脚本的口述时长。

- **避免：** `a 60-second explainer from this text: ...`
- **改为：** `a ~60-second explainer from this text: ...`

**把想法塞进一个场景。** 每个无脸视觉都围绕单一焦点发明。场景过载就没有清晰可动的东西。

- **避免：** `explain all five caching layers in one scene`
- **改为：** `one idea per scene — one caching layer at a time`

**要求它截取或拉取真实影像。** 没有截取步骤。无脸讲解发明自己的视觉。

- **避免：** `pull screenshots from the site and explain the feature`
- **改为：** 那是站点或产品视频——给它 URL（[产品发布](./product-launch-video.md#prompts-that-work)）

**在意观感却不指定。** 没有品牌可读，agent 会自选色板。若你有颜色，请点名。

- **避免：** `make it look on-brand`
- **改为：** `brand color #FF5533 on off-black`

## 检查它是否在「教」

- 开场制造问题、张力或惊喜。
- 主想法在第二景前已清晰。
- 每个主体场景推进一个机制、步骤、例子或含义。
- 数字与事实主张与来源一致。
- 结尾落在你想让观众记住的那句话。

教学序列或证据必须改时问 agent。精确的视觉、时序或动画修正用浏览器编辑器。

[完成并分享](./export-and-share.md) — 检查最终项目，通过你偏好的界面渲染，并审阅文件。

## 相关主题

- [从真实屏幕创建产品视频](./product-launch-video.md)
- [用 AI 给视频加字幕](./captions-and-recuts.md)
- [用 AI 制作动态图形](./motion-graphics.md)

---

**原文：** [Make an explainer video with AI](https://hyperframes.heygen.com/guides/faceless-explainer)  
**源文件：** `_raw/guides__faceless-explainer.md`
