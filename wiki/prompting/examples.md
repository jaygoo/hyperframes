# 已验证示例提示词

> 本页视频所用的提示词，以及每条运行时共用的运动前言。

真实提示词与它们做出的结果。对照[六段骨架](./overview.md#强提示词的形态)、[该指定多少](./overview.md#该指定多少)，以及它所映射的[用词表](./motion.md#运动手感用词)或[完整视觉规格](./color-grading.md#high-fidelity-looks)来读。读每条时找出骨架各部分。

下面每支视频都由提示词**加上下一段共用前言**做成。两段都要复制——先前言，再提示词——再换成你自己的文案、颜色与输入。只贴提示词会得到不同视频，因为运动语法在前言里，不在各条里。

> [!NOTE]
>
> **共用前言——粘贴到本页任一条提示词之上。** 它承载[运动规则](./motion.md)，让各条提示词保持可读。每条都要求密度契约（一个展示尺度的焦点元素、各自线索上的支撑元素、常驻 chrome）、三层景深与视差、在一条连续不落定的镜头下、入场错开偏移短于它们所偏移的动画、过冲只用于 transform，以及环境 idle 而非冻结尾帧。每条提示词*单独*声明的是其 **spectacle beat**——那一个夸张时刻，放在作品挣得它的位置。该条款承重：未命名的爆发会被丢掉——计数增长的 confetti 在写明之前就发生过。

### 带 registry blocks 与源材料

<details>
<summary>统计计数增长</summary>

> 6-second 1920x1080 video, dark navy background. Beat 1 (0-1s): label "ARR" fades up small, top-center. Beat 2 (1-4s): a giant number counts up to \$4.2M with an odometer roll, easing out as it lands. Beat 3 (4-6s): "+312% YoY" stamps in below in green, then everything settles into a gentle ambient idle (subtle breathing scale, slow particle drift). Use the `apple-money-count` registry block as base. No narration. **Spectacle beat:** On the land at 4s, a burst of \~60 paper money notes erupts from behind the numeral and flutters down, seeded so every render is identical, settled by 5.5s — the one exaggeration.

<video aria-label="Example stat countup" src="https://static.heygen.ai/hyperframes-oss/docs/images/prompting/example-stat-countup.mp4#t=0.1" loop playsInline preload="metadata" />

_由上面的提示词渲染，未编辑。_

</details>

<details>
<summary>动画社交帖</summary>

> 7-second 1080x1350 vertical video. A real tweet card (handle @hyperframes, text "we render video from HTML now. no timeline UI. just code.") slides up over a soft animated gradient, likes counter ticks 0→1.2K, then the card tilts in 3D and a highlight sweeps the second sentence. Hold on the card at the end with a subtle ambient idle (slow breathing scale). Use the `x-post` and `vfx-liquid-background` registry blocks. No narration, no image or media files. **Spectacle beat:** When the like count lands, the heart pops to 1.6× with a radial burst of \~24 seeded particles and settles — one moment, nothing else exaggerated.

<video aria-label="Example tweet" src="https://static.heygen.ai/hyperframes-oss/docs/images/prompting/example-tweet.mp4#t=0.1" loop playsInline preload="metadata" />

_由上面的提示词渲染，未编辑。_

</details>

<details>
<summary>地图航线</summary>

> 8-second 1920x1080 video. Dark world map, a glowing arc animates from San Francisco to Tokyo over 3s, destination pin drops with a pulse, then camera zooms into Tokyo and the label "LATENCY: 89ms" types on. Use the `nyc-paris-flight` registry block as the base pattern, restyle to teal on charcoal. No narration. **Spectacle beat:** The destination pin's landing fires a triple concentric shockwave that expands past the label and fades, with a brief chromatic split on the pin.

<video aria-label="Example map route" src="https://static.heygen.ai/hyperframes-oss/docs/images/prompting/example-map-route.mp4#t=0.1" loop playsInline preload="metadata" />

_由上面的提示词渲染，未编辑。_

</details>

<details>
<summary>带 shader 转场的 Logo sting</summary>

> 5-second 1920x1080 logo sting. Beat 1 (0-2s): the word "ACME" assembles from scattered particles. Beat 2 (2-3s): full-frame `swirl-vortex` shader transition. Beat 3 (3-5s): logo lockup + tagline "Ship faster." settles on white and holds with a subtle ambient idle. Use `code-particle-assemble` for the assembly. **Spectacle beat:** The particle assembly IS the spectacle — \~1200 seeded particles converging with visible motion trails, and a single bloom flash on the frame the wordmark completes.

<video aria-label="Example logo sting" src="https://static.heygen.ai/hyperframes-oss/docs/images/prompting/example-logo-sting.mp4#t=0.1" loop playsInline preload="metadata" />

_由上面的提示词渲染，未编辑。_

</details>

<details>
<summary>从 URL 做产品发布</summary>

> Make a 45-second 1920x1080 launch video for [https://linear.app](https://linear.app). Energetic but minimal, use the site's own palette and screenshots. Structure: hook stating the problem, 3 feature beats with UI captures and one-line captions, end card with logo + "Try it free". Female TTS voice, confident tone, subtle electronic BGM under -18dB. **Spectacle beat:** One exaggerated moment: the end card's logo lands with a bloom flash and a fast light-sweep across the wordmark. Feature beats stay restrained.

<video aria-label="Example product launch" src="https://static.heygen.ai/hyperframes-oss/docs/images/prompting/example-product-launch-v2.mp4#t=0.1" loop playsInline preload="metadata" />

_由上面的提示词渲染，未编辑。_

</details>

<details>
<summary>从粘贴文本做讲解片</summary>

> Turn this into a \~60-second 1080x1920 vertical explainer: \[paste your text]. One idea per scene, big typography, diagrams over stock footage, brand color #FF5533 on off-black. Male TTS voice, calm. Embedded captions, keywords highlighted in the brand color. **Spectacle beat:** One exaggerated moment: the final CTA's key phrase slams in at 1.5× with a chromatic split that resolves in 0.2s. Every other scene stays typographically calm.

有逐字脚本时，最终时长跟随旁白——要求「\~60 seconds」，不要精确 60。

<video aria-label="Example explainer" src="https://static.heygen.ai/hyperframes-oss/docs/images/prompting/example-explainer-v2.mp4#t=0.1" loop playsInline preload="metadata" />

_由上面的提示词渲染，未编辑。_

</details>

<details>
<summary>GitHub PR 揭晓</summary>

> Make a 30-second 1920x1080 feature-reveal video from \[PR URL]. Lead with what users get, not the diff; show the key code change with the `code-diff` block for one beat only; end on version number + repo URL. No narration, kinetic captions instead. **Spectacle beat:** The added line in the diff ignites — a green light-sweep travels its length and the line blooms as the camera settles on it.

<video aria-label="Example PR video" src="https://static.heygen.ai/hyperframes-oss/docs/images/prompting/example-pr-video-v2.mp4#t=0.1" loop playsInline preload="metadata" />

_由上面的提示词渲染，未编辑。_

</details>

<details>
<summary>节拍同步幻灯片</summary>

> 20-second 1080x1080 video. Resolve a dark, driving electronic track and cut to its analyzed beat grid — one image per bar, punch-in on downbeats, whip-pan transitions on phrase changes. Generate the eight images rather than using stock: brutalist concrete details as high-contrast monochrome abstracts, one consistent visual language across all eight, each carrying a single cyan light thread. Chrome: a `PLATE 0N/08` counter. End card "CAST IN PLACE" in condensed caps over a hard-edged opaque scrim, with the sub-line "EIGHT SURFACES · ONE HUNDRED BPM". No TTS. **Spectacle beat:** On the loudest downbeat, one image punches to 1.25× with an RGB channel split that snaps back on the next beat. The other cuts stay clean.

<video aria-label="Example music slideshow" src="https://static.heygen.ai/hyperframes-oss/docs/images/prompting/example-music-slideshow-v2.mp4#t=0.1" loop playsInline preload="metadata" />

_由上面的提示词渲染，未编辑。_

</details>

### 自由发挥——无 blocks，手写 HTML/CSS/SVG/GSAP

<details>
<summary>动能引用</summary>

> 12-second 1920x1080 video, off-white background. The quote "Simplicity is the ultimate sophistication" builds word by word in massive black serif type, each word snapping in with a slight overshoot; "sophistication" lands last in italic with a hand-drawn underline drawing on. Attribution "— Leonardo da Vinci" fades in small, bottom-right, at 9s. Settle into a barely-visible ambient idle to the end. No audio. **Spectacle beat:** The final word lands 1.4× oversized with an ink-bleed bloom before settling to its true size — the sentence's payoff.

<video aria-label="Example kinetic quote" src="https://static.heygen.ai/hyperframes-oss/docs/images/prompting/example-kinetic-quote-v2.mp4#t=0.1" loop playsInline preload="metadata" />

_由上面的提示词渲染，未编辑。_

</details>

<details>
<summary>倒计时标题卡</summary>

> 6-second 1920x1080 video. Numbers 3, 2, 1 each fill the frame for one second — each number wipes in with a diagonal mask and its background alternates black/white with inverted text. At 3s the frame slams to "LAUNCH DAY" in condensed caps with a screen-shake, holds with a subtle grain flicker. No audio. **Spectacle beat:** The frame snap at 3s is the moment — a hard white flash frame and a 1.5° rotation kick settling in 0.25s.

<video aria-label="Example countdown" src="https://static.heygen.ai/hyperframes-oss/docs/images/prompting/example-countdown.mp4#t=0.1" loop playsInline preload="metadata" />

_由上面的提示词渲染，未编辑。_

</details>

<details>
<summary>柱状图赛跑</summary>

> 10-second 1920x1080 video, dark slate background. Title "Top languages 2026" top-left. Five horizontal bars (Python, TypeScript, Rust, Go, Java) grow from zero with staggered starts, overtaking each other twice mid-animation; each bar has a right-edge value label counting up to its final %. End state holds 2s with the leader pulsing once. Hand-draw everything — no chart library. No audio. **Spectacle beat:** The leader's single end pulse is the moment — a +16px overshoot and a bright cap flare, returning to rest exactly on the last frame.

<video aria-label="Example bar race" src="https://static.heygen.ai/hyperframes-oss/docs/images/prompting/example-bar-race.mp4#t=0.1" loop playsInline preload="metadata" />

_由上面的提示词渲染，未编辑。_

</details>

<details>
<summary>前后对比分屏</summary>

> 8-second 1920x1080 video. Vertical split: left half labeled "BEFORE" shows a cluttered mock UI (grey, 12 overlapping windows drawn in CSS), right half "AFTER" shows one clean card. Both halves settle within the first second. A vertical divider line sweeps left to right at 4s, wiping the clutter into the clean state across the full frame. End on "One tool." centered. No audio. **Spectacle beat:** The divider's wipe is the moment — a bright scan-line travels the split with a bloom as it crosses, and the AFTER half resolves behind it.

<video aria-label="Example before after" src="https://static.heygen.ai/hyperframes-oss/docs/images/prompting/example-before-after.mp4#t=0.1" loop playsInline preload="metadata" />

_由上面的提示词渲染，未编辑。_

</details>

<details>
<summary>加载环 → 揭示</summary>

> 7-second 1920x1080 video, black background. A thin white progress ring draws from 0° to 360° over 4s while a percentage counter (0→100) ticks in the center in mono type, matching the arc exactly. Ring and counter fade out fully by 4.2s; at 4.2s the ring bursts outward into short radial dashes and "READY." stamps into the center, then holds with a subtle ambient idle (slow breathing scale). No audio. **Spectacle beat:** The ring's completion at 100% detonates — it flashes white, expands past frame, and the reveal rides that expansion out.

<video aria-label="Example loader ready" src="https://static.heygen.ai/hyperframes-oss/docs/images/prompting/example-loader-ready.mp4#t=0.1" loop playsInline preload="metadata" />

_由上面的提示词渲染，未编辑。_

</details>

<details>
<summary>3D 卡片（Three.js）</summary>

> 9-second 1920x1080 video, light warm cream background. Build the scene in Three.js via the adapter: three rounded card meshes labeled "Design", "Build", "Ship" lie flat on the ground plane, camera at a fixed 3/4 isometric angle, soft directional light + ambient so the cards cast soft shadows. One at a time each card lifts and straightens upright to face the viewer center-frame while the other two slide apart and dim; then it returns. Finish with all three standing upright in a row by 8.5s, hold with a subtle ambient idle. All easing power3.inOut. No audio. **Spectacle beat:** As the cards rise into their stack, a single specular sweep rakes across all three faces in sequence, catching each edge.

<video aria-label="Example 3D cards" src="https://static.heygen.ai/hyperframes-oss/docs/images/prompting/example-3d-cards.mp4#t=0.1" loop playsInline preload="metadata" />

_由上面的提示词渲染，未编辑。_

</details>

<details>
<summary>SVG 描边 Logo 揭示</summary>

> 6-second 1920x1080 video, deep green background. A minimal mountain-range logo draws on as an SVG stroke over 2.5s, then the stroke fills with cream, the wordmark "NORTHTRAIL" letterspaces in beneath it, and a thin rule expands from center. Hold the last 1.5s with a subtle ambient idle. No audio. **Spectacle beat:** The stroke's completion is the moment — the drawn path flares once along its whole length, then the fill floods from that flare.

<video aria-label="Example svg logo" src="https://static.heygen.ai/hyperframes-oss/docs/images/prompting/example-svg-logo.mp4#t=0.1" loop playsInline preload="metadata" />

_由上面的提示词渲染，未编辑。_

</details>

<details>
<summary>换词标题</summary>

> 8-second 1920x1080 video, white background. Static sentence "Make it \_\_\_." in huge black type stays centered while the blank cycles through "faster", "simpler", "yours" — each swap flips vertically like a split-flap board, 1.5s apart, with a slight blur on motion. Final word "yours." lands in orange and the period pops. No audio. **Spectacle beat:** The last swap lands hardest — that word arrives 1.3× behind a motion-blur streak that resolves as it settles.

<video aria-label="Example word swap" src="https://static.heygen.ai/hyperframes-oss/docs/images/prompting/example-word-swap.mp4#t=0.1" loop playsInline preload="metadata" />

_由上面的提示词渲染，未编辑。_

</details>

<details>
<summary>统计瓷片仪表盘</summary>

> 10-second 1920x1080 video, near-black background. Four stat tiles slide up in a 2x2 grid, staggered: "99.99% uptime", "42ms p50", "18M req/day", "0 incidents". Each tile's number counts or decrements to its value with its own easing; sparklines draw underneath in teal. At 8s the grid scales back and "Built to hold." fades in above. No audio. **Spectacle beat:** When the fourth tile lands, all four numerals flare in unison for three frames — one synchronized accent, then back to restrained idles.

<video aria-label="Example data ticker" src="https://static.heygen.ai/hyperframes-oss/docs/images/prompting/example-data-ticker.mp4#t=0.1" loop playsInline preload="metadata" />

_由上面的提示词渲染，未编辑。_

</details>

<details>
<summary>竖屏社交钩子</summary>

> 9-second 1080x1920 vertical video, charcoal background. Social-style hook: "nobody talks about this" types on center in bold white, then each following phrase replaces it on a hard cut every 1.5s — "it's not your code", "it's your prompts", "here's the fix" — with yellow highlight bars behind key words, alternating tilt. Last phrase holds with an arrow-down bounce. No audio. **Spectacle beat:** The final phrase is the payoff — it slams in at 1.35× with a three-frame shake and a chromatic split that resolves fast.

<video aria-label="Example vertical hook" src="https://static.heygen.ai/hyperframes-oss/docs/images/prompting/example-vertical-hook.mp4#t=0.1" loop playsInline preload="metadata" />

_由上面的提示词渲染，未编辑。_

</details>

## 相关主题

- [文字、字幕与代码上屏](./captions-catalog.md)
- [把 GitHub PR 做成视频](../guides/pr-to-video.md)
- [用 AI 做讲解片](../guides/faceless-explainer.md)

---

**原文：** [Verified example prompts](https://hyperframes.heygen.com/prompting/examples)  
**源文件：** `_raw/prompting__examples.md`
