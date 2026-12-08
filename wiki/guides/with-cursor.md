# 用 Cursor 制作视频

> 在 Cursor 中安装 HyperFrames skills，用自然语言向其 agent 要视频，然后在电脑上预览并渲染为 MP4。

在项目中安装 HyperFrames skills，然后向 Cursor 的 agent 要一条视频。agent 在你的文件夹中写出 HTML 项目，打开实时预览，并在电脑上渲染 MP4。[用 HyperFrames 做 Cursor 视频编辑](https://hyperframes.studio/tools/cursor-video-editing) 展示它能做出什么。

```bash
npx skills add heygen-com/hyperframes
```

在你于 Cursor 中打开的文件夹根目录运行，并在选择器中选 **Core Skills** 与 **Cursor**。

## 开始之前

- [Cursor](https://cursor.com)，已登录。Agent 用量计费到你的 Cursor 套餐。
- Node.js 22.19 或更新，以及 npm。
- FFmpeg，用于渲染 MP4。运行 `npx hyperframes doctor` 检查。

## 安装

<details>
<summary>项目 skills</summary>

在项目文件夹中运行上面的命令。skills 留在该项目中。之后重新加载 Cursor 或开始新的 agent 聊天。

</details>

<details>
<summary>为你的用户</summary>

为每个项目安装一次核心集：

```bash
npx hyperframes skills update
```

当已安装 Cursor 时，这会把 skills 链接进 `~/.cursor/skills`。之后再运行以更新它们。

</details>

<details>
<summary>插件</summary>

团队可通过 Cursor 团队 marketplace 添加 HyperFrames 插件，或加载本地副本。见 [安装 HyperFrames 插件](./plugins.md#cursor)。

</details>

## 要你的第一条视频

在空项目中打开新的 agent 聊天并粘贴：

```text
Using /hyperframes, make a 10-second product intro for https://example.com.
```

把 URL 换成你想让视频展示的页面。

## 会发生什么

1. agent 读取对应视频类型的 HyperFrames 指南（例如产品发布或讲解），并在你的文件夹中构建项目。对讲述故事的更长影片，它会先提供三条故事线供选择。
2. 它检查项目并打开本地预览。

agent 运行终端命令以安装包、启动预览并渲染。Cursor 询问时请批准。观看第一版，并在同一聊天中说明要改什么。

## 预览与渲染

之后要重新打开预览，在 Cursor 终端中、项目文件夹内运行：

```bash
npx hyperframes preview
```

预览在浏览器编辑器中打开，你也可以亲手编辑视频。要自己做 MP4：

```bash
npx hyperframes render --output final.mp4
```

你也可以让 agent 渲染它。

## 更想用应用？

面向 Mac、Windows 与 Linux 的 [HyperFrames Studio 应用](../studio-app/index.md) 在一个窗口中提供聊天、预览与编辑器。它运行 Claude Code、Codex 及其他 agent，但不运行 Cursor。见 [连接你的 agent](../studio-app/connect-your-agent.md)。

## 若出了问题

- **agent 看不到 skill。** 开始新的 agent 聊天。确认 `.agents/skills`（项目安装）或 `~/.cursor/skills`（用户安装）包含 `hyperframes`，然后运行 `npx hyperframes skills check`。
- **渲染失败。** 运行 `npx hyperframes doctor` 并修复它报告的内容。
- **其他。** 见 [故障排查](../help.md)。

## 相关主题

- [制作你的第一个视频](../quickstart.md)
- [选择要做什么](../workflows.md)
- [写出更好的提示词](../prompting/overview.md)
- [用 Codex 制作视频](./with-codex.md)
- [制作 MV 或歌词视频](./music-to-video.md)

---

**原文：** [Make videos with Cursor](https://hyperframes.heygen.com/guides/with-cursor)  
**源文件：** `_raw/guides__with-cursor.md`
