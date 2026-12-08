# 修复缓慢的预览或渲染

> 找出构图中昂贵的部分并把它变便宜。

成片渲染可以流畅，即使预览卡顿。预览必须实时画每一帧；渲染可以花足够时间捕获同样的帧。

<video aria-label="The same composition built two ways, timed on this machine" src="https://static.heygen.ai/hyperframes-oss/docs/images/showcase/render-performance-demo-v2.mp4" poster="https://static.heygen.ai/hyperframes-oss/docs/images/showcase/render-performance-demo-v2.jpg" playsInline preload="metadata" />

真实数字，不是估计：25.0s 对 9.8s，取三次运行中位数，1920x1080、300 帧。整段差异只是一条 CSS 声明，像素对比确认画面未变。

## 从症状入手

| 你看到的               | 先查什么                                    |
| ---------------------- | ------------------------------------------- |
| 某一场预览卡顿         | 该场的大模糊、蒙版、阴影，或大量动画层      |
| 图片首次出现时预览停顿 | 过大的源图或图片解码                        |
| 整页变慢               | 脚本工作、layout thrashing，或过多 DOM 节点 |
| 渲染慢但结果正确       | 源视频抽取、帧捕获或编码                    |
| WebM 远慢于 MP4        | VP9 编码；透明 WebM 很吃 CPU                |

## 减少昂贵的浏览器工作

- 少用大面积 `backdrop-filter` 与 `filter: blur()` 层。
- 避免同时动画几十个带阴影的元素。
- 用预渲染图片替换静态模糊或纹理叠层。
- 让图片尺寸接近实际交付尺寸。很大的 JPEG 仍会解码成很大的位图。
- 保持动画回调内工作量小。不要在同一帧里反复读布局再写样式。

对 1920×1080 构图，3840×2160 源已足够 2× 显示细节。更大的源通常只增加内存与解码，不改善画面。

## 测量，而不是猜测

1. 运行 `npx hyperframes preview`。
2. 打开 Chrome DevTools，选择 **Performance**。
3. 录下卡顿的那一段。
4. 检查最长任务：
   - **Paint** 或 **Composite Layers** 指向滤镜、阴影、蒙版或大层。
   - **Layout** 或 **Recalculate Style** 指向布局工作。
   - **Script** 指向作者代码。

一次只改一个昂贵特性，再录一次，保留能挪动瓶颈的版本。

## 做一次快速审片渲染

若构图故意过重、无法实时播放，审看编码文件：

```bash
npx hyperframes render --quality draft --output review.mp4
```

交付用 `standard` 或 `high`。Draft 改的是捕获与编码器质量；不改构图时间。

## 仅在需要时调透明 WebM

WebM 使用很吃 CPU 的 VP9 编码器。默认适合多数工作。若要用更多编码时间换压缩质量：

```bash
npx hyperframes render --format webm --vp9-cpu-used 2 --output overlay.webm
```

`--vp9-cpu-used` 接受 `-8` 到 `8` 的整数；更高值更快，质量/体积折中更大。

## 相关主题

- [诊断失败或卡住的渲染](../help.md)
- [从命令行渲染](./rendering.md)
- [以 4K 渲染](./4k-rendering.md)
- [HyperFrames FAQ](../faq.md)
- [Changelog](../changelog.md)

---

**原文：** [Fix a slow preview or render](https://hyperframes.heygen.com/guides/performance)  
**源文件：** `_raw/guides__performance.md`
