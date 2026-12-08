# 色彩、效果、3D 与生成艺术

> 用固定顺序的管线调色——影调、色相键、印刷与模拟处理——并明白源比 payload 更重要。

调色在告诉观众画面是用什么录下来的：磁带、印刷机、显像管、某台相机。本页给出要这类观感时该用的词，以及效果、3D 与生成艺术。调色只动它所在的那张图或那段视频，不会碰你的文字或字幕；控件本身在 [为图片与视频添加效果](../guides/media-effects.md)。

## 源片得先有东西可被拿掉

这是最耗时间、却在提示词里看不见的一类失败。这些处理都是在*拿掉*某种东西，因此镜头里必须先有会被拿掉的那部分。

做本页时三个亲身例子：demo 技术上跑通了，视觉上却什么也教不会：

| 处理             | 错误的源              | 为什么看不出效果                                         |
| ---------------- | --------------------- | -------------------------------------------------------- |
| 色相键——留住一色 | 厨房里的 talking head | 肤色**就在**红色带里。键红色会留住脸；只有 6% 像素在动。 |
| 双色油墨印刷     | 白纸黑字              | 本来就是两色。没有可坍缩的余地。                         |
| Kuwahara——油画感 | 柔焦办公室            | 保边平滑需要边可保；这里没有。                           |

所以按效果所需来描述主体：_"色彩饱满、边缘密集的主体"_，_"周围环境带色，而不是中性灰"_。

## 管线顺序是固定的

各分区按固定顺序生效，与你写法无关：

```text
adjust → wheels → curves → hueCurves → secondaries → lut → details → effects
```

因此全局去饱和会先于你试图保住的任何颜色。要留住一色，在 `hueCurves` 里键控，而不是先抽干再涂回去。

## 调色按取值选中，从不按位置

选区按色相、饱和度与亮度键控。没有遮罩、形状或跟踪区域；唯一随空间变化的控件——`vignette`——锁在画面中心。要处理画面*局部*，把那一块拆成独立层，再调那一层。该模式及示例 markup 见 [把调色限制在画面局部](../reference/color-grading.md#把调色限制在画面局部)。

---

## 把主体与背景分开

调色最有用的能力不是某种「look」，而是在处理一块画面的同时保护另一块——这需要遮罩，因此需要两层。

### 调房间，护住脸

> Take the talking-head clip and separate the subject from the room. Leave the person photographic — a gentle skin-softening pass and about a third of a stop of extra exposure, nothing that reads as an effect on skin. Grade the room behind them instead: across the four seconds bring up a halftone screen so the space resolves into small colored dots, and let a restrained bloom build alongside it so the windows lift. Both start at zero so the shot opens ungraded.

<video aria-label="Grade matte separation" src="https://static.heygen.ai/hyperframes-oss/docs/images/prompting/grade-matte-separation-b0ef8e73.mp4#t=0.1" loop playsInline preload="metadata" />

_房间吃半色调网屏与 bloom；主体只吃皮肤柔化 pass 和约三分之一档曝光。_

两个坑：背景底板用**原片**，不要用抠掉主体的底板——那会在主体位置留下洞，羽化抠像叠上去会出现黑边。若抠像带预乘 alpha，浏览器会当直通 alpha 合成，边缘像素被乘两次，出现黑轮廓；请用 `ffmpeg alphamerge` 从原片与其 matte 重建。

### 只打码面部

> Matte the subject off the plate, then redact just their face — the rest of them and the room behind both stay completely untouched. Hold pixelation constant at about half strength for the whole shot: no ramp, no fade-up. A redaction that animates on reads as an effect; one that is simply on reads as policy. Size the redaction generously so it takes in the hairline, ears and jaw rather than sitting tight on the features.

<video aria-label="Grade redaction engaging" src="https://static.heygen.ai/hyperframes-oss/docs/images/prompting/grade-redaction-engaging-ec781f26.mp4#t=0.1" loop playsInline preload="metadata" />

_面部像素化，身体与房间不动——区域是第三层上的 `clip-path`，不是 payload 设置。_

面部区域是抠像已调色副本上的 `clip-path`，因此可以超出头部而不碰到房间。这只在主体几乎不动时成立（此处头部只动了 5.5 px）；真实运动需要在 HyperFrames 外做跟踪 matte。

---

## 故意毁坏画面

### 像素化、抖动、bloom

三种拆开画面的方式，各说不同的事。像素化读作*打码*。抖动读作*显示故障*。Bloom 读作*光线压过传感器*。

> Degrade the picture into a screen over four seconds. Ramp dithering from clean up to 0.85 at mid pattern size, so continuous tone breaks into discrete quantised levels. It should read as a display failing, not as a filter being applied.

<video aria-label="Grade signal loss" src="https://static.heygen.ai/hyperframes-oss/docs/images/prompting/grade-signal-loss-babe88ef.mp4#t=0.1" loop playsInline preload="metadata" />

_抖动从干净拉到 0.85——连续色调碎成离散层级。_

> Blow the highlights out over four seconds. Ramp bloom from nothing all the way to 3 — well past a tasteful highlight lift — on a wide radius, so light spills out of the windows and progressively swallows the frame. I want to see the top of the range, not a subtle glow.

<video aria-label="Grade bloom out" src="https://static.heygen.ai/hyperframes-oss/docs/images/prompting/grade-bloom-out-11531968.mp4#t=0.1" loop playsInline preload="metadata" />

_Bloom 推到 3，远超提亮高光，直到光线吞掉画面。_

> **警告**
>
> Bloom 是唯一会骗过测量仪器的控件。推狠了看起来过曝，仪器却可能测得比未调色源*更少*裁切——那层雾是 halation 散开的光，不是裁切。没有裁切指标能抓住它。Bloom 请在 1:1 下判断，不要靠缩略图。

### 油画感，但不糊成一团

> Turn the shot into a painting over four seconds without turning it to mush. Ramp a Kuwahara filter from nothing to full — mid radius, fairly high sharpness so edges stay crisp, and pull the saturation back a little so it reads as brushwork rather than as a filter. Boundaries stay defined while flat areas smooth into strokes. Pick a subject with dense color and dense edges; the effect has nothing to preserve on flat skin or a soft-focus background.

<video aria-label="Grade painterly" src="https://static.heygen.ai/hyperframes-oss/docs/images/prompting/grade-painterly-ffd5c0f9-v2.mp4#t=0.1" loop playsInline preload="metadata" />

_Kuwahara 满强度，主体边缘够密才值得保。_

---

## 印刷与色彩

### 双色油墨

> Take the poster and print it in two inks only: a near-black navy and a warm cream, at mid dot size, like a two-color press run. Everything collapses to those two colors. Bring it up across the four seconds from the untouched poster rather than cutting straight to it. Give it the exact hex values rather than a named palette.

<video aria-label="Grade two ink press" src="https://static.heygen.ai/hyperframes-oss/docs/images/prompting/grade-two-ink-press-3c5662f1-v2.mp4#t=0.1" loop playsInline preload="metadata" />

_十个色相家族坍成三个。密集文字是双色缩减最狠的测试。_

文字是双色缩减最狠的测试——密小字号要么扛住网点要么成泥，一眼能分。注意 payload 要显式 hex 数组；具名 palette id 会被拒绝。

### 留住一色，抽干其余

> A single red apple on a teal backdrop. Hold the apple's color and drain everything else — key off hue and collapse saturation everywhere outside the reds, so the backdrop goes fully neutral grey while the apple stays exactly as saturated as it was. Use a hue-vs-saturation curve rather than a global desaturation with the apple keyed back in: global saturation runs first in the pipeline and would kill the apple before the key ever sees it. Keep a generous skirt on the band so the apple's shadowed side doesn't clip grey.

<video aria-label="Grade brand spotlight" src="https://static.heygen.ai/hyperframes-oss/docs/images/prompting/grade-brand-spotlight-5ebe45bf.mp4#t=0.1" loop playsInline preload="metadata" />

_背景抽成中性灰；苹果饱和度原样留住。_

主体必须是**静物**（在人身上脸会变灰）、**单一**物体（混搭果蔬会半灰像失误）、背景**带色**（灰对灰看不出变化）。

---

## 模拟介质：三种不同的「坏法」

「做旧」是三种独立处理，混用会把年代搅浑。

| 处理       | 坏在哪里 | 特征                                 |
| ---------- | -------- | ------------------------------------ |
| **磁带**   | 走带机构 | 横向滚动波纹、跟踪误差、掉帧         |
| **显像管** | 显示玻璃 | 桶形弯曲、扫描线、磷光渗色、会聚误差 |
| **摄像机** | 采集链路 | 颗粒、压对比、RGB 分离、暗角         |

滚动波纹来自 `tapeTracking` 与 `tapeDamage`。静态隔行是 `scanlines`——另一回事，适合相机或显像管，不必把波纹一起拖上。

### 磁带

> Make it look like a worn VHS tape. Not one artefact — layer them: strong tape damage with tracking error, a little noise, mid tape speed, scanlines, and noticeable chroma bleed. Any one of these alone reads as a filter; together they read as a failing signal.

<video aria-label="Grade tape degradation" src="https://static.heygen.ai/hyperframes-oss/docs/images/prompting/grade-tape-degradation-6050228f.mp4#t=0.1" loop playsInline preload="metadata" />

_六种磁带瑕疵同时——单独任何一个都像滤镜。_

### 显像管

> Make this look like it is being displayed on an old CRT television, not like it came off a worn tape. Bow the geometry with barrel curvature so the straight lines curve and the corners pull inward, lay scanlines across it at a fairly fine pitch, add phosphor bleed and enough chromatic aberration to give visible RGB fringing at the edges. Bleed and scanlines want to sit near the top of their range — bleed is subtle even at 0.9. Curvature and chromatic aberration are the exceptions: both read strongly, so hold curvature around half and keep the aberration modest, or the tube turns into a fisheye novelty. Grade the tone as well as the geometry: crush the shadows and blacks, lift the highlights and whites, nudge saturation up, and add a restrained bloom — a CRT has no true black and lets its top end halate. Add grain and a vignette. Use a test card or something with dead-straight lines: curvature is invisible on organic subject matter.

<video aria-label="Grade CRT broadcast" src="https://static.heygen.ai/hyperframes-oss/docs/images/prompting/grade-crt-broadcast-b64dc1a8.mp4#t=0.1" loop playsInline preload="metadata" />

_几何弯曲、扫描线叠在上面、影调压暗——是显像管，不是干净数字图上的滤镜。_

影调工作与几何一样重要。不压阴影、不让高光 halate，弯曲与扫描线会像叠在干净数字图上的滤镜。

若把主体合成进画面，请在调色**之前**合成。CRT 会扭曲整块显示画面；两层分开调色会让背景弯了、主体仍直线，越过显像管弯曲边缘。一层、一次弯曲——与上面的 matte 分离规则相反，理由也正相反。

### 摄像机

> Take the clip and give it a camcorder grade: crush the shadows and blacks, lift the highlights and whites, pull the saturation back slightly, and add a restrained bloom, film grain for noise, a vignette, interlacing lines, and a little RGB splitting at the edges. Crushed contrast with muted color is what consumer tape actually looked like — crushed and punchy reads as a modern filter. For the split use chromatic aberration, which offsets the channels; chroma bleed is a different thing, a smear rather than a fringe. Keep the interlacing static — no tape tracking and no tape damage, because those produce a rolling horizontal wave that reads as a broken deck rather than as a camera.

<video aria-label="Grade camcorder overlay" src="https://static.heygen.ai/hyperframes-oss/docs/images/prompting/grade-camcorder-overlay-18e80485.mp4#t=0.1" loop playsInline preload="metadata" />

_画面在劣化；HUD 没有。它是叠在媒体 canvas 之上的 overlay。_

HUD 不是调色的一部分：它是 [`camcorder-hud`](../catalog.md) block，真实 HTML 叠在画面上，因此保持锐利可编辑，画面在底下散架。

## 给调色做动画

九个属性暴露 CSS 自定义属性并可直接 tween——`ascii`、`bloom`、`blur`、`dither`、`exposure`、`intensity`、`kuwahara`、`lut`、`pixelate`。从 identity 起，镜头以未调色状态开场，中间每一档都能渲染。

向客户承诺 ramp 前，两点值得知道：

- **`--hf-color-grading-intensity` 只缩放主调色**——`adjust`、`wheels`、`curves`、`hueCurves`、`secondaries` 与 LUT。`details` 与 `effects` 不在该混合里，它两者都不缩放：有的在采样媒体之前塑形，有的在之后跑。因此它不会 ramp 颗粒、半色调、bloom 或磁带与 CRT 族。请动画具体效果，别把它当总旋钮。
- **其余属性没有自定义属性。** 其中一些仍可通过时间线重写 `data-color-grading` payload 做动画，有些不能——已核实清单在指南的 [动画化受支持属性](../reference/color-grading.md#动画化受支持属性)，只需维护一处。先测量你打算动画的效果，再承诺 ramp；若不动，退回静态处理。

## 高保真外观

这是 [规格刻度](./overview.md#该指定多少) 的第三档，推到顶。不是情绪词。场景每个元素像设计师规格一样写出来。

单靠词也能撑起具体 look，但提示词得读起来像规格：每个元素有名称、位置、颜色与时序。

### 先松后紧：从笼统描述到规格

松散描述给 agent 猜的空间：「dark night scene, mountain, glowing ring, title fades in。」同一场景写成规格如下。

> 8-second 1920x1080 title card. Scene, back to front: #0a0e2a night sky with faint grain; an orange radial glow (#ff6a2b core \~150px, falling off to transparent by \~430px) igniting at the mountain peak's right shoulder from 2s, positioned so its upper falloff reaches the wordmark's baseline; over it a huge concentric ring system (5 rings, 1px strokes at 8% white opacity, innermost ring glowing #4a5fd9) centered 40% from the top; a low-poly mountain (6-8 dark navy facets, #141a3d–#1e2650) filling the lower third with its apex left of center, a white road S-curving up its face with a soft glow; thin horizontal cloud streaks (white, 6% opacity) drifting right at two heights; a man's silhouette, pure black, \~90px tall, bottom-right, fading in at 2.5s. At 3.5s "SHOWREEL" — thin geometric sans, \~140px, 0.35em tracking, white at 90% — fades in per letter across the ring center, the glow bleeding up through the letterforms above the peak. Slow 4% push-in across the full 8s. No audio.

<video aria-label="Spec showreel" src="https://static.heygen.ai/hyperframes-oss/docs/images/prompting/spec-showreel.mp4#t=0.1" loop playsInline preload="metadata" />

_按上文规格渲染，未改。_

> **说明**
>
> 这条规格里有两句是**做出来之后才改对的。**
>
> 初稿写场景「从后到前」，却把环放在它描述为在环*后面*的光晕之前。
>
> 又把光晕标成「\~300px」。太小：在同一句话钉死的环心与山位置下，物理上够不到要渗透的字标。
>
> 页面上看不见这类错误；一渲染就显而易见。这就是本指南跑的 [验证规则](./overview.md#朝目标外观迭代) 的论据。够用的规格也足够密到内部自相矛盾，只有渲染能发现。

### 规格载不动的部分

上文每个元素都是 agent 能直接搭的 primitive。两个诚实上限：

- **有机插画**——手绘角色、绘画质感。文字欠定一幅画。改指几何造型（「flat rounded-geometric figure, circle head, no facial features」），或生成图。见 [何时生成画作](#生成艺术)。
- **摄影与实拍**必须以文件提供。显式写出路径。

### 密度合同

规格告诉搭建者每个元素*是什么*。密度合同告诉每一帧必须多满。

[较长的 HyperFrames 影片](./capstone.md#提示词原文) 声明一次合同，每个区域遵守。 [完整 capstone 提示词](./capstone.md#提示词原文) 里买下它的那句是：

> Density: every region fills three roles — one focal element at display scale, at least two supporting elements on their own cues, and the chrome/wire. Asymmetric compositions; display type \~a tenth of frame width; three depth layers with parallax between them \[…]

公式就这整段，任何提示词都能复用：**一个焦点元素、至少两个支撑、再加常驻 chrome。** 非对称构图——60/40，别让一个元素漂在空里。展示字号大约画幅宽度的十分之一。至少三层景深，让视差卖出空间。

支撑元素落在各自 cue。在 t=0 就填满三角色的是海报，不是场景。

构建一再稀疏时，请显式要合同。「每个场景一个焦点、两个支撑元素错落 cue、常驻 chrome」是 builder 能被问责的一句话。

### 再两组完整规格

同一密度，用在产品 UI 与字体片。都从这些原话一次出片。

builder 首轮必须拍板的地方，下面规格钉死。这些规格靠的编辑循环是：搭建、看文字欠定了什么、再把文字收紧。

> 6-second 1920x1080. A frosted-glass command palette (640x84px, 20px radius, rgba(255,255,255,0.08) fill, 1px rgba(255,255,255,0.25) border, heavy backdrop blur) centered on a #0b0f1a field with two soft accent glows drifting slowly — #5b6cff upper-left, #22d3a5 lower-right, \~400px, 20% opacity. At 0.4s the palette scales in 0.96→1 settling with back.out(1.2). At 0.8s a grey placeholder "Search commands…" types on; at 2.2s it fades out over 0.2s and the query "render 4k" types in white. At 2.8s three result rows (56px tall, 12px gaps: icon square, label, shortcut chip) cascade in as a detached list below the fixed bar, staggered 0.12s, each rising 12px with back.out(1.4). At 4.2s a 10%-opacity #5b6cff fill sweeps left to right across the first row and its shortcut chip pulses once. Rows and glows keep a barely-visible drift to the end. No audio.

<video aria-label="Spec command palette" src="https://static.heygen.ai/hyperframes-oss/docs/images/prompting/spec-command-palette.mp4#t=0.1" loop playsInline preload="metadata" />

_按上文规格渲染，未改。_

> 7-second 1920x1080. Off-black #101014 field with fine static film grain at 4%. The word "PRECISION" in \~220px heavy condensed caps (a heavy system face condensed with scaleX 0.82), white, 0.02em tracking, centered: its letters assemble from alternating top/bottom 40px offsets with power3.out and a 0.05s stagger, starting 0.3s. At 1.8s a 2px hairline rule draws left-to-right beneath the word, 60% of its width, centered. At 2.4s a 40px tabular-mono counter fades in below and ticks 99.999 → 00.001 mm over 2.2s with expo.out deceleration. At 5.2s the whole lockup eases to 1.03 scale over 0.5s while the word cools from white to #d8d8de, then settles into a slow ±1% breathing idle to the end. No audio.

<video aria-label="Spec precision type" src="https://static.heygen.ai/hyperframes-oss/docs/images/prompting/spec-precision-type.mp4#t=0.1" loop playsInline preload="metadata" />

_按上文规格渲染，未改。_

<span id="generated-artwork"></span>

## 生成艺术

[音乐幻灯片](../guides/music-to-video.md) 用真照片卡 beat：手上有真艺术。相反情形是主角、绘画场景或雕塑物体尚不存在于照片或素材里。

### 代码擅长画什么——不擅长什么

代码绘制的 HTML、CSS 与 SVG 在媒介原生处最强：UI mockup、字体、几何形、图表、像素艺术，以及经 Three.js 的 3D。

**插画主导**的英雄美术是例外。角色、绘画场景与雕塑物体是手绘 SVG 最差的——再怎么提示也像 clipart。

### 混合路线：生成图，用代码动起来

向图像模型要静帧，再用代码驱动：

> Generate the hero artwork as an image (via the media-use skill's image generation), then animate it with code. Anything that must move independently — eyelids, light beams, drawing lines — stays a code layer on top of the static art.

生成图是一层平面。凡须独立运动的部分保留在上面的代码层。

### 三条规则

1. **在对比纯色底上生成。** 品红很好用，主体能干净键出。浅色主体在浅底上会被静默吃掉。
2. **扁平矢量风用 chroma key 键出**（`ffmpeg colorkey`），不要用 AI 去背。`remove-background` 跑的是人物分割 matting，为照片与人优化；读扁平艺术不可靠，有时留背景不留主体。`remove-background` 留给照片。
3. **生成提示里加约束**——「minimal, lots of negative space」。图像模型默认填满画幅。\_busy 纹理和烂矢量一样廉价。

### 左右对比

同一 brief 两种做法：四人挽臂、暖色渐变毛衣、扁平插画风。动画节拍与 craft 层（光、氛围、调色）相同，唯一变量是人物从哪来。

<video aria-label="Artwork hand drawn" src="https://static.heygen.ai/hyperframes-oss/docs/images/prompting/artwork-hand-drawn.mp4#t=0.1" loop playsInline preload="metadata" />

_手绘 SVG 人物——干净，但比例与姿态像 clipart。_

<video aria-label="Artwork generated" src="https://static.heygen.ai/hyperframes-oss/docs/images/prompting/artwork-generated.mp4#t=0.1" loop playsInline preload="metadata" />

_生成插画分层动画——真实解剖与编辑感 shading。动画线仍从人物身后过，因为图已键成透明。_

下面镜头来自 [较长 HyperFrames 影片](./capstone.md#提示词原文) 中的这一句。你可原样搬到自己的视频：

> \[…] over a **generated-artwork backdrop** — a flat abstract mural evoking motion trails, generated **palette-neutral (grayscale) and duotoned live by CSS** from the two variables so it re-skins with everything else. **The mural is a full-frame, screen-fixed backdrop: it never moves on screen — the widening iris circle alone reveals it already in place at full frame \[…] and it exits by fading out.**

<video aria-label="Capstone region surface" src="https://static.heygen.ai/hyperframes-oss/docs/images/prompting/capstone-region-surface.mp4#t=0.1" loop playsInline preload="metadata" />

_该句渲染成片：从成片中剪下的镜头。_

<span id="vfx-and-liquid-glass"></span>

## VFX 与液态玻璃

[动态图形](../guides/motion-graphics.md) 可点名其中一种，例如终端碎裂那拍用 `vfx-shatter`。这是 catalog 炫目端的其余部分：3D 设备 mockup、磨砂玻璃 Apple UI，以及 HTML 碎裂或被吸入传送门的电影时刻。两组分工——[HTML-in-Canvas](../catalog/blocks/vfx-iphone-device.md) blocks（真 WebGL，实时 HTML 渲成 GPU 纹理）与 [Effects](../catalog/components/vignette.md) 组件（轻量 CSS 抛光）。分清二者是「能渲染」与「吓你一跳」的差别。全部塞进 [one-shot 骨架](./overview.md#强提示词的形态) 的「技法」一步。

#### 设备 mockup

要把产品 UI 放进真手机或笔记本，点名 [`vfx-iphone-device`](../catalog/blocks/vfx-iphone-device.md)——真 GLTF iPhone 15 Pro Max 与 MacBook Pro，屏上是实时 HTML-in-Canvas，产品评测式镜头运动，360° 转台。若要带风格的 iOS/macOS _环境_（主屏、桌面、dock）而非裸设备，用下面液态玻璃系统 blocks。

> 15-second 1920x1080 video. Our dashboard UI lives on the screen of a real iPhone 15 Pro Max that turntables slowly under product-review lighting, then a MacBook Pro slides in beside it showing the same UI wider. Use the `vfx-iphone-device` registry block. No narration.

<video aria-label="Validate device mockup" src="https://static.heygen.ai/hyperframes-oss/docs/images/prompting/validate-device-mockup.mp4#t=0.1" loop playsInline preload="metadata" />

_按上文提示渲染（屏上是 block demo UI），未改。_

**同时要设备*和*屏上内容。** block 把实时 HTML 渲进屏幕，但自带 demo UI——描述你的 UI（或指截图/路径）agent 才会换屏，而不是出 demo。

- **避免：** `show my app on an iPhone`（你会得到 block 内置 demo UI）
- **改用：** `our dashboard UI (screenshots in assets/ui/) on the screen of the iPhone 15 Pro Max, turntabling`

#### 液态玻璃 UI

液态玻璃 blocks 是磨砂玻璃 Apple 风 UI，浮在 aurora shader 背景上。按你要的面选：

| 你要…                            | 点名 block                                                                    | 长度 |
| -------------------------------- | ----------------------------------------------------------------------------- | ---- |
| 3D iPhone 上的完整 iOS 26 主屏   | [`ios26-liquid-glass`](../catalog/blocks/ios26-liquid-glass.md)               | 15s  |
| 3D MacBook 上的 macOS Tahoe 桌面 | [`macos-tahoe-liquid-glass`](../catalog/blocks/macos-tahoe-liquid-glass.md)   | 15s  |
| 玻璃通知卡                       | [`liquid-glass-notification`](../catalog/blocks/liquid-glass-notification.md) | 8s   |
| 玻璃统计卡、面板、药丸 chip      | [`liquid-glass-widgets`](../catalog/blocks/liquid-glass-widgets.md)           | 8s   |

四个 `liquid-glass-*` 面板 block 共用 aurora-shader 舞台，可干净合成一场；`ios26-liquid-glass` 与 `macos-tahoe-liquid-glass` 是完整设备环境，一般单独站。

> 8-second 1920x1080 video. Frosted glass notification cards drift in and stack over an aurora shader background, each reading a fake alert ("Build passed", "Deploy live", "0 incidents"). Real translucency — the aurora must be visible through each card. Smoke the glass enough to keep white text above 3:1 against the brightest part of the aurora. No audio.

<video aria-label="Glass notify" src="https://static.heygen.ai/hyperframes-oss/docs/images/prompting/glass-notify.mp4#t=0.1" loop playsInline preload="metadata" />

_按上文提示渲染，未改——CSS `backdrop-filter` 玻璃叠在 Three.js aurora 上。_

> **警告**
>
> **`liquid-glass-notification` block 需要 GPU，没有时会安静失败。** 标了 `stability: experimental` 和 `webgpu`，因为磨砂面经 `drawElementImage` 绘制，折射由 WebGPU 渲染器算。验证本章时，每种无头/有头 Chrome（含 `--enable-unsafe-webgpu`、`--use-angle=metal`、硬件 GPU）里 `navigator.gpu.requestAdapter()` 都返回 `null`，block init 直接退出。失败不是报错：**完全没有卡片**，只有字浮在背景上。
>
> 所以要可复现的渲染，请要*效果*——「真半透明，背景透过卡片可见」——让 agent 用随处可 render 的 CSS `backdrop-filter` 搭。上面视频就是。只有确认渲染环境有可用 adapter、且 specifically 要折射、高光与色差（CSS 做不到）时，才用 WebGPU block。

**「液态玻璃」指 block，不是你描述的滤镜。** 这些是完整 WebGL 舞台；说「给 div 加玻璃 blur」会得到 CSS `backdrop-filter`，不是这种 look。

- **避免：** `add a liquid glass effect over my text`
- **改用：** `use the liquid-glass-widgets registry block for the stat cards`

#### 破碎、传送门、磁场与光标时刻

`vfx-*` blocks 是单次电影节拍——用在转场或 reveal，不要整片：

| 时刻                    | 点名 block                                                            | 长度 |
| ----------------------- | --------------------------------------------------------------------- | ---- |
| HTML 碎成玻璃碎片       | [`vfx-shatter`](../catalog/blocks/vfx-shatter.md)                     | 12s  |
| 带体积光的维度裂口      | [`vfx-portal`](../catalog/blocks/vfx-portal.md)                       | 10s  |
| 磁场粒子可视化          | [`vfx-magnetic`](../catalog/blocks/vfx-magnetic.md)                   | 15s  |
| HTML 浮在有机液面       | [`vfx-liquid-background`](../catalog/blocks/vfx-liquid-background.md) | 12s  |
| 色差影子射线文字 reveal | [`vfx-text-cursor`](../catalog/blocks/vfx-text-cursor.md)             | 8s   |

> 8-second 1920x1080 video. Beat 1 (0-4s): a landing-page hero holds under directional light. Beat 2 (4-6s): the whole page shatters into glass fragments that scatter. Beat 3 (6-8s): bold white text slams in on black. Use the `vfx-shatter` registry block; the final beat reads "HTML IS VIDEO". No narration, no image or media files.

<video aria-label="Vfx shatter" src="https://static.heygen.ai/hyperframes-oss/docs/images/prompting/vfx-shatter.mp4#t=0.1" loop playsInline preload="metadata" />

_按上文提示渲染，未改。_

**点名具体效果——「explode」「break」「burst」对不上。** 每个 block 是特定模拟。

- **避免：** `make the UI explode`
- **改用：** `the page shatters into glass fragments` → `vfx-shatter`，或 `gets pulled through a portal` → `vfx-portal`

#### 环境抛光

[Effects](../catalog/components/vignette.md) 组件是轻量纯 CSS 收尾，叠在成品场景*上*——颗粒、暗角、光扫、推镜：

| 这样说           | 组件                                                                |
| ---------------- | ------------------------------------------------------------------- |
| 胶片颗粒 / 质感  | [`grain-overlay`](../catalog/components/grain-overlay.md)           |
| 电影感压暗边缘   | [`vignette`](../catalog/components/vignette.md)                     |
| 文字上光扫       | [`shimmer-sweep`](../catalog/components/shimmer-sweep.md)           |
| 卡片慢推         | [`parallax-zoom`](../catalog/components/parallax-zoom.md)           |
| 卡片拉回露出兄弟 | [`parallax-unzoom`](../catalog/components/parallax-unzoom.md)       |
| 画面溶解成网格   | [`grid-pixelate-wipe`](../catalog/components/grid-pixelate-wipe.md) |

这是收尾层。颗粒与暗角加质感而不位移。只有镜头真要去哪儿时才用推镜（[运动](./motion.md)）；已落定的标题应保持静止。

#### 何时需要 canvas 管线

最容易搞混的一点：**HTML-in-Canvas blocks 不是 CSS。** 设备 mockup、液态玻璃舞台与 `vfx-*` blocks 用实验性 `drawElementImage` API 把实时 DOM 渲进 WebGL 纹理——需要 Chrome flag。[HTML-in-Canvas 指南](../guides/html-in-canvas.md) 记录真实行为：

- **渲染会自动开启 CanvasDrawElement**（`--enable-features=CanvasDrawElement`），Docker 内亦然。对仅 CanvasDrawElement 的 blocks 足够。液态玻璃若与其叠加 WebGPU，仍需兼容浏览器（如经 `PRODUCER_HEADLESS_SHELL_PATH` 配置的 Brave 或 Chrome Canary）；捆绑 headless shell 跑不了该组合。
- **浏览器编辑器里实时预览要手动开 flag**（`chrome://flags/#canvas-draw-element` → _Enabled_ → 重启）。没有则这些 blocks 会降级，预览里看不到效果。
- blocks **特性检测并优雅降级**，没 flag 不会崩——只是没有 WebGL 处理。

上面 Effects 组件没有这些——纯 CSS，到处能动画，预览亦然。若要今天在浏览器编辑器零配置可见，优先 CSS Effects；HTML-in-Canvas 组才是 flag 警告所在。

> **警告**
>
> 别在未确认对方机器已开 Chrome flag 时向干系人承诺 liquid-glass 或设备 block 的浏览器编辑器实时预览——成片 MP4 不受影响，但浏览器内预览可能降级。见 [HTML-in-Canvas 指南](../guides/html-in-canvas.md)。

#### 下一步

- [强提示词的形态](./overview.md#强提示词的形态)——骨架，以及引用屏幕上文案。
- [怎样要顺滑运动与转场](./motion.md)——何时动、何时静。
- [可复制示例](./examples.md)——可改的 `vfx-liquid-background` 社交卡提示词。
- [HTML-in-Canvas 指南](../guides/html-in-canvas.md)——`drawElementImage` 与 flag 细节。

下面镜头来自 [较长 HyperFrames 影片](./capstone.md#提示词原文) 中的这一句。你可原样搬到自己的视频：

> Inside: frosted-glass inspector panels (real translucency — blur over what's behind; the product's the browser editor design language) hover above the wire carrying live values (`ease: power3.out`, a color token, an fps readout) \[…] Glass surfaces use the file's `--glass-*` tokens with real backdrop blur.

<video aria-label="Capstone region surface" src="https://static.heygen.ai/hyperframes-oss/docs/images/prompting/capstone-region-surface.mp4#t=0.1" loop playsInline preload="metadata" />

_该句渲染成片：从成片中剪下的镜头。_

## 3D 与其他动画运行时

有些提示词要写「Build the scene in Three.js via the adapter。」原因在此，以及 GSAP 不合适时的运行时地图。

HyperFrames 经 [frame-adapter](../concepts/frame-adapters.md) 模式做动画。任何能回答「第 N 帧屏幕该长什么样？」的运行时都能接入并确定性渲染。[GSAP](../guides/gsap-animation.md) 是默认 adapter，覆盖多数运动，很少需要点名。下面是默认容易错的场景，提示词应选运行时。

### 真 3D → 通过 adapter 用 Three.js

这条每次都要钉死。凡有真实**深度、光照或镜头**——旋转产品、穿过的场景、受光表面——请显式要 Three.js：

> Build the scene in **Three.js via the adapter**: a product model on a turntable, one key light and a soft fill, slow rotation.

- **避免：** `isometric cards floating in CSS 3D with perspective`
- **改用：** `build the isometric scene in Three.js via the adapter, with real depth and lighting`

<video aria-label="Example 3D cards" src="https://static.heygen.ai/hyperframes-oss/docs/images/prompting/example-3d-cards.mp4#t=0.1" loop playsInline preload="metadata" />

_等距卡片提示词的 Three.js 版——真阴影与光照，一次出片。_

引擎理由简单：CSS `perspective` 变换歪斜平面。没有光源与镜头，只有投影矩形，光照或视差一重要就显得平。

Three.js 是一等 seek-safe 运行时。adapter 把 HyperFrames 时间发布为 `window.__hfThreeTime`，每次 seek 派发 `hf-seek`，真 3D 场景与其他一样帧精确渲染。

把「真 3D」当「Three.js」。这是验证过的默认，不是偏好。例外是你 specifically 要扁平 stylized 假 3D look。

镜头运动同一规则。无人机环绕、dolly、推镜只在有真镜头处存在：

<video aria-label="Camera orbit" src="https://static.heygen.ai/hyperframes-oss/docs/images/prompting/camera-orbit.mp4#t=0.1" loop playsInline preload="metadata" />

_seek 驱动的 Three.js 无人机环绕。镜头扫连续弧线，CSS 变换做不到。_

- **避免：** `a drone-orbit camera move around the logo` 却不点名运行时——CSS 没有可环绕的镜头
- **改用：** `orbit the camera around the logo — Three.js via the adapter`

### 已有动画文件 → Lottie

你可能已有设计动画：After Effects 导出、`.json` 或 `.lottie`、设计师的图标动画。别让 agent 重画。指文件并要 Lottie：

> Play this Lottie file (`assets/loader.lottie`) centered, then fade to the title.

Lottie adapter 逐帧 seek 已有动画，设计师作品按原样渲染。让 agent 用 GSAP 重制会扔掉源并落在近似处。

角色同理。走进来、停下指的 mascot 是带表演的 Lottie；agent 用 GSAP 在周围搭场景：

> Use this character Lottie (`assets/mascot.json`): it walks in and points right at 5.2s. Bring the title card in on the point.

短 walk cycle 设 `loop: true` 可整场循环。[`lottie-character-walk`](../catalog/blocks/lottie-character-walk.md) block 是可用的起点。

### 简单 UI 与文字运动 → 默认

淡入淡出、滑入、交错、计数器、动能字、hover 式 reveal——日常运动 GSAP 原生支持，已是默认。此处不点名运行时，描述运动即可。见 [高级感的运动](./motion.md)：

> The headline slides up per word, staggered 0.1s apart, easing out as it lands.

CSS keyframes 与 Web Animations API 也是受支持 adapter。只有当你带着现有 CSS `@keyframes` 或 WAAPI 代码想原样保留时才点名。新需求让默认处理。

SVG「线自己画出来」（动画 `strokeDasharray` / `strokeDashoffset`）也是 GSAP 默认领地。附录 [SVG draw-on 行](./overview.md#规则与常见错误) 有两个 lint 坑，开口前要知。

### 场景之间 → shader 转场

场景*内*运动是一回事，场景*间*交接是另一回事。要设计过的转场——擦除、故障、液体溶解——在那一刻要 shader transition：

> Hard-cut between the first three scenes; use a **shader transition** (glitch) into the final logo scene.

钉时刻。Shader 转场给值得的两三拍，不要每个切镜。[转场](./motion.md#场景之间转场) 里有词表。

### 确定性会在提示词里露头

每个运行在相同 [确定性](../concepts/determinism.md) 合同下渲染。帧钟是 `t = frame / fps`。**没有墙钟、渲染时无实时网络、无未播种随机。**

两类请求会撞上，请相应措辞。

渲染时不能拉实时数据，因为渲染必须可复现：

- **避免：** `fetch the current BTC price and count up to it`
- **改用：** `count up to $67,400` 烤死固定值，或 `read the target from a variable I pass at render time`

未播种随机每帧不同，破坏可复现：

- **避免：** `scatter 200 particles randomly`
- **改用：** `scatter 200 particles from a seeded random layout`——说 **seeded**，位置在帧与重渲染间稳定

经验法则：视频需要*知道*的任何东西必须在渲染开始前在场，烤进画面或作为 [变量](./design-systems.md#模板与变量) 传入。任何随机必须 seeded。

### 在真实影片里

下面镜头来自 [较长 HyperFrames 影片](./capstone.md#提示词原文) 中的这一句。你可原样搬到自己的视频：

> **Depth (52–56s).** The wire spirals off the flat plane into real 3D — a **Three.js scene via the frame adapter** (never CSS fake-3D): the camera descends following the wire as it coils around a rim-lit faceted form (ink material on charcoal), mono axis readouts landing on cue, then rises back to the plane with the wire leading the way out. The coil winds up out of the wire and collapses back onto it — its ends never float cut off in mid-air — and the protagonist chip joins the 3D scene for the crossing: it rides the wire straight through the coil's loops and passes behind the form with true depth occlusion, never floating over the geometry as a flat overlay.

<video aria-label="Capstone region depth" src="https://static.heygen.ai/hyperframes-oss/docs/images/prompting/capstone-region-depth.mp4#t=0.1" loop playsInline preload="metadata" />

_该句渲染成片：从成片中剪下的镜头。_

## 相关主题

- [调色参考：完整契约与键界](../guides/media-effects.md#修正与调色)
- [Catalog：叠加层与效果](../catalog.md)——HUD、闪光、漏光、定格装扮
- [VFX 与液态玻璃](#vfx-and-liquid-glass)——catalog 的 canvas 管线一端
- [怎样要一支好视频](./overview.md)
- [为图片与视频添加效果](../guides/media-effects.md)
- [安装与更新 agent skills](../guides/skills.md)

---

**原文：** [Colour, effects, 3D and generated art](https://hyperframes.heygen.com/prompting/color-grading)  
**源文件：** `_raw/prompting__color-grading.md`
