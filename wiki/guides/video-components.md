# 添加图片与视频片段

> 把图片或片段放进 HyperFrames 视频，再摆放、修剪、裁剪或替换：问 agent、拖进编辑器，或写两个属性即可。

三种方式：问 agent、拖进编辑器、或直接写 HTML。三者改的是同一文件，可以混用。

<video aria-label="The five basic moves: import, place, crop, trim, and swap the source" src="https://static.heygen.ai/hyperframes-oss/docs/images/showcase/media-basics-demo-v1.mp4" poster="https://static.heygen.ai/hyperframes-oss/docs/images/showcase/media-basics-demo-v1.jpg" playsInline preload="metadata" />

_导入、摆放、裁剪、修剪，再替换文件：裁剪、时间与位置保持不变。_

## 问 Agent

点名文件，用你看见的效果描述要发生的事：

```text
用 assets/product-tour.mp4，从 00:04 到 00:10，静音。
裁到编辑器画布周围，放在字幕下方。
```

若文件还不在项目里，agent 会复制进来。在 Studio 应用里，用消息旁的 **+** 附加文件，或拖进聊天。

## 拖进去

在浏览器编辑器（`npx hyperframes preview`）打开 **Assets**，选 **Import media** 或把文件丢进面板，再拖到时间线。支持图片、SVG、MP4、WebM、MOV。

<video autoPlay loop muted playsInline preload="metadata" poster="https://static.heygen.ai/hyperframes-oss/docs/images/showcase/studio-media-edit-loop-v1.jpg" src="https://static.heygen.ai/hyperframes-oss/docs/images/showcase/studio-media-edit-loop-v4.mp4" />

浏览器编辑器在改真实项目：检查源、改 Fit 与 Position、在画布上裁剪，再导入另一个本地资产。

## 写在 HTML 里

画面上放 3 秒图片；静音片段从源的第 4 秒起播 6 秒：

```html
<img class="clip" src="assets/logo.svg" data-start="0" data-duration="3" data-track-index="1" />

<video
  class="clip"
  src="assets/product-tour.mp4"
  muted
  playsinline
  data-start="3"
  data-duration="6"
  data-media-start="4"
  data-track-index="0"
></video>
```

`class="clip"` 让时间线能显示/隐藏；`data-start` 与 `data-duration` 决定何时出现；`data-media-start` 修剪源起点。保留片段声音用 `data-has-audio="true"`，音量用 `data-volume`。要移动或缩放视频，动画包在外层 wrapper 上，不要直接动 `<video>`。全部属性见 [HTML schema](../reference/html-schema.md)。

## 替换文件

让 agent 用新文件，或改 `src`。然后检查裁剪、时长，以及随旧画面一起动过的东西。若新文件改变了叙事，应直接要求更大的改动。

## 让它处处可用

把每个文件复制进项目，并起清晰名字（如 `pricing-page-scroll.mp4`）。会过期或需登录的链接会在另一台机器上弄坏渲染。`npx hyperframes check` 能找出缺失与晚加载的文件。

导出前完整看一遍：每段的首尾帧、最终尺寸下的裁剪，以及是否拉伸变形。

## 更多媒体任务

- [数字人主讲](./avatar-presenter.md) — 生成或复用主讲片段并围绕它构图
- [旁白、音乐与音效](./voice-and-audio.md) — 做出听得懂的混音
- [去背景](./remove-background.md) — 从真实图片或片段中抠出人物
- [效果与调色](./media-effects.md) — 视觉处理、校正素材或定风格

## 相关主题

- [在浏览器编辑器使用 Assets 与 Catalog](../studio/assets-and-blocks.md)
- [为图片与视频添加效果](./media-effects.md)
- [去除视频背景](./remove-background.md)
- [用 HeyGen Video 1 做片段](../studio-app/video-clips.md)
- [做音乐 / 歌词视频](./music-to-video.md)

---

**原文：** [Add images and video clips](https://hyperframes.heygen.com/guides/video-components)  
**源文件：** `_raw/guides__video-components.md`
