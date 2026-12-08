# 产品更新

> 在创建、编辑与渲染项目时，对你来说重要的 HyperFrames 变化。

本页用通俗语言说明有意义的产品变化。细一点的每周摘要与成片见 [Weekly updates](./weekly-updates.md)；每个版本号的完整记录见 [完整发布归档](./changelog.md)。

## 2026 年 7 月

### 预览更可靠的媒体

Studio、已发布项目与渲染流水线现在可以为难解码的视频格式自动准备兼容的预览版本。这对 HEVC 等浏览器可能播不了、但 FFmpeg 能渲染的文件尤其有用。

这意味着：

- Studio 里黑屏视频帧更少；
- 预览与渲染对媒体的处理更一致；
- 已发布项目可以带上准备好的媒体；
- 不需要自动代理时，项目可以主动关闭。

### 更清晰的 Studio Inspector

更扁平的 Studio Inspector 已是默认编辑界面。文字、版式、样式、运动、媒体、调色与各元素专属控件更容易扫读，不必在多个互相重叠的面板间来回跳。

### 更稳的渲染与长任务

近期版本改进了软件 GPU 采集、Windows 行为、浏览器 worker 复用、失败诊断、音频处理与合成同步。

对多数用户来说，结果就是：长片或媒体很重的渲染更少卡住，也更少出现与预览不一致的帧。

### 更好的故事板与 Agent 审阅

故事板审阅的分流更清晰、历史导航更安全，人类评论与下一轮 agent 修改之间的关系更明确。

### 更安全的 Agent 动画

Lint 与校验现在能抓住更多与 seek 顺序、隐藏初始状态、冲突写入、相对值和 SVG 绘制有关的动画问题。

## 让项目保持较新版本

脚手架项目可以钉住 HyperFrames 版本以保证可复现。在会影响渲染的工作前让 agent 检查项目，或运行：

```bash
npx hyperframes@latest upgrade --project . --check
```

若生产工作流带自定义集成，升级前请先读 [发布归档](./changelog.md)。

## 相关主题

- [阅读完整发布归档](./changelog.md)
- [制作第一个视频](./quickstart.md)
- [在 Studio 中审阅并编辑项目](./studio/index.md)
- [Changelog 流程](./contributing/changelog-process.md)
- [Weekly updates](./weekly-updates.md)

---

**原文：** [Product updates](https://hyperframes.heygen.com/product-updates)  
**源文件：** `_raw/product-updates.md`
