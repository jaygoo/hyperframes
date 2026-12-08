# 用 HeyGen Video 1 制作片段

> 在 HyperFrames Studio 应用里用 HeyGen Video 1 生成最长一分钟的 AI 视频片段，并直接放进项目。

**HeyGen Video 1** 根据描述生成一段不间断镜头，最长一分钟。片段会落到项目文件中，并由 agent 放到时间轴上。

## 向 agent 要一段片段

<video aria-label="Tools (#), then HeyGen Video 1" poster="/public/images/studio-app/spots/video1-tool-v2.jpg" playsInline preload="none" />

**1. 打开 Tools**

在聊天里输入 **#** 打开 **HyperFrames tools**，再选 **HeyGen Video 1**。

**2. 设置时长**

点时长 pill 打开 **Length in seconds**。片段可为 5–60 秒；默认从 15 秒开始。

**3. 描述镜头**

说明发生什么、镜头如何运动、观感如何，然后发送。agent 会生成片段并放到时间轴上。

同一条消息里还可以引导：

- **Start from a picture**：给出一张图，作为片段的精确第一帧。
- **Match a look**：最多给出 9 张参考图。
- **Copy a movement**：给出一段不超过 5 秒的参考视频（更长的请先裁切；应用会拒绝），再加一张应做该动作的人物图。此时片段为最长 15 秒的一条 take，且不带起始图。
- **Shape**：16:9、9:16 或 1:1，480p 或 768p（默认 768p）。

## 或使用 Generate media

**Generate media** 无需聊天消息即可做片段。可在空白时间轴上找到，或在文字栏里打开。选 **Video**，选 **Video 1** 模型，设 **Quality**，需要时再加 **Start from** 图。此表单可做 5–15 秒、16:9 或 9:16 的片段。同一表单也提供 **H3 Max** 与 **Seedance**。

## 改动已有片段

在预览中选中视频，再在上方栏选 **Generate media**。描述改动（“make it snow”、“turn it into a night scene”），点 **Make**。开始前栏上会显示最高费用以及 key 上剩余额度。

<video aria-label="Select a clip, Generate media, describe the change, Make" src="https://static.heygen.ai/hyperframes-oss/docs/studio-demos/snow-demo-v2.mp4" poster="/public/images/studio-app/snow-demo-v2.jpg" muted loop playsInline preload="metadata" />

_“Make it snow”：HeyGen Video 1 把屋顶刷白并给了新动作，新片段落入 Media。演示已加速等待。_

尽量保持片段较小：一段 5 秒、1080p、7.8 MB 的文件可能返回 **The references are too large to send**，同镜头 720p 则可通过。

## 费用说明

在聊天里，agent 会在你要求后立刻制作片段，不会单独再确认价格；**Generate media** 表单会在开始前显示价格。费用优先从 HyperFrames 计划扣除（计划覆盖时），否则从 **Settings** 中 HeyGen API key 上的 credits 扣除。

若片段停在 **Out of API credits**，请在 HeyGen 充值后再试。若要求设置 key，请在 **Settings** 添加 HeyGen API key，或选择计划。

## 相关主题

- [为视频添加 AI avatar 主持人](../guides/avatar-presenter.md)
- [使用图片与视频](../guides/video-components.md)
- [用 agent 编辑视频](./edit-with-the-agent.md)
- [FAQ](../faq.md)
- [用免费 agent 做视频](../guides/free-agents.md)

---

**原文：** [Make clips with HeyGen Video 1](https://hyperframes.heygen.com/studio-app/video-clips)  
**源文件：** `_raw/studio-app__video-clips.md`
