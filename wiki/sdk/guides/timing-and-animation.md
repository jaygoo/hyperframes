# 时序与动画

> 设置片段时序、弹性 hold、GSAP tween 与 composition 元素上的关键帧动画。

HyperFrames composition 中每个片段在时间轴上有位置（`data-start`、`data-duration`），并可附带动画。SDK 为两者提供类型化辅助：时序 API 控制元素*何时*出现、停留多久；动画 API 控制在该窗口内*如何*运动。

## 片段时序

### 读取时序

`getElementTimings()` 返回 `Record<HfId, ElementTimingSnapshot>`——每个带时序数据的元素一条。值在每次调用时从 live DOM 派生（从不缓存在快照中）。键为 `scopedId`：顶层元素等于裸 `id`，子 composition 内为 `"hf-HOST/hf-LEAF"`。

```typescript
import { openComposition } from "@hyperframes/sdk";

const comp = await openComposition(html);
const timings = comp.getElementTimings();

for (const [id, t] of Object.entries(timings)) {
  console.log(id, t.enterAt, "→", t.exitAt, "labels:", t.labels);
}
```

每个 `ElementTimingSnapshot` 包含：

**enterAt** `number`

元素进入的绝对时间轴位置（秒）。

**exitAt** `number`

元素退出的绝对时间轴位置（秒）。

**labels** `string[]`

数值位置落在 `[enterAt, exitAt]` 内的 GSAP 时间轴标签名。每次 `getElementTimings()` 从 GSAP 脚本重新解析——不会陈旧。

> [!NOTE]
>
> `getElementTimings()` 只包含同时拥有 `data-start` 以及 `data-duration` 或 `data-end` 的元素。无时间属性的元素被省略。当两者都存在时，方法与 `setTiming` 一致，优先 `data-duration` 而非 `data-end − data-start`。

### 为单个元素设置时序

```typescript
// 将 hf-title 移到 1.0 s 开始、持续 2.5 s、轨道 0
comp.setTiming("hf-title", { start: 1.0, duration: 2.5, trackIndex: 0 });
```

三个字段均可选——只传要改的部分：

**start** `number`

片段开始时间（秒）。

**duration** `number`

片段时长（秒）。

**trackIndex** `number`

从零开始的轨道索引。

### 一批更新多个元素

`setElementTiming(map)` 在单个 batch 内为每条目分发一条 `setTiming` op，history 记为一步撤销，patch 监听者只见一次事件：

```typescript
comp.setElementTiming({
  "hf-title": { start: 0.5, duration: 2.0 },
  "hf-logo": { start: 0.0, duration: 5.0, trackIndex: 1 },
  "hf-cta": { start: 3.0, duration: 2.5 },
});
```

未知 id 会静默跳过。

### 弹性 hold

弹性 hold 冻结或循环元素时间轴窗口的一段。用于在两段动画之间定格静态帧，而不改片段时长。

```typescript
comp.setHold("hf-card", {
  start: 1.5, // hold 在 composition 内从此刻开始
  end: 4.0, // hold 在此刻结束
  fill: "freeze", // "freeze" | "loop"
});
```

`ElasticHold` 字段：

**start** `number`

hold 开始的绝对 composition 时间。

**end** `number`

hold 结束的绝对 composition 时间。

**fill** `"freeze" | "loop"`

`"freeze"` 保持最后一帧直至 `end`；`"loop"` 从 `start` 回到 `start` 重复该段。

---

## GSAP Tweens

GSAP tween 是主要动画原语。SDK 从 `element.animationIds`（查询 API 返回）读取 tween ID，通过 `addGsapTween`、`setGsapTween`、`removeGsapTween` 写入。

### 添加 tween

```typescript
const animId = comp.addGsapTween("hf-title", {
  method: "from",
  position: 0.5,
  duration: 0.6,
  ease: "power3.out",
  properties: { opacity: 0, y: 40 },
});
// animId 为新分配的动画 ID — 后续编辑请保存
```

`addGsapTween` 返回新分配的动画 ID 字符串。

### GsapTweenSpec 字段

**method** `"from" | "to" | "fromTo" | "set"`

要调用的 GSAP 时间轴方法。

**position** `number | string`

时间轴位置：数字（秒）或相对标签的字符串（如 `"intro+=0.3"`）。`addWithKeyframes` / `replaceWithKeyframes` 要求纯数字——见下文 [Keyframes](#keyframes)。

**duration** `number`

Tween 时长（秒）。

**ease** `string`

GSAP ease 字符串，如 `"power2.inOut"`。

**fromProperties** `Record\<string, unknown\>`

`"fromTo"` tween 的起始属性。

**toProperties** `Record\<string, unknown\>`

与 `"fromTo"` 配合的结束属性。

**properties** `Record\<string, unknown\>`

`"from"` 的起始值、`"to"` 的目标值、`"set"` 的即时值。省略 `toProperties` 时也为 `"fromTo"` 提供目标。

**repeat** `number`

重复次数（`-1` = 无限）。映射 GSAP 的 `repeat` 选项。

**yoyo** `boolean`

为 `true` 时每次重复反向。

**stagger** `number | Record\<string, unknown\>`

GSAP stagger 量（秒）或完整 stagger 配置对象。

### 修改 tween

```typescript
// 改 ease 与 duration — 其余字段不变
comp.setGsapTween(animId, { ease: "elastic.out(1, 0.5)", duration: 0.9 });
```

`setGsapTween` 接受动画 ID 与 `Partial<GsapTweenSpec>`——只更新传入的键。

### 移除 tween

```typescript
comp.removeGsapTween(animId);
```

### 查找动画 ID

查询元素快照以找到挂在该元素上的动画 ID：

```typescript
const el = comp.getElement("hf-title");
const [firstAnimId] = el?.animationIds ?? [];
if (firstAnimId) {
  comp.setGsapTween(firstAnimId, { ease: "none" });
}
```

### 用 `can()` 守卫 op

`dispatch()` 不做校验，对可能失败的操作先用 `can()` 守卫，结果非 `ok` 时跳过。添加 tween 或标签会挂到时间轴——脚本里没有 `gsap.timeline()` 时 `can()` 返回 `E_NO_GSAP_TIMELINE`：

```typescript
const op = {
  type: "addGsapTween",
  target: "hf-title",
  tween: { method: "to", properties: { opacity: 1 }, duration: 0.5 },
} as const;

const check = comp.can(op);
if (!check.ok) {
  if (check.code === "E_NO_GSAP_TIMELINE") {
    // 此 composition 无 gsap.timeline() — 添加一个（var tl = gsap.timeline(...)）或跳过
    console.warn("GSAP timeline not available:", check.message);
  }
  return;
}

comp.dispatch(op);
```

`can()` 返回的稳定错误码：

| Code                 | 含义                                                |
| -------------------- | --------------------------------------------------- |
| `E_TARGET_NOT_FOUND` | 目标 `HfId` 在文档中不存在。                        |
| `E_NO_ROOT`          | 文档无根元素。                                      |
| `E_NO_GSAP_TIMELINE` | GSAP 脚本无可附着的 `gsap.timeline()`。声明后重试。 |
| `E_NO_GSAP_SCRIPT`   | composition 无内嵌 GSAP 脚本。                      |

---

## Keyframes

关键帧动画使用 `addWithKeyframes` 与 `replaceWithKeyframes`。二者操作 GSAP CSS-keyframes 层并返回 mint 的动画 ID。

### 添加关键帧 tween

```typescript
const animId = comp.addWithKeyframes(
  "#hf-badge", // 指向元素的 CSS 选择器
  1.0, // 时间轴位置（秒，仅数字）
  0.8, // 时长（秒）
  [
    { percentage: 0, properties: { opacity: 0, scale: 0.8 } },
    { percentage: 60, properties: { opacity: 1, scale: 1.05 }, ease: "power2.out" },
    { percentage: 100, properties: { scale: 1 } },
  ],
  "power2.inOut", // 可选整体 ease
);
```

返回新动画 ID 字符串；若 op 被拒绝则返回 `""`。

### 替换现有关键帧 tween

```typescript
const newAnimId = comp.replaceWithKeyframes(oldAnimId, "#hf-badge", 1.0, 1.2, [
  { percentage: 0, properties: { x: -60, opacity: 0 } },
  { percentage: 100, properties: { x: 0, opacity: 1 }, ease: "back.out(1.7)" },
]);
// newAnimId !== oldAnimId — 移除后由位置派生的 ID 会重编号
```

> [!WARNING]
>
> `replaceWithKeyframes` 等价于在一个原子 op 内 `removeGsapTween` + `addWithKeyframes`。移除步骤后由位置派生的 tween ID 会重编号，返回的 ID **总是**新 ID，不得假定等于输入 `animationId`。替换后重新查询 `element.animationIds` 获取当前集合。

### KeyframeSpec 字段

**percentage** `number`

tween 内关键帧位置百分比（0–100）。

**properties** `Record\<string, number | string\>`

该关键帧的 CSS / GSAP 属性。

**ease** `string`

从此关键帧到下一帧的逐关键帧 ease。

**auto** `boolean`

GSAP 端点标志——为 `true` 时该关键帧自动取用元素当前值。

### 更低层的关键帧与标签 op

更低层操作——单关键帧变更（`addGsapKeyframe`、`setGsapKeyframe`、`removeGsapKeyframe`）、属性移除、弧线路径、标签插入与动画拆分——请直接用 `dispatch()` 配合对应 `EditOp` 类型。完整 op 联合见 [Edit Operations reference](../reference/edit-operations.md)。

---

- [Edit Operations](../reference/edit-operations.md) — `EditOp` 联合中每种 op，含更低层关键帧与 arc op。
- [Types](../reference/types.md) — `GsapTweenSpec`、`KeyframeSpec`、`ElasticHold`、`ElementTimingSnapshot` 及相关类型。
- [GSAP Animation Guide](../../guides/gsap-animation.md) — 在 composition HTML 中编写 GSAP 时间轴。
- [Animation in Studio](../../studio/canvas.md#animate-with-keyframes) — 关键帧编写模式与最佳实践。

## 相关主题

- [Edit timing on the timeline](../../studio/timeline.md)
- [Imported film HTML](../../guides/imported-film-html.md)
- [Compositions](../../concepts/compositions.md)

---

**原文：** [Timing & Animation](https://hyperframes.heygen.com/sdk/guides/timing-and-animation)
**源文件：** `_raw/sdk__guides__timing-and-animation.md`
