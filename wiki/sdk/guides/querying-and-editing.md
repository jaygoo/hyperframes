# 查询与编辑元素

> 按属性查找元素、进行类型化变更、用 batch 分组编辑，以及使用元素句柄与选区。

SDK 提供两层 API 操作 composition 元素：**查询 API** 读取当前文档状态，**变更 API** 由类型化方法（及 `dispatch()`）执行修改。每次查询与编辑都基于稳定的 `hf-id` 字符串——没有光标、没有「必须先有当前选区」的不变量，也没有会失效的 DOM 引用。

## 查询 API

### `getElements()`

返回 `ElementSnapshot` 的扁平数组，表示 composition 中每个元素——包括子 composition 内嵌套的元素——按文档顺序排列。

```typescript
const elements = comp.getElements();

// 在业务代码里过滤
const images = elements.filter((el) => el.tag === "img");
const timed = elements.filter((el) => el.start !== null);
```

每个 `ElementSnapshot`（`HyperFramesElement` 的别名）包含：

| Field          | Type                     | 说明                                              |
| -------------- | ------------------------ | ------------------------------------------------- |
| `id`           | `string`                 | 叶子 `hf-id` — 在其子 composition 作用域内唯一    |
| `scopedId`     | `string`                 | 规范的分发目标（见下文）                          |
| `tag`          | `string`                 | 小写 HTML 标签名                                  |
| `text`         | `string \| null`         | 元素的直接文本内容                                |
| `inlineStyles` | `Record<string, string>` | camelCase 属性名                                  |
| `attributes`   | `Record<string, string>` | 除 `style`、`class`、`data-hf-*` 外的所有属性     |
| `classNames`   | `string[]`               |                                                   |
| `start`        | `number \| null`         | 秒 — 无 `data-start` 时为 null                    |
| `duration`     | `number \| null`         | 秒 — 无 `data-duration` 且无 `data-end` 时为 null |
| `trackIndex`   | `number \| null`         |                                                   |
| `animationIds` | `string[]`               | 指向该元素的 GSAP tween ID                        |

### `getElement(id)`

按 `id` 或 `scopedId` 获取单个元素快照。无匹配时返回 `null`。

```typescript
const el = comp.getElement("hf-title");
if (el) {
  console.log(el.text, el.inlineStyles.color);
}
```

裸 id（顶层元素）与 scoped id（子 composition 元素）均可。裸 id 只对顶层解析：仅存在于子 composition 内的叶子即使 id 在文档中唯一，`getElement` 仍返回 `null`——用 `find()` 发现其 scoped 形式（`"hf-HOST/hf-LEAF"`），再传给 `getElement`。

### `find(query)`

返回每个匹配全部所供 `FindQuery` 字段的元素的 `scopedId` 字符串数组。所有字段可选；空查询匹配全部（等价于 `getElements().map(el => el.scopedId)`）。

```typescript
import type { FindQuery } from "@hyperframes/sdk";

// 按标签
const imgIds = comp.find({ tag: "img" });

// 按文本内容（子串匹配）
const headlineIds = comp.find({ text: "Launch" });

// 按 data-name 属性
const logoIds = comp.find({ name: "brand-logo" });

// 按轨道索引
const track1Ids = comp.find({ track: 1 });

// 限定在指定子 composition 内（按宿主 hf-id）
const innerIds = comp.find({ composition: "hf-intro-scene" });

// 组合字段 — 须全部匹配
const [targetId] = comp.find({ tag: "h1", track: 0 });
```

`FindQuery` 字段：

| Field         | Type     | 匹配规则                                |
| ------------- | -------- | --------------------------------------- |
| `tag`         | `string` | 精确标签名                              |
| `text`        | `string` | `el.text` 的子串                        |
| `name`        | `string` | `data-name` 属性的精确值                |
| `track`       | `number` | 精确 `trackIndex`                       |
| `composition` | `string` | `scopedId` 以 `"<host-id>/"` 开头的元素 |

### 子 composition 元素的 `scopedId`

当 composition 将另一 composition 作为子片段嵌入时，内部元素可用 `"hf-HOST/hf-LEAF"` 形式的 scoped id 寻址（任意深度：`"hf-A/hf-B/hf-C"`）。对子 composition 元素始终使用 `scopedId` 作为分发目标——同一叶子 id 出现在多个嵌套作用域时，向 `setText` 或 `setStyle` 传裸叶子 id 可能无法正确解析。

```typescript
// 错误 — 子 composition 元素用裸 id
comp.setText("hf-inner-title", "New text"); // 可能静默 no-op

// 正确 — 使用 find() 或 getElements() 返回的 scopedId
const [id] = comp.find({ name: "inner-title" }); // 返回 "hf-scene/hf-inner-title"
if (id) comp.setText(id, "New text");
```

## 用类型化方法编辑

类型化方法是主要编辑面。每一种分发单条 `EditOp` 并立即返回。变更在下次 `getElements()` 中可见。

### `setText(id, value)`

设置元素的直接文本内容。

```typescript
comp.setText("hf-title", "Shipped.");
comp.setText("hf-subtitle", "Available now in all regions.");
```

### `setStyle(id, styles)`

合并内联样式。属性名为 camelCase。对某属性传 `null` 表示移除。

```typescript
comp.setStyle("hf-card", {
  backgroundColor: "#1A1A2E",
  borderRadius: "16px",
  opacity: "0.9",
});

// 移除先前设置的内联样式
comp.setStyle("hf-card", { opacity: null });
```

### `setAttribute(id, name, value)`

设置 HTML 属性。传 `null` 移除。

```typescript
comp.setAttribute("hf-hero-img", "src", "/assets/hero-v2.jpg");
comp.setAttribute("hf-hero-img", "alt", "Product screenshot");

// 移除属性
comp.setAttribute("hf-hero-img", "loading", null);
```

### `removeElement(id)`

从 composition 移除元素及其所有子节点。

```typescript
comp.removeElement("hf-old-badge");
```

### `addElement(parent, index, html)`

在 `parent` 下、从零开始的兄弟位置 `index` 插入 HTML 片段。`parent` 传 `null` 表示插入文档 body 根。返回插入根元素的新 mint 的 `hf-id`。

```typescript
const newId = comp.addElement("hf-card", 0, `<span class="badge">New</span>`);
// newId 为新的稳定 hf-id，例如 "hf-a3k7"

// 追加到末尾（index >= 子节点数）
comp.addElement("hf-card", 999, `<div class="footer-note">v2.0</div>`);
```

插入的 HTML 必须是单根片段，且不得包含 `<script>` 标签。

### `setVariableValue(id, value)`

按变量 id 设置 composition 变量。

```typescript
// 字符串变量
comp.setVariableValue("tagline", "The fast path to production.");

// 字体变量
comp.setVariableValue("headingFont", {
  name: "Inter",
  source: "https://fonts.googleapis.com/css2?family=Inter:wght@400;700",
});

// 图片变量
comp.setVariableValue("heroBg", {
  url: "/assets/hero.jpg",
  fit: "cover",
});
```

## `batch()` — 将多步编辑合并为一步

用 `batch()` 包裹相关变更，合并为一条撤销记录、一次持久化写入和一次 `change` 事件。任意两次以上在逻辑上不可分的编辑都应如此。

```typescript
comp.batch(() => {
  comp.setText("hf-title", "Summer Drop");
  comp.setStyle("hf-title", { color: "#FF6B35", fontSize: "112px" });
  comp.setTiming("hf-title", { start: 0, duration: 3.5 });
  comp.setAttribute("hf-logo", "src", "/assets/logo-summer.svg");
});
// 一条撤销。一次写盘。一次 change 事件。
```

Batch 具有事务性：若回调抛错，该 batch 内所有 DOM 变更会回滚，composition 恢复 batch 前状态。

Batch 可嵌套——只有最外层边界发出事件并触发持久化写入。

## 便捷句柄

### `comp.element(id)` → `ElementHandle`

返回持有 `id` 字符串的柯里化句柄，暴露与顶层 `comp.*` 相同的变更方法。对同一元素连续多次编辑时很好用。

```typescript
const title = comp.element("hf-title");

title.setText("Shipped.");
title.setStyle({ color: "#FFD60A", letterSpacing: "-0.02em" });
title.setTiming({ start: 0.5, duration: 3 });
```

句柄只持有 `id` 字符串——没有 DOM 引用失效风险。`dispose()` 之后调用其方法会通过底层分发路径静默 no-op。

### `comp.selection()` → `SelectionProxy`

返回在调用时解析*当前*选区、并以一个 batch 对所有选中 id 应用变更的代理。

```typescript
comp.setSelection(["hf-title", "hf-subtitle"]);

const sel = comp.selection();
console.log(sel.ids); // ["hf-title", "hf-subtitle"]

// 以一个 batch 对两个 id 应用 setStyle
sel.setStyle({ opacity: "0.5" });
```

选区是运行时概念——不持久化，也不进入 patch 或 override set。用 `getSelection()` 读取当前选区，用 `setSelection(ids)` 程序化修改。传空数组清除。

```typescript
const current = comp.getSelection();
comp.setSelection(["hf-logo"]);
comp.setSelection([]); // 清除
```

> [!NOTE]
>
> `SelectionProxy` 与 `ElementHandle` 暴露相同的五个方法：`setStyle`、`setText`、`setAttribute`、`setTiming`、`removeElement`。二者有意对称——可在调用点自由切换而无需重想 API。

## 相关

- [Composition reference](../reference/composition.md) — 每个 Composition 方法的完整签名。
- [Types reference](../reference/types.md) — `HyperFramesElement`、`FindQuery`、`ElementHandle`、`SelectionProxy` 等。
- [Edit Operations reference](../reference/edit-operations.md) — `EditOp` 联合中的每个变体——供 `dispatch()` 与 `can()` 层使用。

## 相关主题

- [Edit a composition with the SDK](../quickstart.md)
- [Editing Affordances](./editing-affordances.md)
- [Composition](../reference/composition.md)

---

**原文：** [Querying & Editing Elements](https://hyperframes.heygen.com/sdk/guides/querying-and-editing)
**源文件：** `_raw/sdk__guides__querying-and-editing.md`
