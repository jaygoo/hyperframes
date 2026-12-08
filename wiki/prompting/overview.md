# 怎样要一支好视频

> 如何向 AI agent 要一支 HyperFrames 视频：一句话就够，再讲强提示词的组成部分、该指定多少，以及如何迭代。

一句话就够：agent 会替你选外观、节奏与结构。只对必须完全按你想象出来的部分说更多。本页说明怎么说；各主题页给出运动、声音、文字、色彩与品牌的用词。

| 页面                                                | 帮你要什么                                              |
| --------------------------------------------------- | ------------------------------------------------------- |
| **[运动与转场](./motion.md)**                       | 修正你不喜欢的运动；镜头、重叠、景深、节奏；场景间转场  |
| **[旁白、音乐与声音](./media-and-audio.md)**        | 旁白、音乐、音效、给定素材，以及听得见的混音            |
| **[文字、字幕与代码](./captions-catalog.md)**       | 字幕样式、文字效果、屏幕上的代码、叠加层与 lower thirds |
| **[色彩、效果、3D 与生成艺术](./color-grading.md)** | 调色、精确观感、生成图、VFX 与 3D                       |
| **[品牌、模板与分镜](./design-systems.md)**         | 以品牌为真相源、模板与变量、多场景计划                  |

## 一次性准备

在 [HyperFrames Studio 应用](https://hyperframes.studio/studio) 里无需设置。用你自己的 agent 时，skills 装一次即可：[一次粘贴](../quickstart.md#用你自己的-agent)。然后每次请求先调用 skill：Claude Code 与 Cursor 用 `/hyperframes`，Codex 用 `$hyperframes`，或按你的 agent 调用 skill 的方式。

## 描述它，或递给它材料

**描述视频**——当想法还在脑子里：时长、形态、情绪，以及关键元素。

> Create a 10-second product intro with a title over a dark background and quiet music.

**递给它材料**——当你已有素材：URL、文档、表格、逐字稿。Agent 会读它并写真实内容，比编造文案更丰富。

> Turn this CSV into an animated bar chart race.

完整示例：用线上站点做的 45 秒发布片：

> Make a 45-second 1920x1080 launch video for [https://linear.app](https://linear.app). Energetic but minimal, use the site's own palette and screenshots. Structure: hook stating the problem, 3 feature beats with UI captures and one-line captions, end card with logo + "Try it free". Female TTS voice, confident tone, subtle electronic BGM under -18dB.

<video aria-label="Example product launch" src="https://static.heygen.ai/hyperframes-oss/docs/images/prompting/example-product-launch-v2.mp4#t=0.1" loop playsInline preload="metadata" />

_由上面的提示词做成。_

另一端，一份稠密视觉规格一次性重建了广播风格地球（[做法](./recreating-references.md)）：

<video aria-label="Recreate globe oneshot" src="https://static.heygen.ai/hyperframes-oss/docs/images/prompting/recreate-globe-oneshot-v2.mp4#t=0.1" loop playsInline preload="metadata" />

_从蒸馏规格一次性渲染，无迭代。_

## 构建之前

Agent 只问它无法很好自行决定的事，然后构建。想先批准计划？要求分镜（Studio 应用里打开 **Start with a storyboard**）：先以静帧看到视频，再有任何运动。赶时间就说 **Just build it, don't ask me anything.**

## 强提示词的形态

骨架每一部分都去掉 agent 首次最容易做错的决策：

```text
[route]      /hyperframes
[spec]       8-second 1920x1080 video.
[beats]      Beat 1 (0-4s): ...  Beat 2 (4-5s): ...  Beat 3 (5-8s): ...
[copy]       the exact on-screen text, quoted
[technique]  Adapt the `code-typing` and `vfx-shatter` registry blocks.
[negatives]  No narration, no image or media files.
```

- **Route** 用斜杠命令，仅当你用自己的 agent：`/hyperframes` 加载框架规则（幻灯片用 `/slideshow`）。Studio 应用会替你做。
- **Spec** 先写时长与分辨率。默认是 1920x1080、30fps。
- **Beats** 带时间戳。写上节奏指令（「然后停在闪烁光标上」）——agent 除非被告知，否则会跳过喘息空间。
- **Copy** 加引号逐字写，用 `/` 换行。不加引号会被改写。
- **Technique**：按 [catalog](https://hyperframes.heygen.com/catalog/blocks/data-chart) 中的原名点名 registry blocks——它们是可改编的起点，不是即插即用（blocks 自带演示内容，agent 会按你的 beat 改写，因此点名一个就钉住了*技法*）。默认选择可能失败处就钉技法（见 [该指定多少](#该指定多少)）。
- **Negatives** 堵住空隙：「no narration」不是「silent」——若要完全无声，说「no audio」。避免「no external assets」这类歧义（CDN 加载的运行时很常见；若意思是「不要图片或媒体文件」，就这么说）。

组装后：

> Make an 8-second 1920x1080 video. Beat 1 (0-4s): dark macOS terminal types "npx skills add heygen-com/hyperframes" character by character, then hold on the blinking cursor. Beat 2 (4-5s): the terminal shatters into fragments. Beat 3 (5-8s): bold white kinetic text on black slams in word by word, snappy: "YOU JUST MADE THIS / WITH HYPERFRAMES." Adapt the `code-typing` and `vfx-shatter` registry blocks; hand-author the kinetic text. No narration, no image or media files.

<video aria-label="Validate anatomy terminal" src="https://static.heygen.ai/hyperframes-oss/docs/images/prompting/validate-anatomy-terminal.mp4#t=0.1" loop playsInline preload="metadata" />

_由上面的提示词做成。_

### 每个 beat 内部

上面的骨架组织的是*请求*。每个 beat 内部，用同样五个槽描述*内容*：

```text
[element]   what's on screen        a giant number · the tweet card · "SHOWREEL"
[motion]    what it does            counts up with an odometer roll · slides up · fades in per letter
[layout]    where it sits           top-center · filling the lower half · bottom-right
[style]     how it looks            dark navy, green accent · 8-bit pixel · thin geometric sans
[timing]    when, inside the beat   at 1s · over 3s, easing out as it lands · staggered 0.1s apart
```

每个元素一句话，槽顺序任意：_"a giant number **(element)** counts up to $4.2M with an odometer roll **(motion)**, easing out as it lands **(timing)**, centered **(layout)** in green on dark navy **(style)**."_ 你没描述的元素由 agent 设计——信任它的品味时没问题，不信任时有漂移风险（见 [该指定多少](#该指定多少)）。

> **练习：[The brief](https://hyperframes.heygen.com/lessons/the-brief)**
>
> 免费约 20 分钟课程，含短视频、测验与一份可试 brief。Brief 是目标、给谁看、两到四条具体要求，以及引号里的精确文案。

## 该指定多少

你指定多少，决定结果相对想象能漂多远，而不是能不能做出来。情绪词交给设计师解读；精确颜色、时序与具名技法得到你的画面。

三档：

1. **情绪词** — 「温暖、极简的 logo sting」。写得最快；外观由 agent 负责。
2. **样式 token** — 精确 hex、具名纹理（「halftone-dot」「paper-cut matte」「8-bit pixel」）、字体方向（「condensed caps」「thin geometric sans, wide tracking」）。便宜的精确度，没有坏处。
3. **完整视觉规格** — 每个元素都有形状 + 颜色 + 位置 + 时序（见 [视觉规格](./color-grading.md#高保真外观)）。复刻特定观感时使用。

密度从不吃亏——更强模型只是少用自己的品味。对较小模型默认选不好的技法选择最重要。每次都值得钉住的两项：

- **3D**：任何真实深度、光照或镜头运动 → 说 **"Three.js via the adapter"**。CSS perspective 变换在关键光照场景上会显平，而 Three.js 是受支持的 seek-safe 运行时。
- **时序**：在文字里消解同时性。「The counter fades out and READY stamps in at 4s」会产生重叠；「fades out fully by 4.2s; at 4.2s READY stamps in」不会。

## 朝目标外观迭代

第一版出来后，像跟视频剪辑师对话，而不是推倒重来：

> Make the title 2x bigger.

> Swap to dark mode.

> Add a fade-out at the end and a lower third at 0:03 with my name and title.

> The captions are too small and they overlap the lower third. Move them up and shrink them.

> Replace the background music with `assets/track.mp3`.

Agent 已打开 composition 并加载 skills——小而针对性的编辑，比长篇重新规格化效果更好。

### 让每次改动都算数

三招让迭代收敛而不是绕圈：

1. **每次编辑一个变量。** 改一件事、渲染、评判、重复。一次动三件事（「标题更大、颜色更暖、剪辑更快」）就无法归因什么帮了、什么害了。
2. **一次叠一种元素类型。** 搭复杂场景？先从最小版开始（主体 + 其运动），确认可读，再每遍只加一层——镜头运动，再背景运动，再风格处理。每次加法都可归因。
3. **先剥再叠。** 场景总是失手时，不要堆校正——剥回还能工作的最简版（冻住镜头、简化运动、清掉背景），确认，再一层层加回复杂度，直到找到搞坏它的成分。

### 用绝对目标校准

调外观时，相对校正会振荡——「点再细一点」过冲，「再大一点」又过冲回来。把目标说成绝对值，agent 一轮就能落地：

- **避免：** `make the dots 2x finer`
- **改用：** `dot radius = 25% of row spacing, with clear gaps between dots`
- **避免：** `the glow is too strong`
- **改用：** `glow at ~35% peak opacity, always subtler than the orb itself`

并冻结已经对的部分：「framing and motion are right — don't touch them; only change the dot size。」没有冻结条款，重建可能在你已定轴上漂移。

> **练习：[Review and correct](https://hyperframes.heygen.com/lessons/review-and-correct)**
>
> 免费约 20 分钟课程，含短视频、测验与可试 brief。回复前先把第一支视频连声音看完。

## 规则与常见错误

**要求 hold，但说清什么还活着。** 落地的标题应静止；只让真正在变的东西继续动（实时数字、素材、镜头驶向下一处）。不要用「breathing」填时间。

**给每一秒一个工作。** 要 12 秒却只有 5 秒内容，agent 只好发明其余。要么缩短时长，要么说明多余秒数展示什么。

**把时序写出来。** 「At 4s the counter fades out and READY stamps in」会重叠几帧；「the counter is gone by 4.2s; at 4.2s READY stamps in」不会。

**给屏幕文字加引号。** 不加引号会被改写；`tagline: "Ship faster."` 逐字渲染。

**不要要 React / Vue 组件。** Composition 是带 `data-*` 属性与 GSAP 时间线的纯 HTML；框架组件会多出一步翻译。

- **避免：** `build a React component for the intro`
- **改用：** `build the intro scene`（agent 直接写 composition HTML）

**不要过度指定分辨率或帧率。** 默认（1920×1080、30fps）渲染快且好看；更高规格会明显拖慢渲染。

- **避免：** `render in 4K 60fps`（对社交短片）
- **改用：** 什么都不说——或仅在交付目标真正需要时说 `4K`

**用自己的 agent 时，不要跳过斜杠命令。** 没有 `/hyperframes`，agent 会猜 HTML 视频惯例，而不是加载框架真实规则。

- **避免：** `make me a video of...`
- **改用：** `/hyperframes make me a video of...`

**不要粘贴原始错误日志。** `check` 会先定位问题（lint，再浏览器门禁）；裸日志让 agent 重新推导工具已知道的东西。

- **避免：** 粘贴 200 行控制台输出
- **改用：** `check reports a missing asset in scene 2 — fix it`

**不要假设 agent 知道你的素材。** 它会找，但路径跳过搜索。

- **避免：** `use my logo`
- **改用：** `use assets/logo.svg`

**不要给逐字脚本硬定时长。** 有旁白文本时，时长跟随口播。

- **避免：** `a 60-second explainer from this script: ...`
- **改用：** `a ~60-second explainer from this script: ...`

Agent 自身规则（渲染前检查什么、lint 规则）在 [`/hyperframes` skill](https://github.com/heygen-com/hyperframes/tree/main/skills/hyperframes) 里；要视频时你不必掌握它们。

## 相关主题

- [30 Days of HyperFrames](../thirty-days.md)
- [用 Cursor 做视频](../guides/with-cursor.md)
- [用 Codex 做视频](../guides/with-codex.md)

---

**原文：** [Ask for a great video](https://hyperframes.heygen.com/prompting/overview)  
**源文件：** `_raw/prompting__overview.md`
