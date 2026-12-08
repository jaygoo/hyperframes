# 在 Studio 中继续 Claude Code 或 Codex 项目

> 在 Studio 应用中打开你用 Claude Code、Codex 或其他 agent 开始的 HyperFrames 项目，保留对话（Mac），完成后交回给你的 agent。

在 Claude Code、Codex 或其他 agent 里开始了视频？在 Studio 应用中打开同一文件夹并在那里继续：预览坐在聊天旁，你可以指向、绘制并在画面上评论。不会复制或移动任何东西，因此你的 agent 与应用在同一套文件上工作。

## 从你的 agent：一条命令（Mac）

在 Claude Code、Codex 或 Grok 会话内、项目文件夹中，运行（或请 agent 运行）：

```bash
npx hyperframes open
```

```text
◇  Opening Spring Launch in the HyperFrames desktop app
   Its chat picks up this Claude Code conversation.
   When the person is back here, run npx hyperframes catch-up to see what they did in the app.
```

应用会打开项目；由于命令在 agent 会话内运行，其聊天会接续该对话，因此你不必再解释视频。若从普通终端运行，应用仍会打开项目，但是全新聊天。

此交接目前在 Mac 上可用。在 Windows 与 Linux，以及尚未安装应用之处，命令会打印下载链接。

## 从应用：Import projects

<video aria-label="The sidebar's Import projects opens a list of the projects on this computer" poster="/public/images/studio-app/spots/import-projects-v2.jpg" playsInline preload="none" />

应用会在你的电脑上查找 HyperFrames 项目。尚未打开过的列在侧边栏 **Import projects** 下，并显示数量。对某一个选 **Import**，或 **Import all**。

导入会把项目加入 HyperFrames 而不移动它：仍留在原文件夹，你的更改保存在那里。

第一次时，macOS 会在应用查看 Documents、Downloads 与 Desktop 前询问。项目在别处？选择 **File** > **Open Folder…**（<kbd>⌘</kbd> <kbd>O</kbd>，或 Windows 与 Linux 上 <kbd>Ctrl</kbd> <kbd>O</kbd>），或把文件夹拖到侧边栏。

## 回到你的 agent：catch up

回到终端后，请 agent catch up，或运行：

```bash
npx hyperframes catch-up
```

它会列出交接以来在应用中发生的事：你问了什么、Framey 做了什么、哪些文件变了。你的 agent 读完后从那里继续。Catch-up 在 `npx hyperframes open` 于 agent 会话内运行后可用；从普通终端打开或在应用中导入的项目，没有可 catch up 的交接。

## 相关主题

- [连接你的 agent](./connect-your-agent.md)
- [项目界面](./workspace.md)
- [在 agent 中安装 HyperFrames](../guides/plugins.md)
- [制作第一条视频](../quickstart.md)

---

**原文：** [Continue a Claude Code or Codex project in Studio](https://hyperframes.heygen.com/studio-app/existing-project)  
**源文件：** `_raw/studio-app__existing-project.md`
