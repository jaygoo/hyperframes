# 渲染视频为 MP4

> 审项目、跑检查，经 agent / 浏览器编辑器 / CLI 渲染，再交付正确的文件或链接。

同一可编辑项目，可走 agent、浏览器编辑器或命令行收尾。路径可变，质量门槛不变。

## 1. 批准整个项目，不只一帧好看

从头看完整预览。先确认信息与顺序，再抠小视觉细节。

- 开场是否尽快点明主题？
- 每场是否都有贡献？
- 文字、字幕、产品屏在交付尺寸下能否读清？
- 旁白、画面、音乐、音效是否一起到位？
- 结尾是否干净，并明确下一步？

## 2. 跑项目检查

在浏览器编辑器跑检查，让 agent 跑，或：

```bash
npx hyperframes lint
npx hyperframes check
```

`lint` 抓 composition 结构错误。`check` = lint + 浏览器、运行时、布局、运动与 WCAG 对比度校验。

检查不能替你判断故事。先修技术失败；若修复改变了观众所见，再看一遍。

## 3. 在你工作的地方渲染

三条路径渲染同一源。

### 问 Agent

```text
跑 HyperFrames 检查，修好失败项，给我最终预览。
我批准后，渲染 MP4 到 renders/final.mp4。
```

失败检查可能要改源，或希望一人管完整收尾时用 agent。`/hyperframes` skill 在最终预览后会等渲染批准。

### 浏览器编辑器

打开 **Export**，选目标格式与尺寸，开始渲染。Renders 面板显示进度，完成文件可下载。

<video src="https://static.heygen.ai/hyperframes-oss/docs/images/showcase/studio-check-render-loop-v2.mp4" poster="https://static.heygen.ai/hyperframes-oss/docs/images/showcase/studio-check-render-loop-v2.jpg" autoPlay muted loop playsInline />

浏览器编辑器正在检查并渲染同一项目。

### CLI

```bash
npx hyperframes render --output renders/final.mp4
```

适合本机直渲、脚本、CI、可重复批处理。以已安装版本为准：`npx hyperframes render --help`。

## 4. 按目的地选交付物

通常用项目创作尺寸的 MP4。仅当下一步工具/平台要求时，再换格式或分辨率。

| 需求                     | 从这开始                          |
| ------------------------ | --------------------------------- |
| 观看、上传、发布普通视频 | MP4                               |
| 网页透明叠加             | 带 alpha 兼容 composition 的 WebM |
| 进专业剪辑软件           | MOV，通常 ProRes                  |
| 指定高分辨率母版         | 对应 4K preset                    |

更高输出分辨率不会给低分素材加细节。更高帧率只是更多帧，不会改善按更低节奏写的运动。

可见控件见 [浏览器编辑器导出](../studio/export.md)；格式、Docker、批输出与高级 CLI 见 [渲染参考](./rendering.md)。

## 5. 看渲染文件本身

打开输出文件，别只靠预览。

- 看首尾几秒。
- 查字幕、剪辑与最复杂转场。
- 听旁白是否被截、音效是否晚、音乐是否戛止。
- 确认时长、尺寸、格式与音频。
- 用能标识项目与版本的文件名。

预览证明项目能播；导出文件证明交付正确。

## 6. 分享正确形态

| 对方需要          | 发送                      |
| ----------------- | ------------------------- |
| 可观看/上传的视频 | 渲染出的 MP4 / WebM / MOV |
| 浏览器审片链接    | video review link         |
| 继续编辑          | 源项目及其资产            |

建审片链接：登录后在项目目录执行，并选择谁能打开：

```bash
npx hyperframes share
```

脚本里传明确受众，见 [CLI sharing](../packages/cli.md#share)。

### 更新已发布项目

`hyperframes publish` 对新项目已弃用；旧发布链接仍可用。要在当前 URL 更新：登录后 `npx hyperframes publish --update <url-or-id>`。

相对路径引用的本地 poster（如 `../shared/poster.png`）在你批准后可拷进发布项目（即使在项目目录外）。百分号编码路径也可，如 `poster%20art.svg`、`%E5%B0%81%E9%9D%A2.svg`（封面.svg）。

`<img>` / `<source>` 的 `srcset` 引用的项目外本地图同样可纳入；尺寸或像素密度描述符会保留，源文件不变。

仅从项目外复制图片、视频、音频、字体与 CSS。其它如脚本、Lottie `.json`、`.pdf` 会跳过并警告；要纳入请先移进项目文件夹。

项目外文件未经同意不会上传。`publish` 上传前列出此类文件（含仅链接到的），询问是否上传，默认否。同意会记在用户配置 `~/.hyperframes/outside-files.json`（不进项目），下次只问新文件。`--yes` 或无人应答时跳过并警告；`--include-outside-files` 则不问直接上传。

分享源之前去掉密钥，并确认每份媒体可分享。告诉审片人你要故事、画面、节奏、事实还是最终批准反馈。

## 收尾失败时

保留第一条确切错误，并跑：

```bash
npx hyperframes doctor
npx hyperframes lint
npx hyperframes check
```

项目/渲染失败见 [故障排查](../help.md)；编辑器或渲染队列问题见同页浏览器编辑器章节。

## 从本地 Studio 预览分享

用 `hyperframes preview` 打开项目，在 **Export** 旁选 **Share**。需要时 **Sign in**。也可终端 `hyperframes auth login` 再回 Studio。浏览器登录或回到面板后分享会自动重连。凭证留在本地 CLI 进程。若终端换了账号，先重载 Studio 或从面板重新登录。

选工作区与谁可访问，再 **Create share link**。Studio 会先保存待写编辑，再渲染并上传。五个免费共享项目额度与 Desktop、CLI 共用。工作区计量来自服务器；重试已有注册不额外占槽。

创建链接、上传版本、改谁可打开或开关链接前，会要求确认并点名审片与受众。项目文件夹在 `.hyperframes/review.json` 记住审片，因此别人发来的文件夹可能已链到其审片；若确认框里的审片不是你分享的，请取消。

仅当选择 **Include editable project files** 时才含项目文件。面板会报告上次上传含文件还是仅视频。附加失败可重试，或明确 **Retry with video only**。

视频就绪后 **Copy link**。本地编辑不会自动替换共享视频：**Update shared version** 把已保存项目传到同一审片页。改访问用 **Save access**。**Turn link off** 保留项目与评论；更新视频时关掉的链接仍关着。关链接不释放共享槽。

分享进行中可关 Share 面板，但保持本地 Studio 服务运行。重开面板可恢复进度，断连后用 **Refresh**。**Manage sharing** 打开网页做邀请与所有者设置。旧发布 URL 仍单独打开。

本地分享桥仅同源 loopback Studio 页可用；不暴露 CLI 凭证，也不接受别的项目路径。与本地预览一样，只打开你信任其脚本的项目。

## 相关主题

- [浏览器编辑器导出与管理渲染](../studio/export.md)
- [高级渲染选项](./rendering.md)
- [诊断项目或渲染失败](../help.md)
- [HDR 渲染](./hdr.md)
- [Studio 应用导出](../studio-app/export.md)
- [用 Codex 做视频](./with-codex.md)

---

**原文：** [Render a video to MP4](https://hyperframes.heygen.com/guides/export-and-share)  
**源文件：** `_raw/guides__export-and-share.md`
