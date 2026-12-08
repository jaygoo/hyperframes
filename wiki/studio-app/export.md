# 导出视频

> 从 HyperFrames Studio 应用渲染成品视频文件，并在 Downloads 文件夹中找到它。

视频就绪后，在项目顶栏选择 **Export**。**Export** 面板会在画面旁打开。

<video aria-label="Exporting a 1080p MP4 from the Studio app" src="https://static.heygen.ai/hyperframes-oss/docs/studio-demos/studio-export-demo-v2.mp4" poster="/public/images/studio-app/studio-export-demo-v2.jpg" muted loop playsInline preload="metadata" />

_Export，Change，1080p，Render。等待以 2× 播放：这段 12 秒视频在 MacBook 上大约花了 16 秒。_

## 本机或云端

在电脑上渲染的导出，每个套餐都不限量。

在 Export 的 **Render on** 下选择视频渲染位置：**This Mac** 或 **Cloud**。HyperFrames Pro 含不限量云端导出；Free 套餐不含。在 Pro 上，除非你之前选过其他目标，**Cloud** 为默认。你也可以保存 HeyGen API key：经它支付的云端渲染来自你的 API 余额。

|          | This Mac       | Cloud                                                                                                                         |
| -------- | -------------- | ----------------------------------------------------------------------------------------------------------------------------- |
| 费用     | 免费           | Pro 不限量；Free 不含。经 HeyGen API key 支付时，按视频分钟从 API 余额计费；Export 在开始前显示价格，4K 大约是 1080p 的两倍。 |
| 你的电脑 | 完成前处于忙碌 | 空闲。渲染时可继续工作。                                                                                                      |
| 你的文件 | 留在电脑上     | 项目会上传到 HeyGen 以渲染                                                                                                    |
| 限制     | 任意画幅与长度 | 16:9、9:16 或 1:1，24、25、30 或 60 fps，项目最大 200 MB                                                                      |

Key 也可放在 **Settings** > **HeyGen API key**。若项目超过 200 MB，在 **Make it fit the cloud** 下选择 **Ask Framey to do it**：Framey 会把大视频与图片移到你的 HeyGen assets。无论哪种方式，视频都会落到 Downloads 文件夹。已开始的云端渲染无法停止：**Cancel** 停止等待，但云端仍可能完成并扣余额。

## 选择文件

| 选项           | 可选值                                               | 默认  |
| -------------- | ---------------------------------------------------- | ----- |
| **Quality**    | **1080p** 或 **Project size**，项目适合时还有 **4K** | 1080p |
| **Format**     | **MP4**、**WebM**、**MOV**                           | MP4   |
| **Frame rate** | 24、25、30、50、60，或 **Custom…**                   | 30    |

分享与上传选 MP4 即可。仅当对方明确要求时再选其他格式。

## 渲染

选择渲染按钮，例如 **Render 1080p MP4**。面板显示 **Preparing**、**Drawing frames**、**Encoding the video**、**Assembling** 与 **Saving to Downloads**。你可以关闭面板继续工作；渲染继续。选 **Cancel** 停止。

Agent 正在构建项目时 **Export** 不可用。等运行完成。

## 找到文件

视频保存到 **Downloads** 文件夹，以项目名加日期时间命名，例如 `Spring Launch 2026-05-04 10.30.mp4`。完成后面板显示 **Export ready** 与文件大小：

- **Open video** 播放它。
- **Show in Finder**（Windows 上为 **Show in File Explorer**，Linux 上为 **Show in folder**）打开文件夹。

发送前从开头到结尾看一遍导出文件。

## 若导出失败

- 渲染失败或不启动：再点一次渲染按钮。若持续失败，请 agent 检查项目，再导出。
- **The video was made but could not be saved to your Downloads folder**：腾出空间或确认 Downloads 文件夹存在，再导出。
- **HyperFrames could not start its built-in FFmpeg**：应用可能损坏。从 [hyperframes.studio/studio](https://hyperframes.studio/studio?src=docs-export) 重装。

## 相关主题

- [用 agent 编辑视频](./edit-with-the-agent.md)
- [故障排除](../help.md#in-the-studio-app)
- [分享视频供审阅](./share.md)
- [导出与幻灯片](../studio/export.md)

---

**原文：** [Export a video](https://hyperframes.heygen.com/studio-app/export)  
**源文件：** `_raw/studio-app__export.md`
