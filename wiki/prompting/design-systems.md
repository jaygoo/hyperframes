# 品牌、模板与分镜

> 把 agent 指向品牌真相源——设计规格、站点或 Figma 文件——而不是要「on-brand」，并让它组合画框。

「Make it on-brand」是你能说的最模糊的请求：agent 不可能知道你的品牌，于是会发明一个。改为给它一份**品牌真相源**，并在提示词里点名：设计规格、线上站点、Figma 文件，或 Studio 应用里的 brand kit。本页还覆盖可复用模板，以及跨多场景的计划。

## 指向规格，不要描述氛围

HyperFrames 项目可携带设计规格：`frame.md`。其 frontmatter 承载机器可读品牌——精确 hex、字体族、字重关系。frontmatter 下方的散文承载意图与品牌 Do's / Don'ts。

规格存在时，点名它：

> Use the palette and type from `frame.md`. Build a 15-second feature announcement.

- **避免：** `make it feel on-brand and premium`
- **改用：** `pull colors and fonts from frame.md; premium means generous spacing and one restrained accent`

为何有效：`on-brand` 是 agent 必须猜测的情绪。规格 frontmatter 是规范的。Agent 会逐字引用你的 hex 与字体族，而不是近似，再读散文找意图。

若品牌在别处，附上它。PDF 品牌指南、截图或粘贴的 hex 都比描述印象更可靠。

## 品牌对颜色与字体是真相——对布局不是

设计规格说品牌*看起来*怎样。它**不**说如何组合视频画框。点名神圣部分，让 agent 编排其余：

> Colors and fonts are locked to the brand — keep the exact hexes and the display/body pairing. Layout, spacing, and motion are yours to compose for video.

为何有效：网页尺度的品牌值撑不过视频。`1px` 边框配 `0.06` 不透明阴影在 H.264 压缩后看不见。网页正文字号在 1080p 画框上会消失。

因此把规格当两半：

- **严格** — 品牌色、字体、字重关系与背景选择。若品牌是浅色画布，保持浅色。
- **为媒介放大** — 字号、装饰不透明度、边框粗细。

从网页设计系统过度指定布局会与此冲突。钉住调色板与排版。把画框交给它。

## 用站点自身的调色板与字体

没有规格但品牌在外时，指向它并让 agent 提取：

> Match this site's look — pull its palette and fonts — and make a 20-second launch clip: `https://…`

对知名品牌，点名往往就够。Agent 会自己研究调色板与排版。

一条 caveat 值得说清。SPA 首页常返回近空壳。若调色板回来很薄，改指向博客、新闻或文档页。

这是同一品牌真相动作。*站点*是源，而不是文件。

## 引入 Figma 画框、品牌或 logo

若品牌在 Figma，直接要。Agent 会导入，而不是盯截图猜：

> Bring in the brand tokens from this Figma file, then build the intro: `https://figma.com/…`

> Import this Figma frame as the opening scene and this logo as an SVG: `<links>`

[Figma 导入](../guides/figma.md) 把每次导入冻成带 provenance 记录的本地文件。渲染从不调用 Figma，因此保持确定性。品牌变量作为 composition 品牌 token 进入。

措辞请求时值得知道两点：

- **先导入 token，再导入组件。** 说「brand tokens first, then the components」。这样才能让导入组件的颜色链到你的品牌变量，而不是烘焙重复 hex。
- **分镜画框是状态，不是幻灯片。** 若指向一排场景画框，要求 agent _重建它们之间的运动_。一个元素出现在四个位置的画框是一个元素在动画，不是四张静帧翻页。

## 保持多视频系列一致

系列是发布套件、周更短片或分区剪辑。一致性来自**共享真相源**，不是每次重述品牌：

> All four videos share `frame.md` for palette and type. Only the headline and the stat change per video.

常量部分来自那一份创作规格，或一套导入的 Figma token。变化部分变成 [变量](#模板与变量)。

`frame.md` 变更时，要求 agent 重建受影响 composition。这样创作 HTML 才会拾取新品牌值。

有些 composition 已存在，需在渲染时重皮肤。改为把共享品牌 token 声明为 composition 变量。每个标量变量作为 `--{id}` CSS 自定义属性应用到 composition 根，因此 CSS 里的 `var(--id)` 跟随覆盖。

这是设计系统与模板相遇之处。品牌共享。内容参数化。

## 按路径提供品牌素材

Logo、字体、纹理与产品图是输入。把路径交给 agent——不要让它画：

> Logo at `assets/logo.svg`, brand font files in `assets/fonts/`, product shot at `assets/hero.png`. Use them; don't invent placeholders.

优先 SVG logo 而非栅格。它可缩放、可动画。

显式说路径。这样 agent 接上真实素材而不是生成替身。这也保持渲染确定性，因为渲染开始前每个素材都在本地。

## 事先提供品牌输入——不要事后改样式

在构建前给 agent 调色板、字体与 logo（或 `frame.md`）。不要事后覆盖 composition。

- **避免：** `make the launch video, then restyle every scene to my colors afterward`
- **改用：** `make the launch video with my palette, fonts, and logo as inputs up front`

为何有效：agent 在第一场景前就定下外观，因此颜色、间距、运动与组件处理作为同一系统挂在一起。

事后逐场景改样式，会从整体平衡的设计里抽线。你花的力气会多于交一份规格。

## 模板与变量

上面的品牌节覆盖每渲*永不*应变的部分。模板与变量覆盖应该变的部分。每位客户一张卡。每季一个统计。每位收件人一个名字。

知道 composition 会复用时，在提示词里说清。点名会变的部分。Agent 把它们变成声明的 [变量](../concepts/variables.md)——渲染时填充的带类型、带标签槽，而不是硬编码进 HTML。

触发短语很简单。点名槽位：

> Build a 6-second title card. Make the **name**, the **logo**, and the **accent color** variables; everything else stays fixed.

<video aria-label="Validate variables default" src="https://static.heygen.ai/hyperframes-oss/docs/images/prompting/validate-variables-default.mp4#t=0.1" loop playsInline preload="metadata" />

_默认变量值。_

<video aria-label="Validate variables variant" src="https://static.heygen.ai/hyperframes-oss/docs/images/prompting/validate-variables-variant.mp4#t=0.1" loop playsInline preload="metadata" />

_同一 composition 用 `--variables` 覆盖重渲——不同名字、logo 与强调色，零次重新提示。_

Agent 在 composition 根声明 `data-composition-variables`，每个槽正确类型。名字是 `string`。强调色是 `color`。Logo 是 `image`，普通 URL 是合法值。普通 `<img>` logo 无需时序属性。只有 `<video>` 与 `<audio>` 变量涉及 [variables](../concepts/variables.md) 描述的媒体接线。一个 composition，多种填充。

### 说清每个槽的类型

有七种变量类型：`string`、`number`、`color`、`boolean`、`enum`、`font` 与 `image`。每种在渲染时校验不同。在 [浏览器编辑器](../studio/index.md) 里，`boolean`、`enum`、`color` 与 `number` 各有控件，而 `string`、`font` 与 `image` 用纯文本输入。

你不必自己写 JSON。但在提示词里点名类型去掉猜测：

> Variables: `plan` (enum: Free / Pro / Enterprise), `price` (number, shown as `$`), `featured` (boolean — toggles the ribbon), `headline` (text).

- **避免：** `make the plan and price editable`
- **改用：** `plan is an enum (Free / Pro / Enterprise); price is a number in dollars`

引擎理由：带声明选项的 `enum` 在渲染时对照该列表检查，因此 `enum-out-of-range` 会被抓住。`number` 可带 `min`、`max`、`step` 与 `unit` 标签，这才给浏览器编辑器真正的滑杆而不是裸文本框。说「editable」就把类型选择留给 agent。类型错误的值会晚得多才暴露。

### 先做模板，再按记录各渲一次

变化部分成为变量后，同一源按数据行各渲一次。这是真正的批处理模式，不是逐视频复制粘贴循环。你创作 composition 一次，喂给它一组值集：

> Build this as a template with `name` and `title` variables, then render one video per row of my data — output to `renders/{name}.mp4`.

Agent 创作 composition，然后跑 [批渲染](../concepts/variables.md#batch-renders)。批输入是 JSON 数组。每行是一套变量值，每行产出一个输出文件。输出路径里的 `{key}` 占位符从该行填充。

若源是 CSV，说清楚。Agent 会转成批处理期望的行数组。

加上「fail on any undeclared or mistyped value」，它会以 `--strict-variables` 渲染。列名打错会停跑，而不是默默渲默认值。

一切共享一个 composition。因此设计修复在下次渲染时传播到每个输出。你不是在编辑一百个近重复文件。

### 个性化请求

规模化个性化视频是同一模式，值集来自你的数据：

> A 10-second welcome clip that greets each new signup by first name and shows their company logo. I'll supply a list of `{ firstName, logoUrl }` records.

`firstName` 是 `string`。`logoUrl` 是 composition 绑定到 `<img src>` 的 image 槽。

素材以 **URL 引用传递，不要内联数据**。URL 形态的值在本地渲染器与分布式 [Lambda 渲染](../deploy/templates-on-lambda.md) 中都干净通行。

接到你自己的产品 UI 或 agent 而不是 CLI？[`@hyperframes/sdk`](../packages/sdk.md) 打开基础模板，并为每个实例叠一层稀疏覆盖集。宿主然后只存每条记录的 delta。

### 事先声明——不要把值烘焙进去

最常见失误是描述已固定值的成品视频，再要求「之后可复用」：

- **避免：** `Make a card that says "Acme — Pro plan — $49". Later I'll want other companies too.`
- **改用：** `Make a plan card. Variables: company (text), plan (enum), price (number, $). Show "Acme / Pro / 49" as the default.`

引擎理由：变量是脚本应用到活动 DOM 的运行时值。它们先从声明默认解析，再是每实例覆盖，再是 CLI。

事先声明，可复用结构从第一次渲染就存在。默认只是又一套值。把 `"Acme — Pro — $49"` 烘焙进标记，你得到没有槽的 composition。复用就变成对每个变体硬编码文本的编辑遍。那正是变量要避免的。

### 证明模板真的会重皮肤

从未重皮肤的模板可通过你有的每道门禁。`lint` 与 `check` 验证结构。`--strict-variables` 抓住未声明或类型错误的键。两者都不能告诉你传入的值是否到达 DOM。

失败看起来像成功。渲染完成、干净退出，且**与默认像素级相同**。

因此做差分测试。渲两次并比较：

```bash
hyperframes render --output default.mp4
hyperframes render --variables '{"ground":"#0d1420","ink":"#c8ff3d"}' --strict-variables --output reskin.mp4
```

两个相同文件意味着覆盖从未到达你期望的属性。检查三件事。变量 ID 声明了吗？渲染命令用的是那个精确 ID 吗？可见属性是否真绑定到其 CSS 自定义属性或变量值？

渲染时 `--variables` 覆盖按变量 ID 全局。编译器把匹配覆盖应用到根与用 `data-composition-src` 拉入的子 composition 上的 CSS 自定义属性。`data-variable-values` 仍是给两个挂载不同值的每实例方式。

子 composition 内的作用域 JavaScript 读自己的每实例变量表。因此当该脚本调用 `getVariables()` 而不是读 CSS 时，在挂载点转发值。

[Capstone](./capstone.md) 为简单把变量放在一个根文件上，不是因为模板要求单文件。子 composition 可行，只要共享 CSS 绑定 ID 声明一致。对实例特定或 JavaScript 读取的输入用挂载点值。其精确变量条款引在本节末。

### 什么不能成为变量

有些输入在编译时读一次，没有任何变量能动它们：

- composition **尺寸**（`data-width` / `data-height`）
- **根 composition 的总时长**
- **帧率**
- **输出格式、编解码器或质量**

因此这不像它读起来那样工作：

- **避免：** `make the video length a variable so each render can be a different duration`
- **改用：** `author one composition per target length` — 或变化*片段*时长，那会从活动 DOM 重读

若每输出总时长必须不同，那是每次渲染不同的根 `data-duration`，不是变量。完整列表与背后的编译时 vs 活动 DOM 规则见 [什么不能成为变量](../concepts/variables.md)。

> **说明**
>
> 已创作的 CSS 自定义属性总是胜过同名变量。假设 composition 已把手写主题 token 定义为 `:root { --accent: ... }`。叫 `accent` 的变量永远不会覆盖它——创作值站住。渲染时 `--variables` 覆盖仍胜过两者。因此需要按渲染覆盖创作值时，用 `--variables`，不要用同名声明变量。

### 相关

- [Variables（概念）](../concepts/variables.md) — 声明类型、每实例覆盖、批渲染、优先级
- [@hyperframes/sdk](../packages/sdk.md) — 产品 UI 或 agent 背后的模板 + 稀疏覆盖编辑
- [规格旋钮](./overview.md#该指定多少) — 该指定多少，以及为何点名类型是便宜的精确度
- [品牌、模板与分镜](./design-systems.md) — 作为变量的品牌 token，用一个值重皮肤每次复用

这段来自 [更长的 HyperFrames 片子](./capstone.md#提示词原文) 的条款产出了下面的镜头。你可借用措辞：

> **Variables:** expose `ground` (default `#0a0a0a`) and `ink` (default `#3CE6AC`) as composition variables on the single root file, bound via CSS custom properties everywhere (including the duotoned mural), so one `--variables` call re-skins the entire journey. It will be rendered twice: the default brand palette, and a second full render with `{"ground":"#0d1420","ink":"#c8ff3d"}`.
>
> **Architecture constraint (technical):** single composition file — one `index.html`, one variable scope. […] No `data-composition-src` sub-files.

## 分镜

[变量与模板](#模板与变量) 把一个 composition 复用到多次渲染。分镜是另一条尺度轴：一部有多场景的片子。

超过少量 beat 后，从空白页描述每场景是慢办法。「Then frame 2 shows X, then frame 3 shows Y。」也会漂移，因为没有东西把帧绑在一起。

改为一次提示**计划**——主线、每帧的工作、揭示节奏的规则。然后让构建对照它放帧。

这套叙事词汇是写作纪律，不是额外的 `STORYBOARD.md` schema。工作流把你的计划翻译成构建消费的更小机器可读形状。

> **说明**
>
> 在 [构建之前](./overview.md#构建之前) 要求分镜意味着你在任何东西构建前审计划。无论哪种，本页教的计划是构建的工作依据。

### 提示计划，不是场景

分镜是坐在各帧之上的短结构化文档。它持有三样东西：

- 一条弧线
- 每帧继承的一个方向块
- 每个关键时刻的轻量每帧规格——不是完整描述

工作流读计划，并对照它构建每帧的 HTML 子 composition。对片子*形态*精确，帧就会在节奏、调色板与 payoff 上彼此一致。你从不需每帧重述那些。

触发是点名弧线并要求分镜而不是单场景：

> Storyboard a 3-frame piece: hook → substance → landing, silent, ~15 seconds, with a callback that pays off the opening motif.

下面是把「storyboard」从松散词变成构建可一遍执行的计划的词汇。

### 一次说清片子形态

任何帧之前，固定四件每帧都会对照评判的事：

- **Message** — 整部片子必须证明的一句话论点。若某帧不服侍它，砍帧，不砍信息。
- **Arc** — 朴素命名的 beat 序列。`Hook → Substance → Landing`，或 `Hook → Problem → Solution → Proof → CTA`。帧是平行条目而非上升序列时，用「listicle」这类形态词。
- **Audience** — 一句话说明给谁。它一次校准每帧的语气与行话。
- **Mood** — 一个音乐或能量描述，如「tense synth pulse, resolving to warm」。即使无声片，每帧节奏也应与之一致。

事先一次说这四件。然后单个帧提示词不必再为自己的语气辩护。

### 一次设方向，应用到每帧

分镜的方向块是每帧服从、无需重述的规则集。四条值得显式点名。

**双色纪律。** 点名 ground 色与一个 ink 色。然后大声说规则：永远不为强调加第二色相。更大时刻通过反转、字重、尺度或密度变大。

- **避免：** `use the brand colors, plus a highlight color for the important bits`
- **改用：** `ground: deep navy; ink: warm white. Emphasis = invert, scale up, or go denser — never a third color.`

**VO 节奏揭示。** 规则本身在 [添加旁白、音乐与声音](./media-and-audio.md#按旁白节奏揭示)。分镜是你*每帧应用*它的地方。在 t=0，只有旁白正在说的在屏幕上，每部分在其口播 cue 上到达。

配上 hold 行为。说清 hold 的帧是完全静止还是有微妙 idle。绝不要要求慢漂或「breathing」——那读起来像未完成，不是选择。

若片子无声，保持规则形状并换触发。揭示落在具名时间戳而不是口播从句上。节奏仍须刻意。只是没有 VO 可键控。

**一个喘息。** 整部片子里，恰好点名一帧为喘息。它是故意更平静、更静态的 beat，或最长的 hold 阅读。其他每帧持续发展。

点名它防止两种失败。构建不会过度动画本应让观众呼气的那一帧，也不会为了匹配它而欠动画其余。

**否定列表。** 一份禁止视觉陈词滥调的列表，说一次。它是常驻过滤器，不是每帧新列表。每帧构建时都对照检查：

> no purple-blue AI gradients, no bokeh, no browser chrome, no drop-shadow cards, no infinite loops or randomness

换成对*你的*片子错误的任何陈词。要点是在帧漂进之前点名它们。

### 给每帧一个工作

方向块覆盖一切共享。因此每帧自己的提示词只需说它有何不同：

```text
[type]        the frame's category      hook · benefit_highlight · social_proof · cta
[persuasion]  the rhetorical device     before/after · numbered enumeration · counterexample · callback + distillation
[beat]        the emotional beat        recognition + tension · aha · resolve + inevitability
[focal]       the one thing the eye lands on
[roles]       what's foreground / supporting / background, assigned explicitly
```

绝不要跳过 `persuasion` 与 `beat`。没有它们，帧是「展示统计的场景」。有了它们，它变成「证明统计的场景，以及落地*感觉*如何」。

有具名说服装置与 beat 的帧，给构建每个选择的理由。只有视觉描述的帧什么都不给。

### Callback

早早引入一个母题：形状、标记、短语、一块颜色。让它稍后更密或更满地回来，作为刻意 payoff。

在计划里说清两半——母题种在哪，以及回来时如何变化。

> A single thin accent dot appears top-right in frame 1 at low weight. In the landing frame, that same dot expands and fills into the full logo lockup — same motif, now complete.

显式说清回归。否则重建可自由把早期母题当一次性纹理。Callback 只有在计划说第二次出现是*同一*元素、而不是像它的新元素时才有效。

### 实战示例：无声 3 帧分镜

> **提示**
>
> 下面的 `storyboard-mini` 故意小而无声：三帧，约 15 秒，无旁白。这让整套模式可在一次便宜渲染里检查——弧线、方向块、每帧工作、一个喘息、一个 callback。在写更长、有旁白的分镜前先做这个。

> Storyboard a 3-frame, ~15-second, 1920x1080 piece. Silent — no narration, no VO track. Message: "Fernwell gives you back the hours other tools take." Arc: Hook → Substance → Landing. Audience: small-team operators evaluating a new tool. Mood: tense synth pulse resolving to warm.
>
> Direction for every frame: ground color deep navy `#0b1220`, ink color warm off-white `#f4efe6`. Nothing else gets a hue — emphasis is inversion, scale, or density only. Reveals stage on internal timestamps, since the piece is silent and there's no spoken cue. At each frame's t=0 only its first element is on screen. The rest arrive on the timestamps below. Holds stay fully still, no drift or breathing. No purple-blue AI gradients, no bokeh, no browser chrome, no drop-shadow cards, no infinite loops or randomness.
>
> Frame 1 — Hook (0.0–4.0s), type: hook, persuasion: counterexample, beat: recognition + tension, focal: the headline. At 0.0s: bold ink headline "Most tools slow you down." slams in, centered. At 1.5s: a single thin accent dot (ink color, small, low weight) fades in top-right — the motif, planted quietly. Hold from 3.0–4.0s.
>
> Frame 2 — Substance, **the breather** (4.0–10.0s), type: benefit_highlight, persuasion: numbered enumeration, beat: aha, focal: the stat. This is the one deliberately calmer, more static frame in the piece. Everything else develops continuously. This one mostly holds. At 4.0s: the accent dot from frame 1 carries over, now larger, sitting quietly left-of-center. At 5.0s: a big stat "3.2 hrs / week" fades in beside it, no motion after it lands. Static hold 6.0–10.0s.
>
> Frame 3 — Landing (10.0–15.0s), type: cta, persuasion: callback + distillation, beat: resolve + inevitability, focal: the completed motif. At 10.0s: the accent dot from frames 1–2 expands and fills into the full Fernwell wordmark lockup — same motif, now complete, denser and larger. At 12.0s: tagline "Fernwell. Built for flow." stamps in below it. Hold 13.5–15.0s.

<video aria-label="Storyboard mini" src="https://static.heygen.ai/hyperframes-oss/docs/images/prompting/storyboard-mini.mp4#t=0.1" loop playsInline preload="metadata" />

_由上面的提示词渲染，未剪辑——无音轨，完全按要求。_

### 相关

- [一次性提示词解剖](./overview.md#强提示词的形态) — 单 beat 用的六部分骨架——同一纪律，一次一帧
- [复刻你看过的东西](./recreating-references.md) — 逐帧转录运动——分镜每帧时间戳需要的同一严谨
- [品牌、模板与分镜](./design-systems.md) — 分镜方向块抽取的双色纪律与品牌 token
- [HyperFrames 项目如何工作](../concepts/index.md) — `STORYBOARD.md` 作为生产产物——分镜计划落地处，在 `BRIEF.md` 下游

**在真实片子里。** 这段来自 [更长的 HyperFrames 片子](./capstone.md#提示词原文) 的条款产出了下面的镜头。你可借用措辞：

> **The clip card** — the `<div class="clip">` typed in the opening travels the whole journey: it slides onto the wire as a clip chip after being typed, rides ahead of the camera between regions (handing itself off — visible leaving one region and arriving in the next), and is the thing that finally renders at the end. It is the protagonist.

<video aria-label="Capstone region render" src="https://static.heygen.ai/hyperframes-oss/docs/images/prompting/capstone-region-render.mp4#t=0.1" loop playsInline preload="metadata" />

_该条款 payoff 渲染结果——主角 chip 在线缆上走满一分钟后到达渲染槽。_

## 相关

- [Figma 导入](../guides/figma.md) — 从 Figma 文件导入品牌 token、素材、组件与运动
- [变量与模板](#模板与变量) — 把品牌 token 变成变量，用一个值重皮肤整个系列
- [规格旋钮](./overview.md#该指定多少) — 钉住精确 hex 与字体方向如何去掉漂移
- [Claude Design](../guides/design-tools.md) — 附上品牌指南或截图，从你的外观播种初稿

**在真实片子里。** 这段来自 [更长的 HyperFrames 片子](./capstone.md#提示词原文) 的条款产出了下面的镜头。你可借用措辞：

> **Design system: the provided `frame.md` is the single source of brand truth — read it first and obey it exactly.** It is the real HyperFrames brand (by HeyGen), dark-first: flat near-black ground […] **mint `#3CE6AC` used sparingly as the single accent — mint means go / primary / active**. The mint→cyan gradient (`#3CE6AC → #00E3FF`) appears in exactly one place in the whole film: the final CTA lockup.

<video aria-label="Capstone region render" src="https://static.heygen.ai/hyperframes-oss/docs/images/prompting/capstone-region-render.mp4#t=0.1" loop playsInline preload="metadata" />

_该条款 payoff 渲染结果。收尾 lockup 是品牌文件的 display 字体与其一条获准渐变最终一起出现的地方。_

## 相关主题

- [使用 brand kit](../studio-app/brand-kits.md)
- [一部完整片子，提示词接提示词](./capstone.md)
- [怎样要一支好视频](./overview.md)

---

**原文：** [Brand, templates and storyboards](https://hyperframes.heygen.com/prompting/design-systems)  
**源文件：** `_raw/prompting__design-systems.md`
