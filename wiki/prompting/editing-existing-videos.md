# 编辑已有视频

> 像剪辑师一样指挥 agent——裁剪、移动、重定时、替换、改样式——把你已熟悉的 NLE 动词映射成一次就能落地的提示词。

[分镜](./design-systems.md#分镜)里的画面仍会被编辑，你构建的其他一切也一样——模板化 composition、一次性场景，全都如此。大多数 HyperFrames 时间不是第一次渲染，而是之后的二十次修改。Composition 是带 `data-*` 时序属性与 GSAP 时间线的纯 HTML，因此非线性编辑器里你会做的每一步，都对应源码里一次具体、可检查的变更。你不是重新规格化整支视频；你像对真人剪辑师说话一样点名这次编辑，agent 做能完成它的最小改动。

本页把剪辑动词映射到落地提示词。示例用典型 composition 里的元素命名——把名词（「lower third」「scene 2」）换成你自己的称呼即可。[迭代](./overview.md#朝目标外观迭代)里的两个习惯适用于每一条，请始终记住：**每次渲染只改一件事**，以及**把目标说成绝对值**（「scene 2 = 2 seconds」，不是「再短一点」），这样 agent 一次就能落地，而不是来回振荡。

## 动词 → 编辑映射

每个时间线动词都会落到某个 `data-*` 属性或内联样式。下面是底层实际改动的内容——值得知道，因为这解释了为什么绝对值有效、为什么有些编辑很便宜：

| 你说                                   | 剪辑动词             | Agent 实际改什么                        |
| -------------------------------------- | -------------------- | --------------------------------------- |
| "start scene 2 later / earlier"        | Move                 | `data-start`                            |
| "put the captions on top of the video" | Restack              | `data-track-index` + 内联 `z-index`     |
| "end the logo sooner"                  | Trim (right)         | `data-duration`                         |
| "skip the first second of the clip"    | Trim (front, 仅媒体) | `data-media-start`                      |
| "make scene 2 two seconds long"        | Retime               | `data-duration`（以及 GSAP 时间线长度） |
| "the audio bed is too loud"            | Level                | `data-volume`                           |

> **说明**
>
> 浏览器编辑器时间线的心智模型：**move** 改变片段*何时开始*，**right trim** 改变*何时结束*，**front trim** 只存在于媒体片段——`<video>` 或 `<audio>` 可以跳进自身内容，但 GSAP 驱动的 `<div>` 不能从动画中途开始。完整片段类型拆解见 [浏览器编辑器时间线](../studio/timeline.md)。映射表还看不出的一点：若场景横跨整个 composition，重定时还要把根上的 `data-duration` 一起加大——根控制总时长，更长的子级永远渲不出根以外的部分。

## 裁剪、移动与重排层

这些是纯时序编辑——不改视觉，只改层在时间线上何时、何处。

> Trim the intro so it ends at 0:03 instead of 0:05.

> Move the lower third to start at 0:06.

> The captions are rendering behind the video — put them on a higher track so they sit on top.

移动要受 composition 长度约束——在 10 秒视频里把 4 秒片段移到 0:08，几乎还没出现就结束了。这里绝对值最关键：「把 intro 再短一点」会诱使猜测；「intro 应在 3.0s 结束」是一次 `data-duration` 写入，没有过冲空间。

- **避免：** `tighten up the opening`
- **改用：** `intro clip duration = 3s; leave its animation and position alone` — 只动一个属性，冻结条款阻止重建在你已定轴上漂移

<video aria-label="Editing before" src="https://static.heygen.ai/hyperframes-oss/docs/images/prompting/editing-before.mp4#t=0.1" loop playsInline preload="metadata" />

_之前——未动过的 composition。_

<video aria-label="Editing after" src="https://static.heygen.ai/hyperframes-oss/docs/images/prompting/editing-after.mp4#t=0.1" loop playsInline preload="metadata" />

_之后——本页四条原文编辑（move、right-trim、retime、带冻结的 restyle）；每条只碰到动词映射承诺的属性，每次编辑后门禁皆绿。_

## 拆分场景

浏览器编辑器时间线可以移动、裁剪、拆分片段，并在主轨上 ripple-delete；尚无 slip、slide 或 roll。你也可以指挥 agent 拆分，因为它直接改 HTML——拆分就是一个片段变成两个，并调整 `data-start` / `data-duration`：

> Split scene 2 at 0:04 so I can drop a transition between the two halves.

点名精确切点。Agent 把一个片段变成两个相邻片段；之后把每一半当作独立层处理。

## 重定时场景

重定时从场景的 `data-duration` 开始。若运动应保持原速，时间线可以提前结束并在场景继续时保持终态。若运动本身应放慢或铺满更长场景，请要求 agent 也重定时受影响的 tween。

> Make scene 2 run 4 seconds instead of 2.5 — keep the animation, just give it more room.

- **避免：** `stretch scene 2` — 歧义：是更慢运动还是更长 hold
- **改用：** `scene 2 duration = 4s, same motion, add the extra time as a hold at the end`

> **警告**
>
> 渲染时长来自 `data-duration`，不是 GSAP 时间线长度。不要用空的 `tl.set({}, {}, <seconds>)` 哨兵去垫时间线。若场景仍提前结束，检查 [数据属性](../concepts/data-attributes.md) 里的场景与 composition 时序属性。

## 更利落（重定时*手感*，不只是时长）

「Snappier」「punchier」「more relaxed」是节奏词，对应具体缓动与时序选择——[词汇表](./motion.md#描述运动手感的词)有完整对照表。Agent 把「snappy」读成果断缓动（`power4.out`）与更紧时长，「dreamy」读成缓慢对称运动，等等。

> Make scene 2 snappier — quicker entrances, harder cuts.

> The reveal feels robotic; give it a bouncy overshoot.

每次渲染只改一个场景的手感，以便归因。若某场景总是不对，先剥到最小版本（主体 + 其运动），确认可读后再逐层加回。

## 调整关键帧

单个动画属性可编辑——任意 tween 的值、缓动、时序。可用提示词指挥，也可在浏览器编辑器 Design Panel 里自己改；两者最终落到同一段 GSAP 代码。

> The title slides in from too far — change its entrance to travel 40px, not 200.

> Give the add-to-cart item an arc instead of a straight diagonal, like it's being tossed into the cart.

把属性目标说成绝对值（`Move X = 40`，`arc curviness ≈ 1.5`）。[动画与关键帧](../studio/canvas.md#用关键帧做动画)说明了可编辑内容、运动路径与手势录制。

> **提示**
>
> 针对特定元素的编辑，Design Panel 的剪贴板图标会复制结构化上下文——元素 id、位置、尺寸与当前动画——可直接贴进提示词。这给 agent 精确空间上下文，而不是模糊的「那个标题」。

## 替换素材

替换视频、图片、logo 或音轨是一次源交换。唯一规则：**点名路径。** Agent 会搜「我的 logo」，但路径跳过搜索，也消除「你指哪个文件」的歧义。

> Replace the background music with `assets/track.mp3`.

> Swap the hero image for `assets/product-v2.png` and keep its animation.

- **避免：** `use the new logo`
- **改用：** `swap the logo for assets/logo-2025.svg`

## 改文案

屏幕文字只有在你加引号时才会逐字编辑。不加引号会被改写——agent 会把描述当成写文案的指令，而不是精确放置。

> Change the headline to "Ship faster." — exact text, keep the styling.

- **避免：** `update the title to say something about speed`
- **改用：** `title copy: "Ship faster."`

## 改单个元素样式

视觉微调——单个元素的颜色、尺寸、字重、位置——正是「冻结其余」条款发挥作用的地方。没有它，改样式提示词可能触发重建，在你已批准的布局或运动上漂移。

> Make the CTA button 20% larger and switch it to the accent color — don't touch anything else.

- **避免：** `make the CTA pop more`
- **改用：** `CTA background = accent color, font-size = 1.2× current; framing and motion are right, leave them`

## 相关

- [迭代](./overview.md#朝目标外观迭代) — 每次编辑一个变量、绝对值目标、冻结已生效的部分
- [运动用词](./motion.md#描述运动手感的词) — 重定时场景*手感*的节奏与缓动词
- [浏览器编辑器时间线](../studio/timeline.md) — 移动、裁剪、拆分与导航片段
- [数据属性](../concepts/data-attributes.md) — `data-*` 时序约定

## 相关主题

- [CLI](../packages/cli.md)
- [从 Remotion 迁移到 HyperFrames](./remotion-migration.md)
- [把视频渲染为 MP4](../guides/export-and-share.md)

---

**原文：** [Editing existing videos](https://hyperframes.heygen.com/prompting/editing-existing-videos)  
**源文件：** `_raw/prompting__editing-existing-videos.md`
