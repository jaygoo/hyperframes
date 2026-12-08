# 文字、字幕与代码上屏

> 把字幕语气映射到具名字幕组件，并为 composition 视频写出逐词强调的提示词。

当你说「embedded captions, keywords highlighted in the accent color」时，会得到合理默认。本页是这句话背后的目录：可按语气锁定的具名组件，让高亮色与动画成为刻意选择，而不是默认值。

## 字幕样式做什么、何时触发

字幕组件是即插即用的片段，渲染带动画的屏幕文字——每个组件一种视觉身份，按词或按行动画。当你在正在搭建的 composition 中要求 captions、subtitles、kinetic text、歌词式词语或逐词标题时，提示词会触发这一层。描述字幕的*能量*，agent 会匹配字体、字号与动画；点名组件则可锁定外观。

> **说明**
>
> 这些组件用于 **composed videos**——你写进 HyperFrames composition 的字幕。若要给已有的 **talking-head MP4** 加字幕，见 [字幕与 talking heads](../guides/captions-and-recuts.md#prompts-that-work)：字幕要落在说话人*身后*，需要主体抠像叠在字幕之上，下面的 composition 片段本身不做这件事。完全不想写代码？见 [在 HyperFrames Studio 添加动画字幕](https://hyperframes.studio/tools/animated-captions)。

## 语气 → 字幕组件

| 语气                                  | 组件                                                                                                                                                                                                                                                                                                                                                                                           |
| ------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Hype / high-energy social**         | [`caption-kinetic-slam`](https://hyperframes.heygen.com/catalog/components/caption-kinetic-slam), [`caption-highlight`](https://hyperframes.heygen.com/catalog/components/caption-highlight), [`caption-particle-burst`](https://hyperframes.heygen.com/catalog/components/caption-particle-burst), [`caption-emoji-pop`](https://hyperframes.heygen.com/catalog/components/caption-emoji-pop) |
| **Clean / corporate**                 | [`caption-clip-wipe`](https://hyperframes.heygen.com/catalog/components/caption-clip-wipe), [`caption-weight-shift`](https://hyperframes.heygen.com/catalog/components/caption-weight-shift)                                                                                                                                                                                                   |
| **Elegant / editorial**               | [`caption-editorial-emphasis`](https://hyperframes.heygen.com/catalog/components/caption-editorial-emphasis), [`caption-gradient-fill`](https://hyperframes.heygen.com/catalog/components/caption-gradient-fill), [`caption-weight-shift`](https://hyperframes.heygen.com/catalog/components/caption-weight-shift)                                                                             |
| **Neon / nightlife / music**          | [`caption-neon-glow`](https://hyperframes.heygen.com/catalog/components/caption-neon-glow), [`caption-neon-accent`](https://hyperframes.heygen.com/catalog/components/caption-neon-accent)                                                                                                                                                                                                     |
| **Tech / cyber / glitch**             | [`caption-glitch-rgb`](https://hyperframes.heygen.com/catalog/components/caption-glitch-rgb), [`caption-matrix-decode`](https://hyperframes.heygen.com/catalog/components/caption-matrix-decode)                                                                                                                                                                                               |
| **Karaoke / lyric / follow-along**    | [`caption-pill-karaoke`](https://hyperframes.heygen.com/catalog/components/caption-pill-karaoke), [`caption-highlight`](https://hyperframes.heygen.com/catalog/components/caption-highlight)                                                                                                                                                                                                   |
| **Textured / cinematic display type** | [`caption-texture`](https://hyperframes.heygen.com/catalog/components/caption-texture), [`texture-mask-text`](https://hyperframes.heygen.com/catalog/components/texture-mask-text)                                                                                                                                                                                                             |
| **Depth / 3D layering**               | [`caption-parallax-layers`](https://hyperframes.heygen.com/catalog/components/caption-parallax-layers)                                                                                                                                                                                                                                                                                         |

## 文字效果组件

三个 [Text Effects](https://hyperframes.heygen.com/catalog/components/morph-text.md) 组件各做一件聚焦的事，而不是整条字幕轨：

| 组件                                                                                                     | 适用场景                                                               |
| -------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------- |
| [`caption-blend-difference`](https://hyperframes.heygen.com/catalog/components/caption-blend-difference) | 文字压在忙碌或变化的画面上仍须可读——相对背后像素自动反相。             |
| [`morph-text`](https://hyperframes.heygen.com/catalog/components/morph-text)                             | 希望同一位置用黏稠 morph 在短词列表间切换（"fast / simple / yours"）。 |
| [`texture-mask-text`](https://hyperframes.heygen.com/catalog/components/texture-mask-text)               | 大号展示词填充实体纹理（brick、rock、wood、metal、lava）。             |

## 示例提示词

> 30-second vertical explainer. Add [`caption-highlight`](https://hyperframes.heygen.com/catalog/components/caption-highlight) captions, TikTok-style — the visible line stays up, one word highlighted at a time.

<video aria-label="Validate captions catalog" src="https://static.heygen.ai/hyperframes-oss/docs/images/prompting/validate-captions-catalog.mp4#t=0.1" loop playsInline preload="metadata" />

_由上方提示词渲染，未经剪辑。_

> **说明**
>
> 字幕组件以 demo 形式交付——固定词表、横屏尺寸、约 8 秒时间轴。agent 会按你的旁白重写词语与时序，并按你的画幅重调尺寸；这是预期行为，不是变通。若要一次一个全屏词（没有常驻可见行），那是 [`caption-kinetic-slam`](https://hyperframes.heygen.com/catalog/components/caption-kinetic-slam)，不是 `caption-highlight`。

> Hype captions with [`caption-kinetic-slam`](https://hyperframes.heygen.com/catalog/components/caption-kinetic-slam): one full-screen word per beat, alternating slam-in direction.

<video aria-label="Caption kinetic slam" src="https://static.heygen.ai/hyperframes-oss/docs/images/prompting/caption-kinetic-slam.mp4#t=0.1" loop playsInline preload="metadata" />

_由上方提示词渲染（另写了 24 词台词），未经剪辑。_

> Neon music-video captions using [`caption-neon-glow`](https://hyperframes.heygen.com/catalog/components/caption-neon-glow). Make brand names larger with an accent color and highlight the numbers differently.

<video aria-label="Caption neon glow" src="https://static.heygen.ai/hyperframes-oss/docs/images/prompting/caption-neon-glow.mp4#t=0.1" loop playsInline preload="metadata" />

_由上方提示词渲染，未经剪辑——品牌约 1.4× 品红，数字琥珀色，有别于默认青色。_

> Fill the hero word "STONE" with [`texture-mask-text`](https://hyperframes.heygen.com/catalog/components/texture-mask-text) using the rock texture.

## 旋钮

- **语气**决定字体、字号与动画——从 Hype（粗重、72–96px、scale-pop）到 Storytelling（serif、44–56px、慢淡入）。见 [运动词汇](./motion.md#words-for-how-motion-feels) 中的 caption-tone 表。
- **逐词强调。**「Make brand names larger with accent color」「highlight numbers differently」「add bounce to emotional keywords」都有效——多个组件会响应：[`caption-editorial-emphasis`](https://hyperframes.heygen.com/catalog/components/caption-editorial-emphasis) 在强调词上制造戏剧性大小对比，[`caption-particle-burst`](https://hyperframes.heygen.com/catalog/components/caption-particle-burst) 在关键词上触发，霓虹组件则携带关键词强调色。
- **纹理变量。** [`caption-texture`](https://hyperframes.heygen.com/catalog/components/caption-texture) 自带 lava、marble、metal、wood、concrete、rock——点名你要的那个。
- **词表。** [`morph-text`](https://hyperframes.heygen.com/catalog/components/morph-text) 循环可编辑列表；按顺序列出词语。
- **画幅。** 全屏单词语气（[`caption-kinetic-slam`](https://hyperframes.heygen.com/catalog/components/caption-kinetic-slam)）与 TikTok 式高亮（[`caption-highlight`](https://hyperframes.heygen.com/catalog/components/caption-highlight)）为竖屏 / 社交构图而建——说 "vertical" 或 "9:16"，字号与安全区才会对齐。

## 失败模式

**不要给每个词都叠沉重效果。** 字幕组件本身已按词动画；再叠一层强调会互相抢戏、难以辨认。只强调关键词。

- **避免：** `make every word explode with particles`
- **改为：** `caption-particle-burst, firing only on the keywords`

**不要在同一段混用多种字幕风格。** 一部 composition（或一节）一种身份才像设计；两种风格抢戏则像失误。

- **避免：** `use caption-neon-glow and caption-matrix-decode together`
- **改为：** 只选一种；仅在明确的段落分界切换风格

**不要把这些直接用在 talking-head 素材上。** 它们是 composition 片段，不是抠像/遮挡管线——丢到未处理的 MP4 上，字幕会挡在说话人前面，而不会到身后。（下方 capstone 片段里 `caption-kinetic-slam` 出现在主体*身后*，并不矛盾：那条 composition 先对素材抠像，抠出层与文字分轨，文字才能从下方穿过。限制针对「仅用片段本身」，不是针对整套技法。）

- **避免：** `add caption-highlight to my interview.mp4`
- **改为：** `caption interview.mp4 with the words set behind the speaker`（见 [字幕与 talking heads](../guides/captions-and-recuts.md#prompts-that-work)）

**不要把 hype 风格配到冷静内容上。** 企业讲解片上的高能字幕会打架；让语气表来选身份。

- **避免：** `glitchy RGB captions`（用在 wellness 品牌片上）
- **改为：** `clean captions with caption-clip-wipe`

**不要发明字幕名称。** 只有 [Captions](https://hyperframes.heygen.com/catalog/components/caption-highlight.md) 与 [Text Effects](https://hyperframes.heygen.com/catalog/components/morph-text.md) 组里的组件存在。

- **避免：** `add typewriter-bounce captions`
- **改为：** 描述语气（"tutorial, monospace, typewriter"）或点名真实组件

**在真实片子里。** 下面这段取自[更长的 HyperFrames 片子](./capstone.md#the-prompt-word-for-word)，产出了下方镜头。你可以借用措辞：

> THEN they speak, and the main **keywords of their own line — derived from the clip's transcription — land word-synced as huge display text BEHIND the cutout**, each keyword slamming in on its spoken moment with the subject's silhouette occluding it (the two-layer text-behind-subject plate); style the keyword type by adapting a bold **catalog caption component** (`caption-kinetic-slam` or similar) at display scale.

<video aria-label="Capstone region material" src="https://static.heygen.ai/hyperframes-oss/docs/images/prompting/capstone-region-material.mp4#t=0.1" loop playsInline preload="metadata" />

_该条款渲染结果：成片中剪出的镜头。_

## 屏幕上的代码

[PR 视频](../guides/pr-to-video.md) 可以点名 `code-diff` 做单个节拍。该目录其余部分覆盖打字、diff、高亮、滚动，以及按名称选择终端或编辑器主题，适合 walkthrough 需要放慢、让代码本身撑住画面的时刻。

代码是框架替你做重活的题材。[Code Animations](https://hyperframes.heygen.com/catalog/blocks/code-typing.md) 区块确定性地处理语法高亮、光标跟踪、diff 着色与运镜——你描述*讲解路径*，点名区块，粘贴片段。本页是把这件事说清楚的词汇；若要把真实 PR 做成改动视频，见 [Code and PRs](../guides/pr-to-video.md#prompts-that-work)。

这里的一切都遵循[一次性提示词骨架](./overview.md#the-shape-of-a-strong-prompt)：路由、规格、节拍、文案、技法、否定。"technique" 槽位点名区块，"copy" 槽位放你的代码——必须原样引用，未加引号的代码会被改写到无法编译。

#### 按观众该学到什么来选运动

每个 Code Animations 区块回答不同的「观众该注意到什么」。把意图映射到区块：

| 你想展示…                        | 点名此区块                                                                                       | 时长 |
| -------------------------------- | ------------------------------------------------------------------------------------------------ | ---- |
| 代码逐字符写出                   | [`code-typing`](https://hyperframes.heygen.com/catalog/blocks/code-typing)                       | 5s   |
| 一次编辑 — before → after，红/绿 | [`code-diff`](https://hyperframes.heygen.com/catalog/blocks/code-diff)                           | 6s   |
| 某一行是*那一行*，其余变暗       | [`code-highlight`](https://hyperframes.heygen.com/catalog/blocks/code-highlight)                 | 5s   |
| 在长文件里走到深处某处           | [`code-scroll`](https://hyperframes.heygen.com/catalog/blocks/code-scroll)                       | 6s   |
| 一段片段变形为另一段             | [`code-morph`](https://hyperframes.heygen.com/catalog/blocks/code-morph)                         | 7s   |
| 代码在旋转的 3D 板上（片头感）   | [`code-3d-extrude`](https://hyperframes.heygen.com/catalog/blocks/code-3d-extrude)               | 8s   |
| 代码从 shader dissolve 中显现    | [`code-shader-dissolve`](https://hyperframes.heygen.com/catalog/blocks/code-shader-dissolve)     | 7s   |
| 代码从粒子群组装出来             | [`code-particle-assemble`](https://hyperframes.heygen.com/catalog/blocks/code-particle-assemble) | 8s   |

前四个是代码 _walkthrough_ 的主力——保持可读、方向清晰。其后的区块用运动换可读性：适合开场或英雄时刻，但不要让它们单独承担讲解。

> **提示**
>
> `code-morph` 把 Shiki Magic Move 重驱为暂停的 GSAP 时间轴，`code-diff` 收起删除行、展开新增行。两者表达「发生了一次编辑」远比用 `code-typing` 重打整段更清楚——当故事是*改动*而非*从零编写*时用它们。

#### 提示打字显现

`code-typing` 逐字符显现代码，光标跟踪前沿——非 CSS 动画，因此 seek 干净。给出确切代码与节奏；agent 会按你的片段重烘语法 token。

> 6-second 1920x1080 video. A dark editor types this snippet, character by character, caret tracking the frontier, then holds on the blinking cursor for the final second:
>
> ```
> export async function render(comp: Composition) {
>   await comp.seek(0);
>   return comp.capture();
> }
> ```
>
> Use the `code-typing` registry block. No narration, no image or media files.

<video aria-label="Validate code typing" src="https://static.heygen.ai/hyperframes-oss/docs/images/prompting/validate-code-typing.mp4#t=0.1" loop playsInline preload="metadata" />

_由上方提示词渲染，未经剪辑。_

**把代码当作字面代码块引用。** 用散文描述代码会被改写。

- **避免：** `type out a function that seeks to zero and captures`
- **改为：** 在围栏代码块中粘贴真实片段——会原样渲染

**给光标一个停留处。** Composition 会保持最终状态；若不要求 hold，末帧就是冻住的完整片段——即[死运动信号](./motion.md)。

- **避免：** `types the code and ends`
- **改为：** `types the code, then holds on the blinking cursor for the final second`

#### 提示 diff 或高亮

要展示「改了什么」，把 before/after 交给 `code-diff` 给 delta 着色。要说「看*这一行*」，给 `code-highlight` 完整上下文并点名目标行。

> 6-second 1920x1080 video. Show this edit to `api.ts` as a colored diff — the removed line collapses in red, the added line expands in green:
> removed: `const res = await fetch(url)`
> added: `const res = await fetch(url, { signal })`
> Use the `code-diff` registry block. No audio.

<video aria-label="Validate code diff" src="https://static.heygen.ai/hyperframes-oss/docs/images/prompting/validate-code-diff.mp4#t=0.1" loop playsInline preload="metadata" />

_由上方提示词渲染，未经剪辑。_

> 5-second 1920x1080 video. Show a 12-line config file; a highlight band sweeps to line 7 (`timeout: 30_000`) while the surrounding lines dim. Hold with line 7 lit and the cursor blinking. Use the `code-highlight` registry block. No audio.

<video aria-label="Validate code highlight" src="https://static.heygen.ai/hyperframes-oss/docs/images/prompting/validate-code-highlight.mp4#t=0.1" loop playsInline preload="metadata" />

_由上方提示词渲染，未经剪辑——agent 会补合理的周围配置行；若精确文件重要，请粘贴全部 12 行。_

**明确点名目标行。** 区块会压暗周围上下文——告诉它是哪一行。

- **避免：** `highlight the important line`
- **改为：** `highlight line 7 (timeout: 30_000)`

#### 提示滚动穿行

`code-scroll` 把镜头沿长文件下移，把目标行带到中心并打亮——适合走真实模块，而非玩具片段。

> 6-second 1920x1080 video. Scroll a ~60-line source file so line 44 (`return dedupeFrames(frames)`) arrives at center and gets spotlighted; ease the scroll and let it settle without snapping. Use the `code-scroll` registry block. No audio.

<video aria-label="Code scroll" src="https://static.heygen.ai/hyperframes-oss/docs/images/prompting/code-scroll.mp4#t=0.1" loop playsInline preload="metadata" />

_由上方提示词渲染，未经剪辑。_

**要求滚动缓入并落稳，不要硬停。** 线性滚到突然停住读起来很机械。

- **避免：** `scroll straight to the line`
- **改为：** `ease the scroll and let it settle` — 配合[运动语法](./motion.md)

#### 按名称选主题

| Profile | Block | Profile | Block |
| ------- | ----- | ------- | ----- |

**VS Code workbench 主题** — 完整编辑器外壳（activity bar、sidebar、tabs、terminal、status bar）。说 "monokai" 或 "visual studio dark"：

| Say this | Block | Say this | Block |
| -------- | ----- | -------- | ----- |

<video aria-label="Terminal ocean" src="https://static.heygen.ai/hyperframes-oss/docs/images/prompting/terminal-ocean.mp4#t=0.1" loop playsInline preload="metadata" />

_由上方提示词渲染，未经剪辑。_

**让主题匹配你声称展示的表面。** 在 VS Code 外壳里敲终端命令不对；在 Terminal.app 里展示源文件也不对。

- **避免：** `monokai theme typing a shell command`
- **改为：** `apple terminal homebrew profile typing a shell command`

> **提示**
>
> 模糊说法会落到最接近的具名区块。"Dark theme" 规格不足——agent 会从十余种深色变体里挑一个，未必是你想的。说出主题名。这是[规格旋钮](./overview.md#how-much-to-specify)用在代码上：默认可能跑偏时，点名区块。

#### 与 pull request 搭配

当动画代码来自真实 PR 时，不要手写节拍——[把 agent 指向 PR](../guides/pr-to-video.md#prompts-that-work)，它会读 diff，并围绕真实改动块编排 `code-diff`、`code-highlight` 与 `code-scroll`。说明概念时直接用本页区块；叙述具体变更集时交出 PR。

#### 接下来去哪

- [一次性提示词解剖](./overview.md#the-shape-of-a-strong-prompt) — 上方每条提示词共用的骨架。
- [可复制示例](./examples.md) — 可改写的完整提示词。
- [Code and PRs](../guides/pr-to-video.md#prompts-that-work) — 把 GitHub PR 做成改动视频。
- [要流畅运动与转场](./motion.md) — 代码区块仍需要你补上的 hold-and-settle 规则。

**在真实片子里。** 下面这段取自[更长的 HyperFrames 片子](./capstone.md#the-prompt-word-for-word)，产出了下方镜头：

> **Type (0–7s).** Black-on-charcoal close-up: a cursor types real HyperFrames markup character by character — `<div class="clip" data-start="0" data-duration="4">` and a `gsap.timeline({ paused: true })` line. As the typed line completes, the text's baseline extends and becomes **the wire** — the underline literally grows into the timeline and the camera begins its dolly along it. The typed div folds into a compact clip chip (persistent element 3) that drops onto the wire. Kinetic display type states "WRITE HTML." as the travel begins.

<video aria-label="Capstone region type" src="https://static.heygen.ai/hyperframes-oss/docs/images/prompting/capstone-region-type.mp4#t=0.1" loop playsInline preload="metadata" />

_该条款渲染结果：成片中剪出的镜头。_

## 叠加层与 lower thirds

在 [talking-head 素材](../guides/captions-and-recuts.md) 上，lower-thirds 与卡片叠加通常按该转录稿定制。这里是反向情况：现成的 lower-third 与社交叠加区块，可丢进你从零搭建的 composition，无需已有素材。同一套词汇，对准场景而非单镜头。

### 叠加层做什么、何时触发

叠加层是盖在素材或场景上的定时区块——点名说话人的 lower third、广播 ticker，或仿社交卡片。因为每个都是定时片段，当你要求在某时刻*添加*某物时会触发：「add a lower third at 0:03 with the name and title」「show an animated tweet during the intro」「put a Spotify now-playing card in the corner」。给出时间戳、文案与语气；agent 会把区块放在素材上方的轨道。

两组：

- **[Lower thirds](https://hyperframes.heygen.com/catalog/blocks/lt-clean-bar.md)** — 说话人、访谈、播客与新闻的姓名/头衔标识。
- **[Social overlays](https://hyperframes.heygen.com/catalog/blocks/x-post.md)** — 平台 UI 的动画复刻（帖子、卡片、通知、关注提示）。

### 品牌语气 → lower third

Lower thirds 分为 **cards**（文字背后有填充形）与 **cardless**（文字加线或扫过，设计成叠在实拍上而不装框）。

| 语气                                            | 区块                                                                                                                                                                                                                                                                                                                                         |
| ----------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Minimal / clean / corporate**                 | [`lt-clean-bar`](https://hyperframes.heygen.com/catalog/blocks/lt-clean-bar), [`lt-soft-pill`](https://hyperframes.heygen.com/catalog/blocks/lt-soft-pill)                                                                                                                                                                                   |
| **High-energy / podcast / bold**                | [`lt-bold-block`](https://hyperframes.heygen.com/catalog/blocks/lt-bold-block), [`lt-color-block`](https://hyperframes.heygen.com/catalog/blocks/lt-color-block)                                                                                                                                                                             |
| **Cardless over footage**（访谈、talking head） | [`lt-accent-underline`](https://hyperframes.heygen.com/catalog/blocks/lt-accent-underline), [`lt-kicker-name`](https://hyperframes.heygen.com/catalog/blocks/lt-kicker-name), [`lt-mask-reveal`](https://hyperframes.heygen.com/catalog/blocks/lt-mask-reveal), [`lt-side-rule`](https://hyperframes.heygen.com/catalog/blocks/lt-side-rule) |
| **Card over bright footage**                    | [`lt-dark-card`](https://hyperframes.heygen.com/catalog/blocks/lt-dark-card)                                                                                                                                                                                                                                                                 |
| **Broadcast / news**                            | [`lower-third-bild`](https://hyperframes.heygen.com/catalog/blocks/lower-third-bild), [`news-ticker`](https://hyperframes.heygen.com/catalog/blocks/news-ticker)                                                                                                                                                                             |
| **Two-part wipe (name + role)**                 | [`lt-stack-bars`](https://hyperframes.heygen.com/catalog/blocks/lt-stack-bars)                                                                                                                                                                                                                                                               |

> **提示**
>
> 叠在实拍上时优先 **cardless** lower third——用文字阴影保证可读，又没有与镜头打架的框。背景太花、无框字难读时再用 **card**（明亮场景用 [`lt-dark-card`](https://hyperframes.heygen.com/catalog/blocks/lt-dark-card) 炭灰）。

### 用途 → 社交叠加

每个社交叠加都是自包含的动画卡片，带可编辑占位内容。

| 你想要                                | 区块                                                                                     |
| ------------------------------------- | ---------------------------------------------------------------------------------------- |
| 带互动数据的动画 tweet / X 帖         | [`x-post`](https://hyperframes.heygen.com/catalog/blocks/x-post)                         |
| 带 upvote 与评论的 Reddit 帖卡        | [`reddit-post`](https://hyperframes.heygen.com/catalog/blocks/reddit-post)               |
| 带封面与进度的 Spotify now-playing 卡 | [`spotify-card`](https://hyperframes.heygen.com/catalog/blocks/spotify-card)             |
| macOS 通知横幅                        | [`macos-notification`](https://hyperframes.heygen.com/catalog/blocks/macos-notification) |
| Instagram 关注提示                    | [`instagram-follow`](https://hyperframes.heygen.com/catalog/blocks/instagram-follow)     |
| TikTok 关注提示                       | [`tiktok-follow`](https://hyperframes.heygen.com/catalog/blocks/tiktok-follow)           |
| YouTube 订阅 lower third              | [`yt-lower-third`](https://hyperframes.heygen.com/catalog/blocks/yt-lower-third)         |

### 示例提示词

引用确切文案——未加引号的姓名与头衔会被改写（见[解剖](./overview.md#the-shape-of-a-strong-prompt)）。

> Add a lower third at 0:03 for 5 seconds, on a track above the footage, with [`lt-clean-bar`](https://hyperframes.heygen.com/catalog/blocks/lt-clean-bar). Name: "Dana Ríos". Title: "Head of Design".

<video aria-label="Validate lower third" src="https://static.heygen.ai/hyperframes-oss/docs/images/prompting/validate-lower-third.mp4#t=0.1" loop playsInline preload="metadata" />

_由上方提示词叠在占位素材上渲染，未经剪辑。_

> **说明**
>
> 给 lower third 至少留出区块自身时间轴长度（多数约 5 秒，含设计好的出场）——窗口更短会在 settle-out 播完前硬切。

> Podcast clip. Bring in [`lt-bold-block`](https://hyperframes.heygen.com/catalog/blocks/lt-bold-block) when the guest starts talking, holding 5 seconds — name "MARCUS LEE", tag "GUEST" — brand accent #FF5A1F.

> During the intro, show an [`x-post`](https://hyperframes.heygen.com/catalog/blocks/x-post) card with the quote "we shipped it in a weekend" and 12.4K likes, then slide it out before the demo.

<video aria-label="Overlay xpost" src="https://static.heygen.ai/hyperframes-oss/docs/images/prompting/overlay-xpost.mp4#t=0.1" loop playsInline preload="metadata" />

_由上方提示词叠在占位场景上渲染，未经剪辑——卡片内置点赞从 12.4K → 12.5K。_

> Transparent overlay only — a [`spotify-card`](https://hyperframes.heygen.com/catalog/blocks/spotify-card) now-playing widget animating in, bottom-left. Export as transparent WebM so I can drop it over footage in my editor.

<video aria-label="Overlay spotify preview" src="https://static.heygen.ai/hyperframes-oss/docs/images/prompting/overlay-spotify-preview.mp4#t=0.1" loop playsInline preload="metadata" />

_透明 WebM 在棋盘格上的 MP4 预览——交付文件带真实 VP9 alpha（经 ALPHA_MODE + alphaextract 校验）。_

### 旋钮

- **时序。** "at 0:03"、"for 4 seconds"、"slide it out before the demo" 设定区块起止——叠加层是定时片段，两者都需要。
- **文案。** 为每个可编辑字段加引号：姓名、头衔、handle、标题、指标、ticker 文字。区块自带占位内容供你替换。
- **轨道位置。** 叠加层放在素材*上方*轨道才能盖住画面；叠到已有片段上时说 "over the footage"。
- **品牌强调色。** 给 hex 或品牌色——多数 lower third 有强调条、页签或色块会吃到它。
- **Card vs cardless。** 重要时写明，或让语气表决定。
- **透明输出。** 要在外部 NLE 使用时，单独把叠加层渲成透明 WebM——见 [渲染与输出](../guides/rendering.md#ask-the-agent-for-the-right-output)。

### 常见错误

**不要让文案不加引号。** 未加引号的姓名与头衔会被改写；加引号则原样渲染。

- **避免：** `add a lower third with the speaker's name and role`
- **改为：** `lt-clean-bar — name: "Dana Ríos", title: "Head of Design"`

**不要省略时间戳。** 叠加层是定时片段；没有起点（最好还有时长），agent 只能猜何时出现、停多久。

- **避免：** `put a lower third somewhere in the intro`
- **改为：** `lower third at 0:03, holding 4 seconds`

**不要让叠加层渲到素材后面。** 必须放在片段上方轨道，否则会被视频盖住。

- **避免：** `add the tweet card to the video`（图层含糊）
- **改为：** `x-post card on a track above the footage, top-right`

**不要过度指定真实账号数据。** 这些是带可编辑占位的风格化复刻——提供要显示的文案，而不是让它去抓活链。

- **避免：** `pull my actual Spotify page`
- **改为：** `spotify-card: track "Midnight City", artist "M83"`

**不要发明叠加层名称。** 只有 [Social Overlays](https://hyperframes.heygen.com/catalog/blocks/x-post.md) 与 [Lower Thirds](https://hyperframes.heygen.com/catalog/blocks/lt-clean-bar.md) 组里的区块存在。

- **避免：** `add a linkedin-post overlay`
- **改为：** 选真实区块，或描述卡片让 agent 在自由 composition 里定制

**在真实片子里。** 下面这段取自[更长的 HyperFrames 片子](./capstone.md#the-prompt-word-for-word)：

> […] as the camera arrives and BEFORE the person speaks, the framework mattes the footage — **the background peels away via background removal**, sliding off along the travel direction and leaving the cutout standing alone on the brand ground. […] A designed lower-third chip renders behind the subject.

<video aria-label="Capstone region material" src="https://static.heygen.ai/hyperframes-oss/docs/images/prompting/capstone-region-material.mp4#t=0.1" loop playsInline preload="metadata" />

_该条款渲染结果：成片中剪出的镜头。_

## 相关主题

- [一部完整片子，逐条提示词](./capstone.md)
- [怎样要一支好视频](./overview.md)
- [CLI](../packages/cli.md)

---

**原文：** [Text, captions and code on screen](https://hyperframes.heygen.com/prompting/captions-catalog)  
**源文件：** `_raw/prompting__captions-catalog.md`
