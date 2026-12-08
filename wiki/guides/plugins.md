# 安装 HyperFrames 插件

> 把视频创作 skills 安装成一份版本化插件，并让你的 agent 管理更新。

HyperFrames 插件给你的编码 agent 全部 HyperFrames skill：视频契约，以及产品宣传、讲解、字幕、动态图形等参考，再加上 CLI、registry 与媒体 skills。Skills 按需加载。

每个 agent 只选一种安装方式。插件通过 agent 的插件管理器接收更新。[独立 skills](./skills.md) 仍可用于 OpenCode 及其他 agent，或当你偏好更小的仅核心安装时。

更想用应用而不是终端？[HyperFrames Studio 应用](https://hyperframes.studio/studio) 可为你安装 Claude Code、Codex 及其他 agent，并内置 HyperFrames skills。

| Agent             | 安装路径                                        |
| ----------------- | ----------------------------------------------- |
| Claude Code       | HyperFrames 的 GitHub marketplace               |
| Copilot CLI       | HyperFrames 的 GitHub marketplace               |
| VS Code / Copilot | 在 Extensions 视图中添加 GitHub marketplace     |
| Cursor            | 通过团队 marketplace 导入，或加载本地插件       |
| Gemini CLI        | 从 GitHub 安装 HyperFrames 扩展                 |
| Codex             | 使用你已有的 HyperFrames 插件；目录更新另行发布 |
| OpenCode          | 使用独立 skills                                 |

本地 CLI 需要 Node.js 22.19+ 与 npm，渲染还需要 FFmpeg。在你使用的每台机器上安装；插件不会在机器间同步。

## Claude Code

在终端运行：

```bash
claude plugin marketplace add heygen-com/hyperframes
claude plugin install hyperframes@hyperframes
claude plugin details hyperframes
```

在 Claude Code 会话内，同样两步是斜杠命令：

```text
/plugin marketplace add heygen-com/hyperframes
/plugin install hyperframes@hyperframes
```

清单应包含 `hyperframes`、`hyperframes-cli` 与 `media-use`。`/plugin` 可能说插件列出的包未安装，因为它的 `bun.lock` 列出了不止一个 workspace。这是预期的：插件脚本只使用 Node 内置模块，CI 中的检查会保持如此。开始新会话或运行 `/reload-plugins`，然后尝试：

```text
Using /hyperframes:hyperframes, make a 5-second title card that says "Hello world".
```

**在 Claude Code 的终端 UI 中启用自动更新：** 在项目中打开终端并运行 `claude`。在该会话中运行 `/plugin`，打开 **Marketplaces**，选择 **hyperframes**，并选择 **Enable auto-update**。若通过 Claude Code 的 IDE 扩展或桌面应用安装，请在同一台机器上走此终端路径。第三方 marketplace 默认不启用此项。细节见 [Claude Code 的自动更新说明](https://code.claude.com/docs/en/plugins/install#turn-auto-update-on-or-off-for-a-marketplace)。手动更新：

```bash
claude plugin update hyperframes@hyperframes
```

更新后重新加载插件。移除插件：

```bash
claude plugin uninstall hyperframes@hyperframes
```

项目级安装与托管更新策略见 [Claude 的插件指南](https://code.claude.com/docs/en/plugins/install)。

## GitHub Copilot CLI

```bash
copilot plugin marketplace add heygen-com/hyperframes
copilot plugin install hyperframes@hyperframes
copilot plugin list
```

开始新会话，并让 Copilot 用 HyperFrames skill 做同一张标题卡。若 skill 不可见，检查 `/skills list`。

```bash
copilot plugin update hyperframes
copilot plugin uninstall hyperframes
```

这些是显式更新；不要假定 Copilot CLI 与 VS Code 共享更新节奏。见 [Copilot 的插件指南](https://docs.github.com/en/copilot/how-tos/copilot-cli/customize-copilot/plugins-finding-installing)。

## VS Code

打开 Extensions 视图并搜索 `@agentPlugins`。用插件 marketplace 命令添加 `heygen-com/hyperframes` 作为 marketplace，然后安装 **hyperframes**，并在 Agent Customizations 中验证其 skills。必须在 VS Code 设置中启用 agent plugins。

当启用 `extensions.autoUpdate` 时，VS Code 每 24 小时检查更新。手动检查用 **Extensions: Check for Extension Updates**。从 Extensions 视图禁用或卸载插件。当前 UI 与工作区建议见 [VS Code 的插件指南](https://code.visualstudio.com/docs/agent-customization/agent-plugins)。

## Cursor

对团队 marketplace，在 **Dashboard → Plugins & MCPs** 中导入 `heygen-com/hyperframes` 并添加 HyperFrames 插件。队友从 **Customize** 安装。GitHub marketplace 自动刷新需要 Cursor GitHub App 以及 marketplace 的 **Enable Auto Refresh** 设置。

本地安装时，把解压后的 HyperFrames 插件文件夹复制到 `~/.cursor/plugins/local/hyperframes`，然后重新加载 Cursor 并检查 **Customize**。文件夹必须包含 `plugin.json` 与 `skills/`。本地副本需要手动替换才能更新；它们不会订阅 GitHub 变更。企业策略可能禁用本地插件导入。删除本地文件夹即可卸载该副本。

本仓库的清单不能证明存在公开的 Cursor marketplace 上架。公开上架及其更新需经 Cursor 审核。marketplace 与本地安装控制见 [Cursor 的插件指南](https://cursor.com/docs/plugins)。

## Gemini CLI

```bash
gemini extensions install https://github.com/heygen-com/hyperframes --auto-update
gemini extensions list
```

重启 Gemini CLI，并让它用 HyperFrames skill 做标题卡。显式管理扩展：

```bash
gemini extensions update hyperframes
gemini extensions uninstall hyperframes
```

若要固定在特定发布，用 `--ref <release-tag>` 代替 `--auto-update` 安装。选择包含 `gemini-extension.json` 的发布。见 [Gemini 的扩展指南](https://geminicli.com/docs/extensions/reference/)。

插件本身保持只读，不包含浏览器或模型权重。

## 版本与更新

插件从一份源码快照捆绑工作流，并运行清单中记录的 CLI 版本。你的 agent 应使用其捆绑的插件启动器；在插件工作流中不应运行 `npx hyperframes skills update`。既有项目依赖、已下载媒体与外部服务有各自版本，不会被插件冻结。

更新行为取决于客户端与源引用。例如，[Cursor GitHub Auto Refresh](https://cursor.com/docs/plugins#keep-plugins-up-to-date) 跟随被跟踪分支的推送，因此 skill 内容可在没有新 CLI 版本时变化。清单钉住 CLI 版本，而不是已安装 skill 的 commit。为可重复安装，请保留发布标签或解压的发布归档，并关闭自动更新。在每台机器上安装同一发布。基于 Git 的安装可能下载完整源码仓库。发布 ZIP 只含插件载荷，但本地加载解压 ZIP 需要手动更新。只有带 `hyperframes-agent-plugin.zip` 资源的发布才提供该便携 ZIP。

## 从独立 skills 或 core-skills 迁出

先安装完整插件并验证其清单。在 Claude 中，然后可移除较旧的 `core-skills@hyperframes` 安装：

```bash
claude plugin uninstall core-skills@hyperframes
```

用你的独立 skill 管理器只移除该 agent 的旧 HyperFrames skills。先检查位置：其他 agent 可能共享全局 skills 存储，本地编辑过的 skills 应备份。不要删除整个 `.agents` 或 `.claude` 目录。重启 agent，并确认它选择插件副本而不是重复的独立 skill。

## 若工作流缺失或过时

1. 检查 agent 已安装的插件清单与版本。
2. 用该 agent 的插件管理器更新，然后重新加载或重启。
3. 检查是否仍在加载旧的独立安装。
4. 对钉死的发布，验证该发布中存在该工作流。不要把较新发布的 skills 混进插件文件夹。

## 相关主题

- [制作你的第一个视频](../quickstart.md)
- [安装独立 skills](./skills.md)
- [插件发布清单](../contributing/agent-plugins.md)
- [用 Cursor 制作视频](./with-cursor.md)
- [用 Claude Code 制作视频](./with-claude-code.md)
- [HyperFrames FAQ](../faq.md)

---

**原文：** [Install the HyperFrames plugin](https://hyperframes.heygen.com/guides/plugins)  
**源文件：** `_raw/guides__plugins.md`
