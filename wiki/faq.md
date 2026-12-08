# HyperFrames FAQ

> 关于费用、用哪个 agent、Windows、Studio、Remotion、渲染、音频与字体等最常问问题的简短回答。

下面是大家最常问文档助手的问题的简答。每条都链到更详细的页面。

## HyperFrames 免费吗？

是的。框架、CLI 与 skills 在 Apache 2.0 下开源；在你自己电脑上渲染免费且无需账号。你的 AI agent 套餐，以及可选的 HeyGen 托管能力（如 HeyGen 语音、数字人与云渲染）各自单独计费。见 [哪些免费、HeyGen 额外提供什么](./guides/voice-and-audio.md#free-or-heygen-quality)，以及 [用免费 agent 做视频](./guides/free-agents.md)。

[Studio 应用](./studio-app/index.md) 同样免费使用。Free 套餐含 AI 旁白、字幕、音乐与音效，以及每月 3 段 AI 视频片段。Pro 套餐每月 \$25，增加 HeyGen 顶级视频/图像/语音/音乐模型、按上传视频风格成片，以及不限次数云导出。[查看套餐](https://hyperframes.studio/pricing)。

在本机渲染的导出在所有套餐上均不限次数；云导出不包含在 Free 里。

## 可以商用吗？

可以。[Apache 2.0 许可证](https://github.com/heygen-com/hyperframes/blob/main/LICENSE) 允许你在其条款下使用、修改与分发 HyperFrames，包括商用。你加入的媒体（字体、音乐、素材等）仍遵守各自许可证。

## 该用哪个 AI agent？

任何支持 skills 的 coding agent 都可以，包括 Claude Code、Codex、Cursor、Gemini CLI、GitHub Copilot、Google Antigravity、IBM Bob、OpenCode 等。若还没有，可从 Claude Code 或 Codex 开始。安装指南：[Claude Code](./guides/with-claude-code.md)、[Codex](./guides/with-codex.md)、[Cursor](./guides/with-cursor.md)，以及 [其他 agent](./guides/skills.md)。

## 能在 Claude 或 ChatGPT 聊天应用里用吗？

可以，通过托管的 HyperFrames connector。它会在你的 HeyGen 账号里创建并渲染视频，电脑上无需安装。你会失去本地项目文件夹与 Studio。能否添加自定义 connector 取决于你的聊天产品套餐。见 [在 Claude.ai 或 ChatGPT 里做视频](./guides/mcp.md)。

## 怎么安装？

Claude Code 可安装插件：

```bash
claude plugin marketplace add heygen-com/hyperframes
claude plugin install hyperframes@hyperframes
```

多数其他 agent 运行 `npx skills add heygen-com/hyperframes` 并选 **Core Skills**，然后开新 agent 会话。见 [制作第一个视频](./quickstart.md)。

## 需要 HeyGen 账号或 API key 吗？

在电脑上制作并渲染视频不需要。HeyGen 语音与音乐、数字人、云渲染、托管 connector 与 Studio 应用需要账号。用 `npx hyperframes auth login` 登录。见 [认证与 API key](./guides/authentication.md)。

## 支持 Windows 吗？

CLI 与 agent skills 可在 Windows 上运行（含 PowerShell 渲染）；HyperFrames Studio 应用提供 Windows 安装包（64 位 Intel 与 AMD；见 [安装 Studio 应用](./studio-app/index.md)）。若想在浏览器里编辑，用 `npx hyperframes preview`。WSL 渲染技巧见 [WSL2 下渲染很慢](./help.md#the-render-is-slow-under-wsl2)。

## Studio 应用和浏览器编辑器有什么区别？

**[HyperFrames Studio 应用](https://hyperframes.studio/studio)** 是 Mac、Windows、Linux 桌面应用：聊天、预览与编辑器在同一窗口，无需终端。**浏览器编辑器** 是运行 `npx hyperframes preview` 时从任意项目打开的编辑器。两者编辑同一套项目文件。见 [获取 Studio 应用](./studio-app/index.md) 与 [在浏览器编辑器中编辑](./studio/index.md)。

## 和 Remotion 有什么不同？

Remotion 视频是 React 组件。HyperFrames 视频是 HTML、CSS、JavaScript，用 data 属性与暂停的动画时间轴定时。HyperFrames 不使用也不运行 Remotion。见 [HyperFrames vs Remotion](./guides/hyperframes-vs-remotion.md) 与 [从 Remotion 迁到 HyperFrames](./prompting/remotion-migration.md)。

## 怎么预览和渲染？

在项目文件夹内打开实时预览：

```bash
npx hyperframes preview
```

再渲染 MP4：

```bash
npx hyperframes render --output final.mp4
```

渲染需要 FFmpeg。运行 `npx hyperframes doctor` 检查本机。见 [从命令行渲染](./guides/rendering.md)。

## 渲染要多久？

取决于时长、分辨率与效果。一个实测例子：300 帧 1920×1080 合成约 9.8 秒；若留有一条昂贵的 CSS 声明则约 25 秒。迭代审查可用 `--quality draft` 加快。见 [修复慢的预览或渲染](./guides/performance.md)。

## 能加旁白、音乐和音效吗？

可以。在请求里向 agent 说明。有 HeyGen 账号会用 HeyGen 语音与一万首曲库；没有则语音用本机 Kokoro，音乐用你加入的曲目（或安装本地生成），音效来自内置集。见 [添加旁白、音乐、音效与字幕](./guides/voice-and-audio.md)。

## 能给视频加字幕吗？

可以。把口播素材给 agent 并要求字幕。它会转写语音、逐词对时并加字幕，不改画面。见 [用 AI 给视频加字幕](./guides/captions-and-recuts.md)。

## 能用我自己的字体吗？

可以。把字体文件放进项目并用 `@font-face` 声明。未声明的字体渲染时可能回退默认，且 `npx hyperframes lint` 会报告。见 [字体 lint 规则](./reference/lint-rules.md#fonts)。

## 能在云端或自有服务器渲染吗？

可以。`hyperframes cloud render` 在 HeyGen 云上渲染并向你的 HeyGen 账号扣点数。也可在自己的 AWS Lambda、Google Cloud Run 或 Docker 里渲染。见 [选择渲染路径](./deploy/overview.md)。

## HyperFrames 会把我的视频发给 HeyGen 吗？

本地预览与渲染时不会：项目留在你电脑上。云渲染会上传项目到 HeyGen；托管 connector 在你的 HeyGen 账号里构建。CLI 会发送用量数据（如命令名与渲染性能），在登录前保持匿名；从不发送项目名或视频内容。可用 `npx hyperframes telemetry disable` 关闭。你的 AI agent 会把 prompt 发到其自己的提供商。见 [telemetry 说明](./packages/cli.md#telemetry)。

## 出错了，先查什么？

在项目文件夹运行下面命令，把完整输出交给 agent：

```bash
npx hyperframes doctor
npx hyperframes lint
npx hyperframes check
```

具体错误见 [故障排除](./help.md)；报 bug 见 [分享反馈](./help.md#share-feedback)。

## 相关主题

- [什么是 HyperFrames？](./introduction.md)
- [在 HyperFrames 上构建](./developers/index.md)
- [贡献 HyperFrames](./contributing.md)

---

**原文：** [HyperFrames FAQ](https://hyperframes.heygen.com/faq)  
**源文件：** `_raw/faq.md`
