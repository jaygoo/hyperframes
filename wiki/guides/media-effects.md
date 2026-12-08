# 为图片与视频添加效果

> 给照片或视频套上一种观感（ASCII、半色调、磁带损伤、CRT、油画等），或修正与调色；可用自然语言请求，也可手动调节。原文件不会被改动。

效果只改变画面「看起来怎样」，不改变素材本身。源文件保持不动，因此你可以减弱强度、做动画，或之后再去掉效果。

<video aria-label="Every media effect family, applied to real sources" src="https://static.heygen.ai/hyperframes-oss/docs/images/showcase/media-effects-showcase-v2.mp4" poster="https://static.heygen.ai/hyperframes-oss/docs/images/showcase/media-effects-showcase-v2.jpg" playsInline preload="metadata" />

_十八种效果、十六种色彩风格，以及四条 LUT 路径——都作用在同一媒体层上，且始终可编辑。_

## 用自然语言要一种风格

直接说想要的感觉即可，不必背效果名称：

```text
把产品片做成干净的双色油墨编辑印刷感，标签要保持可读。
采访画面太暗、略偏冷。肤色保持自然，不要滤镜感。
把屏幕录制里 0:04 到 0:07 的邮箱地址像素化。
```

在 Studio 应用和你自己的 agent 里用法相同。若要复刻某段视频的风格，把它加为参考并说「按这个调色」。

## 效果一览

- **基础（Essentials）：** Blur、Pixelate、Bloom。用来遮挡、虚化焦点、让高光发光。
- **复古与故障（Retro and glitch）：** Tape Damage、Film Artifacts、Scanlines、CRT Curvature、Channel Separation、Digital Glitch、Chroma Softening。旧磁带、老胶片、老监视器、破损信号，带真实的跟踪抖动与色彩渗色。
- **印刷（Print）：** Halftone、Two-Ink Print、Ordered Dither、Mono Screen。
- **艺术（Art）：** ASCII（八种样式）、Engraving、Crosshatch、Kuwahara Paint。

![One presenter frame shown as the original, pixelated, two-ink print, and ASCII treatments](https://static.heygen.ai/hyperframes-oss/docs/images/showcase/media-effects-grid-v1.png)

同一素材，四种成片：原图、像素化、双色油墨印刷、ASCII。

要么做足一种强风格，要么干脆不用：半强度的 ASCII 看起来会像失误。颗粒与暗角请用下方的色彩控件；HUD、光晕泄漏、闪光等请用 [Catalog 叠加层](../catalog.md)。

## 修正与调色

先校正（曝光、白平衡、对比度、饱和度），再做风格。没有哪种风格能救回过曝高光或拍错的镜头。

![The same presenter frame before and after a restrained natural portrait grade](https://static.heygen.ai/hyperframes-oss/docs/images/showcase/color-grading-before-after-v1.png)

同一素材：克制的自然肖像调色前后对比。

<video aria-label="Correction, presets, curves, selective colour, scopes and a LUT on real footage" src="https://static.heygen.ai/hyperframes-oss/docs/images/showcase/color-grading-demo-v1.mp4" poster="https://static.heygen.ai/hyperframes-oss/docs/images/showcase/color-grading-demo-v1.jpg" playsInline preload="metadata" />

## 手动调节

在 [浏览器编辑器](../studio/index.md) 中选中图片或视频，在 Inspector 打开 **Effects** 或 **Grade**。
**Grade** 提供十三个预设（每个都会在你当前帧上预览），以及 **Strength** 滑杆。按住对比按钮可闪回原片；在动态素材上多 scrub 几个位置——讨好某一帧的调色，可能毁掉下一帧。

| 控件                                                    | 用途                                                         |
| ------------------------------------------------------- | ------------------------------------------------------------ |
| Preset 与 strength                                      | 选定整体风格，再往回调弱                                     |
| Exposure、contrast、highlights、shadows、whites、blacks | 整体与各影调区间的亮度/对比                                  |
| Warmth、tint、vibrance、saturation                      | 去掉色偏，或进一步推色                                       |
| Color wheels                                            | 分别给阴影、中间调、高光上色                                 |
| RGB curves                                              | 重绘亮度曲线——整图，或单独调 R/G/B                           |
| Hue curves                                              | 选一个色相，只移动它：偏移、饱和或提亮                       |
| HSL selections                                          | 按色相/饱和度/亮度键控一段，只校正这些像素；最多四个，按顺序 |
| Grain 与 vignette                                       | 加纹理，或压暗边缘把视线收拢                                 |
| Custom LUT                                              | 加载 `.cube`，把每种颜色映射到另一种                         |

示波器用来量画面，而不是靠显示器眼看：**histogram** 看两端是否丢细节，**waveform** 看画面横向何处，**RGB parade** 指出色偏，**vectorscope** 把肤色落在已知线上。

**Copy grade to** 可把调色复用到其他片段作为起点；同一组数值很少同时适合两个镜头。

## LUT

LUT（`.cube` 文件，每边最多 65 点）把每种颜色映射到另一种，并按你设定的强度混合。请使用创意型 Rec.709 LUT。HyperFrames 不会先把相机 LOG 素材做转换，因此 LOG 片段需要相机自带的变换，否则结果会错。

## 限制

- 效果或调色覆盖整个层，不会跟随人脸或物体：要处理画面局部，请把该部分放到单独一层。
- 作用于图片、视频和 canvas，不作用于文字或 HTML。
- 仅标准视频。HDR 源以 SDR 预览，效果也不会带入真正的 HDR。
- Blur、Bloom 与 Kuwahara Paint 较慢；大层上叠多个会拖慢预览与渲染。
- 媒体请放在项目内。另一台服务器上的文件需要正确的 CORS，且可能在渲染前消失。

<details>
<summary>面向 agent 与代码：命令与存储格式</summary>

先列出能力、测量素材，再应用。`--dry-run` 预览变更，`--clear` 清除。

```bash
npx hyperframes media-treatment --capabilities --json
npx hyperframes media-treatment --selector '#interview' --analyze --json
npx hyperframes media-treatment --selector '#product' --grading '{"preset":"two-ink-print"}' --apply --json
```

在同一帧上对比多种风格（最多十六种，原图排第一）：

```bash
npx hyperframes grade-compare --for frame.png --grades grades.json
```

手机照片在工作表中保持显示方向与宽高比；源图不变。

所有结果写入 `data-color-grading`，按命名分区：`adjust` 为校正，`details` 为颗粒与暗角，`effects` 为处理效果。扁平对象如 `{"exposure":0.15}` 不会渲染，`npx hyperframes lint` 会指出它应落在哪个分区。

```html
<video
  src="./interview.mp4"
  data-color-grading='{"preset":"skin-soft","intensity":0.7,"adjust":{"exposure":0.15},"effects":{"bloom":0.4}}'
></video>
```

完整格式见 [HTML schema](../reference/html-schema.md#color-grading-and-media-effects) 与 [color grading 参考](../reference/color-grading.md)。

</details>

## 相关主题

- [添加图片与视频片段](./video-components.md)
- [添加旁白、音乐、音效与字幕](./voice-and-audio.md)
- [去除视频背景](./remove-background.md)
- [色彩、效果、3D 与生成艺术：可用词表](../prompting/color-grading.md)
- [在 Catalog 浏览现成效果](../catalog.md)

---

**原文：** [Add effects to images and video](https://hyperframes.heygen.com/guides/media-effects)  
**源文件：** `_raw/guides__media-effects.md`
