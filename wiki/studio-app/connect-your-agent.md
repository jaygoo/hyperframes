# 连接你的 agent

> 选择 HyperFrames Studio 应用协作的 agent：Claude Code、Codex、Grok、Antigravity、GitHub Copilot，或免费的 OpenCode。应用会替你安装。

应用用运行在你电脑上的 agent 制作视频。第一次在没有 agent 时发送请求，会打开 **Connect an agent** 表单：选择 agent，应用替你安装，再协助登录。

| Agent          | 登录                                                           | 费用              |
| -------------- | -------------------------------------------------------------- | ----------------- |
| Claude Code    | 浏览器打开 Claude 登录：Claude 账户或 Anthropic Console 账户。 | 由 Anthropic 计费 |
| Codex          | 浏览器打开 Codex 登录：你的 ChatGPT 账户。                     | 由 OpenAI 计费    |
| Grok           | Grok 给你一个在浏览器确认的代码。                              | 由 xAI 计费       |
| Antigravity    | 从 Terminal 登录：表单给出命令。                               | 由 Google 计费    |
| GitHub Copilot | 从 Terminal 登录：表单给出命令。                               | 由 GitHub 计费    |
| OpenCode       | 无需：它运行免费模型。从 Terminal 登录提供商以添加其模型。     | 免费              |

运行费用计入你 agent 所登录账户的套餐。若要用 API key，请在 **Settings** > **Permissions** 中更改 **Bill runs to**。

## 设置一个

<video aria-label="Settings, Permissions: every agent and its state" poster="/public/images/studio-app/spots/settings-permissions-v2.jpg" playsInline preload="none" />

**1. 选择 agent**

在 **Connect an agent** 中，对想要的 agent 选 **Install**，或对电脑上已有的选 **Use**。应用会询问 **Install … from …?** 并运行该公司的官方安装程序。大约一分钟。

**2. 登录**

选择 **Sign in to Claude Code**（或你的 agent 名称）并在浏览器中完成，或按表单的 Terminal 步骤完成 Antigravity、GitHub Copilot 与 OpenCode。

**3. 发送**

Agent 就绪后，应用会发送你一开始的请求。

若某步失败，表单会显示你可自行运行的命令：选择 **Copy**，然后 **Open Terminal**，并粘贴。

| Agent          | 安装命令                                                       | 登录                             |
| -------------- | -------------------------------------------------------------- | -------------------------------- |
| Claude Code    | `curl -fsSL https://claude.ai/install.sh \| bash`              | `claude auth login`              |
| Codex          | `curl -fsSL https://chatgpt.com/codex/install.sh \| sh`        | `codex login`                    |
| Grok           | `curl -fsSL https://x.ai/cli/install.sh \| bash`               | `grok login`                     |
| Antigravity    | `curl -fsSL https://antigravity.google/cli/install.sh \| bash` | 运行一次 `agy`                   |
| GitHub Copilot | `curl -fsSL https://gh.io/copilot-install \| bash`             | `copilot login`                  |
| OpenCode       | `curl -fsSL https://opencode.ai/v2/install \| bash`            | 可选：`opencode providers login` |

## 访问：Auto 或 Full access

<video aria-label="Settings, Agent: Auto or Full access" poster="/public/images/studio-app/spots/settings-agent-v2.jpg" playsInline preload="none" />

默认的 **Auto** 让 agent 在项目中工作并使用互联网，并阻止有风险的步骤。**Full access** 让它安装并运行任何东西，不加检查。在 **Settings** > **Agent** 中更改。

GitHub Copilot 与 OpenCode 只能以 **Full access** 运行：第一次向它们发送时，应用会要求 **Turn on** Full access。

## 切换 agent

<video aria-label="The agent picker in the chat header" poster="/public/images/studio-app/spots/agent-picker-v2.jpg" playsInline preload="none" />

打开聊天标题栏的 agent 选择器，选择一个就绪的 agent；从你的下一个请求起使用。要为每个新请求设定 agent、模型与 effort，用 **Settings** > **Agent**。**Settings** > **Permissions** 列出每个 agent 及其状态（**Ready**、**Not signed in**、**Not installed**、**Needs an update**）以及修复按钮。

## 相关主题

- [制作第一条视频](./first-video.md)
- [故障排除](../help.md#in-the-studio-app)
- 在应用外使用 agent：[Claude Code](../guides/with-claude-code.md)、[Codex](../guides/with-codex.md)、[Cursor](../guides/with-cursor.md)
- Agent 能对你拍摄的素材做什么：[Claude Code as a video editor](https://hyperframes.studio/tools/claude-video-editor)、[Codex video editing](https://hyperframes.studio/tools/codex-video-editing)
- [用免费 agent 制作视频](../guides/free-agents.md)
- [在 Studio 中继续 Claude Code 或 Codex 项目](./existing-project.md)

---

**原文：** [Connect your agent](https://hyperframes.heygen.com/studio-app/connect-your-agent)  
**源文件：** `_raw/studio-app__connect-your-agent.md`
