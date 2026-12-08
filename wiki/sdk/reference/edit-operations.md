# 编辑操作（Edit Operations）

> 供 `dispatch()`、`can()` 与 `batch()` 使用的完整 `EditOp` 目录。

SDK 中的每次变更都表达为 `EditOp`——带判别字段 `type` 的纯数据对象。可经 `dispatch()` 单独提交，用 `can()` 校验，或用 `batch()` 合并为单条 undo/持久化步骤。

> [!TIP]
>
> 每个元素 op 都需要显式 `target`（`HfId` 字符串或 `HfId[]` 数组）。不存在「隐式按当前选区变更」——SDK 绝不读取当前选区来决定编辑对象。`Composition` 上的类型化方法（如 `comp.setText()`、`comp.setStyle()`）只是构造并派发这些相同 op 的语法糖。

## dispatch、batch 与 can

### dispatch

```typescript
comp.dispatch(op: EditOp, opts?: { origin?: unknown }): void
```

立即应用 `op`。发出 `patch` 事件，若挂有适配器则持久化，并记录历史条目。可选 `origin` 原样出现在 `PatchEvent` 中；用于标记变更来源（如 `"user"`、`"agent"` 或自定义常量）。

```typescript
comp.dispatch(
  { type: "setStyle", target: "hf-title", styles: { color: "#FFD60A" } },
  { origin: "agent" },
);
```

### batch

```typescript
comp.batch(fn: () => void, opts?: { origin?: unknown }): void
```

将 `fn` 内所有 `dispatch()` 合并为单条 undo、单次持久化写入与单个 `patch` 事件。逻辑上应一起发生的多次变更请用 `batch()`。

```typescript
comp.batch(() => {
  comp.dispatch({ type: "setText", target: "hf-title", value: "Launch Day" });
  comp.dispatch({ type: "setStyle", target: "hf-title", styles: { fontSize: "96px" } });
  comp.dispatch({ type: "setTiming", target: "hf-title", start: 0.5, duration: 3 });
});
```

### can

```typescript
comp.can(op: EditOp): CanResult
```

干跑 `op`，不修改文档。`dispatch(op)` 会成功时返回 `{ ok: true }`，会为 no-op 或错误时返回 `{ ok: false; code: string; message: string; hint?: string }`。

在渲染控件或应用可选操作前，用 `can()` 做特性检测门：

```typescript
const result = comp.can({
  type: "setGsapTween",
  animationId: "anim-1",
  properties: { ease: "power3.out" },
});

if (result.ok) {
  comp.setGsapTween("anim-1", { ease: "power3.out" });
} else {
  console.warn(result.code, result.message);
}
```

`ok: false` 时的稳定 `code`：

| Code                 | Meaning                                                                                    |
| -------------------- | ------------------------------------------------------------------------------------------ |
| `E_TARGET_NOT_FOUND` | `target` hf-id 在文档中不存在。                                                            |
| `E_NO_ROOT`          | 文档无根元素（空 HTML）。                                                                  |
| `E_NO_GSAP_TIMELINE` | GSAP 脚本中没有可附着的 `gsap.timeline()`。需声明（`var tl = gsap.timeline(...)`）后重试。 |
| `E_NO_GSAP_SCRIPT`   | 该 op 需要 GSAP `<script>` 块；文档中未找到。                                              |

> [!NOTE]
>
> `E_NO_GSAP_TIMELINE` 由需要附着时间线的两个 op 抛出——`addGsapTween` 与 `addLabel`。若合成 GSAP 脚本没有 `gsap.timeline()` 声明，`can()` 返回 `{ ok: false, code: 'E_NO_GSAP_TIMELINE' }`；添加 `var tl = gsap.timeline(...)` 后即可成功。`dispatch()` 不会调用 `can()`——请先 `can()`，失败时跳过 op。

另见：类型化包装 [`Composition`](./composition.md)、[`Types`](./types.md) 中的 `CanResult` 与 `EditOp`。

---

## 元素编辑

这些 op 通过显式 hf-id Targeting 一个或多个元素。`target` 接受单个 `HfId` 或 `HfId[]`；数组时在单次 batch 内对每个 id 分别应用。

| `type`          | Key fields                                     | What it does                                                                                |
| --------------- | ---------------------------------------------- | ------------------------------------------------------------------------------------------- |
| `setStyle`      | `target`, `styles`                             | 合并 CSS 行内样式。`null` 值移除该属性。                                                    |
| `setText`       | `target`, `value`                              | 替换元素直接文本内容。                                                                      |
| `setAttribute`  | `target`, `name`, `value`                      | 设置或移除 HTML 属性。`null` 表示移除。不碰 `style`、`class` 或 `data-hf-*`。               |
| `setTiming`     | `target`, `start?`, `duration?`, `trackIndex?` | 更新一个或多个时间属性（`data-start`、`data-duration`、`data-track-index`）。省略字段不变。 |
| `setHold`       | `target`, `hold`                               | 设置弹性 hold 窗口；见下方 `ElasticHold` 形状。                                             |
| `moveElement`   | `target`, `x`, `y`                             | 通过 `data-x` / `data-y`（非 CSS `left`/`top`）重定位元素。                                 |
| `removeElement` | `target`                                       | 从文档移除元素及其所有子节点。`addElement` 的逆操作。                                       |

### setStyle

```typescript
comp.dispatch({
  type: "setStyle",
  target: "hf-card",
  styles: {
    borderRadius: "24px",
    backgroundColor: "#1A1A1A",
    color: null, // removes the color property
  },
});
```

`styles` 的键为 camelCase，与 `CSSStyleDeclaration` 约定一致。

### setText

```typescript
comp.dispatch({
  type: "setText",
  target: ["hf-headline", "hf-sub"],
  value: "Coming soon",
});
```

### setAttribute

```typescript
comp.dispatch({
  type: "setAttribute",
  target: "hf-logo",
  name: "src",
  value: "/assets/logo-v2.png",
});

// Remove an attribute:
comp.dispatch({
  type: "setAttribute",
  target: "hf-video",
  name: "autoplay",
  value: null,
});
```

### setTiming

```typescript
comp.dispatch({
  type: "setTiming",
  target: "hf-title",
  start: 1.5,
  duration: 3,
  trackIndex: 0,
});
```

### setHold

`hold` 为 `ElasticHold` 对象：

```typescript
comp.dispatch({
  type: "setHold",
  target: "hf-badge",
  hold: {
    start: 2,
    end: 5,
    fill: "freeze", // "freeze" | "loop"
  },
});
```

### moveElement

经 `data-x` / `data-y` 设置位置。坐标为合成空间像素。

```typescript
comp.dispatch({
  type: "moveElement",
  target: "hf-logo",
  x: 120,
  y: 48,
});
```

---

## 结构

这些 op 变更文档结构（增删重排元素、类级样式或合成元数据）。**不**以与元素编辑相同的形式使用 `target`。

| `type`                   | Key fields                       | What it does                                                        |
| ------------------------ | -------------------------------- | ------------------------------------------------------------------- |
| `addElement`             | `parent`, `index`, `html`        | 插入 HTML 片段。经类型化 `comp.addElement()` 返回新 mint 的 hf-id。 |
| `reorderElements`        | `entries`                        | 为一个或多个元素设置行内 `z-index` 以调整叠放顺序。                 |
| `setClassStyle`          | `selector`, `styles`             | 合并某类选择器的 CSS 规则样式。`null` 移除属性。                    |
| `deleteAllForSelector`   | `selector`                       | 移除文档中匹配 CSS 选择器的所有元素。                               |
| `setCompositionMetadata` | `width?`, `height?`, `duration?` | 更新顶层合成尺寸与/或总时长。                                       |

### addElement

`parent` 为父元素 hf-id，或 `null` 表示插到 document body 根。`index` 为零基兄弟索引（`>= childCount` 时追加）。`html` 须为单根片段且不得含 `<script>`。

```typescript
comp.dispatch({
  type: "addElement",
  parent: "hf-scene-1",
  index: 2,
  html: '<div class="clip" data-start="3" data-duration="2">New layer</div>',
});
```

用类型化 `comp.addElement(parent, index, html)` 获取 mint 的 hf-id。

### reorderElements

每条目为一个元素设置 `z-index`。`z-index` 仅对非 `static` 定位有效——调用方须保证已设 `position`。

```typescript
comp.dispatch({
  type: "reorderElements",
  entries: [
    { target: "hf-bg", zIndex: 0 },
    { target: "hf-logo", zIndex: 10 },
    { target: "hf-text", zIndex: 20 },
  ],
});
```

### setClassStyle

```typescript
comp.dispatch({
  type: "setClassStyle",
  selector: ".caption",
  styles: { fontSize: "14px", fontWeight: "600" },
});
```

### deleteAllForSelector

```typescript
comp.dispatch({
  type: "deleteAllForSelector",
  selector: ".debug-overlay",
});
```

### setCompositionMetadata

```typescript
comp.dispatch({
  type: "setCompositionMetadata",
  width: 1920,
  height: 1080,
  duration: 30,
});
```

---

## 变量

| `type`             | Key fields    | What it does                                                                                                            |
| ------------------ | ------------- | ----------------------------------------------------------------------------------------------------------------------- |
| `setVariableValue` | `id`, `value` | 按 id 设置合成变量当前值。可为 string、number、boolean、`FontValue` 或 `ImageValue`。拒绝创建未声明变量。               |
| `declareVariable`  | `declaration` | 创建新变量声明，或完整替换已有声明（类型、标签、default 及全部 schema 字段——不仅是值）。唯一从零创建 schema 条目的 op。 |
| `removeVariable`   | `id`          | 完全移除变量声明。live 的 `var.{id}` 覆盖与 `data-var-*` DOM 引用保持不变。                                             |

```typescript
// Scalar variable
comp.dispatch({
  type: "setVariableValue",
  id: "brandColor",
  value: "#6C5CE7",
});

// Font variable (object-valued — never a CSS string)
comp.dispatch({
  type: "setVariableValue",
  id: "brand-font",
  value: {
    name: "Inter",
    source: "https://fonts.googleapis.com/css2?family=Inter:wght@400;700",
  },
});

// Image variable (object-valued)
comp.dispatch({
  type: "setVariableValue",
  id: "hero-image",
  value: {
    url: "/assets/hero.jpg",
    alt: "Product hero",
    fit: "cover",
  },
});

// Create a new variable declaration
comp.dispatch({
  type: "declareVariable",
  declaration: {
    id: "brandColor",
    type: "color",
    label: "Brand color",
    default: "#6C5CE7",
  },
});

// Remove a variable's declaration
comp.dispatch({ type: "removeVariable", id: "brandColor" });
```

---

## GSAP 补间

这些 op 在合成的 GSAP 脚本块中增删改 GSAP tween。按 `animationId` 操作——创建 tween 时 mint 的稳定字符串。用 `comp.addGsapTween()` 或 `addWithKeyframes` mint 新 id；类型化包装会直接返回。

> [!NOTE]
>
> 此处仅 `addGsapTween` 需要可附着的 `gsap.timeline()`——没有时 `can()` 返回 `{ ok: false, code: 'E_NO_GSAP_TIMELINE' }`，需声明时间线后重试。`setGsapTween`、`removeGsapTween`、`removeGsapProperty` 编辑或删除已有 tween，不要求时间线。`dispatch()` 不 consult `can()`——请先 `can()`，失败时跳过。

| `type`               | Key fields                         | What it does                                                                                                  |
| -------------------- | ---------------------------------- | ------------------------------------------------------------------------------------------------------------- |
| `addGsapTween`       | `target`, `tween`                  | 为目标 hf-id 添加新 tween。类型化方法返回 mint 的 `animationId`。                                             |
| `setGsapTween`       | `animationId`, `properties`        | 部分更新已有 tween 的 `GsapTweenSpec` 字段。                                                                  |
| `removeGsapTween`    | `animationId`                      | 完全移除 tween。                                                                                              |
| `removeGsapProperty` | `animationId`, `property`, `from?` | 从 tween 移除一个动画属性。`from: true` 从 `fromProperties` 移除；否则从 `toProperties` / `properties` 移除。 |

### addGsapTween

`tween` 为 `GsapTweenSpec` 对象：

```typescript
comp.dispatch({
  type: "addGsapTween",
  target: "hf-title",
  tween: {
    method: "from",
    position: 0,
    duration: 0.8,
    ease: "power3.out",
    properties: { opacity: 0, y: 40 },
  },
});
```

`GsapTweenSpec` 字段：

| Field            | Type                                  | Description                                                                                |
| ---------------- | ------------------------------------- | ------------------------------------------------------------------------------------------ |
| `method`         | `"from" \| "to" \| "fromTo" \| "set"` | GSAP tween 方法。                                                                          |
| `position`       | `number \| string`                    | 时间线位置。可为数字（秒）或相对标签字符串（`"intro+=0.5"`）。                             |
| `duration`       | `number`                              | 补间时长（秒）。                                                                           |
| `ease`           | `string`                              | GSAP ease 字符串（如 `"power3.out"`）。                                                    |
| `fromProperties` | `Record<string, unknown>`             | `fromTo` 的起始状态属性。                                                                  |
| `toProperties`   | `Record<string, unknown>`             | 结束状态（`fromTo` 使用）。                                                                |
| `properties`     | `Record<string, unknown>`             | `from` 的起始值、`to` 的目标值、`set` 的即时值；或省略 `toProperties` 时 `fromTo` 的目标。 |
| `repeat`         | `number`                              | 重复次数（`-1` = 无限）。                                                                  |
| `yoyo`           | `boolean`                             | 交替重复时反向。                                                                           |
| `stagger`        | `number \| Record<string, unknown>`   | 多目标 tween 的 stagger 配置。                                                             |

### setGsapTween

仅传入的字段会变更；省略则保持原样。

```typescript
comp.dispatch({
  type: "setGsapTween",
  animationId: "anim-1",
  properties: { ease: "elastic.out(1, 0.3)", duration: 1.2 },
});
```

### removeGsapProperty

```typescript
// Remove 'scale' from the to-properties of an existing tween
comp.dispatch({
  type: "removeGsapProperty",
  animationId: "anim-1",
  property: "scale",
});

// Remove 'opacity' from the from-properties
comp.dispatch({
  type: "removeGsapProperty",
  animationId: "anim-2",
  property: "opacity",
  from: true,
});
```

---

## 关键帧

关键帧 op 用于带 CSS `@keyframes` 式百分比数组的 tween，而非单一 `fromProperties`/`toProperties` 形状。

| `type`                    | Key fields                                                                    | What it does                                                                                  |
| ------------------------- | ----------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------- |
| `setGsapKeyframe`         | `animationId`, `keyframeIndex`, `position?`, `value?`, `ease?`                | 按索引更新已有 keyframed tween 内的某一关键帧。                                               |
| `addGsapKeyframe`         | `animationId`, `position`, `value`                                            | 在给定百分比位置追加关键帧。                                                                  |
| `removeGsapKeyframe`      | `animationId`, `percentage`                                                   | 移除指定百分比处的关键帧。                                                                    |
| `removeAllKeyframes`      | `animationId`                                                                 | 清空 tween 上所有关键帧，保留 tween 外壳。                                                    |
| `convertToKeyframes`      | `animationId`, `resolvedFromValues?`                                          | 将 `from`/`to`/`fromTo` tween 转为关键帧形式。`resolvedFromValues` 为 0% 停提供 live 计算值。 |
| `materializeKeyframes`    | `animationId`, `keyframes`, `easeEach?`, `resolvedSelector?`                  | 向已有 tween 写入完整关键帧集，替换原先关键帧。                                               |
| `addWithKeyframes`        | `targetSelector`, `position`, `duration`, `keyframes`, `ease?`                | 为给定 CSS 选择器创建新 keyframed tween。类型化方法返回 mint 的 `animationId`。               |
| `replaceWithKeyframes`    | `animationId`, `targetSelector`, `position`, `duration`, `keyframes`, `ease?` | 原子地移除已有 tween 并插入新 keyframed tween。                                               |
| `splitIntoPropertyGroups` | `animationId`                                                                 | 将多属性 keyframed tween 拆为每个动画属性一个 tween。                                         |
| `splitAnimations`         | `originalId`, `newId`, `splitTime`, `elementStart`, `elementDuration`         | 在 `splitTime` 将单个 tween 一分为二。后半段使用 `newId`。                                    |
| `unrollDynamicAnimations` | `animationId`, `elements`                                                     | 将匹配多元素的 selector tween 展开为逐元素关键帧 tween。                                      |

### materializeKeyframes

`keyframes` 为 `{ percentage, properties, ease? }` 数组：

```typescript
comp.dispatch({
  type: "materializeKeyframes",
  animationId: "anim-3",
  keyframes: [
    { percentage: 0, properties: { opacity: 0, y: 30 } },
    { percentage: 100, properties: { opacity: 1, y: 0 }, ease: "power2.out" },
  ],
  easeEach: "none",
  resolvedSelector: "#hf-title",
});
```

### addWithKeyframes / replaceWithKeyframes

`position` 为数字（秒）——与 `GsapTweenSpec.position` 不同，此处不接受相对标签字符串。

```typescript
// Create a new keyframed tween:
comp.dispatch({
  type: "addWithKeyframes",
  targetSelector: "#hf-card",
  position: 1.5,
  duration: 0.6,
  keyframes: [
    { percentage: 0, properties: { scale: 0.8, opacity: 0 } },
    { percentage: 100, properties: { scale: 1, opacity: 1 } },
  ],
  ease: "back.out(1.7)",
});

// Replace an existing tween atomically:
comp.dispatch({
  type: "replaceWithKeyframes",
  animationId: "anim-4",
  targetSelector: "#hf-card",
  position: 1.5,
  duration: 0.6,
  keyframes: [
    { percentage: 0, properties: { scale: 0.9 } },
    { percentage: 100, properties: { scale: 1 } },
  ],
});
```

> [!NOTE]
>
> `replaceWithKeyframes` 之后，由位置衍生的 tween id 会重新编号。请重新查询 `comp.getElement(id).animationIds` 获取新 id，勿假设与旧 id 相同。

`KeyframeSpec` 字段：

| Field        | Type                               | Description                            |
| ------------ | ---------------------------------- | -------------------------------------- |
| `percentage` | `number`                           | 关键帧停位置（0–100）。                |
| `properties` | `Record<string, number \| string>` | 该停处的 CSS / GSAP 属性。             |
| `ease`       | `string`                           | 从本停到下一停的 ease。                |
| `auto`       | `boolean`                          | GSAP 端点标志——生成为数值 `_auto: 1`。 |

---

## 标签（Labels）

GSAP 时间线标签在主轴时间线上标记命名位置（秒）。在 `GsapTweenSpec.position` 中以 `"intro"`、`"intro+=0.5"` 等字符串引用。

| `type`        | Key fields         | What it does                     |
| ------------- | ------------------ | -------------------------------- |
| `addLabel`    | `name`, `position` | 在时间线位置（秒）添加命名标签。 |
| `removeLabel` | `name`             | 移除命名标签。                   |

> [!NOTE]
>
> 与 `addGsapTween` 类似，`addLabel` 附着时间线：脚本中无 `gsap.timeline()` 时 `can()` 返回 `{ ok: false, code: 'E_NO_GSAP_TIMELINE' }`。`removeLabel` 无此要求。

```typescript
comp.dispatch({ type: "addLabel", name: "intro", position: 0 });
comp.dispatch({ type: "addLabel", name: "outro", position: 8 });

// Tween positioned relative to a label:
comp.dispatch({
  type: "addGsapTween",
  target: "hf-cta",
  tween: {
    method: "from",
    position: "outro-=0.5",
    duration: 0.4,
    properties: { opacity: 0 },
  },
});

comp.dispatch({ type: "removeLabel", name: "intro" });
```

---

## 弧线路径（Arc paths）

弧线路径 op 控制 GSAP tween 的运动路径——元素沿之移动的曲线。

| `type`             | Key fields                              | What it does                        |
| ------------------ | --------------------------------------- | ----------------------------------- |
| `setArcPath`       | `animationId`, `config`                 | 在 tween 上创建或替换弧线路径配置。 |
| `updateArcSegment` | `animationId`, `segmentIndex`, `update` | 更新某段的弯曲度或控制点。          |
| `removeArcPath`    | `animationId`                           | 移除 tween 上的弧线路径，恢复直线。 |

### setArcPath

`config` 形状：

```typescript
comp.dispatch({
  type: "setArcPath",
  animationId: "anim-5",
  config: {
    enabled: true,
    autoRotate: true, // boolean, or a number (degrees offset)
    segments: [
      {
        curviness: 1.5,
        cp1: { x: 200, y: -80 }, // first control point
        cp2: { x: 400, y: 20 }, // second control point
      },
    ],
  },
});
```

| Field        | Type                                | Description                                                                        |
| ------------ | ----------------------------------- | ---------------------------------------------------------------------------------- |
| `enabled`    | `boolean`                           | 弧线路径是否启用。                                                                 |
| `autoRotate` | `boolean \| number`                 | `true` = 沿路径切线自动旋转；数字表示旋转偏移（度）。                              |
| `segments`   | `Array<{ curviness?, cp1?, cp2? }>` | 每段路径定义。`curviness` 为 GSAP 贝塞尔弯曲度；`cp1`/`cp2` 为合成空间控制点坐标。 |

### updateArcSegment

```typescript
comp.dispatch({
  type: "updateArcSegment",
  animationId: "anim-5",
  segmentIndex: 0,
  update: { curviness: 2, cp1: { x: 220, y: -100 } },
});
```

## 相关主题

- [Types](./types.md)
- [时间与动画](../guides/timing-and-animation.md)
- [查询与编辑元素](../guides/querying-and-editing.md)

---

**原文：** [Edit Operations](https://hyperframes.heygen.com/sdk/reference/edit-operations)  
**源文件：** `_raw/sdk__reference__edit-operations.md`
