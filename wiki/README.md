# HyperFrames 中文 Wiki

本地镜像自 [HyperFrames 官方文档](https://hyperframes.heygen.com/)，全文中文翻译。英文原文保存在 `_raw/`，便于对照与再生成。

**官方入口示例：** [Add effects to images and video](https://hyperframes.heygen.com/guides/media-effects) → 本地：[guides/media-effects.md](./guides/media-effects.md)

---

## 开始做视频

| 页面                                      | 说明                                                     |
| ----------------------------------------- | -------------------------------------------------------- |
| [什么是 HyperFrames？](./introduction.md) | 用普通 Web 技术，看 AI agent 能做出什么                  |
| [制作第一个视频](./quickstart.md)         | Studio 应用 / 本地 agent / AI 聊天三种路径               |
| [灵感与成片](./examples.md)               | 可 remix 的成品                                          |
| [FAQ](./faq.md)                           | 费用、agent、Windows、Studio、Remotion、渲染、音频、字体 |

## 按类型制作

| 页面                                               | 说明                           |
| -------------------------------------------------- | ------------------------------ |
| [你想做什么？](./workflows.md)                     | 按已有素材选工作流             |
| [产品发布视频](./guides/product-launch-video.md)   | 粘贴产品 URL → 成片后再改      |
| [解说 / Explainer](./guides/faceless-explainer.md) | 笔记/文章 → 可视化讲解         |
| [动态图形](./guides/motion-graphics.md)            | 标题、数据、logo sting、叠加层 |
| [字幕与精剪](./guides/captions-and-recuts.md)      | 口播字幕、设计卡片、去长停顿   |
| [音乐 / 歌词视频](./guides/music-to-video.md)      | 按节拍切画面与歌词             |
| [数据动画](./prompting/data-and-maps.md)           | 图表、计数、地图               |
| [AI 数字人主讲](./guides/avatar-presenter.md)      | HeyGen avatar + 场景包装       |
| [GitHub PR → 视频](./guides/pr-to-video.md)        | PR 变更解说                    |
| [可交互演示](./guides/slideshow.md)                | 点击揭示、分支、presenter mode |
| [通用视频](./guides/general-video.md)              | 混合素材或共导                 |

## 搭配你的 Agent

| 页面                                        | 说明                                |
| ------------------------------------------- | ----------------------------------- |
| [Claude Code](./guides/with-claude-code.md) | 安装插件，用自然语言出片            |
| [Codex](./guides/with-codex.md)             | 安装 skills                         |
| [Cursor](./guides/with-cursor.md)           | 安装 skills                         |
| [MCP / AI 聊天](./guides/mcp.md)            | 托管 MCP，无需本地 CLI              |
| [免费 agent](./guides/free-agents.md)       | OpenCode 等                         |
| [安装 / 更新 skills](./guides/skills.md)    | 教 coding agent 写合法项目          |
| [安装插件](./guides/plugins.md)             | 版本化插件与更新                    |
| [设计工具接入](./guides/design-tools.md)    | Figma / Claude Design / Open Design |

## 对比 Remotion

| 页面                                                           | 说明             |
| -------------------------------------------------------------- | ---------------- |
| [HyperFrames vs Remotion](./guides/hyperframes-vs-remotion.md) | 同片对比与选型   |
| [从 Remotion 迁移](./prompting/remotion-migration.md)          | 迁移提示词与边界 |

## 提示词（更好出片）

| 页面                                                   | 说明                         |
| ------------------------------------------------------ | ---------------------------- |
| [如何提出好需求](./prompting/overview.md)              | 一行够用；强 prompt 的结构   |
| [运动与转场](./prompting/motion.md)                    | 镜头、重叠、景深、节奏       |
| [旁白、音乐与音效](./prompting/media-and-audio.md)     | 媒体管线会执行的说法         |
| [字幕与屏幕文字](./prompting/captions-catalog.md)      | caption 组件与逐词强调       |
| [色彩、效果、3D](./prompting/color-grading.md)         | 调色管线与词表               |
| [品牌与故事板](./prompting/design-systems.md)          | 品牌真相源，而非「要好看」   |
| [已验证示例](./prompting/examples.md)                  | 对应成片的 prompt            |
| [编辑已有视频](./prompting/editing-existing-videos.md) | trim / move / swap / restyle |
| [复刻参考片](./prompting/recreating-references.md)     | 运动转写与上限               |
| [完整长片示例](./prompting/capstone.md)                | 62 秒单镜头示范              |

## 图像、声音与素材

| 页面                                                  | 说明                          |
| ----------------------------------------------------- | ----------------------------- |
| [媒体总览](./guides/media.md)                         | 画面、音频、字幕、背景、色彩  |
| [图片与视频片段](./guides/video-components.md)        | 导入、摆放、裁剪、修剪、替换  |
| [旁白、音乐、音效、字幕](./guides/voice-and-audio.md) | 混音与检查                    |
| [去背景](./guides/remove-background.md)               | Studio 右键或本地命令         |
| [媒体效果与调色](./guides/media-effects.md)           | ASCII / 半色调 / CRT / LUT 等 |
| [导出与分享](./guides/export-and-share.md)            | check → render → 交付         |

## 浏览器编辑器（Studio）

| 页面                                              | 说明                        |
| ------------------------------------------------- | --------------------------- |
| [总览](./studio/index.md)                         | `npx hyperframes preview`   |
| [画布](./studio/canvas.md)                        | 选中、关键帧、改代码        |
| [时间线](./studio/timeline.md)                    | 移动、修剪、分割、对齐      |
| [音频混音](./studio/audio-effects.md)             | 效果、预设、自动化          |
| [字幕、资产与变量](./studio/assets-and-blocks.md) | Catalog、caption、variables |
| [导出与 slideshow](./studio/export.md)            | Renders 面板                |

## Studio 桌面应用

| 页面                                                 | 说明                                       |
| ---------------------------------------------------- | ------------------------------------------ |
| [安装](./studio-app/index.md)                        | Mac / Windows / Linux                      |
| [第一个视频](./studio-app/first-video.md)            | 一句话 → storyboard → 成片                 |
| [打开已有项目](./studio-app/existing-project.md)     | Claude / Codex 项目续作                    |
| [参考视频复刻风格](./studio-app/reference-video.md)  | 链接 / 文件 / 灵感流                       |
| [品牌套件](./studio-app/brand-kits.md)               | 从网站或文件建 brand kit                   |
| [HeyGen Video 1 片段](./studio-app/video-clips.md)   | 生成最长约 1 分钟 AI 片段                  |
| [用 agent 编辑](./studio-app/edit-with-the-agent.md) | 打字、点选、圈画、批量改                   |
| [工作区导航](./studio-app/workspace.md)              | 聊天、Script、Media、Layers                |
| [连接 agent](./studio-app/connect-your-agent.md)     | Claude / Codex / Grok / Copilot / OpenCode |
| [导出](./studio-app/export.md)                       | 渲染到 Downloads                           |
| [分享审阅](./studio-app/share.md)                    | 审阅链接与评论                             |

## 帮助与更新

| 页面                                       | 说明                   |
| ------------------------------------------ | ---------------------- |
| [故障排查](./help.md)                      | 按现象定位             |
| [30 Days of HyperFrames](./thirty-days.md) | 30 课索引              |
| [产品更新](./product-updates.md)           | 创作/编辑/渲染相关变更 |
| [周更精选](./weekly-updates.md)            | 每周亮点               |
| [Changelog](./changelog.md)                | 发布说明               |

## 开发者

| 页面                                                         | 说明                                |
| ------------------------------------------------------------ | ----------------------------------- |
| [如何嵌入应用](./developers/overview.md)                     | composition / Player / CLI / 渲染层 |
| [在 HyperFrames 上构建](./developers/index.md)               | 选最小集成面                        |
| [项目如何工作](./concepts/index.md)                          | 可编辑文件、时间轴、工具            |
| [CLI 指南](./developers/cli.md)                              | 创建、检查、渲染、分享、自动化      |
| [CLI 包](./packages/cli.md)                                  | `@hyperframes/cli`                  |
| [分享中的可编辑源](./developers/share-source.md)             | review 是否含项目文件               |
| [Catalog 搜索](./developers/catalog-search.md)               | 端侧语义搜索                        |
| [Agent harness 上下文](./developers/harness-tool-context.md) | `HF_TOOL_CONTEXT`                   |
| [Lint 库](./packages/lint.md)                                | `@hyperframes/lint`                 |

### SDK

见 [sdk/](./sdk/)：quickstart、guides、reference。

### 概念与合成

| 页面                                                 | 说明                       |
| ---------------------------------------------------- | -------------------------- |
| [Compositions](./concepts/compositions.md)           | 视频基本单元               |
| [Variables](./concepts/variables.md)                 | 模板化复用                 |
| [Data attributes](./concepts/data-attributes.md)     | 时间轴属性                 |
| [GSAP 动画](./guides/gsap-animation.md)              | 可 seek 的 paused timeline |
| [Frame sources](./guides/frame-sources.md)           | 确定性场景代码             |
| [Imported film HTML](./guides/imported-film-html.md) | film-runner 接入           |
| [Frame adapters](./concepts/frame-adapters.md)       | 自定义 host                |
| [Determinism](./concepts/determinism.md)             | 同输入同输出               |
| [HTML in Canvas](./guides/html-in-canvas.md)         | DOM → WebGL 纹理           |
| [Motion blur](./guides/motion-blur.md)               | 运动模糊                   |
| [VFX chain](./guides/vfx-chain.md)                   | `data-vfx-chain`           |
| [Figma](./guides/figma.md)                           | 设计接入与 Motion→GSAP     |

### Composition 参考

| 页面                                          | 说明             |
| --------------------------------------------- | ---------------- |
| [HTML schema](./reference/html-schema.md)     | composition 契约 |
| [Color grading](./reference/color-grading.md) | 调色实现         |
| [Audio effects](./reference/audio-effects.md) | 音频属性与效果   |
| [Speed ramps](./reference/speed-ramps.md)     | 变速曲线         |
| [Lint rules](./reference/lint-rules.md)       | 全部 lint 码     |

### 渲染与部署

| 页面                                                            | 说明                         |
| --------------------------------------------------------------- | ---------------------------- |
| [CLI 渲染](./guides/rendering.md)                               | MP4 / MOV / WebM / GIF / PNG |
| [选择渲染路径](./deploy/overview.md)                            | 本地 / 后端 / 托管云 / 自建  |
| [Cloud 渲染](./deploy/cloud.md)                                 | HeyGen 托管                  |
| [部署预览与渲染 API](./guides/deploy.md)                        | Vercel / Cloudflare / Modal  |
| [AWS Lambda](./deploy/aws-lambda.md)                            | 分布式渲染                   |
| [GCP Cloud Run](./deploy/gcp-cloud-run.md)                      | Cloud Run + Workflows        |
| [Lambda 模板](./deploy/templates-on-lambda.md)                  | 变量批渲染                   |
| [迁移到 HF Lambda](./deploy/migrating-to-hyperframes-lambda.md) | 对照迁移                     |
| [4K](./guides/4k-rendering.md)                                  | 4K 或超采样                  |
| [HDR](./guides/hdr.md)                                          | BT.2020 PQ / HLG             |
| [性能](./guides/performance.md)                                 | 慢预览 / 慢渲染              |

### 包一览

见 [packages/](./packages/)。

### Agent 与鉴权

| 页面                                         | 说明                       |
| -------------------------------------------- | -------------------------- |
| [Authentication](./guides/authentication.md) | HeyGen 登录与供应商选择    |
| [WebMCP](./guides/webmcp.md)                 | 浏览器内 agent 驱动 Studio |

## 贡献与社区

| 页面                                                    | 说明 |
| ------------------------------------------------------- | ---- |
| [贡献指南](./contributing.md)                           | 总览 |
| [Agent plugins](./contributing/agent-plugins.md)        |      |
| [Catalog 贡献](./contributing/catalog.md)               |      |
| [测试本地改动](./contributing/testing-local-changes.md) |      |
| [发布渠道](./contributing/release-channels.md)          |      |
| [Canary](./contributing/canary-rollouts.md)             |      |
| [Changelog 流程](./contributing/changelog-process.md)   |      |
| [采用者](./community/adopters.md)                       |      |

---

## 目录约定

| 路径                                                                                                                                                       | 内容                                          |
| ---------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------- |
| `_raw/`                                                                                                                                                    | 官方英文 `.md` 原文（文件名用 `__` 代替 `/`） |
| `guides/`、`prompting/`、`reference/`、`studio/`、`studio-app/`、`developers/`、`concepts/`、`packages/`、`deploy/`、`sdk/`、`contributing/`、`community/` | 中文译文                                      |
| 根目录 `*.md`                                                                                                                                              | introduction / quickstart / faq 等顶层页      |

**链接规则：** 站内链接改为相对路径；远程图片/视频 URL 保持官方 CDN；代码与 CLI 标志保留英文。

**原文索引：** https://hyperframes.heygen.com/llms.txt
