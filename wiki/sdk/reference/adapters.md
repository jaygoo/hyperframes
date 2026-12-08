# 适配器（Adapters）

> 持久化与预览适配器接口、契约，以及内置工厂函数。

SDK 通过两个可注入接口将编辑会话与存储、预览表面解耦：`PersistAdapter` 与 `PreviewAdapter`。二者都提供具体工厂函数，可传给 `openComposition()`。你也可以直接实现任一接口，以对接自定义存储后端（S3、IndexedDB、HTTP）或自定义预览表面。

## PersistAdapter

```typescript
import type { PersistAdapter } from "@hyperframes/sdk";
```

可注入的存储适配器。将 SDK 与底层持久化机制解耦，使同一会话代码可在测试（内存）、本地开发（文件系统）与生产（云存储）中运行。

### 接口

```typescript
interface PersistAdapter {
  read(path: string): Promise<string | undefined>;
  write(path: string, content: string): Promise<void>;
  flush(): Promise<void>;
  listVersions(path: string): Promise<PersistVersionEntry[]>;
  loadFrom(path: string, versionKey: string): Promise<string | undefined>;
  on(event: "persist:error", handler: (event: PersistErrorEvent) => void): () => void;
}
```

**read** `(path: string) => Promise<string | undefined>`

返回 `path` 处已存储的内容；若该路径从未写入则返回 `undefined`。缺失路径不得抛出异常。

**write** `(path: string, content: string) => Promise<void>`

将 `content` 持久化到 `path`。幂等——对同一路径的第二次调用会覆盖先前值。写入失败不得作为抛出的异常向外传播；应改为触发 `persist:error`。

**flush** `() => Promise<void>`

在 resolve 前强制所有排队或进行中的写入提交。在进程退出或页面跳转前调用，以防数据丢失。

**listVersions** `(path: string) => Promise<PersistVersionEntry[]>`

返回 `path` 的版本历史，按从新到旧排序。无版本时返回空数组。见下文 `PersistVersionEntry`。

**loadFrom** `(path: string, versionKey: string) => Promise<string | undefined>`

返回由 `versionKey` 标识的特定版本的 HTML 内容。键不存在时返回 `undefined`。

**on** `(event: "persist:error", handler) => () => void`

订阅写入失败。返回取消订阅函数。适配器在写入失败时必须发出该事件，而不是抛出，以便存储暂时不可用时会话仍可继续。

### 契约摘要

- `read()` 对从未写入的路径返回 `undefined`——永不抛出 ENOENT 或等效的 404。
- `write()` 幂等；对同一路径的第二次写入会替换已存内容。
- `flush()` 在任何待处理写入已提交到持久存储后 resolve。
- `listVersions()` 返回 newest-first 的条目；`loadFrom()` 使用这些条目的 `key`。
- 写入错误通过 `on('persist:error')` 发出，永不抛出——会话保持运行。

### PersistVersionEntry

```typescript
interface PersistVersionEntry {
  /** Opaque key identifying this version (adapter-defined format). */
  key: string;
  /** Full HTML content — may be omitted by adapters that load content lazily via loadFrom(). */
  content?: string;
  timestamp?: number;
}
```

`key` 由适配器定义且对调用方不透明——直接传给 `loadFrom()`。文件系统适配器将毫秒与时间戳计数器编码进 key；内存适配器使用递增的 `"v1"`、`"v2"` … 方案。

---

## PreviewAdapter

```typescript
import type { PreviewAdapter } from "@hyperframes/sdk";
```

可注入的预览表面适配器。将 SDK 与宿主的渲染层解耦。SDK **不在** 60fps 草稿循环中：你的 pointer-move 处理器在 60fps 直接对适配器调用 `applyDraft()`，SDK 仅在手势结束时、每手势一次地通过 `commitPreview()` 参与，以派生并派发相应 op。

### 接口

```typescript
interface PreviewAdapter {
  elementAtPoint(x: number, y: number, opts?: { atTime?: number }): ElementAtPointResult | null;
  isProvablyEmptyAt?(x: number, y: number, opts?: PaintQueryOptions): boolean;
  applyDraft(id: string, props: DraftProps): void;
  commitPreview(): void;
  cancelPreview(): void;
  select(ids: string[], opts?: { additive?: boolean }): void;
  on(event: "selection", handler: (ids: string[]) => void): () => void;
  attachSync(comp: Composition): () => void;
}
```

**elementAtPoint** `(x, y, opts?) => ElementAtPointResult | null`

在合成坐标 `(x, y)` 处做同步命中测试。返回该点下最近的带 `[data-hf-id]` 的元素，或透明命中时为 `null`（合成根、opacity 为 0 的元素，或什么都没有）。需要同源 iframe——跨域访问会抛出 `DOMException`。`atTime` 选项反映当前播放头处的 GSAP 状态；不支持 seek 到推测时间。

**isProvablyEmptyAt** `(x, y, opts?) => boolean`

可选。`(x, y)` 是否可证明没有「墨迹」——是否安全地把点击透传给下层内容？当透明合成层叠在其他内容之上时，宿主在吞掉点击前必须回答：用户指向的是**画面**，还是空白间隙？仅靠几何无法判断——合成层多为铺满画幅的包裹 `<div>`，覆盖每一像素却未必绘制任何内容。

**仅当合成可读且该处无绘制时为 true。** 有墨迹、文档仍在加载或不可读、或未实现该方法的适配器（`preview.isProvablyEmptyAt?.(x, y)` → `undefined` → 假值）均返回假值。该极性是刻意的：举证责任在「允许透传点击」一侧，因此一切失败方式都保持合成可点，而不是让光标下的合成消失。典型调用点在构造上就是安全的：

```typescript
if (preview.isProvablyEmptyAt?.(x, y)) passThrough();
```

墨迹检测基于计算样式——背景色、背景图、可见边框、元素自身文本或内建媒体——唯 `<img>`（及 `<picture>` 内 `<img>`）走逐像素 alpha，透明 PNG 仅在其像素不透明处才算绘制。经像素验证的命中不会因 `fullBleedFraction` 被降级：盒面积不等于墨迹面积，因此全画幅透明叠加层在实际不透明处仍可点击。

**已知多计**（报告有墨迹实则没有，点击会选中合成）：本身大多透明的 `background-image` 会被视为在整个盒内绘制；`<video>`、`<svg>`、`<canvas>` 无条件视为不透明；像素不可读的图片——无 CORS 的跨域、仍在加载、旋转或超过采样尺寸预算——回退为不透明。

**已知漏计**（遗漏墨迹，点击可能透传）：未测试 `::before` / `::after` 生成内容、`box-shadow`、`outline` 与 `text-decoration`，且前三者绘制在边框盒外，元素甚至不会成为候选。SDK 未盖章的内容在默认 `addressableOnly` 下不可见——见下文。

遍历是**几何**的，而非基于 `elementsFromPoint`，且有意忽略 `pointer-events` 与 `z-index`：带 `pointer-events: none` 的装饰层仍会绘制，z 栈查询会在可见画面上方报告无墨迹。

**applyDraft** `(id: string, props: DraftProps) => void`

拖拽期间在 60fps 视觉上平移预览元素：将元素的 CSS `translate` 设为拖拽前平移与累计增量的组合。适用于 GSAP 动画元素（在 GSAP 首次解析之后设置的 `translate` 会与动画变换组合）。**此处不调用 SDK**——由 pointer-move 处理器直接写入预览表面。拖拽中途切换 `id` 会先还原前一个元素的草稿。

**commitPreview** `() => void`

在 pointer-up 时调用一次。读取累计草稿增量，从中派生 `moveElement` op，派发到 SDK，发出 patch 事件，并将提交后的位置镜像到 live 元素（无需重载即可保持）。这是 SDK 感知到拖拽的唯一时刻。若 `dispatch` 抛出，草稿 translate 会还原且错误向外传播。

**cancelPreview** `() => void`

在不派发任何 op 的情况下恢复元素拖拽前的 `translate`。模型永不改变。在 `Escape` 按下或拖拽中止时调用。

**select** `(ids: string[], opts?: { additive?: boolean }) => void`

设置预览选区并在会话上触发 `selectionchange`。传 `{ additive: true }` 将 `ids` 合并进当前选区而非替换。

**on** `(event: "selection", handler: (ids: string[]) => void) => () => void`

当预览宿主改变选区时触发（例如用户点击元素）。返回取消订阅函数。当前版本中，调用方改为监听会话自身的 `selectionchange`——此钩子在后续阶段接入。

**attachSync** `(comp: Composition) => () => void`

将合成的编辑镜像到适配器自身的 live 文档：先立即全量同步合成的当前覆盖，再订阅后续每个 `patch` 事件——含 undo/redo，二者都通过同一事件以正向或逆向 patch 重放。已在附着时再次 `attachSync` 会先解除上一次订阅。每次 iframe `load` 也会重跑全量覆盖同步，因此与 attach 竞态的 `srcdoc` 导航（或在加载窗口内提交的 patch 丢失）会在新文档到达后收敛。返回取消订阅函数。

script 标签类 patch（`/script/gsap` 及未来任意 `/script/*`）永不镜像——改写 live `<script>` 内容不会重新执行，从头重跑 GSAP 会与运行中时间线冲突。其余 patch（style、text、attribute、timing、hold、元素增删、stylesheet、变量值、变量声明）按原样镜像。

```typescript
const adapter = createIframePreviewAdapter(iframe, dispatch);
const comp = await openComposition(html, { preview: adapter });
const detach = adapter.attachSync(comp);

// later, if the host tears down the preview:
detach();
```

### ElementAtPointResult

```typescript
interface ElementAtPointResult {
  id: string;
  tag: string;
}
```

`id` 为元素的 `data-hf-id` 值；`tag` 为其小写标签名（如 `"div"`、`"img"`）。

### DraftProps

```typescript
interface DraftProps {
  dx?: number;
  dy?: number;
  width?: number;
  height?: number;
}
```

`dx`、`dy` 为合成像素下的累计拖拽增量。`width`、`height` 在接口中为前向兼容定义，尚未关联任何 op。

### PaintQueryOptions

```typescript
interface PaintQueryOptions {
  fullBleedFraction?: number;
  addressableOnly?: boolean;
}
```

**fullBleedFraction** `number`（默认：`0`）

最小绘制盒覆盖合成画幅至少该比例时，命中视为背景而非墨迹。这是宿主策略，而非合成事实：若编辑器将「点击铺满全帧的层」视为「点击背景」，可传 `0.9`；若问字面「是否有墨迹」，保持 `0`。嵌套子合成也带 `data-composition-id`，参考帧为包含该点的最内层合成根。

**addressableOnly** `boolean`（默认：`true`）

仅考虑模型可寻址元素（`[data-hf-id]`）。盖章只在 `openComposition` 所给文档上发生一次，故运行时之后创建或拉取的内容在默认遍历中不可见：split-text 词/字 span（拆分还会清空已盖章父节点自身文本节点，父节点也不再计数）、克隆节点、以及从 `data-composition-src` 挂载的整段子合成场景。动感排版与 registry 挂载的下三分之一——典型的透明叠加内容——因此默认可读为无墨迹。

设 `false` 可扩大遍历到所有元素，能看到该内容但候选集更大。

> [!NOTE]
>
> `ElementAtPointResult` 与 `DraftProps` 是 `PreviewAdapter` 产生与消费的结构形状。**不会**从 `@hyperframes/sdk` 桶再导出——你按这些形状实现，而非导入它们。`PaintQueryOptions` **会**再导出，因为由调用方传入而非实现。

---

## 工厂函数

### createMemoryAdapter

```typescript
import { createMemoryAdapter } from "@hyperframes/sdk";

function createMemoryAdapter(): PersistAdapter & { injectFault(message: string): void };
```

返回由进程内 `Map` 支撑的 `PersistAdapter`。写入同步；`flush()` 为 no-op。版本键为 `"v1"`、`"v2"` …，全文保存在内存。

返回值还暴露 `injectFault(message)`——测试辅助，使**下一次** `write()` 触发带 `message` 的 `persist:error` 而非提交。用于单元测试验证错误处理路径。

```typescript
const persist = createMemoryAdapter();

const comp = await openComposition(html, { persist });
comp.setText("hf-title", "Hello");
await comp.flush();

const saved = await persist.read("composition.html");
```

> [!NOTE]
>
> `createMemoryAdapter()` 最适合测试、演示与进程内临时会话。本地开发请用 `createFsAdapter()`，以便重启后编辑仍在。

---

### createFsAdapter

```typescript
import { createFsAdapter } from "@hyperframes/sdk/adapters/fs";

function createFsAdapter(opts: FsAdapterOptions): PersistAdapter;
```

**仅 Node.js。** 返回在根目录下读写文件的 `PersistAdapter`。从 `@hyperframes/sdk/adapters/fs` 子路径导入——该模块使用 Node `fs/promises`，不包含在浏览器安全的主 bundle 中。

#### FsAdapterOptions

```typescript
interface FsAdapterOptions {
  /** Root directory for composition files. */
  root: string;
  /** Max versions to keep per file. Default: 20. */
  maxVersions?: number;
}
```

**root** `string` _必填_

合成文件写入目录的绝对或相对路径。首次写入时用 `mkdir -p` 创建。

**maxVersions** `number`

每个文件保留的历史版本上限。超出时自动修剪最旧版本。默认 `20`。

适配器将当前合成写在 `{root}/{path}`，版本快照存在 `{root}/.hf-versions/{path}/`。版本键编码 `Date.now()` 与单调计数器（`"1750000000000-0001"`），故 `listVersions()` 按字典序降序即 newest-first。

```typescript
import { openComposition } from "@hyperframes/sdk";
import { createFsAdapter } from "@hyperframes/sdk/adapters/fs";

const comp = await openComposition(html, {
  persist: createFsAdapter({ root: "./project", maxVersions: 50 }),
  persistPath: "index.html",
});

comp.setText("hf-title", "Saved");
await comp.flush();

// List saved versions
const adapter = createFsAdapter({ root: "./project" });
const versions = await adapter.listVersions("index.html");
const previous = await adapter.loadFrom("index.html", versions[1].key);
```

> [!WARNING]
>
> `createFsAdapter` 使用 Node.js `fs/promises`。勿在浏览器或 edge 环境导入——从 `@hyperframes/sdk/adapters/fs`（子路径）导入，以便打包器 tree-shake。

---

### createHeadlessAdapter

```typescript
import { createHeadlessAdapter } from "@hyperframes/sdk";

function createHeadlessAdapter(): PreviewAdapter;
```

返回用于无头场景的 no-op `PreviewAdapter`：agent、CI 与服务端渲染。方法均为桩——`elementAtPoint` 恒为 `null`，`isProvablyEmptyAt` 恒为 `false`，`applyDraft` 与 `commitPreview` 为 no-op，`"selection"` 事件永不触发。

`isProvablyEmptyAt` 故意返回 `false`：无表面的适配器无法证明某点无墨迹，若答 `true` 会误导宿主在无人可见的合成上安全透传点击。

在仅需程序化编辑、无需 live 预览时传入该适配器。

```typescript
import { openComposition, createHeadlessAdapter } from "@hyperframes/sdk";

const comp = await openComposition(html, {
  preview: createHeadlessAdapter(),
});
```

> [!NOTE]
>
> `openComposition` 不会自动创建预览适配器。不需要预览表面时可省略 `preview`，或传 `createHeadlessAdapter()` 使共享代码意图更明确。

---

### createIframePreviewAdapter

```typescript
import { createIframePreviewAdapter } from "@hyperframes/sdk";

function createIframePreviewAdapter(
  iframe: HTMLIFrameElement,
  dispatch?: (op: EditOp) => void,
): PreviewAdapter;
```

返回将 SDK 桥接到包含合成的同源 `<iframe>` 的 `PreviewAdapter`。通过 `elementsFromPoint`（感知 z 栈）提供真实命中测试、草稿拖拽与选区管理。

**要求：**

- iframe 须同源（如 `srcdoc` 或 `blob:` URL）。跨域访问 `contentDocument` 会抛 `DOMException`。
- 传入会话的 `dispatch` 回调以启用 `commitPreview()`——没有它，pointer-up 对模型为 no-op。

**图片 alpha 命中测试：** 对 `<img>`，适配器用 `OffscreenCanvas` 采样指针下像素的 alpha 通道。透明像素透传到后方元素。污染 canvas 的跨域图按不透明处理（安全回退，每个 src 仅记一次日志）。

**绘制查询：** `isProvablyEmptyAt` 回答某点是否可安全透传点击——见上文 [`PreviewAdapter` 接口](#previewadapter) 与[透明叠加配方](../guides/canvas-integration.md#transparent-compositions-over-other-content)。其组成部分可直接导入，供命中策略不同的宿主使用：

```typescript
import {
  elementPaintsInk,
  compositionPaintsAt,
  imageAlphaOpaqueAt,
  alphaIsOpaque,
  mapPointToImagePixel,
} from "@hyperframes/sdk/adapters/iframe";
```

```typescript
import { openComposition, createIframePreviewAdapter } from "@hyperframes/sdk";

const iframe = document.querySelector<HTMLIFrameElement>("#preview-frame")!;
// Optional, and dispatched with `?.` — the callback cannot fire before
// openComposition() resolves, but strict TypeScript cannot prove that and
// rejects a definite `let` captured before assignment (TS2454).
let comp: Awaited<ReturnType<typeof openComposition>> | undefined;
const preview = createIframePreviewAdapter(iframe, (op) => comp?.dispatch(op));
comp = await openComposition(html, { preview });

// Hit-test at pointer position
const hit = preview.elementAtPoint(pointerX, pointerY);
if (hit) {
  preview.select([hit.id]);

  // Drag: call applyDraft at 60fps, commitPreview on pointer-up
  preview.applyDraft(hit.id, { dx: 12, dy: -5 });
  preview.commitPreview();
}
```

---

## 导出映射

| Symbol                                                                                                                           | Imported from                      |
| -------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------- |
| `PersistAdapter`, `PreviewAdapter`, `PersistVersionEntry`                                                                        | `@hyperframes/sdk` (types only)    |
| `createMemoryAdapter`                                                                                                            | `@hyperframes/sdk`                 |
| `createHeadlessAdapter`                                                                                                          | `@hyperframes/sdk`                 |
| `createIframePreviewAdapter`, `resolveNearestHfElement`                                                                          | `@hyperframes/sdk`                 |
| `PaintQueryOptions`                                                                                                              | `@hyperframes/sdk` (type only)     |
| `elementPaintsInk`, `compositionPaintsAt`, `imageAlphaOpaqueAt`, `alphaIsOpaque`, `mapPointToImagePixel`, `INTRINSIC_PAINT_TAGS` | `@hyperframes/sdk/adapters/iframe` |
| `createFsAdapter`, `FsAdapterOptions`                                                                                            | `@hyperframes/sdk/adapters/fs`     |

> [card] [持久化指南](../guides/persistence.md)
>
> 如何将适配器接入 openComposition、处理错误与恢复版本。

> [card] [画布集成](../guides/canvas-integration.md)
>
> 用 iframe 预览适配器与命中测试搭建可视化编辑画布。

## 相关主题

- [帧适配器（Frame adapters）](../../concepts/frame-adapters.md)
- [@hyperframes/sdk](../../packages/sdk.md)
- [用 SDK 编辑合成](../quickstart.md)

---

**原文：** [Adapters](https://hyperframes.heygen.com/sdk/reference/adapters)  
**源文件：** `_raw/sdk__reference__adapters.md`
