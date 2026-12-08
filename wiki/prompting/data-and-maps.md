# 把数据做成动画视频

> 提示词驱动的动画图表、计数增长统计与地图——高亮区域、画流向、定气泡大小——或手绘图表以获得完全控制。

转场可以指向一个数字，但动画图表或计数增长展示的是数字本身。本页覆盖图表、计数器与地图。

数字与地理是「什么数据」与「怎么动」要分开决策的两类题材。[Data](https://hyperframes.heygen.com/catalog/blocks/data-chart) blocks 给你可喂数值的精致图表或地图；计数增长 [showcase](https://hyperframes.heygen.com/catalog/blocks/apple-money-count) blocks 处理里程表与flourish 时刻。这里的一切都接到[一次性提示词骨架](./overview.md#强提示词的形态)——数据放进「copy」槽，block 名放进「technique」。

### 图表：点名 block，或手绘

做图表有两种方式，差别在控制权：

- **点名 [`data-chart`](https://hyperframes.heygen.com/catalog/blocks/data-chart)** 得到内置动画柱+线图表——错开显现、数值标签、纽时风格排版——再喂你的数字。快、一致、无设计决策。
- **说 "hand-draw everything — no chart library"** 让 agent 用内联 SVG 与 GSAP 自建图表。你放弃 block 的抛光，换来对形状、运动与布局的完全控制——动画中超车的柱赛、与计数器同步画出的弧、任何库都没有的布局。

数据可内联或文件。小序列直接写进提示词；CSV 被引用并在构建时解析（保持确定性——不要[渲染时拉取](../concepts/determinism.md)）。

> 12-second 1920x1080 video. Title "Most-used languages" with the subtitle "share of respondents, 2026 survey". Turn this into an animated bar chart with a staggered reveal and value labels counting up on each bar, each label suffixed `%`:
>
> ```
> Python 41, TypeScript 33, Rust 19, Go 14, Java 9
> ```
>
> Use the `data-chart` registry block. No audio.

<video aria-label="Chart languages" src="https://static.heygen.ai/hyperframes-oss/docs/images/prompting/chart-languages.mp4#t=0.1" loop playsInline preload="metadata" />

_由上面的提示词渲染，未编辑——标签在计数，下一根柱已在生长。_

> 10-second 1920x1080 video, dark slate background. Title "Top languages 2026" top-left. Five horizontal bars (Python, TypeScript, Rust, Go, Java) grow from zero with staggered starts, overtaking each other twice mid-animation; each bar has a right-edge value label counting up to its final %. End state holds 2s, alive — the leader pulses once, timed to finish exactly on the last frame, never a frozen tail. Hand-author the marks (no chart library) and make them _look_ hand-drawn: wobbly ink strokes, not clean rectangles. Say which two pairs overtake and when, or the reveal will land on a different number of crossings each run. No audio.

<video aria-label="Barrace handdrawn" src="https://static.heygen.ai/hyperframes-oss/docs/images/prompting/barrace-handdrawn.mp4#t=0.1" loop playsInline preload="metadata" />

_由上面的提示词渲染，未编辑——手绘墨迹，无图表库；名次交换两次。_

**要么点名 block，要么明确退出——不要暗示。** 未做决定的 “Animate this data” 会在通用 block 与即兴布局之间漂。

- **避免：** `animate this CSV as a chart`
- **改用：** `turn this CSV into an animated bar chart — use the data-chart registry block` **或** `…hand-draw everything, no chart library`

**按你要的动画格式化数字。** 里程表计数需要固定数位列；`$0 → $4.2M` 会逼出尴尬的 `$0.0M` 起势。

- **避免：** `counts from $0 to $4.2M`
- **改用：** `counts up to $4.2M`

### 计数增长统计

单个英雄数字用 [`apple-money-count`](https://hyperframes.heygen.com/catalog/blocks/apple-money-count)——Apple 风格金融计数器：从 $0 滚动、闪绿、爆出钱币图标带音效。要那种 flourish 就点名它；要自有字体的素数字就手绘。

> 6-second 1920x1080 video, dark navy background. Beat 1 (0-1s): label "ARR" fades up small, top-center. Beat 2 (1-4s): a giant number counts up to \$4.2M with an odometer roll, easing out as it lands. Beat 3 (4-6s): "+312% YoY" stamps in below in green, then settles into a gentle ambient idle. Use the `apple-money-count` registry block as base. No narration.

<video aria-label="Money count" src="https://static.heygen.ai/hyperframes-oss/docs/images/prompting/money-count.mp4#t=0.1" loop playsInline preload="metadata" />

_由上面的提示词渲染，未编辑。_

### 地图：问题匹配地图

每个地图 block 回答不同地理问题。说清地图*用来做什么*，并点名匹配的 block：

| 你想…                         | 点名这个 block                                                                 | 时长 |
| ----------------------------- | ------------------------------------------------------------------------------ | ---- |
| 按值给美国州上色（分级设色）  | [`us-map`](https://hyperframes.heygen.com/catalog/blocks/us-map)               | 12s  |
| 按值给美国城市定气泡大小      | [`us-map-bubble`](https://hyperframes.heygen.com/catalog/blocks/us-map-bubble) | 12s  |
| 画美国城市间连接（起点→终点） | [`us-map-flow`](https://hyperframes.heygen.com/catalog/blocks/us-map-flow)     | 12s  |
| 把美国州画成等权六边形网格    | [`us-map-hex`](https://hyperframes.heygen.com/catalog/blocks/us-map-hex)       | 10s  |
| 按自治区给西班牙上色          | [`spain-map`](https://hyperframes.heygen.com/catalog/blocks/spain-map)         | 12s  |
| 逐国给世界上色                | [`world-map`](https://hyperframes.heygen.com/catalog/blocks/world-map)         | 14s  |

美国地图编码可组合——要求「给州上色*并*在两城之间画流」会得到一个 composition：agent 在源码里把 blocks 合并到共享投影上，使弧精确落在分级设色的州上。

> 12-second 1920x1080 video. A US choropleth shades states by adoption rate with staggered reveals and a gradient legend, then connection arcs draw between San Francisco, Austin, and New York. Use the `us-map` and `us-map-flow` registry blocks. No audio.

<video aria-label="Validate us map flows" src="https://static.heygen.ai/hyperframes-oss/docs/images/prompting/validate-us-map-flows.mp4#t=0.1" loop playsInline preload="metadata" />

_由上面的提示词渲染，未编辑。_

> [!NOTE]
>
> 地图 blocks 在运行时从 CDN 取地理数据，这违反确定性渲染规则——agent 会把投影后的几何烘焙进 composition。你不必要求这一步；这是正确构建地图的一部分。

**选定编码，不要只说「map」。** 分级设色（颜色）、气泡（大小）、六边形（等权）与流（弧）用同一数据讲不同故事。

- **避免：** `put California's number on a US map`
- **改用：** `size each city as a proportional bubble` → `us-map-bubble`，或 `shade each state by value` → `us-map`

**点名该区域的 block。** 分级设色是区域专用并带烘焙投影（`spain-map` 是 D3 conic conformal，`world-map` 是 Natural Earth）——没有通用「任意国家」地图。

- **避免：** `a map of Spain's regions`（投影与地理留给运气）
- **改用：** `use the spain-map registry block`

### 航线与航班

点对点旅程——路线在地图上画出并带降落 beat——用 [`nyc-paris-flight`](https://hyperframes.heygen.com/catalog/blocks/nyc-paris-flight)：Apple 风格航班动画，飞机从纽约→巴黎，带标记圆、降落 pop 与音效。以它为底，在提示词里改终点。

> 6-second 1920x1080 video. A realistic map with a plane flying between two cities, a marker circle at the origin, and a landing pop at the destination. Use the `nyc-paris-flight` registry block as base — the route runs New York (JFK) → Paris (CDG), labelled at both ends. Keep the block's own title card and route ticks. End on the settled map, not on the block's white-out hand-off frame. No audio.

<video aria-label="Flight route" src="https://static.heygen.ai/hyperframes-oss/docs/images/prompting/flight-route.mp4#t=0.1" loop playsInline preload="metadata" />

_由上面的提示词渲染，未编辑。_

**航线是带载具的流，不是静态弧。** 只要画出的弧、不要飞机与声音，那是 `us-map-flow`；要旅程表演，那是 `nyc-paris-flight`。

- **避免：** `draw a line from NYC to Paris`（在仅弧与完整航班之间歧义）
- **改用：** `a plane flies the route with a landing pop` → `nyc-paris-flight`

### 下一步

- [一次性提示词解剖](./overview.md#强提示词的形态)——骨架，以及为何里程表需要固定数位列。
- [可复制示例](./examples.md)——可改编的柱赛与统计瓷片提示词。
- [生成艺术](./color-grading.md#generated-artwork)——手绘 HTML/CSS/SVG 何时出彩、何时不行。
- [该指定多少](./overview.md#该指定多少)——何时点名 block、何时手绘。

> [!NOTE]
>
> **在真实成片里**：[完整成片](./capstone.md) 的 Measure 与 Everywhere 区域就是本页从头到尾：`data-chart` 柱从时间线导线升起，英雄计数落地，然后同一根线变成 `world-map` block 上真实云渲染区域的大圆航线（从成片切出，见下）。

这是[完整压轴提示词](./capstone.md#the-prompt-word-for-word)里买下这一段的条款——可直接抬到你自己视频里的提示词语言：

> **Measure (14–21s).** The wire becomes a chart baseline (same line, same thickness — no cut): adapt the **`data-chart` registry block** — six labeled bars rise from the wire itself on spoken cues while a hero numeral counts up beside them in huge tabular mono: **50+ CATALOG BLOCKS** (the real registry count) \[…]
>
> **Everywhere (21–28s).** The wire arcs and the ground falls away: adapt the **`world-map` registry block** — the dotted world map scrolls beneath while the wire becomes a great-circle route arcing across it. Real render infrastructure, truthfully labeled: pulses light up at AWS and Google Cloud regions (US-EAST-1 · EU-WEST-1 · AP-SOUTH-1) with a "CLOUD RENDER · LAMBDA + CLOUD RUN" kicker \[…]

<video aria-label="Capstone region data map" src="https://static.heygen.ai/hyperframes-oss/docs/images/prompting/capstone-region-data-map.mp4#t=0.1" loop playsInline preload="metadata" />

_该条款的渲染——从成品切出的区域。_

## 相关主题

- [完整成片，逐条提示词](./capstone.md)
- [Animated Bar Chart](https://hyperframes.heygen.com/catalog/components/animated-bar-chart)
- [用 AI 做讲解片](../guides/faceless-explainer.md)

---

**原文：** [Turn data into an animated video](https://hyperframes.heygen.com/prompting/data-and-maps)  
**源文件：** `_raw/prompting__data-and-maps.md`
