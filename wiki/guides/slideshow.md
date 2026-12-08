# 用 AI 制作交互式演示文稿

> 构建现场演示用的 deck：每次点击揭示、可选分支、热点，以及带备注与计时器的演讲者模式。

HyperFrames 演示文稿保持「现场」：像 deck 一样点击翻过，带揭示、分支与演讲者备注，而不是播放视频。

<video aria-label="A real deck being navigated — fragments, a branch, and presenter mode" src="https://static.heygen.ai/hyperframes-oss/docs/images/showcase/slideshow-demo-v1.mp4" poster="https://static.heygen.ai/hyperframes-oss/docs/images/showcase/slideshow-demo-v1.jpg" playsInline preload="metadata" />

_运行中的 deck：要点按点击逐条出现，热点跳到分支，Back 回到离开时的确切位置，演讲者模式显示备注与计时器。_

## 开始制作

把材料与演示应支持的决策交给 agent：

```text
Turn this product strategy outline into a presentation for our leadership review: [paste outline]
```

agent 会确认受众、主要结果，以及 deck 是否需要揭示、分支或演讲者备注；你不必规划每一页。若不用应用而用自己的 agent，消息请以 `/hyperframes` 开头。

点名受众，以及演示后应改变什么。若应从头到尾无人演讲地播放，请改为做[视频](../workflows.md)：deck 目前还不能导出为单个 MP4。

## 好 deck 如何构建

- **每页一个主张**，配一个证明它的视觉。
- **揭示**，当演讲者应逐条加入想法时。
- **分支与热点** 用于可选细节，使没人打开它们时主故事仍成立。
- **演讲者备注** 帮助演讲者，而不是重复幻灯片。

要亲手改顺序、备注、揭示或分支，用浏览器编辑器中的 [Slideshow 面板](../studio/export.md#build-a-slideshow)。

## 有效的提示词

按名称要求 deck 的活动部件："reveal the bullets one at a time"、"branch to a detail slide from a hotspot"、"add speaker notes"。一条提示词做完整 pitch deck：

> Build a 5-slide pitch deck, 1920x1080. One idea per slide, each headline a complete-sentence claim (not a label), punchline first. Slide 2 reveals three pain points one at a time as fragments. Slide 3 shows bottom-up market math (accounts × ACV), not a bare "\$40B TAM". Add presenter notes to every slide, and a hotspot on slide 3 that branches to a "sizing methodology" detail slide. I'll present it with `hyperframes present`.

这做出可点击翻过的 deck，而不是视频。每次揭示是幻灯片内的停顿；热点打开详情页，Back 回到持有它的那一页。

## 演示它

```bash
npx hyperframes present <project-directory>
```

打开本地链接并按 **P**（或点击 **Present**）。观众得到干净的全屏视图；你看到当前页、备注、接下来是什么以及计时器。在 Google Meet 中，分享观众 **标签页**；在 Zoom 中，把该标签页移到独立窗口并分享窗口。

用 **Next** 步进揭示，包括最后一页上的揭示。当最后一页的最后一次揭示显示后，Next 按钮会消失。

> **警告：**
>
> 不要对 deck 运行 `hyperframes render`。它不会失败——deck 没有 master 根 composition，因此渲染只会解析**第一**页，并写出被静默截断的 MP4。你可能得到四十秒 deck 里的六秒，且没有任何东西缺失的警告。
>
> 现场 deck 用 `hyperframes present`，或用 `hyperframes snapshot` 做逐页静帧。

## 相关主题

- [在浏览器编辑器中构建并修改 slideshow](../studio/export.md#build-a-slideshow)
- [使用变量与模板](../studio/assets-and-blocks.md#use-variables)
- [改为制作视频](../workflows.md)
- [导出与 slideshow](../studio/export.md)
- [通过 AI 聊天创建](./mcp.md)
- [用 AI 制作动态图形](./motion-graphics.md)

---

**原文：** [Make an interactive presentation with AI](https://hyperframes.heygen.com/guides/slideshow)  
**源文件：** `_raw/guides__slideshow.md`
