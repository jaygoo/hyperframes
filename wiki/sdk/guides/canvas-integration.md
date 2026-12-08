# Canvas 与预览集成

> 将同源 composition iframe 接到 SDK，实现命中测试、草稿预览与选区管理。

SDK 的 `PreviewAdapter` 接口将编辑模型与可视表面解耦。对基于浏览器的编辑器，`createIframePreviewAdapter` 在 SDK 与同源、承载 composition 的 `<iframe>` 之间搭桥，提供同步命中测试、60fps 拖拽预览与选区管理——在用户提交之前都不动模型。

> [!NOTE]
>
> iframe 必须同源（例如 `srcdoc` 或 `blob:` URL）。跨源 iframe 访问会抛出 `DOMException`；适配器不做防护，强制同源由调用方负责。

## 嵌入 composition

在编辑器外壳中用同源 `<iframe>` 渲染 composition HTML，将该元素与 dispatch 回调传给 `createIframePreviewAdapter`：

```typescript
import { openComposition, createIframePreviewAdapter } from "@hyperframes/sdk";

// 假定 `compositionHtml` 为 composition 的源 HTML 字符串。
const iframe = document.querySelector<HTMLIFrameElement>("#composition-frame")!;

// 先构建适配器，以便传给 openComposition。
// dispatch 回调在拖拽完成后的 commitPreview() 中被调用。
const preview = createIframePreviewAdapter(iframe, (op) => {
  comp.dispatch(op);
});

const comp = await openComposition(compositionHtml, { preview });
```

回调在 `comp` 声明之前引用它——这是有意且安全的：箭头函数按闭包捕获 `comp`，且只在之后（`commitPreview()` 在 pointer-up 时）才被调用，那时 `comp` 已赋值。这是打破适配器 ⇄ 会话循环依赖的标准写法。

`dispatch` 回调可选。省略则 `commitPreview()` 为 no-op，适合自行推导 op。

## 保持预览同步

上文接好命中测试与拖拽后，iframe 仍不会反映通过其他路径做的编辑（例如 Inspector 直接 `comp.setStyle()`、撤销、协作者经 `applyPatches()` 回放的变更）。`attachSync` 填补这一缺口：在同时拥有 `preview` 与 `comp` 后调用一次，之后每次编辑——包括撤销/重做——都会自动镜像到 live iframe。

```typescript
const detach = preview.attachSync(comp);

// 编辑器卸载或切换 composition 时：
detach();
```

`attachSync` 会先立刻对 `comp` 当前状态做一次完整同步（因此带已有 overrides 重新打开时不会出现空白 iframe），再订阅与其他监听者相同的 `patch` 事件。无需自写镜像代码，撤销/重做也走同一订阅。脚本标签编辑（GSAP 脚本重写）是唯一不会镜像的情形，因为回放 live `<script>` 不会重新执行。

> [!NOTE]
>
> 用不同 `comp` 再次调用 `attachSync` 会先解除先前订阅——适合编辑器在不卸载 iframe 的情况下切换所绑定的 composition。

## 命中测试：找到用户点击的内容

`preview.elementAtPoint(x, y)` 在 iframe 自身坐标空间内同步命中测试，返回最近的 `[data-hf-id]` 元素；透明命中返回 `null`。

```typescript
iframe.addEventListener("load", () => {
  const frameDocument = iframe.contentDocument;
  if (!frameDocument) return;

  // iframe 内的事件不会冒泡到外层 <iframe> 元素。
  frameDocument.addEventListener("click", (event) => {
    const hit = preview.elementAtPoint(event.clientX, event.clientY);
    if (hit) {
      // hit.id  — data-hf-id 值
      // hit.tag — 小写标签名（如 "div"、"img"、"video"）
      preview.select([hit.id]);
    }
  });
});
```

命中测试会跳过计算 opacity 为 `0` 的元素（包括祖先 `opacity: 0`）；对 `<img>` 用离屏 canvas 在点击像素采样 alpha——透明像素会落到下层元素。污染 canvas 的跨源图片会退化为将该像素视为不透明。

`opts.atTime` 参数会被接受，但不会 seek GSAP 时间轴。它反映 iframe 中 composition 当前暂停的那一帧。准确的带外时间带 opacity 查询是未来能力。

### 从点击目标向上找到最近 HF 元素

若直接处理 iframe `contentDocument` 上的事件（例如经 `message` 桥），使用导出的 `resolveNearestHfElement`。从任意节点向上遍历 DOM 直至 `[data-hf-id]` 祖先，跳过根：

```typescript
import { resolveNearestHfElement } from "@hyperframes/sdk";

// 在 iframe 自身 document 上下文中：
iframeDoc.addEventListener("click", (e) => {
  const result = resolveNearestHfElement(e.target as Element | null, (el) => {
    // 返回 false 将该元素视为不可见并继续向上。
    const style = el.ownerDocument.defaultView?.getComputedStyle(el);
    return style ? parseFloat(style.opacity) !== 0 : true;
  });
  if (result) {
    // result.id, result.tag
  }
});
```

当遍历出树仍未找到 `[data-hf-id]`、匹配节点带 `[data-hf-root]`（根对选区透明）、或 `isVisible` 对该节点返回 `false` 时，`resolveNearestHfElement` 返回 `null`。

## 透明 composition 叠在其他内容之上

按叠加方式创作的 composition——在否则空白的 1080×1920 画幅上的一块小图形，叠在视频或 avatar 之上——仍是覆盖画幅每个像素的矩形 DOM 盒子。不处理的话会吞掉所有点击，下层内容无法点到。

`preview.isProvablyEmptyAt(x, y)` 回答你需要的问题：该点是否可证明无墨迹，从而点击可安全传到下层？根据答案切换包装器的 `pointer-events`，让浏览器把事件交给正确目标：

```typescript
const wrapper = document.querySelector<HTMLElement>("#composition-wrapper")!;

/**
 * 宿主页面指针坐标 → iframe document 的 client 空间（paint 查询所采样空间）。
 * iframe 以 composition 原生尺寸渲染并经 CSS 缩放适配，须除掉屏幕缩放——
 * 否则采样错像素，穿透区域也会错。
 */
function toCompositionPoint(clientX: number, clientY: number) {
  const rect = iframe.getBoundingClientRect();
  if (!rect.width || !rect.height) return null;
  const scaleX = rect.width / compositionNativeWidth;
  const scaleY = rect.height / compositionNativeHeight;
  if (!scaleX || !scaleY) return null;
  return { x: (clientX - rect.left) / scaleX, y: (clientY - rect.top) / scaleY };
}

function updatePassThrough(clientX: number, clientY: number, altKey: boolean) {
  const point = toCompositionPoint(clientX, clientY);
  // Alt 为空区域仍可抓取 composition 的逃生键。
  // 一切不确定情况 — 无 point、仍在加载、适配器无此方法 — 此处为 falsy，
  // composition 保持可点而非消失。
  const passThrough = !!point && !altKey && !!preview.isProvablyEmptyAt?.(point.x, point.y);
  wrapper.style.pointerEvents = passThrough ? "none" : "";
}
```

> [!WARNING]
>
> 监听**宿主 document**，不要监听 wrapper 或 iframe。首次设 `pointer-events: none` 后 wrapper 不再收事件，挂在那里的监听永远无法再打开——穿透状态会卡住。

此处有三处容易出错：

**1. 在按下之前决定，而非按下过程中**

浏览器在任何处理器运行前就选定事件目标，因此在 `mousedown` 里翻 `pointer-events` 无法重定向已在途的点击。在 `mousemove` 上采样指针位置并保持决策最新。

**2. 每一帧重新评估，不只移动时**

动画画面会在静止光标下移动。凡能改变答案的——指针移动、Alt 键、播放头——都须用上次已知位置重跑查询。把这些触发合并到一次 `requestAnimationFrame` 查询，不要分别回答；指针在 composition 盒子外时先短路：那是 document 遍历，不应放在无门控的逐事件路径上。

**3. 让极性替你工作**

`isProvablyEmptyAt` 仅在证明无墨迹时为 true。未加载的 document、无此方法的适配器、无法映射的点都返回 falsy——composition 保持可点。不要反转为「是否绘制」变量；那样会重新引入极性所要消除的 bug。

若编辑器把几乎铺满画幅的层当作背景而非用户指向的图形，可传 `{ fullBleedFraction: 0.9 }`——满幅包装通常是脚手架。

不要用 `elementsFromPoint` 重写：该栈省略 `pointer-events: none` 节点，而带 `pointer-events: none` 的装饰叠加层仍会绘制——z 栈查询会报无墨迹却把点击穿透到可见画面上。paint 遍历因此按元素盒几何进行。

## 草稿循环：拖拽时 60fps、不突变模型

草稿循环在拖拽期间保持模型干净。SDK **不在** 60fps 路径里——你在每次 `pointermove` 调 `preview.applyDraft`，在 `pointerup` 调一次 `preview.commitPreview`。模型每次拖拽只见一条 `moveElement` op，而不是数百条。

`applyDraft` 在 iframe 内直接设置元素 CSS `translate`——拖拽前值与累计 delta 合成——拖拽在任何 composition 中都可见（无需 composition 侧 CSS），对 GSAP 动画元素也有效（GSAP 首次解析后设置的 `translate` 与动画变换合成而非被覆盖）。SDK 模型不变。`cancelPreview` 恢复拖拽前 translate；`commitPreview` 推导一条 `moveElement` op 并将提交位置镜像到 live 元素。

```typescript
let dragging = false;
let startX = 0;
let startY = 0;
let targetId: string | null = null;

iframe.addEventListener("load", () => {
  const frameDocument = iframe.contentDocument;
  if (!frameDocument) return;

  frameDocument.addEventListener("pointerdown", (event) => {
    const hit = preview.elementAtPoint(event.clientX, event.clientY);
    if (!hit) return;

    dragging = true;
    targetId = hit.id;
    startX = event.clientX;
    startY = event.clientY;
    // 目标来自 iframe realm，对本窗口 Element 做 instanceof 恒为 false，
    // capture 会被跳过 — 指针离开 frame 会丢 pointerup，拖拽状态卡住。
    if (event.target && "setPointerCapture" in event.target) {
      (event.target as Element).setPointerCapture(event.pointerId);
    }
  });

  frameDocument.addEventListener("pointermove", (event) => {
    if (!dragging || !targetId) return;
    preview.applyDraft(targetId, {
      dx: event.clientX - startX,
      dy: event.clientY - startY,
    });
  });

  frameDocument.addEventListener("pointerup", () => {
    if (!dragging || !targetId) return;
    preview.commitPreview();
    dragging = false;
    targetId = null;
  });

  frameDocument.addEventListener("pointercancel", () => {
    preview.cancelPreview();
    dragging = false;
    targetId = null;
  });
});
```

`DraftProps` 接受 `dx`、`dy`、`width`、`height`。接口接受宽高，但 resize（映射到 `setStyle` op）尚未接通——目前只有 `dx`/`dy` 驱动草稿 CSS 变量。

用 `cancelPreview()` 代替 `commitPreview()` 可丢弃拖拽且不发出 op。模型从不突变，CSS 变量被清除。

## 选区

`preview.select(ids, opts?)` 设置选区状态，并在所有监听者上触发会话的 `selectionchange` 事件。传 `{ additive: true }` 扩展当前选区而非替换。

```typescript
// 替换选区
preview.select(["hf-title"]);

// 扩展选区（如 Shift+点击）
preview.select(["hf-logo"], { additive: true });

// 清除选区
preview.select([]);
```

在会话上通过 `comp.on("selectionchange", ...)` 监听选区变化——由适配器发该事件，不是 iframe 上的独立事件。

## 与嵌入式 override 模式配对

模板驱动产品通常在嵌入式 override 模式打开 composition，只存稀疏 delta 而非完整 HTML。预览适配器在该模式下用法相同——同样传入：

```typescript
const comp = await openComposition(templateHtml, {
  preview,
  overrides: existingOverrides,
  history: false,
});
```

完整模式见 [Embedded Override Mode](./embedded-override-mode.md)。

## 下一步构建什么

命中测试与拖拽就绪后，可用 affordance 解析器为当前选中元素驱动上下文感知的 Inspector 面板。见 [Editing Affordances](./editing-affordances.md)：如何将 live 元素翻译为能力标志与面板适用性。

- [Adapter reference](../reference/adapters.md) — 完整的 `PreviewAdapter`、`PersistAdapter` 及相关类型文档。
- [Editing Affordances](./editing-affordances.md) — 解析选中元素应显示哪些编辑控件。

## 相关主题

- [Edit on the canvas](../../studio/canvas.md)
- [Embedded Override Mode](./embedded-override-mode.md)
- [Adapters](../reference/adapters.md)

---

**原文：** [Canvas & Preview Integration](https://hyperframes.heygen.com/sdk/guides/canvas-integration)
**源文件：** `_raw/sdk__guides__canvas-integration.md`
