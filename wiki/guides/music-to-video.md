# 制作 MV 或歌词视频

> 按音轨的节拍网格剪辑素材、图片、歌词与运动。

从音乐文件起步——或从音频应主导剪辑的视频起步。不加旁白；音轨就是骨架。

<video aria-label="A complete music-driven film" src="https://static.heygen.ai/hyperframes-oss/docs/images/showcase/full-music-v2.mp4" poster="https://static.heygen.ai/hyperframes-oss/docs/images/showcase/wfv2-music.jpg" playsInline preload="metadata" />

一部完整的音乐驱动影片。其段落、视觉处理与剪切跟随音轨。

## 开始制作

在 **Make something** 中加入音轨（以及必须出现的任何照片或片段）：

```text
Turn this song and the tour photos into a 30-second video cut to the beat.
```

**已有喜欢的剪辑？** 也粘贴其链接并说 “cut it like this”：agent 会把它的节奏与转场匹配到你的音轨。仅当段落、歌词或图片顺序不能自由选择时再点名。若不用应用而用自己的 agent，消息请以 `/hyperframes` 开头。

## 音轨应驱动什么？

- **用你的照片或视频** — 按音轨的乐句、能量、节拍与结尾剪辑已批准媒体。
- **做歌词视频** — 先核对歌词，再同步并为每行围绕人声设计。见 [HyperFrames Studio 中的歌词视频制作器](https://hyperframes.studio/tools/lyric-video-maker)。
- **发明视觉** — 未提供媒体时，用排版、图形元素与运动构建视觉弧线。

完整视频也可以完全由文字、图形模板与运动构成。

## 音轨设定结构

HyperFrames 在规划视觉之前，会映射音轨的乐句、能量、起音、静默、roll、drop 与硬停。

有节奏的音轨可在真实节拍网格上支撑剪切。平静或松散的音乐应按乐句与能量流动，而不是强迫每个测得节拍都切一刀。

视觉处理在有意义的音乐节点变化。更多节拍并不自动意味着更多场景。

## 有效的提示词

已验证的起点：照片按音轨剪切，导出为正方形 MP4。

> 20-second 1080x1080 video from ./track.mp3 (pick the best 20 seconds of the track) and the 8 photos in ./shots/. Cut on the beat grid, one photo per bar, punch-in on downbeats, `whip-pan` transitions on phrase changes. End on the last photo with "SUMMER '26" in condensed caps. No TTS.

<video aria-label="Example music slideshow" src="https://static.heygen.ai/hyperframes-oss/docs/images/prompting/example-music-slideshow-v2.mp4#t=0.1" loop playsInline preload="metadata" />

_由上面的提示词制成。_

这里的每个时序决策都委托给音轨自身的分析——你描述*处理方式*（"one photo per bar"、"punch-in on downbeats"），节拍网格提供*时间点*。

### 重要时请说这些

**节拍网格。** agent 用 `hyperframes beats`、`hyperframes audio` 分析音轨的节拍、起音与段落，然后在真实音乐变化处剪切。你引导它*如何*切，而不是*何时*切："one photo per bar" 设定剪切密度，"punch-in on downbeats" 加上重音，"transitions on phrase changes" 把可见动作留给结构边界。在真正有节奏的音乐上，网格可信且剪切贴拍；在平静音乐上，网格是分析器强加的节拍器，因此 agent 按乐句与能量铺排而不是硬切——若音轨是氛围音乐，可说 "let it flow, no hard cuts"。

**音轨段落——描述，不要打时间戳。** 要求 "the best 20 seconds" 或 "the verse into the hook"，让分析器选择落在音乐锚点上的边界。硬时间戳（"use 0:32–0:52"）会切在乐句中间并与网格打架。

**素材供给。** 零素材是有效的——排版可撑起完整视频。你给它的任何照片或片段都会*在同一节拍网格上*织入（节拍剪切或 Ken Burns），因此更多素材意味着更多可切之物，而不是不同的节奏模型。指向目录（"the 8 photos in ./shots/"）并点名结束卡。

### 变体

<details>
<summary>歌词视频</summary>

> 30-second 1080x1920 lyric video from ./song.mp3 (pick the strongest 30-second section — a verse into the hook). Transcribe the vocals for word timing. Lines rise in one at a time on the beat, big condensed type on a dark grain background; the hook lands with each word punching in on its downbeat. Keyword in each line highlighted in acid green. No photos — typography only. No TTS.

词级时序来自转写音轨（或你粘贴、放在节拍网格上的歌词）。不需要提供素材——文字就是整条视频。

</details>

<details>
<summary>从情绪简报出发的动能宣传片（无音轨）</summary>

> 15-second 1080x1080 kinetic promo. No track supplied — generate one: driving synthwave, high energy. Cut hard on the beat: full-frame word cards ("FASTER", "SHARPER", "SHIP IT") slam in on downbeats, alternating black/white with inverted type, a glitch flash on each phrase change. End on the wordmark "NOVA" holding with a subtle ambient idle. No TTS.

未提供音频时，音轨由你描述的情绪生成；它产生的节拍网格仍驱动每一次剪切。

</details>

### 常见错误

**硬音轨时间戳。** MV 的要点是音轨结构设定剪切。字面时间窗口会忽略已分析的节拍网格，并把剪切落在乐句中间。

- **避免：** `use the section from 0:32 to 0:52`
- **改为：** `pick the best 20 seconds of the track`

**指望从演示文稿得到 MP4。** 演示文稿是你点击翻过的现场 deck；它不会导出为单个视频文件。

- **避免：** `a slideshow deck, then render it to MP4`
- **改为：** 要发帖的文件用 `a music video from these photos`，要现场点击翻页用 `a presentation`

**交付物与输出不匹配。** 配乐照片准备导出发帖是视频；现场点击翻页是演示文稿。仅凭 “slideshow” 一词选型会做出错误交付物。

> **提示：**
>
> 这里的音乐提示词无旁白；若需要旁白请明确要求。这些提示词共享的六段骨架见 [Prompt anatomy](../prompting/overview.md#the-shape-of-a-strong-prompt)；映射到缓动与转场的形容词见 [Vocabulary](../prompting/motion.md#words-for-how-motion-feels)。

可从更长影片提示词中拎出的、让剪切跟随真实节拍的子句：

> **Rhythm (45–52s).** The wire becomes a waveform: **resolve the BGM first, run `hyperframes beats` on it, and drive this region on the detected grid** — the waveform pulses and compact media cards (a lyric line, a photo card, a chart flash) snap onto the wire on real analyzed beats while the camera keeps traveling; each snap gets a tick SFX. At least six beat-hits. SANCTIONED SEAM #2: the beat-hits may hard-cut card content ON the beat — the sanctioned exception, because the camera itself never stops moving through them.

<video aria-label="Capstone region rhythm" src="https://static.heygen.ai/hyperframes-oss/docs/images/prompting/capstone-region-rhythm.mp4#t=0.1" loop playsInline preload="metadata" />

_剪切落在真实音轨检测到的节拍上（`npx hyperframes beats`）。_

## 审阅节奏

- 使用了音轨的正确段落。
- 必需媒体出现，歌词与人声匹配。
- 最强视觉变化落在有意义的音乐变化上。
- 重要图片与文字停留足够长以便理解。
- 结尾到达音乐落点，或形成刻意循环。

需要直接控制时序时，用[浏览器编辑器时间线](../studio/timeline.md)对照节拍标记精修剪切、停留与结尾。段落、媒体计划或整体处理必须改时再问 agent。

[完成并分享](./export-and-share.md) — 检查最终项目，通过你偏好的界面渲染，并审阅文件。

## 相关主题

- [在浏览器编辑器时间线上编辑剪切与停留](../studio/timeline.md)
- [处理旁白、音乐、音效与字幕](./voice-and-audio.md)
- [制作你的第一个视频](../quickstart.md)
- [制作其他任意视频](./general-video.md)
- [用 AI 制作产品发布视频](./product-launch-video.md)

---

**原文：** [Make a music video or lyric video](https://hyperframes.heygen.com/guides/music-to-video)  
**源文件：** `_raw/guides__music-to-video.md`
