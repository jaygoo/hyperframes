# 分享视频供审阅

> 在 HyperFrames Studio 应用里收集反馈：一键生成审阅链接，供他人观看与评论。可选择谁能打开、在同一链接上发送新版本，或关闭链接。

项目顶栏的 **Share** 会把你最新一次导出做成审阅页并复制链接。发给需要观看或评论的人。改动视频后，新版本仍走同一链接。

<video aria-label="Share: pick who can open the link, then turn it off" src="https://static.heygen.ai/hyperframes-oss/docs/studio-demos/share-demo-v2.mp4" poster="/public/images/studio-app/share-demo-v2.jpg" muted loop playsInline preload="metadata" />

_Share，再设 **Who has access**：仅自己、你邀请的人、你的工作区，或任何持有链接的人。Turn off link 会让所有人立刻失效。_

## 分享链接

<video aria-label="Share in the top bar" poster="/public/images/studio-app/spots/share-button-v2.jpg" playsInline preload="none" />

选择 **Share**。应用会上传你最近一次 MP4 导出、生成审阅页并复制链接。若还没有 MP4，会先打开 Export 面板，导出一结束就分享。参见 [导出视频](./export.md)。

随后 HeyGen 会在审阅者看到视频前先检查成片。面板显示 **Checking…**，可能需要几分钟。

你需要已登录 HeyGen。链接在你当前登录的工作区中创建，显示在 **Shares to** 下；选 **Change** 可改到另一个工作区。

## 选择谁能打开

默认情况下，**工作区内任何持有链接的人都可以评论**。要更改，点 **Who has access** 下的那一行：

| 选择                       | 谁能打开                         |
| -------------------------- | -------------------------------- |
| **Only you**               | 仅你自己                         |
| **Only people you invite** | 用被邀请邮箱登录的人             |
| **Anyone in** 你的工作区   | 已登录该工作区的人，不含外部人员 |
| **Anyone with the link**   | 无需登录。访客输入名字即可评论   |

旁边可选 **can comment** 或 **can only watch**。内容还没准备好给人看时，先选 **Only you**。

移除某人的访问后仍可再次邀请。他们会以你选择的角色回来；已移除的人不会出现在当前访问列表里。

## 发送新版本

若项目自审阅页上的版本之后又改过，面板会提示。导出 MP4，再选 **Add this version**。仍是同一链接：持有链接的人都会看到新版本。**Open review page** 在浏览器中打开审阅页。若链接允许任何人打开，按钮是 **View as reviewer**，会以未登录状态展示，与访客所见相同。

## 关闭链接

选择 **Turn off link**，再确认。所有人立刻失去访问，评论会保留。**Turn on with a new link** 会用新链接重新分享。

## 相关主题

- [导出视频](./export.md)
- [用 agent 编辑视频](./edit-with-the-agent.md)
- [认证与 API key](../guides/authentication.md)
- [渲染为 MP4](../guides/export-and-share.md)

---

**原文：** [Share your video for review](https://hyperframes.heygen.com/studio-app/share)  
**源文件：** `_raw/studio-app__share.md`
