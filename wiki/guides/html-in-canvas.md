# HTML in Canvas

> 把实时 DOM 内容用作 WebGL 与 canvas 效果的纹理。

HTML in Canvas 使用 Chrome 实验性的 `drawElementImage()` API，把已渲染 DOM 内容复制进 canvas。该 canvas 可成为 Three.js 纹理或 shader 效果的输入。

当视觉处理同时依赖真实 HTML 与 GPU 效果时使用——例如 3D 设备内的界面，或经扭曲 shader 的 DOM 场景。这是高级、依赖浏览器的技术。

<video aria-label="Your dashboard, drawn as a live WebGL texture while its numbers keep updating" src="https://static.heygen.ai/hyperframes-oss/docs/images/showcase/html-in-canvas-demo-v2.mp4" poster="https://static.heygen.ai/hyperframes-oss/docs/images/showcase/html-in-canvas-demo-v2.jpg" playsInline preload="metadata" />

左栏是普通 HTML 与 CSS。右栏是 WebGL 场景中的同一像素——被 shader 弯曲与打光，而底层 DOM 继续变化，纹理每帧重新捕获。

## 从已验证的 block 起步

最快路径是安装已处理能力检测与回退行为的 Catalog block：

```bash
npx hyperframes add vfx-iphone-device
```

其他相关示例包括 [Portal](../catalog/blocks/vfx-portal.md)、[Shatter](../catalog/blocks/vfx-shatter.md) 与 [Liquid Glass Notification](../catalog/blocks/liquid-glass-notification.md)。

仅在想对比全套时，安装所有带 `html-in-canvas` 标签的 block：

```bash
npx hyperframes add html-in-canvas
```

## 浏览器支持

`drawElementImage()` 是实验性 Chromium 特性。功能 flag 只在包含该 API 的浏览器构建中有效。

HyperFrames 启动 Chrome 时启用 `CanvasDrawElement`，并检查 API 是否真正可用。快速捕获 API 不可用或不适合某构图时，渲染引擎可回退到常规捕获路径。

刷新 CLI 所用浏览器：

```bash
npx hyperframes browser ensure --force
```

普通浏览器预览时，在兼容的 Chrome 或 Brave 构建中启用 `chrome://flags/#canvas-draw-element` 并重启。请保留视觉回退，因为协作者可能在无该特性的浏览器中打开构图。

## 最小模式

```html
<canvas id="capture" layoutsubtree width="1920" height="1080">
  <section id="source">
    <h1>Revenue: $4.2M</h1>
  </section>
</canvas>

<canvas id="scene" width="1920" height="1080"></canvas>
```

```javascript
var captureCanvas = document.getElementById("capture");
var source = document.getElementById("source");
var captureContext = captureCanvas.getContext("2d");

function supportsHtmlInCanvas() {
  var probe = document.createElement("canvas");
  probe.setAttribute("layoutsubtree", "");
  var context = probe.getContext("2d");

  return "layoutSubtree" in probe && typeof context?.drawElementImage === "function";
}

if (supportsHtmlInCanvas()) {
  captureContext.drawElementImage(source, 0, 0, 1920, 1080);
} else {
  // Draw a simpler canvas version or use a static image.
}
```

捕获后，像其他 canvas 纹理一样使用 `captureCanvas`：

```javascript
var texture = new THREE.CanvasTexture(captureCanvas);
var material = new THREE.MeshBasicMaterial({ map: texture });
```

若 DOM 变化，再次捕获并设置 `texture.needsUpdate = true`。

## 了解限制

浏览器的 paint-record 路径不会复现每一种合成器效果。Filters、backdrop filters、某些 3D transforms、masks、blend modes 等可能迫使 HyperFrames 回到常规捕获路径。

该回退保护最终结果，但也意味着 HTML in Canvas 不是「任意 CSS 都支持」或「一定更快」的承诺。请测试实际构图：

```bash
npx hyperframes lint
npx hyperframes check
npx hyperframes render --output html-in-canvas.mp4
```

在渲染文件中审看转场帧与效果，而不只在实时预览里看。

## 相关主题

- [Shader transitions](../packages/shader-transitions.md) — 在场景间应用内置 WebGL 转场。
- [浏览视觉 blocks](../catalog.md) — 从已能工作的效果起步，而不是重建捕获逻辑。
- [Liquid Glass Notification](../catalog/blocks/liquid-glass-notification.md)
- [Liquid Glass Widgets](../catalog/blocks/liquid-glass-widgets.md)
- [iOS 26 Liquid Glass Home Screen](../catalog/blocks/ios26-liquid-glass.md)

---

**原文：** [HTML in Canvas](https://hyperframes.heygen.com/guides/html-in-canvas)  
**源文件：** `_raw/guides__html-in-canvas.md`
