# 制作第一个视频

> 在免费的 Studio 应用（Mac、Windows、Linux）、用你自己的 AI agent，或在无需安装的 AI 聊天里做出第一条 HyperFrames 视频。

HyperFrames 能把一句话变成可继续编辑的视频。从 Studio 应用开始；若你已在终端里用 AI agent，或电脑跑不了应用，可以走另外两条路。三种方式做出同一类项目。

<video aria-label="Studio 应用里的第一条视频：一句请求、几个问题、故事板、成片" src="https://static.heygen.ai/hyperframes-oss/docs/studio-demos/first-video-demo-v2.mp4" poster="/public/images/studio-app/first-video-demo-v2.jpg" muted loop playsInline preload="metadata" />

- [打开 HyperFrames Studio](https://hyperframes.studio/agent?src=docs-quickstart-top) — 免费，直接在浏览器里用。用免费 HeyGen 账号登录即可开始做视频。

- [下载 HyperFrames Studio 应用](https://hyperframes.studio/studio/download?src=docs-quickstart-top) — Mac、Windows、Linux 免费；链接会按你的系统自动选对安装包。

## 在 Studio 应用里

最省事的方式：[HyperFrames Studio 应用](https://hyperframes.studio/studio) 让 agent 守在实时预览旁，你可以打字、指点或圈画来改视频。支持 Mac（Apple Silicon 或 Intel）、Windows（含 Windows on Arm）与 Linux。

**1. 下载并安装**

[下载 Studio 应用](https://hyperframes.studio/studio/download?src=docs-quickstart)，打开并用免费 HeyGen 账号登录。各系统步骤见 [安装 Studio 应用](./studio-app/index.md)。

**2. 提出视频需求**

在 **Make something** 里输入想要的内容并发送。Framey 会问几个问题、展示故事板，然后生成成片。

**3. 继续修改**

在聊天里提修改，或在画面上指点。[在应用里制作第一个视频](./studio-app/first-video.md) 有逐步说明。

- [练手：The brief](https://hyperframes.heygen.com/lessons/the-brief) — 免费 20 分钟课程：短片、小测和一份可试的 brief。Brief 即目标、受众、两到四条具体要求和引号里的确切用语。

## 用你自己的 Agent

适用于 Claude Code、Codex、Cursor、Copilot、Gemini CLI，或任何能在你电脑文件夹里干活的 agent，任意系统均可。

### 快捷方式

除非已安装 HyperFrames 插件，否则在项目文件夹的终端里一次性安装 skills，然后在该处打开或重启你的 coding agent：

```bash
npx hyperframes skills update
```

把下面整段贴给 agent。它会做视频并打开预览。你只需要改 URL。

```text
Set this folder up for HyperFrames and make me a video.

1. If the HyperFrames plugin is installed, use its bundled skills and launcher. If the HyperFrames skills are missing, stop and tell me: I install them with npx hyperframes skills update
2. Then, using /hyperframes, make a 10-second product intro for https://example.com
3. Open the local preview when it is done and tell me the project folder.
```

### 分步进行

**1. 安装插件或 skills**

分步页面：[Claude Code](./guides/with-claude-code.md)、[Codex](./guides/with-codex.md)、[Cursor](./guides/with-cursor.md)。

Claude Code、Copilot、VS Code、Cursor 或 Gemini CLI 建议从 [插件安装指南](./guides/plugins.md) 开始，其中包含各 agent 的更新设置。Claude 插件入口 skill 为 `/hyperframes:hyperframes`。

若只要独立 skills，在项目文件夹运行下面命令，在 picker 里选 **Core Skills**，然后在该文件夹打开或重启 agent：

```bash
npx skills add heygen-com/hyperframes
```

**2. 请求视频**

```text
Using /hyperframes, make a 10-second product intro for https://example.com.
```

把 `https://example.com` 换成你想在视频里展示的页面。若要更长、讲故事的片子，agent 会先给出三条故事线供你选。

**3. 从第一版继续**

Agent 会留下项目文件夹，并在浏览器编辑器里打开预览。之后要再打开，在项目文件夹运行 `npx hyperframes preview`。下面三条路改的是同一份项目。

## 在 AI 聊天里，无需安装

在 Claude.ai 或 ChatGPT 中，HyperFrames connector 会在你的 HeyGen 账号里构建并渲染视频。你会失去本地项目文件夹与本地渲染。参见 [把 HyperFrames 接到 AI 聊天](./guides/mcp.md)。

## 相关主题

- [选择要做什么](./workflows.md) — 产品发布、解说、字幕、精剪、Pull Request、音乐、动态图形或演示。
- [在应用里继续 Claude Code 项目](./studio-app/existing-project.md) — 在 Studio 应用里打开 agent 做的项目，再交回给它。
- [在 Studio 应用里制作第一个视频](./studio-app/first-video.md)
- [用 Cursor 做视频](./guides/with-cursor.md)
- [用 Codex 做视频](./guides/with-codex.md)

---

**原文：** [Make your first video](https://hyperframes.heygen.com/quickstart)  
**源文件：** `_raw/quickstart.md`
