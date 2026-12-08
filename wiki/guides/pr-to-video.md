# 把 GitHub PR 变成视频

> 粘贴 pull request 链接，得到一段短视频：改了什么、为何重要，面向用户、评审者或社交。

给它一个 pull request 链接。agent 阅读 diff、提交记录与协作者，然后解释这次变更。

<video aria-label="A pull request explained with code and before-and-after behavior" src="https://static.heygen.ai/hyperframes-oss/docs/images/showcase/full-prvideo.mp4" poster="https://static.heygen.ai/hyperframes-oss/docs/images/showcase/wfv2-pr.jpg" playsInline preload="metadata" />

_一个真实 pull request 的 32 秒讲解：代码、前后对比与声音。_

## 开始制作

把 pull request 链接粘进 **Make something**，并说明谁会观看：

```text
Explain https://github.com/owner/repo/pull/123 to product and engineering teammates.
```

agent 读取真实的 pull request，并检查是否已上线，因此提议中的变更不会被当成已发布。若团队已有喜欢的发布视频，加上其链接并要求同样风格。若不用应用而用自己的 agent，消息请以 `/hyperframes` 开头。

## 按受众挑选故事

- **用户：** 以可见变化开场，展示前后对比，点名他们必须采取的任何操作。
- **贡献者：** 架构变更、取舍、评审者需要的代码路径。
- **社交：** 一次功能揭示，带可见证据，以及仅解释它所需的代码。

说明它是 changelog、功能揭示、修复还是重构，并提及任何破坏性变更。视频解释变更；它不会把描述朗读出来。

## 有效的提示词

已验证，来自[示例](../prompting/examples.md)页——一段 30 秒功能揭示：

> Make a 30-second 1920x1080 feature-reveal video from \[PR URL]. Lead with what users get, not the diff; show the key code change with the `code-diff` block for one beat only; end on version number + repo URL. No narration, kinetic captions instead.

<video aria-label="Example PR video" src="https://static.heygen.ai/hyperframes-oss/docs/images/prompting/example-pr-video-v2.mp4#t=0.1" loop playsInline preload="metadata" />

_由上面的提示词制成。_

### 重要时请说这些

| 旋钮               | 怎么说                                                                     | 为何重要                                                                         |
| ------------------ | -------------------------------------------------------------------------- | -------------------------------------------------------------------------------- |
| **影响 vs diff**   | "lead with what users get, not the diff"                                   | 视频解释*变更*，不是朗读 diff；以影响开场先回答「我为何在乎？」再给代码          |
| **多少 hunk**      | "one `code-diff` beat only" / "at most two hunks"                          | 代码节拍总共约 2–4 个真实 hunk，每个都是小而可读的片段——整文件在视频尺度下不可读 |
| **哪个代码 block** | `code-diff` 表示增量 · `code-morph` 表示重构 · `code-typing` 表示新代码    | block 匹配故事：diff 展示增删行，morph 展示一种形态变成另一种                    |
| **角度**           | "changelog" / "feature-reveal" / "fix-explainer" / "refactor-walkthrough"  | 设定故事形状；agent 把 PR 重塑进去，而不是按 diff 顺序走文件                     |
| **受众**           | "for developers"（默认）/ "mixed technical" / "non-technical stakeholders" | 改变旁白假定的深度——非技术剪辑更偏影响、更轻代码                                 |
| **结束卡**         | "end on version number + repo URL"                                         | 代码讲解的常规收尾；说明卡上写什么，让它成为真正的 CTA，而不是事后补丁           |
| **旁白 vs 字幕**   | "calm male narration" 或 "no narration, kinetic captions instead"          | 两者都支持；仅字幕利于静音社交，旁白承载更长 walkthrough                         |
| **时长**           | 一个头条用 "\~30s"，大 PR 最多约 3 分钟                                    | agent 按变更体量定片长——巨大 PR 是故事上限，不是要填满的下限                     |

### 变体

<details>
<summary>Changelog 汇总</summary>

> Make a ~40-second 1920x1080 changelog video from \[PR URL]. Changelog angle: open with the release line, then one beat per notable change — a short label and a one-line "what it does" each. Show at most two `code-diff` hunks across the whole video. End on version + repo URL. Calm male TTS narration, no captions.

<video aria-label="Variant PR changelog" src="https://static.heygen.ai/hyperframes-oss/docs/images/prompting/variant-pr-changelog.mp4#t=0.1" loop playsInline preload="metadata" />

_用此提示词渲染，\[PR URL] = heygen-com/hyperframes#2092，未编辑。_

changelog 用广度换深度——许多小变更各占一拍，而不是深挖一次变更。保持代码节拍稀疏，节奏才快。PR 本身不带发布版本——agent 从 release tag 或 main 上的 package manifest 查找。

</details>

<details>
<summary>修复讲解</summary>

> Make a ~40-second 1920x1080 fix-explainer from \[PR URL], for developers. Fix angle: state the bug's symptom first, then the root cause, then the one-line fix on the `code-diff` block. End on version + repo URL. No narration, kinetic captions.

修复读作 症状 → 原因 → 修复。以用户看到的故障开场，而不是堆栈跟踪——diff 是高潮，不是开场。

</details>

<details>
<summary>重构 walkthrough</summary>

> Make a ~70-second 1920x1080 refactor-walkthrough from \[PR URL], for developers. Refactor angle: why the old shape hurt, then the new shape, showing the before/after with the `code-morph` block for the key file. End on version + repo URL. Calm male TTS narration.

重构改形状不改行为，所以故事是*为何*新结构更好。`code-morph` 动画一种形态变成另一种——当重点是过渡而非逐行增量时用对的 block。

</details>

### 常见错误

**要求整份 diff。** PR 视频解释变更；它不会背诵每个文件。完整 diff 在视频尺度下不可读。

- **避免：** `walk through the entire diff, file by file`
- **改为：** `feature the 2-3 key hunks, each a small legible snippet`

**以代码开场。** diff 是高潮，不是钩子——先讲变更意味着什么。

- **避免：** `start with the diff, then explain what it does`
- **改为：** `lead with what users get, then show the key hunk`

**硬定时一段带旁白的剪辑。** 口述长度决定运行时长，所以给范围。

- **避免：** `a 40-second narrated walkthrough`
- **改为：** `a ~40-second narrated walkthrough`

## 核实证据

- pull request 与目标分支正确。
- 提议中、已合并、已发布没有混淆。
- 面向用户的说法与真实行为一致。
- 代码摘录只显示相关行且保持可读。
- 测试与重构没有被当成产品功能。
- 贡献者姓名与发布细节准确。

当解释或证据必须改时问 agent；时间、代码裁剪或字幕可在编辑器里手改。

## 相关主题

- [从多种来源创建自定义视频](./general-video.md)
- [已验证的示例提示词](../prompting/examples.md)
- [安装与更新 agent skills](./skills.md)
- [安装 HyperFrames 插件](./plugins.md)

---

**原文：** [Turn a GitHub PR into a video](https://hyperframes.heygen.com/guides/pr-to-video)  
**源文件：** `_raw/guides__pr-to-video.md`
