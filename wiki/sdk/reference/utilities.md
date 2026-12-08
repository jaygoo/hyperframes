# 工具与常量（Utilities & Constants）

> 自 `@hyperframes/sdk` 导出的历史模块、持久化队列、文档工具、常量与错误类型。

本页涵盖 [`openComposition`](./open-composition.md)、[`Composition` 接口](./composition.md)、[编辑操作](./edit-operations.md)、[类型](./types.md) 或[适配器](./adapters.md) 未涉及、但仍从 `@hyperframes/sdk` 导出的内容。

---

## 历史模块

```typescript
import { createHistory } from "@hyperframes/sdk";
import type { HistoryModule, HistoryOptions, HistoryEntry } from "@hyperframes/sdk";
```

可选的 undo/redo 模块，通过 `"patch"` 事件挂到 `Composition` 会话。`openComposition()` 创建的独立会话会自动挂上历史——只有在你构建自管 undo 栈的宿主应用，或需要非默认合并/深度设置时，才需直接使用 `createHistory`。

### createHistory

```typescript
function createHistory(session: Composition, opts?: HistoryOptions): HistoryModule;
```

订阅 `session.on('patch')` 并构建 undo/redo 栈。将同一元素上、短时间内的同类操作合并为单条 undo，使滑块拖拽只产生一步 undo，而非数百步。

```typescript
import { openComposition, createHistory } from "@hyperframes/sdk";

// Custom history — host controls undo/redo buttons
const comp = await openComposition(html, { history: false });
const history = createHistory(comp, { coalesceMs: 500, maxEntries: 50 });

comp.setText("hf-title", "Draft v1");

history.canUndo(); // true
history.undo(); // reverts to original
history.redo(); // re-applies

history.dispose(); // unsubscribes from patch events
```

### HistoryModule

```typescript
interface HistoryModule {
  undo(): boolean;
  redo(): boolean;
  canUndo(): boolean;
  canRedo(): boolean;
  dispose(): void;
}
```

**undo** `() => boolean`

从 undo 栈弹出顶项，用 `ORIGIN_APPLY_PATCHES` 标记经 `session.applyPatches()` 应用其逆向 patch。有项弹出时返回 `true`，栈空时 `false`。

**redo** `() => boolean`

从 redo 栈弹出顶项并重新应用正向 patch。有项弹出时返回 `true`，栈空时 `false`。任意新 op 会清空 redo 栈。

**canUndo** `() => boolean`

undo 栈至少有一项时返回 `true`。

**canRedo** `() => boolean`

redo 栈至少有一项时返回 `true`。

**dispose** `() => void`

取消订阅会话的 `"patch"` 并清空两栈。会话关闭时调用。

### HistoryOptions

```typescript
interface HistoryOptions {
  trackedOrigins?: unknown[];
  coalesceMs?: number;
  maxEntries?: number;
}
```

**trackedOrigins** `unknown[]`

仅 `origin` 出现在此数组中的 op 进入 undo 栈。省略时跟踪除 `ORIGIN_APPLY_PATCHES`（恒排除以防 undo 循环）外的所有 origin。用于将 undo 限定于 UI 驱动编辑，而让程序化 patch 静默通过。

**coalesceMs** `number`

同一毫秒窗口内、同路径上的同类突发合并为单条 undo 的时间（毫秒）。每次合并事件会滑动时间戳，持续编辑会不断合并，直到间隔超过 `coalesceMs`。默认：`300`。

**maxEntries** `number`

undo 栈最大深度。超出时丢弃最旧条目。默认：`100`。

### HistoryEntry

```typescript
interface HistoryEntry {
  readonly patches: readonly JsonPatchOp[];
  readonly inversePatches: readonly JsonPatchOp[];
  readonly opTypes: readonly string[];
  readonly origin: unknown;
  readonly timestamp: number;
}
```

条目为历史模块内部结构——勿直接创建。字段形状与 `PatchEvent` 对齐，以便模块在不重解析的情况下重建正向与逆向变更集。

> [!NOTE]
>
> 独立会话（默认）自动挂历史。自管 undo/redo（经 `createHistory` 或宿主栈）时，向 `openComposition()` 传 `{ history: false }`。

---

## 持久化队列

```typescript
import { createPersistQueue } from "@hyperframes/sdk";
import type { PersistQueueModule, PersistQueueOptions } from "@hyperframes/sdk";
```

可选模块，订阅会话的 `"change"` 并通过 `PersistAdapter` 调度异步写入。同时仅一条写入在途；最新 HTML 总胜出（last-write-wins 合并）。带 `persist` 的独立会话经 `openComposition()` 自动挂上。仅当嵌入宿主在 SDK 会话之外单独管持久化时，才需直接使用 `createPersistQueue`。

### createPersistQueue

```typescript
function createPersistQueue(
  session: Composition,
  adapter: PersistAdapter,
  opts?: PersistQueueOptions,
): PersistQueueModule;
```

```typescript
import { openComposition, createPersistQueue } from "@hyperframes/sdk";
import { createFsAdapter } from "@hyperframes/sdk/adapters/fs";

const adapt = createFsAdapter({ root: "./project" });
const comp = await openComposition(html, { history: false });

const queue = createPersistQueue(comp, adapt, {
  path: "my-comp.html",
  onError: ({ error }) => console.error("Write failed:", error.message),
});

comp.setText("hf-title", "Autosaved");

// Force immediate flush before app close
await queue.flush();
queue.dispose();
```

### PersistQueueModule

```typescript
interface PersistQueueModule {
  flush(): Promise<void>;
  dispose(): void;
}
```

**flush** `() => Promise<void>`

立即保存待处理编辑、等待在途保存，并在 resolve 前 flush 适配器存储。无待处理编辑时只 flush 存储，不再写新版本。应用关闭或页面卸载前使用。

**dispose** `() => void`

取消待处理写入并取消订阅会话 `"change"`。不会 flush——若需确保最终状态落盘，先调用 `flush()`。

### PersistQueueOptions

```typescript
interface PersistQueueOptions {
  path?: string;
  onError?: (e: PersistErrorEvent) => void;
}
```

**path** `string`

写入的适配器路径。直接传给 `adapter.write(path, content)`。默认：`"composition.html"`。

**onError** `(e: PersistErrorEvent) => void`

`adapter.write()` 或 `adapter.flush()` reject 时调用。收到带 `{ error: { message, cause? } }` 的 `PersistErrorEvent`。用于在 UI 或日志层展示持久化失败。

---

## 文档工具

```typescript
import { buildDocument, buildRoots, flatElements } from "@hyperframes/sdk";
```

从已解析 HTML 构建 `SdkDocument` 模型与 `HyperFramesElement` 树的底层工具。与 SDK 在每次 `openComposition()` 内部使用的相同。很少需要直接使用——暴露给在会话外解析 HTML 的宿主或测试。

### buildDocument

```typescript
function buildDocument(html: string): SdkDocument;
```

将 HTML 字符串解析为 SDK 文档模型。先调用 `ensureHfIds` 使每个元素获得稳定 `data-hf-id`。用 `linkedom` 做 DOM 解析——可在 Node、agent、CI 与服务端运行。返回 `SdkDocument` 快照；live 会话上的变更不会更新返回值。

### buildRoots

```typescript
function buildRoots(document: Document): HyperFramesElement[];
```

从已解析（已盖章 hf-id）的 `linkedom` `Document` 构建元素树。直接遍历 live DOM——无序列化/再解析往返。会话查询 API 在每次 op 后对可变文档使用此路径。

### flatElements

```typescript
function flatElements(roots: readonly HyperFramesElement[]): HyperFramesElement[];
```

按文档顺序（深度优先先序）返回 `roots` 及其所有后代中的每个元素。便于在全树上搜索而无需自写递归遍历。

```typescript
import { buildDocument, flatElements } from "@hyperframes/sdk";

const doc = buildDocument(html);
const all = flatElements(doc.roots);
const images = all.filter((el) => el.tag === "img");
```

---

## Id 与作用域工具

```typescript
import { resolveScoped, findById, bareId, escapeHfId, isNewHostBoundary } from "@hyperframes/sdk";
```

dispatch、patch 重放与查询内部使用的底层 id 解析辅助函数——暴露给在同一文档模型上构建 DOM 面向工具的宿主。

### resolveScoped

```typescript
function resolveScoped(document: Document, id: string): Element | null;
```

将 `HfId`——裸 id（`"hf-title"`）或作用域 id（`"hf-host/hf-leaf"`）——解析为 `Element`。裸 id 歧义（同一 id 同时出现在顶层与子合成内）时优先规范顶层匹配，与 `getElement()` 一致。这是每条变更与 patch 重放路径共享的单一解析规则——自写 `querySelector` 可能静默命中错误重复项。

### findById

```typescript
function findById(document: Document, id: string): Element | null;
```

`resolveScoped` 的薄别名，便于在「查找」比「解析」更贴切的调用点使用。行为相同。

### bareId

```typescript
function bareId(scopedId: string): string;
```

将作用域 id 剥到叶段：`bareId("hf-host/hf-leaf")` 返回 `"hf-leaf"`。已是裸 id 时不变。

### escapeHfId

```typescript
function escapeHfId(id: string): string;
```

转义 id 以便安全插入 `querySelectorAll` 属性值选择器（反斜杠与双引号）。若自写原始 `[data-hf-id="..."]` 选择器而非经 `resolveScoped`/`findById` 时使用。

### isNewHostBoundary

```typescript
function isNewHostBoundary(el: Element): boolean;
```

当 `el` 是内联子合成的根时返回 `true`——即带有 `data-composition-file` 且其值与父节点不同（或父无该属性）。遍历树时用于检测「进入新子合成」，无需硬编码属性名。

---

## 变量工具

```typescript
import { readVariableDefault } from "@hyperframes/sdk";
```

### readVariableDefault

```typescript
function readVariableDefault(declarationElement: Element | null, id: string): unknown;
```

从承载 `data-composition-variables` 的元素读取已声明变量的当前 `default`：完整文档通常为 `<html>`，模板/片段为合成根。会话代码优先用类型化 `Composition` 方法；已有声明元素时用此辅助函数。

---

## 常量

### ORIGIN_APPLY_PATCHES

```typescript
import { ORIGIN_APPLY_PATCHES } from "@hyperframes/sdk";

const ORIGIN_APPLY_PATCHES = "@hyperframes/sdk:applyPatches";
```

`applyPatches()` 与历史模块 `undo()` / `redo()` 发出的保留 origin 标签。宿主 patch 监听器**必须**跳过该 origin，避免 undo 循环：

```typescript
comp.on("patch", ({ origin, patches }) => {
  if (origin === ORIGIN_APPLY_PATCHES) return; // SDK-internal replay — skip
  forwardToCollaborationLayer(patches);
});
```

值为命名空间字符串而非 `Symbol`，以便跨 realm 存活——`postMessage`、structured clone 与 JSON 序列化均能正确保留。T3 嵌入宿主在 frame 或 worker 间转发 patch 时依赖此性质。前缀（`@hyperframes/sdk:`）使与宿主自造 origin 字符串的意外碰撞可忽略。

### ORIGIN_LOCAL

```typescript
import { ORIGIN_LOCAL } from "@hyperframes/sdk";

const ORIGIN_LOCAL = "local";
```

调用类型化方法（`setText`、`setStyle` …）或未显式传 `origin` 的 `dispatch()` 时使用的默认 origin。可在历史模块的 `trackedOrigins` 中过滤 `"local"`，仅跟踪用户驱动的 UI 编辑。

---

## 错误

### UnsupportedOpError

```typescript
import { UnsupportedOpError } from "@hyperframes/sdk";
```

当 op 类型不被当前引擎版本处理时由 `dispatch()` 抛出。`code` 属性稳定且属于公开 API 契约——请对其 `switch`，勿依赖 message 字符串。

```typescript
class UnsupportedOpError extends Error {
  readonly code = "E_UNSUPPORTED_OP";
}
```

对可选 op 派发前用 `comp.can(op)` 做特性检测，避免热路径上的该错误：

```typescript
const result = comp.can({
  type: "setGsapTween",
  animationId: id,
  properties: { ease: "power2.out" },
});
if (!result.ok) {
  console.warn(result.message);
  return;
}
comp.setGsapTween(id, { ease: "power2.out" });
```

---

## resolveNearestHfElement

```typescript
import { resolveNearestHfElement } from "@hyperframes/sdk";

function resolveNearestHfElement(
  el: Element | null,
  isVisible: (el: Element) => boolean,
): ElementAtPointResult | null;
```

从 `el` 沿 `parentElement` 向上遍历，返回最近（含自身）带 `[data-hf-id]` 且非 `[data-hf-root]` 的祖先。走出 DOM 仍未找到、命中合成根、或对命中节点 `isVisible(node)` 为 false 时返回 `null`。

纯函数（除 `getAttribute` 外不调用 `window` 或 DOM API），可在纯 Node 环境单测。`createIframePreviewAdapter` 内部用它把原始命中结果译为 SDK 元素 id。命中测试与可视化编辑画布模式见[画布集成指南](../guides/canvas-integration.md)。

---

## resolveElementAffordances

```typescript
import { resolveElementAffordances } from "@hyperframes/sdk/editing";
```

根据 live 元素的当前 DOM 状态与模型，判定哪些编辑操作可用。从 `@hyperframes/sdk/editing` 子路径导入。完整文档见[编辑能力（Editing Affordances）指南](../guides/editing-affordances.md)。

---

> [card] [Undo、Redo 与 Patch](../guides/undo-redo-and-patches.md)
>
> 历史模块、`ORIGIN_APPLY_PATCHES` 与 `applyPatches()` 如何协同。

> [card] [持久化](../guides/persistence.md)
>
> 接入 PersistAdapter、错误处理与从历史版本恢复。

## 相关主题

- [@hyperframes/parsers](../../packages/parsers.md)
- [变速坡（Speed ramps）](../../reference/speed-ramps.md)
- [@hyperframes/studio：浏览器编辑器的 React 组件](../../packages/studio.md)

---

**原文：** [Utilities & Constants](https://hyperframes.heygen.com/sdk/reference/utilities)  
**源文件：** `_raw/sdk__reference__utilities.md`
