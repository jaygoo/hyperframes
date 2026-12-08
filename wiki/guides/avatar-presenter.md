# 为视频添加 AI avatar presenter

> 把 HeyGen avatar 放到画面中做讲解，由 HyperFrames 围绕其搭建场景、图形与字幕。

Avatar 是按你的脚本出镜朗读的 HeyGen presenter。HyperFrames 围绕其搭建一切：场景、图表、字幕与音乐，且仍可编辑。

<video aria-label="Code2Video Bench, presented by an avatar" src="https://static.heygen.ai/hyperframes-oss/homepage/showcase/hq/explainer-code2video-bench-v1.mp4" poster="https://static.heygen.ai/hyperframes-oss/homepage/showcase/poster/explainer-code2video-bench-v1.jpg" playsInline preload="metadata" />

_Presenter 讲解 benchmark 结果，同时图表与数字围绕其搭建。_

## 制作

在 Studio 应用或你自己的 agent 里，说明 presenter 出现的位置与台词：

```text
A 30-second product update. A presenter opens with: "This week we shipped three things."
Then show each feature full screen with captions, and bring the presenter back to close.
```

若已有 avatar 与音色（你自己的 digital twin，或 HeyGen 库中的），请点名；否则描述你想要谁，让 agent 挑选。Avatar 由 HeyGen 制作，因此需要 HeyGen 账号：在 Studio 应用添加 HeyGen API key；用自己的 agent 时，安装 [HeyGen CLI](https://developers.heygen.com/cli) 并用 `heygen auth login --oauth` 登录。Avatar 消耗 HeyGen credits：用该登录用方案内 credits，用 API key 则用 API credits。

**已经自己录好了？** 跳过 avatar：加入你的片段，并查看 [字幕与重剪](./captions-and-recuts.md)。**只要 presenter、不要围绕设计？** 直接在 HeyGen 中制作；那不会是可编辑的 HyperFrames 项目。

## 围绕 presenter 能做什么

- 放在场景旁、前或后。去掉背景后（[做法](./remove-background.md)），标题可以从背后穿过。
- 切到全屏产品镜头或图表，再切回来。
- 按实际所说的词做字幕。
- 把片段作为文件留在项目里，渲染从不依赖临时下载。

## 分享前检查

- Presenter 说的是已批准文案，人名与数字正确。
- 从不挡住产品或镜头要点。
- 音乐压在旁白之下。
- 你已开声音完整看过一遍。

## 相关主题

- [去除视频背景](./remove-background.md)
- [用 AI 给视频加字幕](./captions-and-recuts.md)
- [HeyGen CLI 与 avatar 选项](https://developers.heygen.com/cli)
- [用 HeyGen Video 1 制作片段](../studio-app/video-clips.md)

---

**原文：** [Add an AI avatar presenter to a video](https://hyperframes.heygen.com/guides/avatar-presenter)  
**源文件：** `_raw/guides__avatar-presenter.md`
