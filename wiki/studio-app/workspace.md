# 熟悉项目界面

> Studio 应用项目的每一部分：聊天及其 @、#、/ 菜单，像文档一样改视频的 Script 面板，以及 Media、Captions、Inspirations 与 Layers。

项目有三栏：左侧是与 agent 的聊天，中间是预览，右侧是面板。时间轴在预览下方，用 **Show timeline** 打开。

## 聊天框：@、# 与 /

三个按键在你打字处打开菜单。

<video aria-label="Typing @ opens the menu of things to add" poster="/public/images/studio-app/spots/at-menu-v2.jpg" playsInline preload="none" />

**`@` 把内容加进你的消息。** 菜单按 agent 可用内容分组：**Media**（你添加的）、**Scenes & brand kit**、**Inspirations**（真实视频中的瞬间）、**Captions** 样式、**Voices**、其他 **Projects**、**Tools**，或 **Add files from your Mac**（Windows 上为 **your PC**）。按 **Tab** 在组之间跳转。你选中的内容会以 chip 显示在文字上方，agent 就知道你指的是哪个文件或样式。

<video aria-label="Typing # opens HyperFrames tools" poster="/public/images/studio-app/spots/hash-tools-v2.jpg" playsInline preload="none" />

**`#` 为本次请求挑选工具：** **Storyboard**、**Brand kit**、**HeyGen Voice 1**、**Remove background**、**HeyGen Video 1**、**Reference video** 或 **Create assets**（部分账户还会看到 **Podcast edit** 与 **Computer use**）。当你希望某件事用特定方式完成时使用（例如 “#Remove background on the presenter, then put the title behind her”）。HeyGen 相关工具在计划覆盖时计入 HeyGen 计划，否则计入 **Settings** 中的 HeyGen API key。

<video aria-label="Typing / opens commands and skills" poster="/public/images/studio-app/spots/slash-menu-v2.jpg" playsInline preload="none" />

**`/` 运行命令或开启 skill。** **/clear** 开启新聊天（更早消息仍留在上方）；在 Claude Code 中，**/compact** 会缩短过长对话。其下是现成的视频格式（founder take、AI breakdown reel、身后卡片、脑后字幕等），以及你已安装的 skills：选中即对该项目开启。

<video aria-label="The Skills menu in the chat header" poster="/public/images/studio-app/spots/skills-menu-v2.jpg" playsInline preload="none" />

聊天标题栏显示下一次请求使用的 agent、模型与 effort（点击可改），**Skills** 列出 agent 可用内容：HyperFrames 自带（始终开启）、仅在选中时生效的 **Talking-head formats** 与 **Video workflows**，以及来自 Claude Code 或 Codex 的 **Your skills**。

## Script：像文档一样编辑视频

在右侧面板顶部打开 **Script**（部分账户从片段菜单打开）。视频中说出的每个词都会以文字显示。音频会送到 HeyGen 转录，因此需要包含该能力的 HeyGen 登录计划，或 **Settings** 中的 HeyGen API key。

选中文字（点第一个，再 Shift-点最后一个），然后选 **Cut** 或按 <kbd>⌫</kbd>。文字仍留在脚本里但带删除线，这次剪切会与其他暂存项一起出现在聊天框上方的 **Pending video edits**。选 **Send 1 edit**（暂存越多数字越大），agent 会一并应用；完成后视频会变短。发送前要放弃某次剪切，删除 **Pending video edits** 中对应行即可。要恢复已剪切的文字，选中它们，选 **Restore**，再一并发送。[HyperFrames Studio 中的基于文本的视频编辑器](https://hyperframes.studio/tools/text-based-video-editor) 展示这类编辑。

<video aria-label="Cut a sentence in the script, then send it to the agent" src="https://static.heygen.ai/hyperframes-oss/docs/studio-demos/script-demo-v2.mp4" poster="/public/images/studio-app/script-demo-v2.jpg" muted loop playsInline preload="metadata" />

选中文字后，栏上提供：

- **Comment**：就这些词给 agent 留注。
- **Cut**（已剪切的词上为 **Restore**）。
- **Fix words**：修正转录听错的内容。音频不变。
- **Add**：在这些词上加 **Zoom in**、**B-roll shot** 或 **Title card**。
- **Make clip**（播客项目）：把这些词裁成独立竖屏片段。
- **Ask**：就这些词向 agent 提问。

当 agent 发现口头禅或重复 take 时，脚本顶部会显示建议剪切数量、能缩短多少，以及 **Keep all** / **Cut all**。点某条建议可查看原因，并只保留或剪切那一条。

## Media、Captions、Inspirations、Layers

右侧面板顶部的图标行——**All files**、**Captions**、**Inspirations**、**Layers**（开启审阅时还有 **Reviews**）——切换面板内容：

<video aria-label="The Captions panel" poster="/public/images/studio-app/spots/captions-panel-tight-v2.jpg" playsInline preload="none" />

**Captions：** 91 种字幕样式。点选一种用于聊天，再说要放在哪里。

<video aria-label="The Inspirations panel" poster="/public/images/studio-app/spots/inspirations-panel-tight-v2.jpg" playsInline preload="none" />

**Inspirations：** 来自真实视频的瞬间（motion graphics、A-roll 剪辑、移动广告、shader），并针对你当前选中内容给出想法。

<video aria-label="The Layers panel" poster="/public/images/studio-app/spots/layers-panel-tight-v2.jpg" playsInline preload="none" />

**Layers：** 视频中每个元素，从上到下；点选即可在预览中选中。

**Media** 按文件夹列出项目文件。把某个文件加进聊天即可讨论它（“use this as the background”），并用加号从电脑引入文件。

## Framey

预览旁的绿色小角色 Framey 会显示 agent 正在做什么，并在视频就绪或需要你时告知。可在 **Settings** > **Framey** 更改外观。

## 预览工具

预览下方：**Select** 可点击任意元素（右键打开 **Ask Framey**、图层顺序、对素材的 **Cut out object here**——需带 Apple silicon 的 Mac），**Draw** 圈出要改的区域，**Comment** 在某个时刻留注。改动会堆叠后一并发给 agent；参见 [用 agent 编辑视频](./edit-with-the-agent.md)。

## 相关主题

- [用 agent 编辑视频](./edit-with-the-agent.md)
- [去除背景](../guides/remove-background.md)
- [使用品牌套件](./brand-kits.md)
- [制作第一条视频](../quickstart.md)
- [添加旁白、音乐与音效](../prompting/media-and-audio.md)
- [引入设计：Figma、Claude Design、Open Design](../guides/design-tools.md)

---

**原文：** [Find your way around a project](https://hyperframes.heygen.com/studio-app/workspace)  
**源文件：** `_raw/studio-app__workspace.md`
