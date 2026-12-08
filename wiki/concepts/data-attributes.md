# 用 data attributes 为元素定时

> 把 clip 放到 HyperFrames 时间线上，不必把时间逻辑写进 JavaScript。

HyperFrames 把时间放在 HTML 里。带时间的元素通常需要稳定 ID、起点、时长与轨道：

```html
<section id="headline" class="clip" data-start="0" data-duration="3" data-track-index="1">
  Launch day
</section>
```

| 属性               | 控制内容                                         |
| ------------------ | ------------------------------------------------ |
| `data-start`       | 元素进入 composition 时间线的时刻                |
| `data-duration`    | 它在时间线上占用多久                             |
| `data-track-index` | 浏览器编辑器在哪条轨道显示它（可选；渲染会忽略） |

给带时间的 DOM 与图片元素加上 `class="clip"`。运行时按 `data-start` 控制可见性，而不是按 class；但共享的 `.clip` 规则会给场景全画幅盒子。视频可见性由媒体运行时管理；音频没有视觉生命周期。

## 轨道不是图层

轨道是浏览器编辑器画出的行。它们不决定谁在前面，也不做调度。绘制顺序用 CSS `z-index`。

同一轨道上的两个 clip 可以重叠；渲染会合成两者。分轨是为了让有意重叠（例如交叉溶解）在浏览器编辑器里可读：

```html
<video
  id="intro"
  data-start="0"
  data-duration="4"
  data-track-index="0"
  src="./intro.mp4"
  muted
  playsinline
></video>
<section id="result" class="clip" data-start="intro - 0.5" data-duration="3" data-track-index="1">
  The result
</section>
```

### 让负图层留在父级内

负 `z-index` 是合法 CSS，但当父级未创建 stacking context 时，clip 可能落到不透明祖先背景后面。例如这个 backdrop 可能被 root 背景盖住：

```css
#root {
  position: relative;
  background: #0a0a0a;
}
#backdrop {
  position: absolute;
  inset: 0;
  background: #f5e6c8;
  z-index: -1;
}
```

加一个属性，让 backdrop 高于父级背景、低于前景兄弟：

```css
#root {
  isolation: isolate;
}
```

`isolation: isolate` 创建局部 stacking context。backdrop 在浏览器、`snapshot` 与 `render` 中可见；`z-index: 0` 及以上的兄弟仍可盖住它。也可以用更早的背景兄弟，并用非负 `z-index` 抬升前景元素。

`hyperframes lint` 会根据 CSS 文本把 `negative_z_index` 报为警告。即使祖先已创建 stacking context 也可能仍警告，因此请核对可见结果，不要把每个负值都当成无效。

## 相对另一 clip 的起点

数字 `data-start` 是绝对秒数。Clip ID 表示「在那个 clip 结束时开始」。加减秒数可做间隔或重叠：

```html
data-start="intro" data-start="intro + 0.5" data-start="intro - 0.5"
```

引用只在同一 composition 内解析。被引用的 clip 必须有已知时长，且引用链不能成环。

## 媒体与嵌套 composition

媒体还可声明源偏移、播放速率与音量。嵌套 composition 增加源路径与自己的固定时间窗口。这些是精确约定，不是新的时间模型。

完整属性与按元素规则见 [HTML schema 参考](../reference/html-schema.md)。何时把场景拆成独立 composition 见 [Compositions](./compositions.md)。

## 相关主题

- [Composition（SDK）](../sdk/reference/composition.md)
- [Compositions](./compositions.md)
- [用 data-vfx-chain 做逐像素效果](../guides/vfx-chain.md)

---

**原文：** [Time elements with data attributes](https://hyperframes.heygen.com/concepts/data-attributes)  
**源文件：** `_raw/concepts__data-attributes.md`
