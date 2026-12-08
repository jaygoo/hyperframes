# 用 agent 编辑视频

> 输入改动、指向画面、绘制或评论，然后一次把多处编辑发给 agent。

每次改动起点相同：告诉 agent 在哪里、要什么，然后发送。你可以输入、指向画面中某物、在上面画，或在视频某一时刻留下评论。
[HyperFrames Studio 中的 AI 视频编辑器](https://hyperframes.studio/tools/ai-video-editor) 用真实素材演示。

<video aria-label="Circle the bag, say what to change, send" src="https://static.heygen.ai/hyperframes-oss/docs/studio-demos/studio-draw-demo-v2.mp4" poster="/public/images/studio-app/studio-draw-demo-v2.jpg" muted loop playsInline preload="metadata" />

_画个圈，输入改动，发送。此处截短了 agent 的工作：这次编辑花了 1 分 52 秒。_

## 输入改动

在聊天底部的输入框中输入（它会标出你的 agent，例如 **Text to Claude Code**）并按 Enter。输入 `@` 可把时刻、媒体、文件或其他项目加入消息，输入 `#` 可选用 **Storyboard** 等工具（[每个菜单与面板](./workspace.md)）。

Agent 工作时，Enter 会引导运行：它停下并用你的话重新开始。Ctrl+Enter 做另一件事，把消息排到下一次运行。要交换它们，在 **Settings** > **Agent** 中更改 **While Framey works, Send**。选取与文件始终入队。

> [card] [练习：Review and correct](https://hyperframes.heygen.com/lessons/review-and-correct)
>
> 免费 20 分钟课，含短视频、测验与可试 brief。回复前请带声音把第一支视频看完。

## 指向、绘制或在画面上评论

<video aria-label="Where Comment is, under the preview" poster="/public/images/studio-app/spots/comment-tool-v2.jpg" playsInline preload="none" />

画面下方左侧的工具：

| 工具             | 作用                                                                                  |
| ---------------- | ------------------------------------------------------------------------------------- |
| **Select**（V）  | 点击元素，选择 **Prompt to edit**（或按 A），并描述改动。再点一次可选中包含它的对象。 |
| **Draw**（D）    | 圈出或标出位置并说明应改什么。多笔触会合成一张图。                                    |
| **Comment**（C） | 把评论钉在某个位置与时刻：**What should change here?**                                |

画面默认以 **Select** 打开。从其他工具按 Escape 返回。右键元素可快速操作，例如 **Ask Framey**、**Hide**、**Bring to front**、**Replace with**、**Cut out object here**（素材上，Apple silicon 的 Mac）与 **Delete**。

也可以在时间线上拖画一段，来讨论视频中的一段，例如 “tighten this part”。

## 一次发送多处编辑

选取、绘制与评论不会自行运行。每一项都会成为 **Pending video edits** 中的一行。
检查它们，为全部添加备注，然后用发送按钮作为一次请求发出，例如 **Send 3 edits to Claude Code**（运行进行中则为 **Queue 3 edits**）。选 **Edit note** 可改某行文字，或 **Delete** 丢弃。

## 自己改时间线

<video aria-label="Show timeline opens the timeline under the preview" poster="/public/images/studio-app/spots/show-timeline-v2.jpg" playsInline preload="none" />

有些改动手改更快。用预览下方的按钮显示时间线。悬停片段可在播放头处 **Split**、**Delete**，打开 **Quick edit** 改视频或音频片段的 **Speed**、**Volume** 与 **Fade**，询问 agent，或去除背景。拖动片段以移动或修剪。

右键空白间隙可选 **Close gap** 或 **Close all gaps**。

## 获取灵感

<video aria-label="The Inspirations panel on the right" poster="/public/images/studio-app/spots/inspirations-panel-v2.jpg" playsInline preload="none" />

Home 的 **Remix from inspiration** 信息流与项目的 **Inspirations** 标签保存来自真实视频的短示例时刻（**Motion graphics**、**A-roll Cuts**、**Mobile Ads**）。在 Home 选 **Add as inspiration**，或在标签中选 **Use**，把时刻作为参考放进消息，再说如何使用并发送。

## 撤销

<video aria-label="Go back to before this, under each finished run" poster="/public/images/studio-app/spots/go-back-v2.jpg" playsInline preload="none" />

按 Cmd+Z 撤销，Cmd+Shift+Z 重做（Windows 与 Linux 上为 Ctrl+Z 与 Ctrl+Shift+Z，或 Ctrl+Y）。聊天中每次 agent 运行也有自己的 **Undo** 按钮。

## 相关主题

- [导出视频](./export.md)
- [制作第一条视频](./first-video.md)
- [故障排除](../help.md#in-the-studio-app)
- [分享视频供审阅](./share.md)

---

**原文：** [Edit a video with the agent](https://hyperframes.heygen.com/studio-app/edit-with-the-agent)  
**源文件：** `_raw/studio-app__edit-with-the-agent.md`
