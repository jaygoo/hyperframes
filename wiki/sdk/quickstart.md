# 使用 SDK 编辑 composition

> 打开 composition HTML，查询与编辑元素，序列化结果，并接入持久化。

当应用需要在不打开 Studio 的情况下检查或修改 composition HTML 时，使用 `@hyperframes/sdk`。若只需播放，请用 [Player](../packages/player.md)。若只需成片文件，请用 [CLI](../developers/cli.md) 或 [Producer](../packages/producer.md)。

核心循环是：打开、查询、编辑、序列化。SDK 会在缺失处补充稳定的 `data-hf-id`，以便后续编辑始终命中同一元素。

## 打开、编辑、序列化

**1. 安装包**

```bash
npm install @hyperframes/sdk
```

**2. 打开 composition**

`openComposition` 会解析 HTML，为缺少 `data-hf-id` 的元素打上标识，并返回 `Composition` 会话。

```typescript
import { openComposition } from "@hyperframes/sdk";

const html = `<div class="clip" data-start="0" data-duration="5"
                data-hf-id="hf-title">Launch day</div>`;

const comp = await openComposition(html);
```

该调用为异步，因为在返回前会对 DOM 执行一遍 ID 打标。

**3. 查找元素**

用 `getElements()` 获取 composition 中所有元素的扁平快照，或用 `find()` 按标签、文本内容、`data-name` 属性、轨道索引或子 composition 宿主过滤。

```typescript
// 所有元素
const all = comp.getElements();

// 文本包含 "Launch" 的元素
const ids = comp.find({ text: "Launch" });

// 按 hf-id 取单个元素
const el = comp.getElement("hf-title");
console.log(el?.text); // "Launch day"
```

`find()` 返回 `scopedId` 字符串数组。顶层元素的 `scopedId === id`；内联子 composition 内的元素为 `"hf-HOST/hf-LEAF"`。

**4. 用类型化方法编辑元素**

类型化方法是最易读的修改方式。每一种都会直接对应一条分发的 `EditOp`，并发出 patch 事件。

```typescript
// 改文本
comp.setText("hf-title", "Launch day — we shipped!");

// 改内联样式（属性名用 camelCase）
comp.setStyle("hf-title", {
  color: "#FFD60A",
  fontSize: "96px",
  fontWeight: "700",
});

// 调整片段时序
comp.setTiming("hf-title", { start: 0.5, duration: 4 });
```

当多步修改应合并为一条撤销记录、一次持久化写入和一次 `change` 事件时，使用 `batch()`：

```typescript
comp.batch(() => {
  comp.setText("hf-title", "Launch day — we shipped!");
  comp.setStyle("hf-title", { color: "#FFD60A" });
  comp.setTiming("hf-title", { start: 0.5, duration: 4 });
});
```

**5. 序列化并释放**

`serialize()` 返回完整更新后的 HTML 字符串。完成后调用 `dispose()` 以释放事件处理器与内部状态。

```typescript
const updatedHtml = comp.serialize();
comp.dispose();

// updatedHtml 可写入磁盘、交给渲染器或存入数据库。
```

## 添加持久化适配器

上述无头模式适合一次性变换。若希望 SDK 持久化编辑，传入 `PersistAdapter`。快速连续修改会被合并并按顺序写入，以最新状态为准，而不是每个 UI 事件写一次盘。

文件系统适配器（`@hyperframes/sdk/adapters/fs`）写入本地目录并保留滚动版本历史。

```typescript
import { openComposition } from "@hyperframes/sdk";
import { createFsAdapter } from "@hyperframes/sdk/adapters/fs";
import { readFile } from "node:fs/promises";

// 从磁盘加载当前 HTML（首次运行也可使用模板字符串）。
const html = await readFile("./project/index.html", "utf8").catch(() => "<div></div>");

const comp = await openComposition(html, {
  persist: createFsAdapter({ root: "./project" }),
  persistPath: "index.html",
});

// 持久化失败以事件形式上报，不会抛错。
comp.on("persist:error", ({ error }) => {
  console.error("Autosave failed:", error.message);
});

comp.setText("hf-title", "Autosaved title");
comp.setStyle("hf-title", { color: "#22C55E" });

// 进程退出前排空待写入队列。
await comp.flush();
comp.dispose();
```

适配器在每次变更后写入 `./project/index.html`，并在 `./project/.hf-versions/` 下保留最多 20 个版本快照。

> [!NOTE]
>
> 关闭撤销（`history: false`）**不会**关闭自动保存，二者独立。只有在你自行管理撤销栈时才需要传 `history: false`。

## 相关主题

- [Querying & Editing Elements](./guides/querying-and-editing.md) — `FindQuery` 字段、子 composition 的 `scopedId`、`batch` 语义与元素句柄。
- [Undo, Redo & Patches](./guides/undo-redo-and-patches.md) — History 模块、供宿主同步的 patch 事件，以及 `applyPatches` 防循环。
- [Persistence](./guides/persistence.md) — 适配器选型、版本历史与自定义适配器实现。
- [openComposition reference](./reference/open-composition.md) — 完整选项参考：适配器、overrides、合并窗口等。

## 相关主题

- [How HyperFrames fits into an application](../developers/overview.md)
- [Composition](./reference/composition.md)
- [@hyperframes/sdk](../packages/sdk.md)

---

**原文：** [Edit a composition with the SDK](https://hyperframes.heygen.com/sdk/quickstart)
**源文件：** `_raw/sdk__quickstart.md`
