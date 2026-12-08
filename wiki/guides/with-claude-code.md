# 用 Claude Code 制作视频

> 在 Claude Code 中安装 HyperFrames 插件，用自然语言要视频，然后在电脑上预览并渲染为 MP4。

安装 HyperFrames 插件，然后向 Claude Code 要一条视频。Claude Code 在你的文件夹中写出 HTML 项目，打开实时预览，并在电脑上渲染 MP4。

```bash
claude plugin marketplace add heygen-com/hyperframes
claude plugin install hyperframes@hyperframes
```

## 开始之前

- [Claude Code](https://code.claude.com/docs)，已用 Claude 账号或 Anthropic Console 账号登录。其用量计费到该账号。
- Node.js 22.19 或更新，以及 npm。
- FFmpeg，用于渲染 MP4。运行 `npx hyperframes doctor` 检查。

## 安装

<details>
<summary>插件（推荐）</summary>

在终端运行上面两条命令。然后开始新的 Claude Code 会话，或在当前会话运行 `/reload-plugins`。

要自动获取更新，运行 `/plugin`，打开 **Marketplaces**，选择 **hyperframes**，并选择 **Enable auto-update**。手动更新与移除见 [安装 HyperFrames 插件](./plugins.md#claude-code)。

</details>

<details>
<summary>独立 skills</summary>

在项目文件夹中运行此命令并选择 **Core Skills**：

```bash
npx skills add heygen-com/hyperframes
```

或为你的用户安装核心集，无需选择器：

```bash
npx hyperframes skills update
```

之后开始新的 Claude Code 会话。见 [安装并更新 agent skills](./skills.md)。

</details>

## 要你的第一条视频

在空文件夹中打开 Claude Code 并粘贴：

```text
Using /hyperframes:hyperframes, make a 10-second product intro for https://example.com.
```

使用独立 skills 时，skill 是 `/hyperframes` 而不是 `/hyperframes:hyperframes`。把 URL 换成你想让视频展示的页面。

## 会发生什么

1. Claude Code 读取对应视频类型的 HyperFrames 指南（例如产品发布或讲解），并在你的文件夹中构建项目。对讲述故事的更长影片，它会先提供三条故事线供选择。
2. 它检查项目并打开本地预览。

观看第一版，并在同一对话中说明要改什么。

## 预览与渲染

之后要重新打开预览，在项目文件夹内运行：

```bash
npx hyperframes preview
```

预览在浏览器编辑器中打开，你也可以亲手编辑视频。要自己做 MP4：

```bash
npx hyperframes render --output final.mp4
```

你也可以让 Claude Code 渲染它。

## 更想用应用？

面向 Mac、Windows 与 Linux 的 [HyperFrames Studio 应用](../studio-app/index.md) 可用 Claude Code 作为其 agent。它为你安装 Claude Code，并在一个窗口中提供聊天、预览与编辑器，Claude Code 也可编辑你拍摄的素材：见 [HyperFrames Studio 中作为视频编辑器的 Claude Code](https://hyperframes.studio/tools/claude-video-editor)。若要在 Claude 聊天应用内创建、什么都不装，用[托管连接器](./mcp.md)。

## 若出了问题

- **Claude Code 看不到 skill。** 开始新会话或运行 `/reload-plugins`。对独立 skills，运行 `npx hyperframes skills check`。
- **渲染失败。** 运行 `npx hyperframes doctor` 并修复它报告的内容。
- **其他。** 见 [故障排查](../help.md)。

## 相关主题

- [制作你的第一个视频](../quickstart.md)
- [选择要做什么](../workflows.md)
- [写出更好的提示词](../prompting/overview.md)
- [用 Codex 制作视频](./with-codex.md)
- [用 Cursor 制作视频](./with-cursor.md)

---

**原文：** [Make videos with Claude Code](https://hyperframes.heygen.com/guides/with-claude-code)  
**源文件：** `_raw/guides__with-claude-code.md`
