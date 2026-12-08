# 4K 渲染

> 以 4K（3840×2160）渲染 HyperFrames 视频：按 4K 创作，或在渲染时对现有构图超采样。

## 将现有项目渲染为 4K

```bash
npx hyperframes render --resolution 4k --output final-4k.mp4
```

HyperFrames 保持构图布局不变，并以更高 device-pixel ratio 捕获。1920×1080 构图会变成 3840×2160 文件。

竖屏或方形作品使用对应 preset：

| Preset                 | 输出      |
| ---------------------- | --------- |
| `4k` 或 `landscape-4k` | 3840×2160 |
| `portrait-4k`          | 2160×3840 |
| `square-4k`            | 2160×2160 |

## 按 4K 创作项目

若项目从一开始就该用 4K 画布：

```bash
npx hyperframes init my-video --resolution 4k
```

当 canvas 或 WebGL 代码、固定分辨率媒体或布局决策在创作时就需要知道最终像素尺寸，请选这种方式。

## 什么会更锐

| 内容                           | 超采样时的结果         |
| ------------------------------ | ---------------------- |
| HTML 文字、SVG、CSS 形状、渐变 | 以 4K 重新栅格化       |
| 高分辨率图片                   | 使用其可用源细节       |
| 1080p 图片与视频               | 被放大；无新源细节     |
| `<canvas>` 与 WebGL            | 受 canvas 固有尺寸限制 |

要完全锐利的 4K 结果，请用 4K 源媒体，并为目标分辨率设置 canvas/WebGL 缓冲。

## 约束

`--resolution` 仅在下列条件成立时可用：

- preset 与构图宽高比相同；
- 输出是 MP4 而非 alpha 格式；
- 同一次渲染未强制 HDR。

HyperFrames 会在打开浏览器前检查这些条件。组合不受支持时，按构图原生尺寸渲染，再另行缩放。

## 验证文件

```bash
ffprobe -v error -select_streams v:0 \
  -show_entries stream=width,height final-4k.mp4
```

横屏 4K 输出应报告 `3840` × `2160`。

4K 捕获的像素约为 1080p 的四倍，因此预期更多渲染时间、内存与输出数据。审片先用 `--quality draft`，批准后再按所需质量渲染。

## 相关主题

- [从命令行渲染](./rendering.md)
- [改进渲染性能](./performance.md)
- [交付 HDR 项目](./hdr.md)
- [云渲染](../deploy/cloud.md)

---

**原文：** [4K rendering](https://hyperframes.heygen.com/guides/4k-rendering)  
**源文件：** `_raw/guides__4k-rendering.md`
