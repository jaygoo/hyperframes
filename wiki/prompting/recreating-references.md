# 复刻你看过的东西

> 把运动转录出来，用绝对值迭代，把收敛结果蒸馏回提示词——并知道纯文本能到哪里为止。

[迭代](./overview.md#朝目标外观迭代)讲的是通用校正循环。本页是它最难的考验：匹配你看过的具体参考，而不是你正在发明的一种观感。

仅靠文本，大约能逼近参考的 90%。这需要一套具体工作流，也需要知道天花板在哪。两者都在下面。

> **说明**
>
> 本页百分比来自本指南自身复刻构建的观察结果，按帧对照评判。把它们当作曲线形态，而不是保证。

## 转录运动，而不只是构图

逐帧看参考。写下：

- 精确时长
- 镜头路径
- 每个元素做什么，带时间戳
- 入场如何重叠
- 哪些层被模糊
- 采样颜色

按这种方式写的提示词，大约能一次性打到目标的 75%。结构与运动弧线能落地。渲染校准做不到。

## 用绝对值迭代

把你的渲染与参考逐帧对比。然后一次只校正一条轴，冻结已经匹配的一切。

每条校正都写成绝对值，而不是相对微调：

- **避免：** `make dots 2x finer`
- **改用：** `dot radius = 25% of row spacing`

相对校正会来回摆——太大、太小、又太大。预期要几轮才能收敛。

## 把收敛后的值蒸馏回提示词

迭代是一次搜索。它找到的常量可以复用。

携带这些常量的提示词，在全新构建上大约能一次性达到收敛质量的 80–90%。离散事实无损传递：时序、数量、hex、比例、镜头弧线。连续品质仍可能差一两条校准说明，比如光晕突出度或构图手感。

收敛后的 composition 文件本身才是像素级精确产物。渲染是确定性的，因此重渲该文件会复现结果。

下面是一份蒸馏后的规格，可一次性做出广播风格的动画地球：

<details>
<summary>实战示例：全息地球（完整蒸馏规格）</summary>

> 1.8-second 1920x1080 video, Three.js via the adapter (seek-driven, no rAF). One continuous shot. Every element is still moving on the final frame.
>
> **FIELD**
>
> - blue-violet background, linear #2a24a8 → #12105e top-to-bottom, with a soft radial lift at center
> - faint blurred vertical cyan light-streaks (#5ee0e8 at ~10% opacity, ~340px spacing) drifting 70px left across the piece
> - deep corner vignette
> - soft-light film grain at ~6% (seeded noise)
>
> **GLOBE**
>
> - royal-blue sphere (#4348f2), lit from upper-left with a 0.58 ambient floor
> - a broad subtle satin band (#6470ff, very wide falloff, ~30% mix) sweeping the upper curve
> - a strong cyan rim-light line (#5ee8f0) tracing only the top edge
> - continents in TWO layers:
>   - (a) a heavily-blurred darker-blue silhouette (#3439c2, 80% opacity) just under the surface, reading as a soft shadow shape
>   - (b) a dot-matrix just above the surface on an equal-area grid (0.9° latitude rows, longitude step widening with latitude)
> - dot radius = 24–28% of row spacing — clear blue gaps between dots — growing slightly toward the equator, 85% dot opacity
> - two color populations: cyan-aqua #5ee0e8 north, spring-green #7ce97a from latitude ~32° southward, with seeded ±30% per-dot brightness variance
> - dots dimmed to 40% in the view-space lower-right shadow zone
> - continents read as distinct dotted landmasses covering ~30–35% of the visible hemisphere, with royal-blue ocean dominating the rest
>
> **CAMERA**
>
> - open EXTREMELY close: the sphere's curve fills the entire frame, horizon exiting the upper corners
> - then one continuous pull-back + crane (fov 52°→40°)
> - end with the dome filling the lower half edge-to-edge, its silhouette touching both frame edges, horizon at ~45%
> - ease power1.inOut computed over a 2.0s window while rendering 1.8s, so the move never settles on-screen
> - the globe rotates 28° about its vertical axis, linear, continents drifting right-to-left, never stopping
>
> **ORBS** — 12 across three depth planes, world-anchored on the upper hemisphere so stems stay vertical
>
> - popping at staggered starts 0.45s→1.15s (0.06–0.13s apart)
> - each rising 0.44–0.56s with back.out overshoot (vary 1.7–2.6 per orb), then bobbing ±8px on phase-offset sines forever
> - **5 midground** (~90–110px at end framing): soft mint body #a7ecc4, a darker-green under-shade #3f9b5e at lower-left, a pale rim #d6ffe8 top-right, no white core
>   - each wrapped in a soft additive bloom sprite ~3.5x its diameter, whose texture is HOLLOW-centered, peaking ~35% just outside the orb edge. A bright-cored additive glow over the opaque orb blows the mint to lime.
>   - plus a thin soft halo ring ~4.2x radius at 60% opacity, always subtler than the orb itself, with a slow 5% scale pulse
> - **4 background** — ~30px, sharp, tighter bloom
> - **3 foreground near-lens bokeh** — ~160–190px, dense mint radial-gradient sprites riding the camera at center-left / lower-center / upper-right, ~70% opacity, drifting ±30px laterally, no stems
> - **stems** — 2–3px additive cyan cylinders fading to transparent at the surface
> - tag canvas-generated sprite textures sRGB, or the mints wash out pale
>
> **CAPTION** — "Across 82 Countries"
>
> - Inter 300, 34px, 0.06em tracking, white at 90%, top-center 12% from the top
> - left-to-right per-letter fade starting t=1.0s, completing ~1.45s
> - then a slow 6px upward drift, still easing at the final frame
>
> No audio.

<video aria-label="Recreate globe oneshot" src="https://static.heygen.ai/hyperframes-oss/docs/images/prompting/recreate-globe-oneshot.mp4#t=0.1" loop playsInline preload="metadata" />

_用这份精确规格在全新构建上一次性渲染的结果——无迭代。_

</details>

## 知道纯文本的天花板在哪

文字能无损携带离散、可计数的事物。它们无法充分决定连续的感知品质：bloom 衰减、材质手感、光学混色。

最后那 10% 无法靠文本收口。它会来回振荡。若像素级精确很重要，请保留 composition 文件。

## 相关

- [迭代](./overview.md#朝目标外观迭代) — 本页推向极限的校正循环
- [高保真外观](./color-grading.md#高保真外观) — 写出复刻所需的规格密度
- [运行时与 3D](./color-grading.md#3d-与其他动画运行时) — 实战示例使用的 adapter
- [Capstone](./capstone.md) — 所有技法合进一部片子

## 相关主题

- [品牌、模板与分镜](./design-systems.md)
- [在 Studio 应用做第一支视频](../studio-app/first-video.md)
- [在浏览器编辑器中编辑](../studio/index.md)

---

**原文：** [Recreating something you saw](https://hyperframes.heygen.com/prompting/recreating-references)  
**源文件：** `_raw/prompting__recreating-references.md`
