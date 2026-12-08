# 编辑能力（Affordances）

> 为选中元素解析能力标志与 Inspector 分区，使编辑面板感知当前元素类型。

`resolveElementAffordances` 回答：「给定 live DOM 元素及其 SDK 模型条目，用户此刻能对这颗元素做什么？」它返回两个对象：`capabilities`（每种编辑动作的布尔标志）与 `sections`（哪些 Inspector 面板适用）。你用它们在编辑器的详情面板中有条件地渲染控件，而不是对所有元素展示固定字段集。

> [!NOTE]
>
> 此 API 位于 `@hyperframes/sdk/editing` 子路径，自 `@hyperframes/sdk@0.7.22` 起提供。若导入无法解析，请升级：`npm install @hyperframes/sdk@latest`。

## 导入

```typescript
import { resolveElementAffordances } from "@hyperframes/sdk/editing";
```

## 签名

```typescript
function resolveElementAffordances(
  liveEl: HTMLElement,
  modelEl: Pick<HyperFramesElement, "text" | "animationIds" | "start"> | null,
  ctx?: AffordanceContext,
): EditingAffordances;
```

- `liveEl` — composition iframe 中已布局的 live `HTMLElement`。解析器会对其调用 `getComputedStyle`，因此必须挂在已渲染的 document 上。
- `modelEl` — SDK 模型元素（`comp.getElement(id)`），或当元素存在于 live DOM 但不在 SDK 源模型中（生成元素）时为 `null`。传 `null` 会限制能力：禁用样式编辑并设置 `reasonIfDisabled`。
- `ctx` — Studio 专有概念的可选上下文。多数自定义编辑器可省略或全部保持默认 `false`。

### `AffordanceContext`

```typescript
interface AffordanceContext {
  isCompositionHost?: boolean; // default false
  isCompositionRoot?: boolean; // default false
  isInsideLockedComposition?: boolean; // default false
  isMasterView?: boolean; // default false
}
```

这些标志面向 Studio。独立自定义编辑器可完全省略 `ctx`。

## 返回值

```typescript
interface EditingAffordances {
  capabilities: DomEditCapabilities;
  sections: EditingSectionApplicability;
}
```

### `capabilities`

```typescript
interface DomEditCapabilities {
  canSelect: boolean;
  canEditStyles: boolean;
  /** Apply a non-destructive clip-path crop. */
  canCrop: boolean;
  /** Directly editable authored left/top style fields. */
  canMove: boolean;
  /** Directly editable authored width/height style fields. */
  canResize: boolean;
  /** Canvas translate-drag maps here, not to canMove. */
  canApplyManualOffset: boolean;
  canApplyManualSize: boolean;
  canApplyManualRotation: boolean;
  /** Set when canEditStyles / canMove / canResize is false; explains why. */
  reasonIfDisabled?: string;
}
```

> [!WARNING]
>
> `canMove` 与 `canResize` 表示元素具有可直接作为字段编辑的已编写 `left`/`top`/`width`/`height` 样式值。画布拖拽操作映射到 `canApplyManualOffset`，不是 `canMove`。不要用 `canMove` 门控拖拽手柄。

### `sections`

```typescript
interface EditingSectionApplicability {
  text: boolean; // true when the element has editable text content
  media: boolean; // true for <video> and <audio>
  colorGrading: boolean; // true for <video> and <img> — element-level only
  timing: boolean; // true when data-start is present or animationCount > 0
  animation: boolean; // true when animationCount > 0
  layout: boolean; // position, size, rotation, and stacking controls apply
  style: boolean; // fill, radius, stroke, shadow, blend, and clip controls apply
}
```

`sections.colorGrading` 仅元素级：表示该元素类型支持调色控件。Studio 对支持的媒体元素显示调色面板。

## 端到端示例

```typescript
import { openComposition, createIframePreviewAdapter } from "@hyperframes/sdk";
import { resolveElementAffordances } from "@hyperframes/sdk/editing";

const iframe = document.querySelector<HTMLIFrameElement>("#composition-frame")!;
const preview = createIframePreviewAdapter(iframe, (op) => comp.dispatch(op));
const comp = await openComposition(compositionHtml, { preview });

function onElementSelected(hfId: string) {
  // 1. 从 iframe 取 live DOM 元素。
  const liveEl = iframe.contentDocument?.querySelector<HTMLElement>(`[data-hf-id="${hfId}"]`);
  if (!liveEl) return;

  // 2. 取 SDK 模型元素 — 脚本生成元素为 null。
  const modelEl = comp.getElement(hfId);

  // 3. 解析 affordances。
  const { capabilities, sections } = resolveElementAffordances(liveEl, modelEl);

  // 4. 有条件渲染控件。
  renderInspector({ capabilities, sections, hfId });
}

function renderInspector({
  capabilities,
  sections,
  hfId,
}: {
  capabilities: ReturnType<typeof resolveElementAffordances>["capabilities"];
  sections: ReturnType<typeof resolveElementAffordances>["sections"];
  hfId: string;
}) {
  // 编辑锁定时显示禁用说明。
  if (!capabilities.canEditStyles && capabilities.reasonIfDisabled) {
    showDisabledBanner(capabilities.reasonIfDisabled);
    return;
  }

  // 样式面板 — 允许编辑时始终可显示。
  if (capabilities.canEditStyles) {
    showStylePanel(hfId);
  }

  // 位置/尺寸字段 — 仅适用于带 px 值的绝对定位元素。
  if (capabilities.canMove) {
    showPositionFields(hfId);
  }
  if (capabilities.canResize) {
    showSizeFields(hfId);
  }

  // 画布拖拽手柄 — 用 canApplyManualOffset，不是 canMove。
  if (capabilities.canApplyManualOffset) {
    showDragHandles(hfId);
  }

  // 分区面板。
  if (sections.text) showTextPanel(hfId);
  if (sections.media) showMediaPanel(hfId);
  if (sections.colorGrading && myFeatureFlags.colorGrading) showColorGradingPanel(hfId);
  if (sections.timing) showTimingPanel(hfId);
  if (sections.animation) showAnimationPanel(hfId);
}
```

## 注意事项

**仅浏览器。** `resolveElementAffordances` 内部调用 `getComputedStyle`。不得在 Node、Server Action 或任何非浏览器路径导入或调用。SDK 适配器（`@hyperframes/sdk/editing`）与纯 core 解析器分离，正是为了让 Node SDK 路径不依赖浏览器全局对象。

**需要已布局 DOM。** `canMove` 与 `canResize` 需要 live 计算出的 `position`、`left`、`top`。若在 iframe 完成布局前调用（例如 `srcdoc` 赋值后同步调用），两标志均为 `false`。请等待 iframe `load` 或 composition 首帧渲染后再解析 affordances。

**`null` 模型表示仅可选。** `modelEl` 为 `null`（运行时生成、无源条目）时，解析器设置 `existsInSource: false`。得到 `canSelect: true` 但 `canEditStyles: false`、`canMove: false` 及所有手动几何标志为 `false`，并设置人类可读的 `reasonIfDisabled`。仍可显示选区高亮；隐藏或禁用所有编辑控件。

**`canApplyManualOffset` 与 `canMove`。** `canMove` 仅在绝对/固定定位且已编写 `left`/`top` px 且无变换驱动几何时为 true。`canApplyManualOffset` 对所有非根、非宿主元素为 true，与定位无关。基于 translate 的画布拖拽（[Canvas Integration](./canvas-integration.md) 中的 `applyDraft` / `commitPreview` 流程）以 `canApplyManualOffset` 为门控——不要求 `canMove`。

**`colorGrading` 是元素级而非功能级。** `sections.colorGrading` 表示元素类型支持调色（`<video>` 或 `<img>`）。你自己的功能开关是单独的 AND 条件。不要用该字段替代功能开关。

## 类型参考

完整类型定义——`EditingAffordances`、`DomEditCapabilities`、`EditingSectionApplicability`、`AffordanceContext`、`HyperFramesElement`——见 [`../reference/types`](../reference/types.md)。

纯 DOM-free 解析器（`resolveEditingAffordances`、`EditableElementFacts`）位于 `@hyperframes/core`，文档见 [`../../packages/core`](../../packages/core.md)。

- [Canvas Integration](./canvas-integration.md) — 通过命中测试与 iframe 适配器获取 live 元素与选区。
- [Types reference](../reference/types.md) — SDK 公共面的完整类型定义。

## 相关主题

- [Utilities & Constants](../reference/utilities.md)
- [Canvas & Preview Integration](./canvas-integration.md)
- [Changelog](../../changelog.md)

---

**原文：** [Editing Affordances](https://hyperframes.heygen.com/sdk/guides/editing-affordances)
**源文件：** `_raw/sdk__guides__editing-affordances.md`
