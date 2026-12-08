# 从 Remotion 迁移到 HyperFrames

> 如何让 agent 把现有 Remotion（React）composition 源码迁成 HyperFrames HTML，以及哪些情况它会拒绝。

把现有 Remotion 项目带进 HyperFrames 后，即可在其上使用本指南其余能力：品牌、变量、剪辑与导出。

## 这会产出什么

不是新视频，而是一次**翻译**。[`/remotion-to-hyperframes`](./overview.md) skill 读取现有 Remotion（React）composition 源码，并重写为 HyperFrames HTML：相同帧、相同时序、相同视觉结果，运行在 GSAP 上，而不是 React 的帧回调模型。

这是迁移流程，不是创作流程。只有在你明确要求 port / convert / migrate / translate 一份 **Remotion** 源码时才会触发。下面两种看起来像、但不是这件事：

- 「做一段像我 Remotion 视频那样的东西」，但没有要求迁移实际源码 → 用 [`/hyperframes`](./overview.md#一次性准备) 全新构建。
- 非 Remotion 源（After Effects、Framer Motion、普通 React/CSS）→ 没有可翻译的 Remotion 源；应原生重做。

方向是单向的。没有导回 Remotion 或其他框架的能力。

## 基础提示词

> /remotion-to-hyperframes Port the composition at `src/HeroReveal.tsx` (Remotion project root: `.`) to HyperFrames. Keep the same duration, fps, and dimensions. Write `TRANSLATION_NOTES.md` for anything that doesn't translate cleanly.

点名具体文件（而不是只说「我的 Remotion 项目」）很重要——项目注册了多个 `<Composition>` 时，要说清是哪一个。

## 什么翻不过去——以及为什么这是正确行为

skill 在动手翻译前会先 lint 源码；遇到 HyperFrames 的 seek 驱动模型无法确定性表示的模式时，会**拒绝**而不是近似：

- **状态驱动动画** — `useState`、`useReducer`，或带真实依赖的 `useEffect` / `useLayoutEffect`。HyperFrames 会 seek 到任意一帧，并期望每次像素一致；会依赖自身历史的状态机无法保证这一点。skill 会建议 runtime-interop 模式，而不是默默产出「看起来对」但帧不准的翻译。
- **第三方 React UI 套件** — MUI、Chakra、Mantine、antd、shadcn、Radix、NextUI。没有可对等翻译成的 HTML/CSS/GSAP 形态。
- **`@remotion/lambda` 部署配置** — 不是阻塞项。会丢掉（部署配置，不是动画），composition 其余部分仍可翻译。

若源码撞上阻塞项，预期 agent 停下并解释 interop 建议，而不是硬推——这是正确行为，不是失败。不要要求它「绕过阻塞随便近似」；这个 skill 的目的是经过校验、可度量的翻译，不是尽力猜。

## 校验不是可选项

每次翻译都会用 SSIM（结构相似度）对照 Remotion 原片渲染帧打分，而不是靠眼看。迁移非平凡内容时，请明确要求检查：

> After translating, render both the Remotion original and the HyperFrames version and report the SSIM diff.

预览里「看起来对」的翻译，仍可能明显低于已校验基线——这正是该 skill 要抓住的差距。

## 真正要紧的旋钮

| 旋钮             | 怎么说                                                                     | 为什么重要                                                        |
| ---------------- | -------------------------------------------------------------------------- | ----------------------------------------------------------------- |
| **精确源文件**   | "the composition at `src/HeroReveal.tsx`"                                  | Remotion 项目可注册多个 `<Composition>`——点名你要的那个           |
| **保留精确时序** | "keep the same duration, fps, and dimensions"                              | 这是默认行为；仍应写明，避免 agent 取整或改尺寸                   |
| **缺口文档**     | "write `TRANSLATION_NOTES.md` for anything that doesn't translate cleanly" | 近似字体、丢弃的音量 ramp、替换的呈现方式会被记录，而不是默默吞掉 |
| **校验**         | "report the SSIM diff against the original"                                | 让保真度检查成为交付的一部分，而不是事后可选项                    |

## 常见失败模式

**把 Remotion 当灵感去全新构建。** 若没有可翻译的实际 Remotion 源，这就不是该 skill——而是普通构建。

- **避免：** `/remotion-to-hyperframes make something like my Remotion intro`
- **改用：** `make an intro like this: [description]` — 没有 Remotion 源，就没有迁移

**要求它越过 lint 阻塞硬推。** 由 `useState` 驱动的 composition 不是「随便翻、尽力就好」的情况——那是另一类问题（runtime interop）；强行翻译会得到看起来像、但帧不准的结果。

- **避免：** `just convert it, don't worry about the state stuff`
- **改用：** 让 agent 推荐 interop 模式，再决定是否适合你的场景

**非平凡迁移跳过校验。** 只靠视觉检查会漏掉时序/缓动漂移，这些只有逐帧 SSIM 才会暴露。

- **避免：** （不要求校验——靠「看起来对」就接受）
- **改用：** `render both and report the SSIM diff`

## 相关主题

- [HyperFrames FAQ](../faq.md)
- [HyperFrames vs Remotion](../guides/hyperframes-vs-remotion.md)
- [安装 HyperFrames 插件](../guides/plugins.md)

---

**原文：** [Move from Remotion to HyperFrames](https://hyperframes.heygen.com/prompting/remotion-migration)  
**源文件：** `_raw/prompting__remotion-migration.md`
