# 调色实现

> 持久化、自动化、动画化，以及在空间上隔离媒体调色。

当浏览器编辑器控件不够用时查本参考：需要把调色写入 HTML、用自动化应用、动画化受支持属性，或把效果限制在合成区域。日常视觉校正与浏览器编辑器用法，请从 [调色](../guides/media-effects.md#修正与调色) 开始。

## 持久化一份调色

浏览器编辑器与 CLI 会把解析后的调色存进 `data-color-grading`：

```html
<video
  id="interview"
  src="./assets/interview.mp4"
  data-color-grading='{"preset":"skin-soft","intensity":0.7}'
></video>
```

用 CLI 应用同一份已校验 payload：

```bash
npx hyperframes media-treatment \
  --selector '#interview' \
  --grading '{"preset":"skin-soft","intensity":0.7}' \
  --apply
```

加 `--dry-run --json` 可检查变更而不写入。用 `--clear` 移除处理。

## 给整条 lane 调色

一次机位切成上百个片段时，只需设一次调色。把调色放在 `<hf-color-group>` 上，再用 `data-color-group` 让每个片段指向它：

```html
<hf-color-group
  id="tamer-cam"
  data-label="Tamer"
  data-color-grading='{"preset":"skin-soft","intensity":0.7}'
></hf-color-group>

<video id="tamer-01" data-color-group="tamer-cam" src="./assets/tamer.mp4" …></video>
<video id="tamer-02" data-color-group="tamer-cam" src="./assets/tamer.mp4" …></video>
<video
  id="tamer-03"
  data-color-group="tamer-cam"
  data-color-grading='{"adjust":{"exposure":0.3}}'
  src="./assets/tamer.mp4"
  …
></video>
```

- 组上的 `data-color-grading` 与片段上的 JSON 格式相同。编辑它会重调所有成员，预览与渲染皆然。
- `data-color-group` 写在 `<video>`、`<img>` 或 `<canvas>` 上。成员关系由成员持有，因此删除片段只是离开该组。
- **片段自身的 `data-color-grading` 优先。** 它会替换该片段的组调色，所以上面的 `tamer-03` 只有曝光提升，没有 skin-soft。
- `data-color-group=""` 表示无组；组 id 没有对应 `<hf-color-group>` 元素时，片段保持未调色。移除元素或其 `data-color-grading`，会取消成员调色。
- 组不可嵌套。组 id 与元素 id 共用命名空间。
- 该元素本身是惰性的：运行时会注入 `hf-color-group{display:contents!important}`。请用 `</hf-color-group>` 闭合，因为 HTML 会忽略自定义元素上的 `/>`。

## 动画化受支持属性

九个调色属性暴露为 CSS 自定义属性，可被暂停时间线直接 tween：

```text
--hf-color-grading-ascii
--hf-color-grading-bloom
--hf-color-grading-blur
--hf-color-grading-dither
--hf-color-grading-exposure
--hf-color-grading-intensity
--hf-color-grading-kuwahara
--hf-color-grading-pixelate
--hf-color-grading-lut-intensity
```

一旦设置，该属性会覆盖 payload 里对应控件的值，无论来自元素内联样式、样式表还是父级。只在你要动画的媒体上设置，起点设为 tween 的起始值；静态调色则保持未设置。然后在已注册时间线上动画化：

```js
tl.to(
  "#plate",
  {
    "--hf-color-grading-pixelate": 0.5,
    duration: 3,
    ease: "power2.inOut",
  },
  0.3,
);
```

`--hf-color-grading-intensity` 只缩放主校正、色轮、曲线、选区与 LUT。它不是 grain、halftone、bloom、tape、CRT 等细节与效果族的总控。请动画具体暴露的属性，并先确认它真的会动，再依赖它。

## 把调色限制在画面局部

调色按像素取值选中，不按位置。要处理某个区域，把它隔离成独立媒体层：

| 结果             | 层叠                                                  |
| ---------------- | ----------------------------------------------------- |
| 只调主体         | 干净原片底板，再叠一张已调色的主体抠像                |
| 只调背景         | 已调色原片底板，再叠一张干净主体抠像                  |
| 只调主体某一区域 | 干净抠像，再叠一张用 clip-path 裁到该区域的已调色抠像 |

```html
<video src="media/room.mp4" muted data-start="0" data-duration="4" data-track-index="2"></video>
<video src="media/subject.webm" muted data-start="0" data-duration="4" data-track-index="3"></video>
<video
  src="media/subject.webm"
  muted
  data-start="0"
  data-duration="4"
  data-track-index="4"
  style="clip-path: ellipse(9.8% 15.5% at 50.7% 14.5%)"
  data-color-grading='{"intensity":1,"effects":{"pixelate":0.5}}'
></video>
```

背景底板请用原片。去掉主体后的底板会留下空洞，羽化抠像下可能出现暗边。固定 `clip-path` 仅在主体几乎不动时有效；真实运动需要在 HyperFrames 之外制作跟踪遮罩。

## 相关主题

- [Lint 规则](./lint-rules.md)
- [HTML schema 参考](./html-schema.md)
- [Changelog](../changelog.md)

---

**原文：** [Color grading implementation](https://hyperframes.heygen.com/reference/color-grading)  
**源文件：** `_raw/reference__color-grading.md`
