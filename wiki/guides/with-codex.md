# 用 Codex 制作视频

> 为 OpenAI Codex 安装 HyperFrames skills，用自然语言要视频，然后在电脑上预览并渲染为 MP4。

安装 HyperFrames skills，然后向 Codex 要一条视频。Codex 在你的文件夹中写出 HTML 项目，打开实时预览，并在电脑上渲染 MP4。

```bash
npx hyperframes skills update
```

这会把核心 skills 安装到用户共享的 skills 文件夹 `~/.agents/skills`，Codex 在每个项目中都会读取它。

## 开始之前

- [Codex](https://developers.openai.com/codex)，已用 ChatGPT 账号或 OpenAI API 密钥登录。其用量计费到该账号。
- Node.js 22.19 或更新，以及 npm。
- FFmpeg，用于渲染 MP4。运行 `npx hyperframes doctor` 检查。

## 安装

运行上面的命令一次。之后再运行以更新 skills。

若要把 skills 留在某一个项目中，在项目文件夹中运行此命令，并在选择器中选 **Core Skills** 与 **Codex**：

```bash
npx skills add heygen-com/hyperframes
```

任一种安装后都开始新的 Codex 会话。检查与更新见 [安装并更新 agent skills](./skills.md)。

## 要你的第一条视频

在空文件夹中打开 Codex 并粘贴：

```text
Use $hyperframes to make a 10-second product intro for https://example.com.
```

`$hyperframes` 点名 HyperFrames skill。把 URL 换成你想让视频展示的页面。

## 会发生什么

1. Codex 读取对应视频类型的 HyperFrames 指南（例如产品发布或讲解），并在你的文件夹中构建项目。对讲述故事的更长影片，它会先提供三条故事线供选择。
2. 它检查项目并打开本地预览。

Codex 可能在运行命令或使用网络前询问。skills 会安装包、启动预览服务器并运行渲染器，因此请为该文件夹批准这些步骤。观看第一版，并在同一对话中说明要改什么。

## 预览与渲染

之后要重新打开预览，在项目文件夹内运行：

```bash
npx hyperframes preview
```

预览在浏览器编辑器中打开，你也可以亲手编辑视频。要自己做 MP4：

```bash
npx hyperframes render --output final.mp4
```

你也可以让 Codex 渲染它。

## 更想用应用？

面向 Mac、Windows 与 Linux 的 [HyperFrames Studio 应用](../studio-app/index.md) 可用 Codex 作为其 agent，且在那里 Codex 也可编辑你拍摄的素材：见 [HyperFrames Studio 中的 Codex 视频编辑](https://hyperframes.studio/tools/codex-video-editing) 与 [连接你的 agent](../studio-app/connect-your-agent.md)。若要在 ChatGPT 内创建、什么都不装，用[托管连接器](./mcp.md)。

## 若出了问题

- **Codex 看不到 skill。** 开始新会话，然后运行 `npx hyperframes skills check`。
- **渲染失败。** 运行 `npx hyperframes doctor` 并修复它报告的内容。
- **其他。** 见 [故障排查](../help.md)。

## 相关主题

- [制作你的第一个视频](../quickstart.md)
- [选择要做什么](../workflows.md)
- [写出更好的提示词](../prompting/overview.md)
- [用 Cursor 制作视频](./with-cursor.md)
- [制作 MV 或歌词视频](./music-to-video.md)

---

**原文：** [Make videos with Codex](https://hyperframes.heygen.com/guides/with-codex)  
**源文件：** `_raw/guides__with-codex.md`
