# openComposition

> 打开用于编辑的合成 HTML 字符串，返回 Composition 会话。

`openComposition` 是每个 SDK 会话的唯一入口。它解析合成 HTML、为缺少稳定标识的元素盖章 `hf-id` 属性，并返回可接收编辑的 [`Composition`](./composition.md)。

```typescript
import { openComposition } from "@hyperframes/sdk";

const comp = await openComposition(html, opts?);
```

## 签名

```typescript
openComposition(html: string, opts?: OpenCompositionOptions): Promise<Composition>
```

| Parameter | Type                     | Description                          |
| --------- | ------------------------ | ------------------------------------ |
| `html`    | `string`                 | 完整的合成 HTML 字符串。             |
| `opts`    | `OpenCompositionOptions` | 可选配置——适配器、覆盖集、历史行为。 |

## 模式

同一函数覆盖三种部署方式。具体模式完全由你在 `opts` 中传入的内容决定。

**独立（默认）**——你拥有 HTML，SDK 拥有历史与持久化。传入 `persist` 适配器以启用自动保存；除非用 `history: false` 关闭，undo/redo 会自动挂上。

**嵌入 / 覆盖模式**——传入 `overrides` 在共享基础模板上打开带用户增量的一层。SDK 将后续编辑累积进覆盖集，你只存增量。嵌入模式默认关闭历史（由宿主栈驱动 undo）。见[嵌入覆盖模式指南](../guides/embedded-override-mode.md)。

**无头 / agent**——省略 `persist` 与 `overrides`。SDK 为纯内存变换。结束时调用 `serialize()` 并丢弃会话。

## 选项

**persist** `PersistAdapter`

自动保存的存储适配器。每次提交变更后 SDK 向该适配器入队写入。写入失败时会话触发 `persist:error`，而非抛出。

内置适配器：`createMemoryAdapter()`（测试/演示）与 `createFsAdapter()`（Node.js）。自定义适配器实现 `PersistAdapter` 接口，自 `@hyperframes/sdk` 导出。（`createHeadlessAdapter()` 是 `preview` 字段用的 `PreviewAdapter`——不是 persist 适配器。）

适配器选择与配置见[持久化指南](../guides/persistence.md)。

**persistPath** `string`（默认：`"composition.html"`）

持久化队列传给适配器 `write` 的相对路径。会话生命周期内不可变——改掉会在磁盘上新文件而不删旧文件。要改保存路径须关闭并重新打开会话。

**preview** `PreviewAdapter`

将 SDK 模型桥接到渲染表面的 live 预览适配器。提供时，适配器的选区事件会更新 `comp.getSelection()`，使指针驱动的命中测试与模型同步，且不经过变更路径。

内置：同源合成 iframe 用 `createIframePreviewAdapter()`，无预览表面时用 `createHeadlessAdapter()`。

**overrides** `OverrideSet`

稀疏的 `{ "hfId.prop.path": value }` 映射，在会话开始前叠在基础 HTML 上。后续每次编辑都累积进该映射。当前映射可通过 `comp.getOverrides()` 读取。

提供 `overrides` 即激活**嵌入模式**：历史默认关闭，SDK 发出 patch 而非拥有 undo 栈。宿主只存增量并在每次打开时重放，基础模板可独立更新。

见[嵌入覆盖模式指南](../guides/embedded-override-mode.md)。

**trackedOrigins** `unknown[]`

进入 undo 栈的 `origin` 白名单。默认除 `ORIGIN_APPLY_PATCHES`（`applyPatches()` 用的哨兵）外所有 origin 都可撤销。多来源派发编辑而只希望部分可 undo 时使用——例如将程序化批量更新排除在用户可见历史中。

**coalesceMs** `number`（默认：`300`）

自动合并窗口（毫秒）。该窗口内的连续变更合并为一条 undo。交互较慢可增大，要更细粒度可减小，设 `0` 完全禁用合并。

**history** `false`

传 `false` 跳过挂载 undo/redo 模块。会话的 `undo()`、`redo()`、`canUndo()`、`canRedo()` 变为 no-op。

宿主自管 undo 栈、避免与 SDK 历史重复时使用。注意关闭历史**不会**关闭持久化——自动保存独立运行，关闭 undo 不会静默丢掉磁盘写入。

嵌入模式（提供 `overrides`）时历史默认关闭，无需此选项。

## 示例

### 无头 agent 编辑

```typescript
import { openComposition } from "@hyperframes/sdk";

const comp = await openComposition(html);

const [titleId] = comp.find({ name: "headline" });
if (titleId) {
  comp.setText(titleId, "New headline");
  comp.setStyle(titleId, { color: "#FFD60A" });
}

const updatedHtml = comp.serialize();
comp.dispose();
```

### 独立模式 + 文件系统持久化

```typescript
import { openComposition } from "@hyperframes/sdk";
import { createFsAdapter } from "@hyperframes/sdk/adapters/fs";

const comp = await openComposition(html, {
  persist: createFsAdapter({ root: "./project" }),
  persistPath: "index.html",
});

comp.on("persist:error", ({ error }) => {
  console.error("Autosave failed:", error.message);
});

comp.setText("hf-title", "Launch day");
await comp.flush(); // drain any pending write before process exit
comp.dispose();
```

### 嵌入模式 + overrides

```typescript
import { ORIGIN_APPLY_PATCHES } from "@hyperframes/sdk";

import { openComposition } from "@hyperframes/sdk";

// Stored override delta for one customer
const savedOverrides = {
  "hf-title.text": "Acme — Q3 Review",
  "hf-logo.attr.src": "/customers/acme/logo.png",
};

const comp = await openComposition(baseTemplateHtml, {
  overrides: savedOverrides,
  history: false,
});

// Host drives undo; SDK just accumulates overrides
comp.on("patch", ({ patches, inversePatches, origin }) => {
  if (origin !== ORIGIN_APPLY_PATCHES) {
    hostHistoryStack.push({ patches, inversePatches });
  }
});

comp.setStyle("hf-title", { color: "#0EA5E9" });

// Persist the updated delta only — not the full HTML
const nextOverrides = comp.getOverrides();
await db.save(customerId, nextOverrides);
comp.dispose();
```

### 关闭历史以降低开销

```typescript
const comp = await openComposition(html, {
  persist: createFsAdapter({ root: "./output" }),
  history: false, // host owns undo; persist still runs
});
```

> [!NOTE]
>
> 独立模式历史默认**开**，嵌入模式默认**关**。仅在独立模式下自管 undo 栈、不希望 SDK 再维护一份并行历史时，才需要传 `history: false`。

## 相关

> [card] [Composition](./composition.md)
>
> openComposition 返回的完整编辑表面。

> [card] [持久化指南](../guides/persistence.md)
>
> 适配器选择、版本历史与自定义适配器。

> [card] [嵌入覆盖模式](../guides/embedded-override-mode.md)
>
> 宿主拥有历史的模板驱动产品。

## 相关主题

- [Composition](./composition.md)
- [用 SDK 编辑合成](../quickstart.md)
- [嵌入覆盖模式](../guides/embedded-override-mode.md)

---

**原文：** [openComposition](https://hyperframes.heygen.com/sdk/reference/open-composition)  
**源文件：** `_raw/sdk__reference__open-composition.md`
