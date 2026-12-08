# 怎样要流畅运动与转场

> 改变 HyperFrames 视频运动方式的用词：修正你不喜欢的运动；点名镜头、重叠、景深与节奏；选定场景间转场。

你的 agent 已遵循 HyperFrames 的运动规则：元素落地后静止、动作重叠、在运动中切。本页教你如何驾驭它：运动不对时怎么说，以及值得按名点出的想法。

## 修正你不喜欢的运动

先看一遍成片，再用白话告诉 agent 你看见了什么。这些说法管用：

| 你看见               | 这样说                                                   | Agent 会改什么                              |
| -------------------- | -------------------------------------------------------- | ------------------------------------------- |
| 一切都太快           | "Too fast. Slow the zooms and pans."                     | 把每个镜头运动放慢到约 0.7×，其余不动       |
| 拖沓                 | "Speed this up."                                         | 连同内容缩短每个 beat，并把后面的 beat 提前 |
| 标题出现后还在漂或胀 | "Land the titles, then hold them still."                 | 标题到位、死停，再随场景离开                |
| 像幻灯片             | "It feels like slides. Carry one thing across each cut." | 用画面上已有的东西进入下一景，并在运动中切  |
| 一切同时出现         | "Bring things in one after another, on the voice."       | 错开入场，让下一个在上一个尚未落稳时开始    |
| 弹跳感或廉价感       | "No bounce on text or UI."                               | 用长而顺的减速；过冲只留给有质量的物体      |
| 切点有跳             | "There's a jump at 4.2 s."                               | 对齐该切点两侧的位置与速度                  |
| 一景干坐着没事干     | "Scene 3 is dead. Give it something to do."              | 加真实动作：UI 在工作、素材、镜头驶向下一个 |

能给时间戳就给（「at 4.2 s」）。一次只改一件，再看一遍。

> [练习：Timing](https://hyperframes.heygen.com/lessons/timing)
>
> 免费 16 分钟课：短片、测验与可试 brief。Beat 是带时间的画面变化：一个词出现、一张卡离开、一次切落下。

## 值得点名的想法

下面每个想法都有左右对照片：同一场景做两遍，提示词只差一行。左为无，右为有。

### 只动「活」的东西

某物落地后就静止。继续动的，应是真正在变的：实时数字、feed、进度条。别用「subtle breathing」硬造生机；那读起来像生成感。

> The panel lands by 1.9 s. After that, only what the feed changes moves: a reading arrives every 300 ms, the last digits change, the sparkline extends one segment, `LAST SYNC` restamps. Nothing else moves.

<video controls muted loop playsinline preload="metadata" src="https://static.heygen.ai/hyperframes-oss/docs/images/prompting/motion-rule1-nothing-stops.mp4#t=0.1" />

_左：整块面板在 2 s 冻住，像断线。右：只有读数在动，其余静止。_

### 镜头要去到某处

镜头运动靠在事物之间旅行挣来位置，观众才知道它们共处同一空间。为动而动的缓慢推近不算。

> Lay the five pipeline stages out 640 px apart, wider than the frame, and move the camera across the whole run. A packet runs the wire and lights each stage as it arrives.

<video controls muted loop playsinline preload="metadata" src="https://static.heygen.ai/hyperframes-oss/docs/images/prompting/motion-rule2-camera-actor-v2.mp4#t=0.1" />

_左：五段在同一点交叉淡入。右：你旅行到每一段，邻居仍在视野里。_

### 重叠，不要排队

下一个元素在上一个还在落稳时就开始。顺序发生的要错开；本来就已存在的可一起出现。

> The rollout spreads outward from `us-east-1`, reaching each region 0.09 s apart in order of distance. Each region's 0.5 s ignite is still running when the next three begin.

<video controls muted loop playsinline preload="metadata" src="https://static.heygen.ai/hyperframes-oss/docs/images/prompting/motion-rule3-overlapping-action.mp4#t=0.1" />

_左：十二个区域同帧亮起，看不出起点。右：可见地向外扩散。_

### 一次动作一个意思

属性只在说同一件事时合并。上升并淡入是「到达」。再加旋转和缩放会让飞行中的文字不可读。

> The confirmation sheet rises 470 px over 1.2 s while fading in. Rotation, scale and blur are never touched.

<video controls muted loop playsinline preload="metadata" src="https://static.heygen.ai/hyperframes-oss/docs/images/prompting/motion-rule4-compound-properties.mp4#t=0.1" />

_同样行程与时序。左："Payment confirmed" 成倾斜糊带。右：全程可读。_

### 过冲只给有质量的物体

过冲说的是「这有质量」。用在挡板、卡片、角色上。绝不要用在文字、UI 或数字上：计数飞过 42 再回落，等于展示了从未为真的数字。

> The split-flap plates swing past their rest position and settle; the housing recoils when they land. The gate number never overshoots 42.

<video controls muted loop playsinline preload="metadata" src="https://static.heygen.ai/hyperframes-oss/docs/images/prompting/motion-rule5-overshoot.mp4#t=0.1" />

### 景深：近处动得更快

远层比镜头慢，近层更快。一个模糊前景物体从内容前掠过，是最强的景深线索。第二个就是杂讯。

> The horizon row moves at a fifth of the room's rate, the racks at full rate, and one near column sweeps past at six times, blurred, crossing in front of the headline.

<video controls muted loop playsinline preload="metadata" src="https://static.heygen.ai/hyperframes-oss/docs/images/prompting/motion-rule6-depth-planes.mp4#t=0.1" />

### 节奏跟形态走

Showreel 每个想法 1–4 秒；产品演示则在同一构图里停 7–10 秒让 UI 工作。把 2 秒的想法拉到 8 秒，再顺也显慢。

> Showreel pace: 1.1 s per beat, cutting hard, all three beats delivered by 3.3 s.

<video controls muted loop playsinline preload="metadata" src="https://static.heygen.ai/hyperframes-oss/docs/images/prompting/motion-rule7-pacing.mp4#t=0.1" />

## 手作感，仍然确定性

要定格或手绘感，就要求在保持姿态之间步进，不规则性来自 seed。每次渲染同一时刻必须同一帧，因此不允许无 seed 的随机。

> Paper-cutout shapes on visible wires, like stop-motion. Seed a random offset per element (same seed every render) and hold each position for exactly two frames, quantized on the frame index.

<video controls muted loop playsinline preload="metadata" src="https://static.heygen.ai/hyperframes-oss/docs/images/prompting/motion-handmade.mp4#t=0.1" />

_由上面的提示词渲染，未编辑。两次渲染字节级相同。_

说「two frames」，不要说「0.067 seconds」：用秒计量的保持会漂成一帧与三帧不均。

## 场景之间：转场

好转场由画面上已有的东西引起：镜头穿过按钮进入下一屏、卡片长大变成下一景、背景灌入新色而主体不动。要求这类交接，agent 就会做。一部片用 3–5 种，各放在合适处；绝不要在两个无关场景之间 dissolve。

要钉死某效果，点名 catalog 里的 block 以及它接在哪条缝上：

> Six-scene SaaS explainer. Use [`whip-pan`](https://hyperframes.heygen.com/catalog/blocks/whip-pan) between related points, and one [`cinematic-zoom`](https://hyperframes.heygen.com/catalog/blocks/cinematic-zoom) into the final pricing reveal. About 0.4 s each.

<video aria-label="Validate transitions" src="https://static.heygen.ai/hyperframes-oss/docs/images/prompting/validate-transitions.mp4#t=0.1" loop playsInline preload="metadata" />

_由上面的提示词渲染，未编辑。_

| 能量                   | Shader blocks                                                                                                                                                                                                                                  | CSS blocks                                                                                                                                                                     | 时长       |
| ---------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ---------- |
| 平静（健康、品牌故事） | [`cross-warp-morph`](https://hyperframes.heygen.com/catalog/blocks/cross-warp-morph)、[`light-leak`](https://hyperframes.heygen.com/catalog/blocks/light-leak)                                                                                 | [`transitions-blur`](https://hyperframes.heygen.com/catalog/blocks/transitions-blur)                                                                                           | 0.5–0.8 s  |
| 中等（SaaS、讲解）     | [`whip-pan`](https://hyperframes.heygen.com/catalog/blocks/whip-pan)、[`cinematic-zoom`](https://hyperframes.heygen.com/catalog/blocks/cinematic-zoom)                                                                                         | [`transitions-push`](https://hyperframes.heygen.com/catalog/blocks/transitions-push)、[`transitions-cover`](https://hyperframes.heygen.com/catalog/blocks/transitions-cover)   | 0.3–0.5 s  |
| 高（促销、音乐、发布） | [`ridged-burn`](https://hyperframes.heygen.com/catalog/blocks/ridged-burn)、[`glitch`](https://hyperframes.heygen.com/catalog/blocks/glitch)、[`chromatic-radial-split`](https://hyperframes.heygen.com/catalog/blocks/chromatic-radial-split) | [`transitions-scale`](https://hyperframes.heygen.com/catalog/blocks/transitions-scale)、[`transitions-light`](https://hyperframes.heygen.com/catalog/blocks/transitions-light) | 0.15–0.3 s |

Shader blocks 逐像素扭曲变形两景；交接本身就是高潮时用它们。CSS blocks 更轻，适合普通换景。全部在 [catalog](https://hyperframes.heygen.com/catalog/blocks/cross-warp-morph)；不在其中的名字（如 `page-curl`）会让 agent 猜测。

**不要要求一景淡出再下一景淡入。** 渲染成中间下沉的跳切。转场就是退出：要求「`cross-warp-morph` from scene 1 to scene 2」。

> [练习：Camera and transitions](https://hyperframes.heygen.com/lessons/camera-and-transitions)
>
> 免费 16 分钟课：短片、测验与可试 brief。给切命名：hard cut 是瞬间切换，match cut 把动作带过切点，zoom cut 推进再拉回。

## 相关

- [用分镜规划场景](./design-systems.md#storyboards)
- [加旁白、音乐与声音](./media-and-audio.md)
- [完整成片：从提示词到渲染](./capstone.md)

## 运动手感用词

描述运动该*感觉*如何，agent 会选匹配的 GSAP ease：

| 这样说   | Agent 用      | 手感           |
| -------- | ------------- | -------------- |
| smooth   | `power2.out`  | 自然减速       |
| snappy   | `power4.out`  | 快而果断       |
| bouncy   | `back.out`    | 过冲再落稳     |
| springy  | `elastic.out` | 振荡到位       |
| dramatic | `expo.out`    | 起势快、滑翔长 |
| dreamy   | `sine.inOut`  | 慢、对称       |

**时序速记：** fast（0.2s）= 能量，medium（0.4s）= 专业，slow（0.6s）= 奢华，very slow（1–2s）= 电影感。

每个词的渲染——同一动作，只换 ease：

<video src="https://static.heygen.ai/hyperframes-oss/docs/images/prompting/ease-power2-out.mp4#t=0.1" autoPlay muted loop playsInline preload="metadata" aria-label="smooth preview" />

smooth `power2.out`

<video src="https://static.heygen.ai/hyperframes-oss/docs/images/prompting/ease-power4-out.mp4#t=0.1" autoPlay muted loop playsInline preload="metadata" aria-label="snappy preview" />

snappy `power4.out`

<video src="https://static.heygen.ai/hyperframes-oss/docs/images/prompting/ease-back-out.mp4#t=0.1" autoPlay muted loop playsInline preload="metadata" aria-label="bouncy preview" />

bouncy `back.out`

<video src="https://static.heygen.ai/hyperframes-oss/docs/images/prompting/ease-elastic-out.mp4#t=0.1" autoPlay muted loop playsInline preload="metadata" aria-label="springy preview" />

springy `elastic.out`

<video src="https://static.heygen.ai/hyperframes-oss/docs/images/prompting/ease-expo-out.mp4#t=0.1" autoPlay muted loop playsInline preload="metadata" aria-label="dramatic preview" />

dramatic `expo.out`

<video src="https://static.heygen.ai/hyperframes-oss/docs/images/prompting/ease-sine-inout.mp4#t=0.1" autoPlay muted loop playsInline preload="metadata" aria-label="dreamy preview" />

dreamy `sine.inOut`

## 相关主题

- [完整成片，逐条提示词](./capstone.md)
- [色彩、效果、3D 与生成艺术](./color-grading.md)
- [文字、字幕与代码上屏](./captions-catalog.md)

---

**原文：** [Ask for smooth motion and transitions](https://hyperframes.heygen.com/prompting/motion)  
**源文件：** `_raw/prompting__motion.md`
