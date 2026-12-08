# 用 AI 制作动态图形

> 制作短、运动主导的标题、统计、图表、logo sting 或叠加层。

为一条短、设计主导的想法制作动态图形——通常不到十秒——运动本身承载信息。可在 [HyperFrames Studio 的 AI 动态图形](https://hyperframes.studio/tools/ai-motion-graphics) 免费起步。

<video aria-label="Kinetic type, a count-up, a chart, a logo sting, a lower third" src="https://static.heygen.ai/hyperframes-oss/docs/images/showcase/motion-graphics-demo-v1.mp4" poster="https://static.heygen.ai/hyperframes-oss/docs/images/showcase/motion-graphics-demo-v1.jpg" playsInline preload="metadata" />

短节拍首尾相接，因为动态图形就是这样——小到足以丢进别的片子里的运动单元。

## 开始制作

**指向你喜欢的运动。** 在 Home 的 **Remix from inspiration** 下，**Motion graphics** 收纳真实视频中的短瞬间：在其中一个上选 **Add as inspiration**，并说明你的要说什么。任意片段链接也行，在 **Make something** 或 **Reference** 下。

**或用一句话描述：**

```text
A six-second motion graphic that counts from zero to 10,000 and lands on "Thank you." No narration.
```

在可能是成品或透明叠加时，说明你要哪一种。若不用应用而用自己的 agent，消息请以 `/hyperframes` 开头。

## 你在动画什么？

- **文字** — 当运动与强调承载信息时用 kinetic type。
- **一个数字** — 计数或揭示统计，落在结果上，并保持足够久以被记住。
- **数据** — 动画图表或对比，让序列把结论说清。[HyperFrames Studio 中的动画图表](https://hyperframes.studio/tools/animated-chart-maker) 从你自己的数字起步。
- **Logo** — 用刻意入场、完成与干净定格做短 sting。
- **叠加层** — 创建进入、保持并在素材上完全清除的 lower third 或 callout。
- **页面、帖子或地图** — 捕获真实源，并把一个细节动画成视觉高潮。

同一请求形状可动画 kinetic type、统计、图表、logo、lower third、地图、真实网页、新闻标题或帖子。

若结果需要旁白、多个场景或更长故事，做[自定义视频](./general-video.md)。

[练习：快速赢一局：动画你的 logo](../lessons/logo-quick-win.md) — 免费 18 分钟课，含短视频、测验与可试 brief。短 brief 即可：多久、什么形状、logo 文件与引号中的任何文案。

## 选择输出

- **MP4** 用于独立成品图形。
- **带透明度的 WebM 或 MOV** 用于叠在素材上的 logo sting、lower third、callout 或其他叠加层。

对叠加层，点名应放在哪里、保持多久。首帧与末帧必须干净清除。

## 有效的提示词

规范形状：已路由、已规格化、节拍带时间戳、文案加引号、技法钉死、缺口补齐。

> Make an 8-second 1920x1080 video. Beat 1 (0-4s): dark macOS terminal types "npx skills add heygen-com/hyperframes" character by character, then hold on the blinking cursor. Beat 2 (4-5s): the terminal shatters into fragments. Beat 3 (5-8s): bold white kinetic text on black slams in word by word, snappy: "YOU JUST MADE THIS / WITH HYPERFRAMES." Adapt the `code-typing` and `vfx-shatter` registry blocks; hand-author the kinetic text. No narration, no image or media files.

<video aria-label="Validate anatomy terminal" src="https://static.heygen.ai/hyperframes-oss/docs/images/prompting/validate-anatomy-terminal.mp4#t=0.1" loop playsInline preload="metadata" />

_由上面的提示词制成。_

### 重要时请说这些

**时长。** 保持短——动态图形通常 10 秒内，最多约 30 秒。把 2 秒想法拉到 8 秒怎么动画都会慢；若片子真需要多场景或更长时长，它是多场景视频，不是动态图形。

**MP4 vs 透明叠加。** 默认输出是 MP4。要求透明叠加——lower-third、callout、要叠在其他素材上的 bug——渲染目标为带 alpha 的 `webm` 或 `mov`。只有画面一部分*本应*为空时，透明度才有意义。满幅设计（自有背景、贴边构图）没有可透明区域，因此要求透明 WebM 会得到不透明文件或看起来坏掉的文件。仅对设计为叠在别的东西上的片子说 "transparent overlay, alpha channel"。

**Registry block vs 自由发挥。** 点名 block（`apple-money-count`、`x-post`、`data-chart`、`code-typing`、`us-map` / `world-map`）让 agent 优先复用：安装 block、就地定制，只手写缺口。省略 block 则按描述手建——适合一次性外观，但未钉死的细节更容易漂。按[目录](../catalog/blocks/data-chart.md)中的确切名称点名 block。

**缓动与运动手感。** 你用来描述运动*感觉*的词——"snappy"、"bouncy"、"settles with overshoot"——映射到具体 ease。舍得用；它们是便宜的精度。见[词汇](../prompting/motion.md#words-for-how-motion-feels)的形容词到 ease 表，以及[优质运动](../prompting/motion.md)中避免廉价感的语法（没有东西完全停住、动作重叠、镜头在行动）。

### 变体

每个都复用 registry block，因此 agent 是组合而不是从头手建。

<details>
<summary>统计 count-up</summary>

> 6-second 1920x1080 video, dark navy background. Beat 1 (0-1s): label "ARR" fades up small, top-center. Beat 2 (1-4s): a giant number counts up to $4.2M with an odometer roll, easing out as it lands. Beat 3 (4-6s): "+312% YoY" stamps in below in green, then everything settles into a gentle ambient idle (subtle breathing scale, slow particle drift). Use the `apple-money-count` registry block as base. No narration.

</details>

<details>
<summary>Logo sting</summary>

> 5-second 1920x1080 logo sting. Beat 1 (0-2s): the word "ACME" assembles from scattered particles. Beat 2 (2-3s): full-frame `swirl-vortex` shader transition. Beat 3 (3-5s): logo lockup + tagline "Ship faster." settles on white, then holds with a subtle ambient idle (slow breathing scale). Use `code-particle-assemble` for the assembly.

</details>

<details>
<summary>动画推文</summary>

> 7-second 1080x1350 vertical video. A real tweet card (handle @hyperframes, text "we render video from HTML now. no timeline UI. just code.") slides up over a soft animated gradient, likes counter ticks 0→1.2K, then the card tilts in 3D and a highlight sweeps the second sentence. Settle into a gentle ambient idle on the card at the end. Use the `x-post` and `vfx-liquid-background` registry blocks. No narration, no image or media files.

</details>

<details>
<summary>地图路线</summary>

> 8-second 1920x1080 video. Dark world map, a glowing arc animates from San Francisco to Tokyo over 3s, destination pin drops with a pulse, then camera zooms into Tokyo and the label "LATENCY: 89ms" types on. Use the `nyc-paris-flight` registry block as the base pattern, restyle to teal on charcoal. No narration.

</details>

### 常见错误

**满幅设计却要透明输出。** Alpha 用于叠加元素，不是填满画面的片子。自带背景的设计没有可导出的透明区域。

- **避免：** `an 8s full-screen stat count-up on dark navy — export as a transparent WebM`
- **改为：** `an 8s stat count-up on dark navy, MP4` — 或，要叠在素材上的 bug：`just the count-up chip, no background, transparent overlay (webm)`

**运动即信息的片子却加旁白。** 动态图形按定义无旁白——视觉承载它。旁白会让它变成有旁白的视频。

- **避免：** `a 10s logo sting with a voice-over reading the tagline`
- **改为：** `a 10s logo sting, no narration` — 要口述轨道，改做有旁白的讲解片。

**把短想法拉长。** 时长是旋钮，超过约 30 秒单个运动节拍会无事可做。

- **避免：** `a 45-second kinetic-type piece of one headline`
- **改为：** `an 8-second kinetic-type piece of one headline` — 或提升为多场景视频。

> **提示：**
>
> 这些提示词共享的六段骨架与每拍内容公式，见[提示词结构](../prompting/overview.md#the-shape-of-a-strong-prompt)；完整已验证示例见[已验证示例](../prompting/examples.md)。

## 审看运动

- 文字、数据、源与 logo 准确。
- 完整信息在视频播放时可读。
- 主要运动帮助传达含义。
- 开场与结束状态是刻意的。
- 透明导出已在真实素材上检查过。

[完成并分享](./export-and-share.md) — 全速检查运动，渲染所选格式，并审看最终文件。

## 完整成片，端到端

上面的演示展示范围。这是据此建成的完整图形——有音乐与音效、无旁白，运动承载全部。

<video aria-label="A complete year-in-review motion graphic" src="https://static.heygen.ai/hyperframes-oss/docs/images/showcase/full-hypecard.mp4" poster="https://static.heygen.ai/hyperframes-oss/docs/images/showcase/wfv2-motion.jpg" playsInline preload="metadata" />

完整的年终回顾图形。使用音乐与音效，但无旁白；运动承载它。

## 相关主题

- [在浏览器编辑器中编辑动画与关键帧](../studio/canvas.md#animate-with-keyframes)
- [创建更长的有旁白视频](./general-video.md)
- [灵感](../examples.md)
- [用 AI 制作讲解视频](./faceless-explainer.md)
- [你想做什么？](../workflows.md)

---

**原文：** [Make motion graphics with AI](https://hyperframes.heygen.com/guides/motion-graphics)  
**源文件：** `_raw/guides__motion-graphics.md`
