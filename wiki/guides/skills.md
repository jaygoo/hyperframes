# 安装与更新 agent skills

> 教编码 agent 如何创建有效的 HyperFrames 项目。

HyperFrames skills 教编码 agent 项目格式、动画规则、媒体工作流与校验循环——通用网页知识覆盖不了这些。

<video aria-label="One command installs the skills" src="https://static.heygen.ai/hyperframes-oss/docs/images/showcase/skills-install-demo-v2.mp4" poster="https://static.heygen.ai/hyperframes-oss/docs/images/showcase/skills-install-demo-v2.jpg" playsInline preload="metadata" />

终端输出是该命令的真实运行。之后 agent 在构建前会读 `/hyperframes`，而不是猜测框架规则。

当你的 agent 支持时，优先用[带版本的插件](./plugins.md)。本页覆盖独立安装，包括 OpenCode。插件用户应通过 agent 的插件管理器更新，而不是运行下面的命令。在 [HyperFrames Studio 应用](https://hyperframes.studio/studio) 中无需安装：skills 内置。

## 为个人安装

运行交互式安装器：

```bash
npx skills add heygen-com/hyperframes
```

从视频项目目录运行此命令。若你克隆了 HyperFrames 以贡献，用 `npx hyperframes skills update` 从该检出做全局安装，或在单独的视频项目中运行项目安装器。项目本地安装目标可能与检出中已跟踪的 `skills/` 源重叠，并覆盖未提交的编辑。

选择 **Core Skills**。那覆盖每一种视频；其他 skills 在请求需要时再装，因此不必一开始就装完整目录。

安装后开一个新的 agent 聊天，然后让它使用 `/hyperframes`。

## 从 agent 安装或刷新

对非交互 agent 或 CI 环境，使用：

```bash
npx hyperframes skills update
```

这会安装或刷新核心集，以及全局安装中已存在的任何 HyperFrames skills，再把这些包链接到兼容的已安装 agent。它不会加入每一个可选 skill。

更新检查安装器写入的 Claude 全局存储（`~/.claude/skills`，或 `CLAUDE_CONFIG_DIR` 下的 `skills/` 文件夹）。仅在另一 agent 目录中找到的 skills，不会让缺失的核心 skill 在那里算作已安装，该另一目录中的可选 skills 也不会自动加入受管存储。要加入可选 skill，请显式点名。即使受管存储尚不存在，安装记录的发布者归属也会被尊重。对属于另一发布者的 skill 的显式更新请求会失败且不覆盖，包括离线时新鲜度检查不可用的情况。

不改任何东西只检查新鲜度：

```bash
npx hyperframes skills check
```

显式安装或刷新某一个 skill：

```bash
npx hyperframes skills update slideshow
```

## 在 GitHub Copilot CLI 中使用 skills

运行 `npx hyperframes skills update`，打开项目，并启动 Copilot：

```bash
copilot
```

若 Copilot 已在运行，用 `/skills reload`。用 `/skills list` 或 `/skills info hyperframes` 确认发现。GitHub 的[当前 skills 指南](https://docs.github.com/en/copilot/how-tos/copilot-cli/customize-copilot/add-skills)列出其项目与个人 skill 位置。

两个 agent 可用同一条首请求：

```text
Using /hyperframes, make a 10-second product intro for https://example.com.
```

在同一对话中继续修订。若要托管创建而非本地项目，用 [HyperFrames MCP 指南](./mcp.md)。

## 在 Google Antigravity 中使用 skills

从你在 Antigravity 打开的项目根安装 skills：

```bash
npx skills add heygen-com/hyperframes
```

选择 **Core Skills** 与 **Antigravity**。这使用 Antigravity 支持的项目位置 `.agents/skills`，并把 skills 留在项目中。安装后开一个新的 Antigravity 对话。

Antigravity 也支持全局 `~/.gemini/config/skills` 目录。手动管理该目录前见 Google 的[当前 skills 指南](https://antigravity.google/docs/skills?app=antigravity-ide)。

## 在 IBM Bob 中使用 skills

运行 `npx hyperframes skills update`，然后在项目文件夹打开或重启 Bob Shell，以便它发现链接到 `~/.bob/skills` 的 skills：

```bash
bob
```

请 Bob 对首请求使用 `/hyperframes`。再次运行更新会刷新同一组全局 skill 包，而不改变项目格式。

## skills 覆盖什么

直接要做任何视频即可；`/hyperframes` skill 承载契约与参考（各类影片、故事、运动、外观、声音、审片、字幕、叠加层）。

| Skill                      | 覆盖什么                                                                                                                                                         |
| -------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `/hyperframes`             | 任何制作、编辑、动画或渲染视频、动态图形、字幕或叠加层的请求请先读。持有渲染契约与工作循环，并指向格式、运动、外观、字幕、整片与故事板的参考。                   |
| `/hyperframes-cli`         | 按任务划分的 CLI：脚手架、检查、看帧、编辑时间线、预览、本地或云端渲染、发布、项目历史。                                                                         |
| `/hyperframes-registry`    | 约 450 个现成 block 与组件，以可编辑源安装：转场、叠加层、标题、kinetic type、字幕、图表、地图、3D、镜头运动。                                                   |
| `/media-use`               | 音乐、音效、图片、图标、logo、旁白、数字人与生成视频、转写、抠图、调色与 look，经 HeyGen 或免费本地工具；混音已放置的音频。                                      |
| `/reverse-any-video`       | 把任意视频文件重建为可编辑 HyperFrames 项目（动态图形、talking heads、实拍、AI 生成素材），逐帧对照原片检查。HyperFrames Pro。                                   |
| `/style-sampling`          | 用五种已验证风格之一，按你的主题做新一集：Collage Explainer、Finance Explainer、Animated Science Explainer、3D Brand Explainer、3D True Crime。HyperFrames Pro。 |
| `/figma`                   | Figma 文件或画框：渲染资产、品牌 token、组件，以及作为重建运动的故事板帧。                                                                                       |
| `/slideshow`               | 演示文稿、pitch deck 或可交互 deck。输出是可导航 deck，不是渲染的 MP4。                                                                                          |
| `/remotion-to-hyperframes` | 把既有视频代码或素材带进 HyperFrames（优先 Remotion；也有 Motion Canvas、Lottie、Three.js、canvas、其他工具的渲染），逐帧验证。                                  |

你可以直接点名 skill，但起步不必背下名称。

## agent 如何运行 CLI

skills 让你的 agent 通过随 skills 附带的启动器 `hyperframes/scripts/plugin-cli.mjs`，从项目文件夹启动 CLI。启动器在你的主目录启动 npm，因此项目的 `package.json`、`node_modules` 或 `.npmrc` 无法换成别的程序。这对别人发给你的项目最重要。独立 skills 运行最新发布的 CLI；插件中运行插件钉死的版本。仅当插件文件夹名不以点开头、该文件夹不是 agent 工作目录且不包含它，以及若它落在该文件夹内时，两者之间有一个以点开头的文件夹（如 `.claude`），钉死才生效。对需要特定发布的独立工作流，agent 在 CLI 命令前向已安装启动器传 `--cli-version latest` 或 `--cli-version <exact-version>`。这也适用于带预发布后缀的发布。项目的 `package.json` 钉死不会选择该发布；仅当你要求时，agent 才运行钉死的发布。启动器拒绝低于其下限的发布，无论是插件钉死还是 agent 选择。下限（目前 0.10.17）是对别人发给你的项目具备保护的最旧发布。插件安装保留其钉死。仅当你按名称要求时，agent 才运行项目自己的 npm 脚本。

## 仅在需要时再装更多

有意安装完整已发布集：

```bash
npx hyperframes skills
```

`npx skills add heygen-com/hyperframes --all` 也会安装完整已发布集。仓库内部 skills 默认排除。

或安装某一个具名 skill：

```bash
npx skills add heygen-com/hyperframes --skill slideshow
```

完整集适合必须跨许多 HyperFrames 任务工作、且不想稍后拉取的环境。对普通项目，核心集更小、更易保持最新。

## 若 agent 看不到 skill

1. 开一个新的 agent 会话。
2. 确认项目或全局 skill 目录属于你正在使用的 agent。
3. 运行 `npx hyperframes skills check`。
4. 当检查报告缺失或过期的核心 skill 时，运行 `npx hyperframes skills update`。

各 skill 定义仍是 agent 的真相来源，可在 [HyperFrames 仓库](https://github.com/heygen-com/hyperframes/tree/main/skills) 中获取。

## 若更新说没有匹配的已安装 skills

在 `skills@1.7.x` 中，`npx skills update heygen-com/hyperframes` 把 `heygen-com/hyperframes` 当作已安装 skill 名。即使 HyperFrames skills 已安装，它也会报告 `No installed skills found matching`。用 HyperFrames 更新器刷新核心集与已全局安装的 HyperFrames skills：

```bash
npx hyperframes skills update
```

独立的 `skills update` 命令接受 skill 名，例如 `npx skills update hyperframes -g` 只更新全局 `/hyperframes` skill。仓库名属于 `skills add`，如上面安装步骤所示。

## 若已安装 skill 有 YAML 解析错误

`Skipped .../SKILL.md — YAML parse error` 警告点名无法读取的已安装文件。编辑前先备份该文件，尤其当它含自定义说明时。多行 description 需要缩进的续行；例如：

```yaml
---
name: seam-craft
description: >-
  Render-correctness doctrine for scene-to-scene seams.
  Load when assembling the master timeline.
---
```

保留文件现有的 description 文本与 skill 正文；示例只展示 YAML 格式。之后运行 `npx skills list -g` 验证全局发现，或对项目安装运行 `npx skills list`。

诸如 `seam-craft` 的仓库内部 skills 不在已发布集中。刷新核心 skills 不会修复单独安装的旧内部 skill 副本。同一次运行中可能同时出现 YAML 警告与名称匹配错误，需要分别修复。

## 相关主题

- [制作你的第一个视频](../quickstart.md)
- [选择要做什么](../workflows.md)
- [使用认证与托管服务](./authentication.md)
- [用编码 agent 把 HTML 变成视频](https://hyperframes.studio/tools/html-to-video)
- [用 Codex 制作视频](./with-codex.md)
- [让 agent 驱动 Studio](./webmcp.md)
- [用 Claude Code 制作视频](./with-claude-code.md)

---

**原文：** [Install and update agent skills](https://hyperframes.heygen.com/guides/skills)  
**源文件：** `_raw/guides__skills.md`
