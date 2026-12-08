# 处理媒体

> 在 HyperFrames 项目中使用素材、图片、音频、字幕、背景与色彩。

媒体可来自项目内、抓取的网站、上传或生成资产。成片所需一律放进项目，让预览与渲染用同一文件。

<video aria-label="The five basic moves: import, place, crop, trim, and swap the source" src="https://static.heygen.ai/hyperframes-oss/docs/images/showcase/media-basics-demo-v1.mp4" poster="https://static.heygen.ai/hyperframes-oss/docs/images/showcase/media-basics-demo-v1.jpg" playsInline preload="metadata" />

每一步在左侧加一个属性，右侧显示结果。最后一步整体换文件——场景其它设定保持不动。

## 先定角色，再谈效果

| 媒体     | 给它一个主职             |
| -------- | ------------------------ |
| 产品录屏 | 证明产品如何表现         |
| 实拍     | 承载人、地、动作或情绪   |
| 图片     | 把一个想法停够久让人看懂 |
| 人声     | 承载解释或故事           |
| 音乐     | 塑造节奏与气质           |
| 音效     | 强化有意义的动作         |

层数多不等于更强。两份资产同职时，留更清晰的那份。

## 放进项目

浏览器编辑器打开 **Assets**，选 **Import media**，或把文件丢进面板。上时间线前先预览。也可让 agent 抓网站、整理素材、生成衍生件，或把已批准文件拷进项目。

用清晰名：`pricing-page-scroll.mp4`、`customer-logo.svg`。人和 agent 以后改起来都更容易。

## 只准备成片需要的

- 无用部分拖慢审片时，修剪或裁剪源。
- 主体要叠在设计场景上时，去背景。
- 源之间观感打架、或故事需要刻意风格时，调色。
- 从真实语音生成字幕，再改词与时间，最后才 stylize。
- 旁白压过音乐；音效只为具体事件。

原文件与处理后的文件应容易区分。

## 记住已确认偏好

media-use skill 把确认过的选择记在 `.media/preferences.json`。并发记录会保留各次选择；在两个项目中使用后可提升为个人默认。

把 `.media/*.lock` 加入 `.gitignore`，同时提交 `preferences.json`。若提示 “Settings are locked…”，确认没有 HyperFrames 进程在写偏好，再删指定 lock 重试。个人层被锁时，项目记录仍保留，个人晋升延后。

## 检查最终时间线

从头到尾看一遍：

- 每段视频的首尾帧；
- 目标输出尺寸下的裁剪与分辨率；
- 字幕时间是否对齐口播；
- 普通耳机与笔记本扬声器上的人声清晰度；
- 缺失文件、临时 URL、晚加载媒体。

## 复用已批准配方

让 agent 把已批准视频的设计与故事板存成命名 recipe，供后续项目用。同名再存会建新版本并归档旧项目版本。

若新版本没有 `BRIEF.md`，把该 recipe 导入另一项目不会恢复旧 brief；旧 brief 仍在归档版本里。

## 选择媒体任务

- [图片与视频](./video-components.md) — 导入、摆放、替换、修剪、审片
- [数字人主讲](./avatar-presenter.md) — 生成/复用主讲并构图
- [旁白、音乐与音效](./voice-and-audio.md) — 可理解的混音
- [去背景](./remove-background.md) — 抠出人物
- [调色](./media-effects.md#fix-and-grade-the-color) — 校正或定风格
- [媒体效果](./media-effects.md) — 非破坏性视觉处理

## 相关主题

- [浏览器编辑器中的 Assets 与 Catalog](../studio/assets-and-blocks.md)
- [完成、渲染与分享](./export-and-share.md)
- [CLI 指南](../developers/cli.md)
- [项目如何工作](../concepts/index.md)

---

**原文：** [Work with media](https://hyperframes.heygen.com/guides/media)  
**源文件：** `_raw/guides__media.md`
