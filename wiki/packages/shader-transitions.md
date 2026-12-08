# @hyperframes/shader-transitions

> HyperFrames 场景与 composition 的 WebGL shader 转场。

shader-transitions 包为 HyperFrames composition 增加 GPU 加速的场景间转场。它捕获场景采样、上传为 WebGL 纹理，并由 GSAP 时间轴驱动片段着色器合成。

```bash
npm install @hyperframes/shader-transitions
```

也可直接加载浏览器 global 构建：

```html
<script src="https://cdn.jsdelivr.net/npm/@hyperframes/shader-transitions/dist/index.global.js"></script>
```

## 何时使用

**在以下场景使用 `@hyperframes/shader-transitions`：**

- 添加基于 shader 的场景转场，如 domain warp、甩镜、故障、光圈、光晕或热失真
- 将 GPU 转场挂到现有 GSAP 时间轴
- 围绕可用 shader 注册表构建转场选择器或校验 UI
- 检测原生 HTML-in-canvas 捕获支持
- 在渲染模式捕获中使用 producer 的确定性页面侧合成器

**若你需要的是：**

- 将完成的 composition 渲染为视频 — 使用 [CLI](./cli.md) 或 [producer](./producer.md)
- 以编程方式编辑 composition 结构 — 使用 [sdk](./sdk.md)
- 构建可视化编辑表面 — 使用 [studio](./studio.md)

## 包导出

| Import                             | 说明                                         |
| ---------------------------------- | -------------------------------------------- |
| `init()`                           | 创建或增强带 shader 转场的 GSAP 时间轴       |
| `SHADER_NAMES`                     | 支持的 shader 名称数组，用于校验与 UI 选择器 |
| `isHtmlInCanvasCaptureSupported()` | 检测 Chrome 原生 HTML-in-canvas 捕获路径     |
| `installPageSideCompositor()`      | 安装 producer 路径使用的渲染模式合成器       |
| `isPageSideCompositingSupported()` | 检查页面侧 shader 合成是否可用               |

## 快速入门

```typescript
import { init } from "@hyperframes/shader-transitions";

const timeline = init({
  bgColor: "#0a0a0a",
  accentColor: "#ff6b2b",
  scenes: ["scene-1", "scene-2", "scene-3"],
  transitions: [
    { time: 3, shader: "domain-warp", duration: 0.8 },
    { time: 8, shader: "light-leak", duration: 0.7 },
  ],
});

window.__timelines ??= {};
window.__timelines.hero = timeline;
```

composition 已拥有动画序列时，传入现有 GSAP 时间轴：

```typescript
const timeline = gsap.timeline({ paused: true });
timeline.from("#headline", { opacity: 0, y: 40, duration: 0.6 });

init({
  bgColor: "#000000",
  scenes: ["intro", "demo", "outro"],
  transitions: [
    { time: 5, shader: "cinematic-zoom" },
    { time: 12, shader: "glitch", duration: 0.5 },
  ],
  timeline,
});
```

WebGL 不可用时，包会回退到正常时间轴播放，不进行 shader 合成。

## 可用 Shader

| Shader                | 说明                       |
| --------------------- | -------------------------- |
| `domain-warp`         | 带发光边缘的有机噪声扭曲   |
| `ridged-burn`         | 脊状噪声烧灼，带火花与热辉 |
| `whip-pan`            | 模拟快速横摇的水平运动模糊 |
| `sdf-iris`            | 带发光环边的圆形光圈擦除   |
| `ripple-waves`        | 自中心辐射的同心涟漪扭曲   |
| `gravitational-lens`  | 带色差的引力井扭曲         |
| `cinematic-zoom`      | 带色边径向变焦模糊         |
| `chromatic-split`     | 自中心扩大的 RGB 通道分离  |
| `glitch`              | 块位移与扫描线的数字故障   |
| `swirl-vortex`        | 带噪声扭曲的螺旋旋转       |
| `thermal-distortion`  | 自底部升起的热浪           |
| `flash-through-white` | 闪白后揭示下一场景         |
| `cross-warp-morph`    | 噪声驱动的双场景变形混合   |
| `light-leak`          | 带镜头光晕的暖色电影光晕   |

需要类型化列表时使用 `SHADER_NAMES`：

```typescript
import { SHADER_NAMES } from "@hyperframes/shader-transitions";
```

## 配置

```typescript
type TransitionConfig = {
  time: number;
  shader?: string;
  duration?: number;
  ease?: string;
};

type HyperShaderConfig = {
  bgColor: string;
  accentColor?: string;
  scenes: string[];
  transitions: TransitionConfig[];
  timeline?: gsap.core.Timeline;
  compositionId?: string;
  previewCaptureFps?: number;
};
```

`shader` 可选。省略则在时间轴该点使用 CSS 回退转场。

## 预览与渲染行为

浏览器预览会预捕获转场采样，并在 IndexedDB 中缓存匹配快照。缓存键包含 composition ID、场景 DOM/样式签名、时序、捕获 FPS、缩放与尺寸，因此正常刷新可复用采样，而运行时编辑仅使相邻转场缓存失效。

producer 渲染期间，shader 转场使用确定性页面侧合成器，而非预览时快照缓存。这使帧捕获保持 seek 驱动，不依赖挂钟播放。

## 相关主题

- [@hyperframes/producer](./producer.md) — 渲染包含 shader 转场的 composition。
- [Transition Catalog](../catalog/blocks/transitions-distortion.md) — 浏览基于 shader 系统构建的可安装转场块。
- [用 data-vfx-chain 实现逐像素效果](../guides/vfx-chain.md)
- [色彩、效果、3D 与生成艺术](../prompting/color-grading.md)
- [已验证示例提示](../prompting/examples.md)

---

**原文：** [@hyperframes/shader-transitions](https://hyperframes.heygen.com/packages/shader-transitions)
**源文件：** `_raw/packages__shader-transitions.md`
