# 用 AI 制作产品发布视频

> 粘贴产品 URL，得到由真实屏幕、颜色与文案构成的发布视频。然后任意修改。

粘贴产品 URL，你会得到由真实存在之物构成的发布视频：它的屏幕、颜色、字体与文案。HyperFrames 免费，一条发布视频大约要 agent 花 10 到 15 分钟构建。在 [HyperFrames Studio 的产品发布视频制作器](https://hyperframes.studio/tools/product-launch-video-maker) 中开始。

<video aria-label="A launch film built from huly.io, end to end" src="https://static.heygen.ai/hyperframes-oss/docs/images/showcase/product-launch-huly-v5.mp4" poster="https://static.heygen.ai/hyperframes-oss/docs/images/showcase/product-launch-huly-v5.jpg" playsInline preload="metadata" />

由 huly.io 建成。屏幕从真实站点截取，不是 mock。

## 开始制作

**在 Studio 应用中**，把 URL 贴进 **Make something**，加一行关于视频的说明，并选择 **Let's go**。打开 **Start with a storyboard** 可在任何东西动起来之前，以静帧批准镜头。[HyperFrames Studio 中的网站转视频](https://hyperframes.studio/tools/website-to-video) 展示它从真实站点构建什么。

```text
A 30-second launch video for https://example.com.
```

**见过想复刻的发布片？** 打开 Home 上的 **Reference**，粘贴其链接（或在 **Pick a reference** 下选择），并加上你的 URL：你会得到那种结构与能量，装的是你的产品。Reference 属于 HyperFrames Pro；没有 Pro 时，可用 HeyGen API 密钥付费代替。

只加必须精确的内容：受众、主张、最终行动。当视频应只用你的简报时，说 **don't capture the website**。若不用应用而用自己的 agent，消息请以 `/hyperframes` 开头。

## 选择类型

- **发布视频**：把产品的真实证据排成故事，结尾有一个明确行动。
- **产品导览**：穿过真实屏幕完成一项完整任务，从第一次点击到结果。
- **短社媒视频**：一个有用的点、其证据，然后结束。

没有产品可展示？改为做[无脸讲解](./faceless-explainer.md)。

## 有效的提示词

当你想自己设定结构、旁白与音乐时：

> Make a 45-second 1920x1080 launch video for [https://linear.app](https://linear.app). Energetic but minimal, use the site's own palette and screenshots. Structure: hook stating the problem, 3 feature beats with UI captures and one-line captions, end card with logo + "Try it free". Female TTS voice, confident tone, subtle electronic BGM under -18dB.

<video aria-label="Example product launch" src="https://static.heygen.ai/hyperframes-oss/docs/images/prompting/example-product-launch-v2.mp4#t=0.1" loop playsInline preload="metadata" />

_由该提示词制成的发布片。_

### 重要时请说这些

设定你在意的项，其余交给 agent。

| 旋钮               | 怎么说                                                                       | 为何重要                                                                                                       |
| ------------------ | ---------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------- |
| **截取 vs 不截取** | 给 URL 以截取真实站点；没有可截站点时给脚本或简报                            | 截取借用真实色板与截图；没有时视觉是发明的，因此请点名品牌色                                                   |
| **色板来源**       | "use the site's own palette"                                                 | agent 从捕获的品牌 token 构建——你得到产品真实颜色，而不是通用主题                                              |
| **结构**           | "hook stating the problem, N feature beats with captions, end card with CTA" | 点名 beats 可避免 hook 与 CTA 被丢掉                                                                           |
| **音色与语气**     | "female TTS voice, confident" / "calm male voice"                            | 音色性别与语气是提示词用语；提供商本身由 agent 决定——机制见 [media and audio](../prompting/media-and-audio.md) |
| **BGM 电平**       | "subtle electronic BGM under -18dB"（或 "no BGM"）                           | 声明上限让音乐压在旁白之下；预告片可完全关掉                                                                   |
| **时长与目的地**   | "\~45 seconds"、"9:16 for TikTok"                                            | 甜点在 30–90s；目的地设定画幅（16:9 嵌入 · 1:1 信息流 · 9:16 Shorts）                                          |

> **提示：**
>
> 时长与目的地是最便宜、杠杆最高的两项声明。其余你沉默时 agent 通常选得好——委托多少见[规格旋钮](../prompting/overview.md#how-much-to-specify)。

### 变体

<details>
<summary>20 秒竖屏预告片（9:16）</summary>

> Make a ~20-second 1080x1920 teaser for [https://linear.app](https://linear.app). Super minimal, just the hook. Beat 1 (0-4s): the problem in one line, big type. Beat 2 (4-16s): two feature beats, one UI capture each with a three-word caption. Beat 3 (16-20s): logo + "Try it free" end card, held still to the end. Use the site's own palette. Female TTS voice, confident; no BGM.

预告片用节奏换功能覆盖——更少 beats，每个一个想法。保留目的地（Shorts / TikTok → 9:16），让 agent 把故事缩到更短时长。

</details>

<details>
<summary>粘贴脚本，不截取</summary>

> Make a ~20-second 1920x1080 launch video from this script — use it verbatim: "Your CRM is three hours of busywork a day. AutoCRM logs every call, email, and meeting for you. 200 teams already switched. Try it free at autocrmhq.com." No site to capture — invent clean product-y visuals from the script. Male TTS voice, calm and confident; subtle BGM under -18dB.

没有 URL 就无可截取：没有截图、没有可借的站点色板，因此若有品牌色与字体请点名（否则 agent 发明色板）。逐字脚本设定时长——大约每分钟 130 个口述词，因此 30 秒视频大约要 65–70 词脚本。说 "use it verbatim" 可确定 agent 可否重组你的措辞。

</details>

<details>
<summary>改为站点导览（同一 URL，导览简报）</summary>

> Make a 30-second 1920x1080 tour of [https://example.com](https://example.com) built from its own screenshots. Calm, editorial pace — show the homepage, two inner pages, and the footer. Full narration, warm male voice. This is a showcase, not a sales pitch.

目标是*展示站点*而不是卖产品时用这个。它从捕获的截图与站点品牌资产构建。同一 URL 的发布或宣传是不同简报——若要卖，请明确说。

</details>

### 常见错误

**给逐字脚本硬定时长。** 有提供的旁白时，真实 TTS 时长设定长度——硬数字会迫使 agent 删词或注水。

- **避免：** `a 45-second launch video from this exact script: ...`
- **改为：** `a ~45-second launch video from this script: ...`

**丢掉结构。** Hook → 价值 → 证据 → CTA 有其理由；丢掉 hook，宣传片就永远不回答「我为什么该在意？」

- **避免：** `skip the intro, just list all six features back to back`
- **改为：** `hook stating the problem, then 3 feature beats, then the CTA end card`

**假定 agent 知道你的资产。** 没有可截的 URL 就没有可读取的站点；未命名的 logo 或颜色会被发明。

- **避免：** `use our brand colors`
- **改为：** `brand colors #5E6AD2 on off-black; logo at assets/logo.svg`

[练习：点名场景，说出它变成什么](https://hyperframes.heygen.com/lessons/name-the-scene) — 免费 20 分钟课，含短视频、测验与可试简报。把品味词换成你能看见的东西：颜色、速度、动作、秒数。

## 保持产品与细节相连

完整界面展示任务发生在哪里。特写让重要动作可读。当孤立功能镜头失去完整产品感时，两者都要：

```text
Show the real workspace, bring the relevant chart and result forward,
then carry the result back into the interface. Build the changing parts
separately, with short explanations where needed. Keep the actual labels
and values; do not invent controls or interactions.
```

例如，监控片可建立仪表盘、画出信号、揭示诊断，并把结果带回报告视图。产品的真实屏幕或提供的源素材必须支撑该流程。周围界面给上下文；特写承载观众需要读的标签与数字。

若草稿像幻灯片，请 agent 改变每个镜头*内部*发生的事：揭示信号、填入结果，或在前进前打开面板。在同一静帧页面上加镜头运动并不能展示动作。保留对变化的简短说明，而不是去掉全部文字。

做颜色修订时，点名你想要的背景，并让 agent 跨每个场景与转场适配文字与图表。检查标签仍可读，且后续动画不会把旧背景带回来。

## 审阅结果

- 每条产品主张都是当前的。
- 展示的屏幕真实，且不含私密材料。
- 视频播放时界面仍可读。
- 特写与整个产品相连，在两种视图间移动时组件仍清晰。
- 开场迅速证明产品，结尾要求一个明确行动。

然后[改它](../studio-app/edit-with-the-agent.md)：问 agent，在 Studio 应用中指向画面，或亲手编辑。

## 相关主题

- [用 AI 制作讲解视频](./faceless-explainer.md)
- [灵感](../examples.md)
- [用 AI 给视频加字幕](./captions-and-recuts.md)

---

**原文：** [Make a product launch video with AI](https://hyperframes.heygen.com/guides/product-launch-video)  
**源文件：** `_raw/guides__product-launch-video.md`
