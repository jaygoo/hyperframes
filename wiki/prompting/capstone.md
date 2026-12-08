# 一部完整片子，逐条提示词

> 一条提示词、一次不间断镜头运动，把本指南中的每项技法合进一部约 62 秒的片子。

<video controls muted loop playsinline preload="metadata" src="https://static.heygen.ai/hyperframes-oss/docs/images/prompting/capstone-timeline-default-v2.mp4#t=0.1" />

_"The Timeline" — 1920×1080，约 62 秒，一条提示词，一次不间断镜头运动，未经剪辑。_

一条提示词做成了这部片。事后没有剪切或拼接。提示词要求约 60 秒；成片回到 1:02，因为收尾 lockup 多留了两秒呼吸。

片子的一些局部出现在各主题页作示例；下方表格说明每一段对应哪一页。本页是把碎片合成一部 composition 的地方。

## 想法

概念就是产品本身。观众沿着一条字面时间轴旅行——HyperFrames 所建立的东西——从第一个键入字符到成品 MP4。

片中一切为真。真实的目录数量、真实的云区域、真实的产品表面。素材以工具正在处理的材料出现，而不是证言。

而且这部片没有“场”。只有一个宽世界，以及一台穿过它的镜头。这是本页最大的一课。

> [练习：分层一个镜头](https://hyperframes.heygen.com/lessons/layer-a-shot)
>
> 免费 10 分钟课：短片、测验与可试 brief。按顺序用四层发送一个镜头：分镜、节奏、镜头与转场，再是运动与收尾。

## 为什么前两次构建失败

这部 capstone 更早的两次构建通过了所有检查，却仍未通过审阅。

第一次像稀疏帧漂在虚空里。第二次是打扮精致的幻灯片：独立场景、硬切、运动困在每帧内部。

加更多动画不是解药。真正修好的是写进提示词的**摄影合同**。三条规则：

**一台镜头，停留与扫过。** 镜头在一个宽世界里以一次不间断运动推轨。节奏与连续性同等重要。镜头在区域间扫过，再缓到真正完全停下。它停约两秒，让该区要点落地：计数完成、kicker 盖章、说出的关键词。然后再加速离开。停留赋予扫过意义。没有停顿，强调会在运动中死去。停留期间世界仍在解析，因此镜头休息，片子从不冻住。

**区域靠抵达改变，而不是靠切。** 下一区在镜头到达前已出现在画框边缘。上一区靠视差离开，而不是淡出。

**没有幻灯片写法。** 没有任何东西居中淡入、坐住、再淡出。没有区域读起来像镜头碰巧经过的静态幻灯片。没有只是原地空转的运动。

还有三样东西永不离开画面。**线（wire）** 是一条连续线，也就是时间轴本身。它变成图表基线、地图弧线、波形，再变成 3D 线圈。**标尺（ruler）** 是顶部的 chrome 条。其播放头跟踪片子真实播放时间。**主角** 是开场键入的 `<div class="clip">`。它沿线穿过每个区域，最终被渲染出来。

这些都不会自己发生。Linter 能检查时间轴是否有效。只有提示词能要求摄影术。

## 提示词原文

下面是完整提示词，未改写、未删减。故意很长。这就是电影级请求在每条从句都有职责时的样子。它写在 [高保真 look](./color-grading.md#high-fidelity-looks) 的细节级别：确切 hex、确切时机、命名 easing、文案逐字引用。

有三条事后补上。帧审阅抓住了 builder 的漂移，于是收紧提示词并补丁片子以匹配：

- chip 必须绑定到线的实际路径几何，不能只漂在线附近。
- mural 必须钉死在位，由 iris 揭示，并以淡出离开。
- 在 Depth 区，线圈必须从线卷出再卷回。chip 必须以真实深度遮挡从 3D 形体后穿过，而不是浮在上面。

这就是 [迭代](./overview.md) 所教的发现-收紧循环，用在提示词本身，使下次运行不能回退。

> Make a ~60-second 1920x1080 promo film for HyperFrames — the open-source framework that turns hand-authored HTML and GSAP animation into deterministic, frame-accurate video. The film's concept IS the product: the viewer travels along one literal timeline — the thing HyperFrames is built on — from the first typed character to the finished MP4. Everything true, nothing invented: real catalog counts, real cloud regions, real product surfaces.
>
> **Design system: the provided `frame.md` is the single source of brand truth — read it first and obey it exactly.** It is the real HyperFrames brand (by HeyGen), dark-first: flat near-black ground (`--page-bg` `#0a0a0a`), greyscale text hierarchy (`#fafafa` / `#a1a1aa` / `#71717a`), and **mint `#3CE6AC` used sparingly as the single accent — mint means go / primary / active**. The mint→cyan gradient (`#3CE6AC → #00E3FF`) appears in exactly one place in the whole film: the final CTA lockup. Typography from the file: **ABC Solar Display 700** for the display lockups ("WRITE HTML." / "WRITE HTML. RENDER VIDEO."), **TT Norms Pro** for everything else, **TT Norms Pro Mono** for all machine-flavored text (code, commands, timecodes, counts, region labels) with `tabular-nums`. Sentence case everywhere except small uppercase letter-spaced eyebrows. Glass surfaces use the file's `--glass-*` tokens with real backdrop blur. Radii, borders, shadows, and easing curves come from the file's tokens (`--ease-out-quint` entrances, `--ease-spring` count-bumps). Font files are provided as woff2 assets — bundle them, don't fetch from the network.
>
> **Cinematography contract (the most important section — this is what the film lives or dies on):**
>
> - ONE continuous camera journey with a dwell-and-sweep rhythm. The whole film is a single wide world (one large scene space) that the camera dollies across — left to right, with occasional push-ins and one descent — in one unbroken move with NO hard cuts anywhere except inside the two sanctioned seam moments named below. The rhythm: the camera SWEEPS between regions, then eases to a genuine REST at each region's hero moment — a full stop of roughly 1.5–2.5 seconds while the main point lands (the hero count completing, the kicker stamping, the spoken caption line, the check completing) — then accelerates away. The dwell is what gives the sweep meaning: without the rest, emphasis dies mid-motion. During a dwell the WORLD keeps resolving (counters tick, labels stamp, secondary motion continues) — the camera rests, the film never freezes.
> - Scene changes happen by ARRIVING, not cutting. The next region is already visible at the edge of frame before the camera reaches it; the previous region exits by parallax, not by fade-out.
> - NO slideshow tells: no element cluster that fades in centered, sits, and fades out; no region that reads as a static slide while the camera happens to pass; no motion that is just shaking or idling in place. Motion = the camera's travel + elements entering along the direction of travel + elements the camera hands off between regions.
> - Three persistent elements thread the ENTIRE film and are never absent:
>   1. **The wire** — a 3px ink-colored horizontal line, the literal timeline. It is the film's spine: every region hangs off it, the camera follows it, and it visibly continues into the next region at all times. It may bend, split into tracks, become a waveform, arc across a map, spiral into 3D — but it is always the same continuous line.
>   2. **The ruler** — a thin frame-ruler chrome strip across the top: tick marks, a running timecode, and a playhead marker that advances in sync with the film's actual playback time (at t=30s the playhead is at 30s). The ruler is the product's own UI language and it never leaves.
>   3. **The clip card** — the `<div class="clip">` typed in the opening travels the whole journey: it slides onto the wire as a clip chip after being typed, rides ahead of the camera between regions (handing itself off — visible leaving one region and arriving in the next), and is the thing that finally renders at the end. It is the protagonist. **The chip sits ON the wire at every moment: bind its position to the wire's actual path geometry (sample the drawn path, seek-safe), never keyframe it independently — through every bend, arc, waveform, and dive, the chip visibly hugs the line. A chip floating off-path breaks the story.**
>
> **Message, stated once:** "Write HTML. Render video." — opening hook and closing lockup. Arc: Type → Mount → Measure → Everywhere → Material → Surface → Rhythm → Depth → Render. Audience: developers evaluating a programmable video tool. Mood: focused build-up that keeps accelerating, resolving confident and warm at the render.
>
> **Direction (every region obeys it):**
>
> - Brand restraint per `frame.md`: the world is greyscale-on-near-black; `ground` `#0a0a0a` and mint `ink` `#3CE6AC` are declared as the two composition variables. The wire, the playhead, active chips, and each region's single hero accent are mint; everything else is the greyscale text/border hierarchy. No other hue anywhere — except cyan `#00E3FF`, which exists only inside the one sanctioned mint→cyan gradient on the final CTA.
> - VO-paced reveals: each region's elements land on their spoken cues as the camera arrives; secondary elements keep resolving while the camera is present; the region is complete just as the camera accelerates away.
> - Permanent chrome: the ruler (persistent element 2) plus a faint ink grid at ~8% opacity over the ground, everywhere in the world.
> - Density: every region fills three roles — one focal element at display scale, at least two supporting elements on their own cues, and the chrome/wire. Asymmetric compositions; display type ~a tenth of frame width; three depth layers with parallax between them (foreground elements slide past faster than the wire plane, backdrop slower — the parallax is what sells the continuous travel).
> - Negative list: no purple-blue AI gradients, no bokeh, no real browser/OS chrome screenshots, no stock photography, no third hue, no unseeded randomness, no static holds mid-film (the only near-still moment is the final lockup breath).
> - SFX from the media pipeline's library on the visual hits: keystrokes at the opening, a soft whoosh at each region handoff, ticks on counters and beat cuts, one riser into the render moment, one stamp on the lockup. All under the VO.
>
> **The journey (regions along the wire, ~timings; the camera flows through these, they are NOT cuts):**
>
> **Type (0–7s).** Black-on-charcoal close-up: a cursor types real HyperFrames markup character by character — `<div class="clip" data-start="0" data-duration="4">` and a `gsap.timeline({ paused: true })` line. As the typed line completes, the text's baseline extends and becomes **the wire** — the underline literally grows into the timeline and the camera begins its dolly along it. The typed div folds into a compact clip chip (persistent element 3) that drops onto the wire. Kinetic display type states "WRITE HTML." as the travel begins.
>
> **Mount (7–14s).** Traveling along the wire: it splits into three parallel track lanes; clip chips slide in along the direction of travel and seat onto the lanes on their spoken cues (audio track chip, video track chip, our protagonist chip among them). Small mono labels (`data-start`, `data-track-index`) tag themselves onto chips as the camera passes. The lanes merge back to one wire as the camera accelerates out.
>
> **Measure (14–21s).** The wire becomes a chart baseline (same line, same thickness — no cut): adapt the **`data-chart` registry block** — six labeled bars rise from the wire itself on spoken cues while a hero numeral counts up beside them in huge tabular mono: **50+ CATALOG BLOCKS** (the real registry count; supporting chips: 19 AGENT SKILLS · 7 RUNTIME ADAPTERS — also real). The bars recede by parallax as the camera moves on; the tallest bar's top edge hands off into the next region's horizon.
>
> **Everywhere (21–28s).** The wire arcs and the ground falls away: adapt the **`world-map` registry block** — the dotted world map scrolls beneath while the wire becomes a great-circle route arcing across it. Real render infrastructure, truthfully labeled: pulses light up at AWS and Google Cloud regions (US-EAST-1 · EU-WEST-1 · AP-SOUTH-1) with a "CLOUD RENDER · LAMBDA + CLOUD RUN" kicker — HyperFrames' actual deploy targets. The map fades away as the wire descends into the next region — the pulses hold their size until the fade; nothing on the map ever shrinks.
>
> **Material (28–39s).** The wire threads into a working canvas where footage is the material on the timeline: a real talking-head clip (generate a short clip of a person speaking one neutral line via the media pipeline's avatar video generation — it is material being processed, not a testimonial; **transcode it to HEVC `hvc1`** so the automatic proxy subsystem carries preview) sits as a clip on the wire. The order of operations IS the story: as the camera arrives and BEFORE the person speaks, the framework mattes the footage — **the background peels away via background removal**, sliding off along the travel direction and leaving the cutout standing alone on the brand ground. THEN they speak, and the main **keywords of their own line — derived from the clip's transcription — land word-synced as huge display text BEHIND the cutout**, each keyword slamming in on its spoken moment with the subject's silhouette occluding it (the two-layer text-behind-subject plate); style the keyword type by adapting a bold **catalog caption component** (`caption-kinetic-slam` or similar) at display scale. A designed lower-third chip renders behind the subject. The clip's own audio ducks the BGM briefly; the VO resumes as the camera pulls away and the worked footage recedes by parallax.
>
> **Surface (39–45s).** SANCTIONED SEAM #1: the camera pushes through an **`sdf-iris` shader transition** — the iris opens ONTO the continuation of the same wire (the wire is visible through the iris throughout; this is a lens the journey passes through, not a cut). Inside: frosted-glass inspector panels (real translucency — blur over what's behind; the product's Studio design language) hover above the wire carrying live values (`ease: power3.out`, a color token, an fps readout), over a **generated-artwork backdrop** — a flat abstract mural evoking motion trails, generated **palette-neutral (grayscale) and duotoned live by CSS** from the two variables so it re-skins with everything else. **The mural is a full-frame, screen-fixed backdrop: it never moves on screen — the widening iris circle alone reveals it already in place at full frame, it holds dead still while the wire, glass, and chip travel in front of it, and it exits by fading out. It must never slide, and the iris lens itself must render only its glowing ring — fully transparent outside the circle, no visible container.** Drifting `data-*` tags ride between mural and glass, clear of all text.
>
> **Rhythm (45–52s).** The wire becomes a waveform: **resolve the BGM first, run `hyperframes beats` on it, and drive this region on the detected grid** — the waveform pulses and compact media cards (a lyric line, a photo card, a chart flash) snap onto the wire on real analyzed beats while the camera keeps traveling; each snap gets a tick SFX. At least six beat-hits. SANCTIONED SEAM #2: the beat-hits may hard-cut card content ON the beat — the sanctioned exception, because the camera itself never stops moving through them.
>
> **Depth (52–56s).** The wire spirals off the flat plane into real 3D — a **Three.js scene via the frame adapter** (never CSS fake-3D): the camera descends following the wire as it coils around a rim-lit faceted form (ink material on charcoal), mono axis readouts landing on cue, then rises back to the plane with the wire leading the way out. The coil winds up out of the wire and collapses back onto it — its ends never float cut off in mid-air — and the protagonist chip joins the 3D scene for the crossing: it rides the wire straight through the coil's loops and passes behind the form with true depth occlusion, never floating over the geometry as a flat overlay.
>
> **Render (56–60s).** The wire's end plugs into a render chip; the protagonist clip card from the opening arrives (callback — same chip, having traveled the whole film) and snaps into it. A **seeded confetti burst** fires — mulberry32, **seed 42, each piece holding position for exactly two frames before stepping** (stop-motion feel) — and the VO lands the honest punchline: identical on every render, because determinism is the whole point. "WRITE HTML. RENDER VIDEO." locks up with the install line `npx skills add heygen-com/hyperframes`. The camera finally eases to rest — the film's only true stillness, one breath before the end.
>
> **Copy, quoted exactly:** opening "WRITE HTML." · stats "50+ CATALOG BLOCKS", "19 AGENT SKILLS", "7 RUNTIME ADAPTERS" · map kicker "CLOUD RENDER · LAMBDA + CLOUD RUN" · closing "WRITE HTML. RENDER VIDEO." + `npx skills add heygen-com/hyperframes`. The Material region's spoken line and typed code are yours to make real and legible — no lorem ipsum, no invented product claims anywhere.
>
> **Technique, pinned:** continuous world-camera via GSAP transforms (the dolly is the film); parallax layers in every region; `data-chart`, `world-map`, `sdf-iris`, and a caption component adapted from the registry; per-character typing at the open; matched-motion handoffs at every region boundary (the wire IS the match); full footage pipeline (generated clip → HEVC → auto-proxy → background removal → lower-third → word-synced captions); real beat grid from `hyperframes beats`; real Three.js via the frame adapter; seeded two-frame-hold confetti; SFX on hits; VO-paced reveals throughout.
>
> **Variables:** expose `ground` (default `#0a0a0a`) and `ink` (default `#3CE6AC`) as composition variables on the single root file, bound via CSS custom properties everywhere (including the duotoned mural), so one `--variables` call re-skins the entire journey. It will be rendered twice: the default brand palette, and a second full render with `{"ground":"#0d1420","ink":"#c8ff3d"}`.
>
> **Architecture constraint (technical):** single composition file — one `index.html`, one variable scope. The world is one wide scene space traversed by a camera transform; regions may still be timed `class="clip"` sections synchronized to the camera's arrival (so capture stays efficient), but their positions form one continuous world and the wire + ruler + protagonist chip layers persist across 100% of the film. No `data-composition-src` sub-files.
>
> **Voice & music:** confident, energetic female narration — Kokoro `af_sky`, passed explicitly via `--voice` — riding the journey's momentum (the VO never waits for the camera; the camera arrives on the VO). Driving, beat-forward electronic BGM from the catalog at the engine's default narration-bed volume; the same track feeds the Rhythm region's beat analysis.
>
> **Negatives:** no hard cuts outside the two sanctioned seams; no static regions; no shaking or idle-in-place motion passed off as energy; no hue beyond mint (cyan only inside the one CTA gradient) — and per the brand file, no purple-blue SaaS gradients ever; no stock footage or photography; no fictional stats, projects, or testimonials — every number and label must be true of HyperFrames today; no real OS/browser chrome; no unseeded randomness; none of the film is silent.

## 哪一页覆盖哪个区域

| 区域                   | 演示内容                                                                                 | 覆盖页                                                                                        |
| ---------------------- | ---------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------- |
| Type (0:00–0:07)       | 逐字符代码打字。下划线变成线。                                                           | [屏幕上的代码动画](./captions-catalog.md)、[提示词解剖](./overview.md)                        |
| Mount (0:07–0:14)      | 时间轴自己的词汇：轨道、片段、`data-*` 标签                                              | [提示词解剖](./overview.md)                                                                   |
| Measure (0:14–0:21)    | `data-chart` 区块。线作为图表基线，靠匹配运动。                                          | [把数据变成动画视频](./data-and-maps.md)、[转场](./motion.md)                                 |
| Everywhere (0:21–0:28) | `world-map` 区块。真实的 Lambda 与 Cloud Run 区域。                                      | [把数据变成动画视频](./data-and-maps.md)、[渲染与输出](../guides/rendering.md)                |
| Material (0:28–0:39)   | 素材管线，按顺序。生成片段、HEVC 代理、说话前抠底、说话人关键词砸在抠像后、lower third。 | [添加旁白、音乐与音效](./media-and-audio.md)、[文字、字幕与代码](./captions-catalog.md)       |
| Surface (0:39–0:45)    | `sdf-iris` shader 镜头、毛玻璃、调色盘中性的生成 mural。                                 | [转场](./motion.md)、[VFX 与液态玻璃](./color-grading.md)、[何时生成画作](./color-grading.md) |
| Rhythm (0:45–0:52)     | 在 `hyperframes beats` 的真实分析节拍网上切。                                            | [音乐视频与幻灯片](../guides/music-to-video.md)                                               |
| Depth (0:52–0:56)      | 经 frame adapter 的真实 Three.js。线成 3D 线圈，chip 穿环并从形体后经过。                | [运行时与 3D](./color-grading.md)                                                             |
| Render (0:56–1:02)     | 种子 confetti、两帧定格。确定性作为 punchline。                                          | [怎样要流畅运动与转场](./motion.md)                                                           |

还有三页贯穿整部片，而不是单个区域。

镜头是 [怎样要流畅运动与转场](./motion.md) 中“镜头作演员”规则推到极限。镜头不在片中。它就是片。

线、标尺与 chip 是 [分镜](./design-systems.md) 的回调装置，拉长到整段时长，而不是两帧。

而 look 在提示词里从未被描述。提示词指向 `frame.md` 品牌文件并要求严格服从。该文件持有真实 HyperFrames 设计系统：近黑底、灰阶文字层级、mint 作为唯一 go/active 强调色。ABC Solar Display 做 lockup，TT Norms Pro Mono 做机器文字。一个获准的 mint→cyan 渐变，只在收尾 CTA。品牌真相源胜过任何形容词。这就是 [品牌、模板与分镜](./design-systems.md) 的整套论点，在电影尺度上展示。

### 为什么是一个文件

HyperFrames 按 composition 文件读取 `data-composition-variables`。一个文件意味着一个变量作用域，而一个变量作用域才能让单个 `--variables` flag 重绘整段旅程。因此早期 capstone 的单文件规则仍适用：一个 `index.html`。

新变化是世界。它是一个宽场景空间，由镜头变换穿越。区域仍是定时的 `class="clip"` 段落，与镜头抵达同步，框架按其时间窗显示与隐藏。只有线、标尺与 chip 在全部 62 秒存活。见 [变量与模板](./design-systems.md)。

## 改两个颜色，重绘片子

```bash
hyperframes render --variables '{"ground":"#0d1420","ink":"#c8ff3d"}' --strict-variables
```

<video controls muted loop playsinline preload="metadata" src="https://static.heygen.ai/hyperframes-oss/docs/images/prompting/capstone-timeline-reskin-v2.mp4#t=0.1" />

_同一 composition，海军蓝与酸绿——线、标尺、图表、地图、玻璃，甚至生成 mural 都跟随覆盖。_

上一部 capstone 的 mural 技巧延续下来。画作以灰度生成，再由 `ground` 与 `ink` 驱动的 CSS 层实时双色调。连栅格也会重绘。模板帧要挺过重绘时，把颜色放在 CSS，形状放在栅格。

## 提示词实际加了什么

带着指南再读一遍提示词，它就不再像一个巨大请求。逐区看，材料你已有。那些从句并不新。它们是各章，重述为要求。

新的是连接组织，提示词的大部分词都花在这里。

- **摄影合同** 把九个 demo 融进同一空间。去掉它，你得到示例播放列表。保留它，同样九片就是一部片。
- **持久元素做交接。** 线是让每个区域*变成*下一个的技巧。同一条线是键入下划线、图表基线、地图弧、波形与 3D 线圈。chip 是贯穿九项技法的回调。标尺让片子自己的媒介可见。
- **一个品牌文件治理每个区域。** 来自十几页的九项技法看起来像同一位设计师做的。
- **一个变量作用域重绘全部。** 图表、地图、玻璃、mural 与 confetti 都响应同一组两个变量。
- **一条音轨为全部定节奏**（[添加旁白、音乐与音效](./media-and-audio.md)）。旁白提示每个区域的揭示。床底 BGM 同样喂给 Rhythm 区的节拍分析。一套 SFX 计划骑在视觉命中上：开场击键、每次交接 whoosh、计数与节拍上的 tick、进入渲染的一次 riser。

这就是本指南一直在通向的方法。先单独学每项技法。然后写那条工作不是发明零件、而是绑定它们的提示词：共享空间、共享脊柱、共享品牌、共享变量、共享时钟。

## 相关主题

- [修好渲错的片子](./overview.md)
- [规则与常见错误](./overview.md)
- [怎样要流畅运动与转场](./motion.md)
- [品牌、模板与分镜](./design-systems.md)
- [已验证示例提示词](./examples.md)
- [把数据变成动画视频](./data-and-maps.md)
- [文字、字幕与代码](./captions-catalog.md)

---

**原文：** [A full film, prompt by prompt](https://hyperframes.heygen.com/prompting/capstone)  
**源文件：** `_raw/prompting__capstone.md`
