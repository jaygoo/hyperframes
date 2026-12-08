# 去除视频背景

> 把人或物体从片段/图片中抠出，让标题可以从身后穿过：在 Studio 应用里右键，或在本机用一条免费命令。

抠出人物让标题从身后穿过、把物体提出画面、或替换背后内容。基础抠图在本机跑：不上传、不用账号、不收费。

<video aria-label="A presenter cut out of a real room, shown against the original and magnified at the hard edges" src="https://static.heygen.ai/hyperframes-oss/docs/images/showcase/remove-background-demo-v3.mp4" poster="https://static.heygen.ai/hyperframes-oss/docs/images/showcase/remove-background-demo-v1.jpg" playsInline preload="metadata" />

_从真实房间抠出的主讲人；硬边（头发、肩与植物重叠处）被放大显示。_

## 在 Studio 应用

在预览里右键视频或图片：

- **Cut out object here** — 抠出你点到的人或物。视频上会跟踪该对象。Shift-click 加选；图片上可用 **B** 刷边。要求：图片在 Apple silicon + macOS 14+，或 Intel + macOS 13.3+；视频仅 Apple silicon。
- **Remove background** — 留人去背景。各套餐免费、本机运行，适合人物 + 简洁背景。也可选 HeyGen 云端抠图（Pro 含；无 Pro 则用 API key 从余额扣费）。

也可以直接说：「把标题放在她身后」「桌上的杯子去掉」「把她放到雨夜街头」。真实片段演示见 [Studio 去背景工具页](https://hyperframes.studio/tools/video-background-remover)。

## 命令行

```bash
npx hyperframes remove-background subject.mp4 -o subject.webm
```

首次运行会下载模型；需要 FFmpeg。按去向选输出：`.webm` 给 HyperFrames/网页，`.mov`（ProRes 4444）给 Premiere / Resolve / Final Cut，`.png` 给单张照片。

要做「字在人后」：一次生成抠像 + 带人形洞的背景板，再叠：板 → 文字/图形 → 抠像在上。

```bash
npx hyperframes remove-background subject.mp4 -o subject.webm --background-output plate.webm
```

![The original presenter frame beside its transparent cutout over a green background](https://static.heygen.ai/hyperframes-oss/docs/images/showcase/remove-background-before-after-v1.png)

同一真实帧：本地模型前后。较软的头发与手部边缘，是该源上模型的实际极限。

## 何时好用，何时不行

免费模型为人像设计：主体清晰、构图稳、与背景有对比。手持物（深色麦/手机可能消失）、乱背景上的细发、快速运动容易出问题。抠物体请用应用里的 **Cut out object here**。

## 修复、质量与速度

| 问题           | 检查什么                                            |
| -------------- | --------------------------------------------------- |
| 背景仍不透明   | 确认输出是透明 WebM / MOV / PNG，并在彩色背景上预览 |
| 边缘闪烁       | 换更干净源、减少快动作，或用更强外部 matting        |
| 处理很慢       | 看 `--info`；CPU 可用但远慢于加速 provider          |
| 主体有色晕     | 用 `--quality best`，尤其叠回原片时                 |
| 「背景板」有洞 | 预期行为：是反向 alpha，不是修补干净的 plate        |
| 手持物缺一块   | 模型跟人、不跟人手里的东西；该镜用别的 matting      |

叠回原片用 `--quality best`；叠到无关背景、要更小文件用 `fast`。`--info` 显示是否找到快速本机处理器。要移动抠像，动画 wrapper，不要直接动 `<video>`。全部 flag 见 [CLI 参考](../packages/cli.md#remove-background)。

## 相关主题

- [添加图片与视频片段](./video-components.md)
- [AI 数字人主讲](./avatar-presenter.md)
- [媒体效果](./media-effects.md)
- [CLI](../packages/cli.md)

---

**原文：** [Remove a video background](https://hyperframes.heygen.com/guides/remove-background)  
**源文件：** `_raw/guides__remove-background.md`
