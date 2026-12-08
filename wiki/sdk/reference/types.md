# 类型（Types）

> `@hyperframes/sdk` 导出的核心类型，并指向适配器、历史与持久化相关类型。

本页说明 `@hyperframes/sdk` 导出的核心类型，已与 `packages/sdk/src/types.ts` 及 `packages/sdk/src/index.ts` 导出桶对照。适配器、历史与持久化类型与其所用 API 同页说明——见 [适配器](./adapters.md)、[工具](./utilities.md)、[Composition](./composition.md) 与 [openComposition](./open-composition.md)。

另见：主会话接口 [`Composition`](./composition.md)、`EditOp` 目录 [`Edit Operations`](./edit-operations.md)。

---

## HfId

```typescript
type HfId = string;
```

稳定的 HyperFrames 元素标识符——`ensureHfIds` 为每个可编辑元素写入的 `data-hf-id` 属性值。凡本应是裸 `string` 但语义为元素 id 之处，请使用 `HfId` 标注。

---

## HyperFramesElement

单个可编辑元素的完整 DOM 级视图。由 `comp.getElements()` 与 `comp.getElement(id)` 返回。

```typescript
interface HyperFramesElement {
  readonly id: string;
  readonly scopedId: string;
  readonly tag: string;
  readonly children: readonly HyperFramesElement[];
  readonly inlineStyles: Readonly<Record<string, string>>;
  readonly classNames: readonly string[];
  readonly attributes: Readonly<Record<string, string>>;
  readonly text: string | null;
  readonly start: number | null;
  readonly duration: number | null;
  readonly trackIndex: number | null;
  readonly animationIds: readonly string[];
}
```

**id** `string`

元素的 `data-hf-id` 值——在顶层文档内唯一。

**scopedId** `string`

完整限定作用域标识：`host-chain-prefix/leaf`，以 `/` 分隔。顶层元素满足 `scopedId === id`。内联子合成内的元素格式为 `"hf-HOST/hf-LEAF"`（任意深度）。寻址子合成元素时，在 `dispatch()` 目标、`getElement()`、`find()` 与 `OverrideSet` 键中请用 `scopedId` 而非 `id` 作为规范键。

**tag** `string`

小写 HTML 标签名（`"div"`、`"img"`、`"p"` 等）。

**children** `readonly HyperFramesElement[]`

直接子元素。可用 `@hyperframes/sdk` 工具中的 `flatElements()` 展平为列表。

**inlineStyles** `Readonly\<Record\<string, string\>\>`

camelCase 行内 CSS 属性，遵循 `CSSStyleDeclaration` 约定（`fontSize`，而非 `font-size`）。

**classNames** `readonly string[]`

元素的 class 列表。

**attributes** `Readonly\<Record\<string, string\>\>`

除 `style`、`class` 与 `data-hf-*` 外的全部 HTML 属性（这些在模型的其他字段中表示）。

**text** `string | null`

元素的直接文本内容，用作 `setText` 目标。不是完整后代文本快照。

**start** `number | null`

时间起点（秒，`data-start`）。元素无时间属性时为 `null`。

**duration** `number | null`

时长（秒，`data-duration`）。未设置时为 `null`。

**trackIndex** `number | null`

从零开始的轨道索引（`data-track-index`）。未设置时为 `null`。

**animationIds** `readonly string[]`

以该元素为目标的 GSAP tween 的 ID。在 `dispatch()` 中传给 GSAP tween 类 op。

---

## ElementSnapshot

```typescript
type ElementSnapshot = HyperFramesElement;
```

`HyperFramesElement` 的类型别名。用于 `getElements()` 与 `getElement()` 的返回类型，表示只读快照——后续变更不会更新该值。

---

## SdkDocument

SDK 内存中的文档模型。由 `buildDocument()` 返回。

```typescript
interface SdkDocument {
  readonly roots: readonly HyperFramesElement[];
  readonly gsapScript: string | null;
  readonly styles: string | null;
  readonly width: number | null;
  readonly height: number | null;
  readonly compositionDuration: number | null;
  readonly html: string;
}
```

**roots** `readonly HyperFramesElement[]`

合成主体的顶层元素。通过 `.children` 遍历树。

**gsapScript** `string | null`

合成 GSAP `<script>` 块的原始内容（若存在）。

**styles** `string | null`

合成 `<style>` 块的原始内容（若存在）。

**width** `number | null`

根元素 `data-width` 给出的合成宽度（像素）。未设置时为 `null`。

**height** `number | null`

根元素 `data-height` 给出的合成高度（像素）。未设置时为 `null`。

**compositionDuration** `number | null`

根元素 `data-duration` 给出的总时长（秒）。未设置时为 `null`。

**html** `string`

经 `ensureHfIds` 标记的 HTML 的构建时快照。变更后该值**永远不会更新**——请调用 `comp.serialize()` 获取当前文档状态。

---

## OverrideSet

```typescript
type OverrideSet = Record<string, string | number | boolean | Record<string, unknown> | null>;
```

叠在基础合成模板之上的稀疏覆盖映射。用于嵌入式覆盖模式（T3）——作为 `overrides` 传给 `openComposition()`，或用 `comp.getOverrides()` 读取累积增量。

**键格式：** `hfId.prop.path`，其中：

- `hfId.style.fontSize` — 行内样式属性覆盖
- `hfId.text` — 文本内容覆盖
- `hfId.attr.src` — 属性覆盖
- `hfId`（仅键，值 `null`）— 用户移除的元素
- `var.{id}` — 变量覆盖；值为标量或对象（`FontValue` / `ImageValue`）

**`null` 值** = 移除标记：用户已删除该元素或属性。

```typescript
const overrides: OverrideSet = {
  "hf-title.text": "Customer headline",
  "hf-logo.attr.src": "/customers/acme/logo.png",
  "hf-title.style.color": "#0EA5E9",
  "hf-old-badge": null, // element removed
  "var.brand-font": {
    // font variable
    name: "Inter",
    source: "https://fonts.googleapis.com/css2?family=Inter",
  },
};
```

> [!WARNING]
>
> 值联合包含 `Record<string, unknown>` 以容纳对象型变量（字体、图片）。读取 `OverrideSet` 值的代码必须先收窄再当作标量——对象值在任何接受 `unknown` 处都能通过类型检查。

---

## FindQuery

传给 `comp.find(query)`，按描述符搜索元素。

```typescript
interface FindQuery {
  tag?: string;
  text?: string;
  name?: string;
  track?: number;
  composition?: string;
}
```

**tag** `string`

按小写 HTML 标签名匹配（`"img"`、`"p"` 等）。

**text** `string`

按元素直接文本内容匹配（区分大小写的子串匹配——由 `String.includes` 实现）。

**name** `string`

按 `data-name` 属性值匹配。

**track** `number`

按从零开始的轨道索引（`data-track-index`）匹配。

**composition** `string`

将结果限制在特定子合成内，由宿主元素的 hf-id 标识。

所有字段可选；非空字段之间为 AND 关系。

```typescript
// 查找轨道 2 上的所有文本元素：
const ids = comp.find({ tag: "p", track: 2 });

// 在子合成内查找：
const subIds = comp.find({ composition: "hf-scene-2", tag: "img" });
```

---

## GsapTweenSpec

描述要创建或更新的单个 GSAP tween 条目。

```typescript
interface GsapTweenSpec {
  method: "from" | "to" | "fromTo" | "set";
  position?: number | string;
  duration?: number;
  ease?: string;
  fromProperties?: Record<string, unknown>;
  toProperties?: Record<string, unknown>;
  properties?: Record<string, unknown>;
  repeat?: number;
  yoyo?: boolean;
  stagger?: number | Record<string, unknown>;
}
```

**method** `"from" | "to" | "fromTo" | "set"`

GSAP tween 方法。`"from"` 从给定值动画到计算值；`"to"` 动画到给定值；`"fromTo"` 从 `fromProperties` 到 `toProperties`；`"set"` 无插值直接定值。

**position** `number | string`

时间轴插入位置。数字表示自时间轴起点的秒数。字符串为相对标签的偏移，如 `"intro"` 或 `"outro-=0.5"`。省略则追加到末尾。

**duration** `number`

Tween 时长（秒）。

**ease** `string`

GSAP ease 字符串，例如 `"power3.out"`、`"elastic.out(1, 0.3)"`、`"none"`。

**fromProperties** `Record\<string, unknown\>`

`"fromTo"` tween 的起始状态属性映射。

**toProperties** `Record\<string, unknown\>`

结束状态属性映射——供 `"fromTo"` 方法使用。

**properties** `Record\<string, unknown\>`

`"from"` 的起始值、`"to"` 的目标值，或 `"set"` 的即时值。
在省略 `toProperties` 时也为 `"fromTo"` 提供目标。

**repeat** `number`

重复次数。`-1` 表示无限。

**yoyo** `boolean`

在交替重复时反向。

**stagger** `number | Record\<string, unknown\>`

多目标 tween 的 GSAP stagger 配置。

---

## KeyframeSpec

`addWithKeyframes` 与 `replaceWithKeyframes` 的单个关键帧条目。这是结构形状，非运行时导出——向上述方法传入此形式的普通对象即可；**未**从 `@hyperframes/sdk` 桶再导出，因此无需 import。

```typescript
interface KeyframeSpec {
  percentage: number;
  properties: Record<string, number | string>;
  ease?: string;
  auto?: boolean;
}
```

**percentage** `number`

Tween 内关键帧停靠位置，0 到 100。

**properties** `Record\<string, number | string\>`

该关键帧停靠处的 CSS 与 GSAP 属性值。

**ease** `string`

从本停靠到下一停靠应用的 ease。

**auto** `boolean`

GSAP 端点标志。为 `true` 时，在生成的 GSAP 脚本中输出数值 `_auto: 1`。

---

## ElasticHold

控制元素的弹性保持（冻结或循环）时间窗。

```typescript
interface ElasticHold {
  start: number;
  end: number;
  fill: "freeze" | "loop";
}
```

**start** `number`

保持窗口起点（秒）。

**end** `number`

保持窗口终点（秒）。

**fill** `"freeze" | "loop"`

`"freeze"` 静态保持最后一帧；`"loop"` 在窗口内循环动画。

---

## CompositionVariable

单个已声明变量的完整 schema——由 `comp.declareVariable()` 使用，由 `comp.listVariables()` 返回。以 `type` 判别的闭合联合；各变体共享相同基字段并各有类型专属字段。

```typescript
interface CompositionVariableBase {
  id: string;
  type: "string" | "number" | "color" | "boolean" | "enum" | "font" | "image";
  label: string;
  description?: string;
}

interface StringVariable extends CompositionVariableBase {
  type: "string";
  default: string;
  placeholder?: string;
  maxLength?: number;
}

interface NumberVariable extends CompositionVariableBase {
  type: "number";
  default: number;
  min?: number;
  max?: number;
  step?: number;
  unit?: string;
}

interface ColorVariable extends CompositionVariableBase {
  type: "color";
  default: string;
  brandRole?: string;
}

interface BooleanVariable extends CompositionVariableBase {
  type: "boolean";
  default: boolean;
}

interface EnumVariable extends CompositionVariableBase {
  type: "enum";
  default: string;
  options: { value: string; label: string }[];
}

interface FontVariable extends CompositionVariableBase {
  type: "font";
  default: string | FontValue;
  source?: string;
  default_name?: string;
  default_source?: string;
}

interface ImageVariable extends CompositionVariableBase {
  type: "image";
  default: string | ImageValue;
  brandRole?: string;
}

type CompositionVariable =
  | StringVariable
  | NumberVariable
  | ColorVariable
  | BooleanVariable
  | EnumVariable
  | FontVariable
  | ImageVariable;
```

**id** `string`

稳定标识符，由 `setVariableValue`、`getVariableValue`、`removeVariable` 与 `var.{id}` 覆盖集键引用。

**type** `string`

判别字段。决定适用哪一变体的额外字段，以及 `default` 的形状。

**label** `string`

变量面板 UI 的可读名称。

**default** `string | number | boolean | FontValue | ImageValue`

变量的默认值。`font` 接受 font-family 字符串或 `FontValue`；`image` 接受 URL 字符串或 `ImageValue`。`setVariableValue` 将完整值（含字体 source 与图片元数据）持久化于此。声明读取、校验与保存/重开会保留这些对象。

**brandRole** `string (color, image)`

品牌系统工具的可选语义标签，例如 `"color:primary"` 或 `"logo:primary"`。

**options** `\{ value: string; label: string \}[] (enum only)`

`enum` 变量的可选项。

**source** `string (font only)`

与 `default` font-family 名配对的字体样式表 URL（例如 Google Fonts CSS 链接）。

---

## FontValue

`font` 合成变量的对象值。始终是对象——不是裸 CSS 字符串。

```typescript
interface FontValue {
  name: string;
  source: string;
}
```

**name** `string`

CSS `font-family` 值，例如 `"Inter"` 或 `"'Playfair Display'"`。

**source** `string`

加载该字体的样式表 URL，例如 Google Fonts CSS URL。

---

## ImageValue

`image` 合成变量的对象值。始终是对象——不是裸 URL 字符串。

```typescript
interface ImageValue {
  url: string;
  alt?: string;
  fit?: "cover" | "contain" | "fill" | "none" | "scale-down";
}
```

**url** `string`

图片源 URL。

**alt** `string`

无障碍替代文本。

**fit** `"cover" | "contain" | "fill" | "none" | "scale-down"`

图片在容器内的 object-fit 行为。对应 CSS `object-fit` 属性。

---

## JsonPatchOp

[RFC 6902](https://datatracker.ietf.org/doc/html/rfc6902) JSON Patch 的仅发射子集。SDK 从不发出 `move`、`copy` 或 `test` op，`applyPatches()` 会忽略该子集外的操作。

```typescript
interface JsonPatchOp {
  op: "add" | "remove" | "replace";
  path: string;
  value?: unknown;
}
```

**op** `"add" | "remove" | "replace"`

补丁操作类型。

**path** `string`

指向被变更文档位置的 RFC 6902 JSON Pointer 路径。

**value** `unknown`

`"add"` 与 `"replace"` op 的新值。`"remove"` 时省略。

> [!WARNING]
>
> 将补丁回灌 `applyPatches()` 的宿主必须仅使用 `add`、`remove` 与 `replace`。其他 RFC 6902 op 类型会被静默忽略。

---

## PatchEvent

每次提交变更后（单次 `dispatch()` 或完成的 `batch()`）由 `comp.on('patch', handler)` 发出。

```typescript
interface PatchEvent {
  readonly formatVersion: 1;
  readonly patches: readonly JsonPatchOp[];
  readonly inversePatches: readonly JsonPatchOp[];
  readonly origin: unknown;
  readonly opTypes: readonly string[];
}
```

**formatVersion** `1`

恒为 `1`。`formatVersion` 递增即为破坏性变更。宿主应在启动时检查一次并拒绝未知版本。

**patches** `readonly JsonPatchOp[]`

将先前文档状态变为新状态的前向补丁。

**inversePatches** `readonly JsonPatchOp[]`

撤销本次变更的逆补丁——对新状态应用可回到先前状态。请为宿主侧 undo 栈保存这些补丁。

**origin** `unknown`

从变更条目原样再发出。通过 `origin === ORIGIN_APPLY_PATCHES` 识别自动化补丁。

**opTypes** `readonly string[]`

来自 `EditOp.type` 的语义 op 名（例如 `["setStyle", "setText"]`）。用于分析与历史标签。**未做版本化**——勿用于分支逻辑。

**防循环。** 宿主经 `applyPatches()` 将 patch 事件镜像回 SDK 时，必须跳过源自该调用的事件，以免无限循环：

```typescript
comp.on("patch", ({ patches, inversePatches, origin }) => {
  if (origin === ORIGIN_APPLY_PATCHES) return;
  saveToHostHistory({ patches, inversePatches });
});
```

---

## CanResult

由 `comp.can(op)` 返回。完整用法见 [`Edit Operations`](./edit-operations.md)。

```typescript
type CanResult = { ok: true } | { ok: false; code: string; message: string; hint?: string };
```

**ok** `boolean`

`dispatch(op)` 会成功时为 `true`；会是空操作或错误时为 `false`。

**code** `string`

`ok: false` 时的稳定错误码——可在 `switch` 中使用。见 [Edit Operations](./edit-operations.md#dispatch-batch-and-can) 中的码表。

**message** `string`

说明 op 无法继续的可读解释。

**hint** `string`

可选的可操作修复建议。

---

## ElementTimingSnapshot

单个元素的解析时间，作为 `comp.getElementTimings()` 返回的 `Record<HfId, ElementTimingSnapshot>` 中的值。

```typescript
interface ElementTimingSnapshot {
  enterAt: number;
  exitAt: number;
  labels: string[];
}
```

**enterAt** `number`

元素入场时间（秒）。优先由 `data-duration` 推导，否则回退为 `data-end − data-start`，逻辑与 `setTiming` 相同。

**exitAt** `number`

元素退场时间（秒）。

**labels** `string[]`

数值位置落在此元素 `[enterAt, exitAt]` 内的 GSAP `addLabel` 名称。每次 `getElementTimings()` 都从 GSAP 脚本重新解析——从不缓存。

---

## SelectionProxy

由 `comp.selection()` 返回的代理。在调用时解析当前选区，并在单个 batch 内按 id 应用 op。因每次调用 `comp.selection()` 都会重新解析 `ids`，调用之间的选区变化会自动反映。

```typescript
interface SelectionProxy {
  readonly ids: readonly string[];
  setStyle(styles: Record<string, string | null>): void;
  setText(value: string): void;
  setAttribute(name: string, value: string | null): void;
  setTiming(timing: { start?: number; duration?: number; trackIndex?: number }): void;
  removeElement(): void;
}
```

**ids** `readonly string[]`

调用 `comp.selection()` 时刻当前选区中的 hf-id。

```typescript
const sel = comp.selection();
if (sel.ids.length > 0) {
  sel.setStyle({ opacity: "0.5" });
}
```

---

## ElementHandle

由 `comp.element(id)` 返回的柯里化元素句柄。仅持有 id 字符串——无陈旧引用风险——并提供与 `Composition` 上类型化方法相同的变更 API。

```typescript
interface ElementHandle {
  readonly id: string;
  setStyle(styles: Record<string, string | null>): void;
  setText(value: string): void;
  setAttribute(name: string, value: string | null): void;
  setTiming(timing: { start?: number; duration?: number; trackIndex?: number }): void;
  removeElement(): void;
}
```

```typescript
const title = comp.element("hf-title");
title.setText("Launch Day");
title.setStyle({ color: "#FFD60A", fontSize: "96px" });
title.setTiming({ start: 0.5, duration: 3 });
```

---

## CompositionVariableType

```typescript
type CompositionVariableType =
  | "string"
  | "number"
  | "color"
  | "boolean"
  | "enum"
  | "font"
  | "image";
```

合成变量的声明类型。自 `@hyperframes/parsers` 再导出；`VARIABLE_TYPES` 为对应的运行时列表，适合需要集合而非联合类型的校验器。

## VariableUsageScan

```typescript
interface VariableUsageScan {
  usedIds: string[];
  scanIncomplete: boolean;
}
```

静态扫描合成脚本中变量读取的结果。
`usedIds` 按首次出现顺序排列。当脚本以扫描无法解析的方式触及变量——计算键、rest 展开、values 对象逃逸到调用中——或解析失败时，`scanIncomplete` 为 `true`；此时 `usedIds` 仅为下界而非完整列表，故未列出的 id 应视为未知而非未使用。

## ORIGIN_APPLY_PATCHES / ORIGIN_LOCAL

```typescript
const ORIGIN_APPLY_PATCHES = "@hyperframes/sdk:applyPatches";
const ORIGIN_LOCAL = "local";
```

保留的 `origin` 标签常量：

- **`ORIGIN_APPLY_PATCHES`** — 由 `comp.applyPatches()` 自动设置。监听方**必须**跳过该 origin，以免将 patch 事件镜像回 SDK 时产生 undo 循环。使用命名空间字符串（非唯一 Symbol），使哨兵能跨 realm 边界（如 T3 嵌入式宿主可能用于转发 patch 的 `postMessage` 与 structured clone）存活。
- **`ORIGIN_LOCAL`** — 在未显式传 `origin` 时调用 `dispatch()` 或 `batch()` 的默认 origin。表示由 UI 驱动的用户编辑。

```typescript
comp.on("patch", ({ origin }) => {
  if (origin === ORIGIN_APPLY_PATCHES) return; // 跳过——否则会循环
  if (origin === ORIGIN_LOCAL) {
    // 用户驱动编辑——同步到协作层
  }
});
```

---

## EditOp

所有可派发编辑操作的完整联合。字段说明与示例见 [Edit Operations](./edit-operations.md)。

```typescript
type EditOp =
  | { type: "setStyle"; target: HfId | HfId[]; styles: Record<string, string | null> }
  | { type: "setText"; target: HfId | HfId[]; value: string }
  | { type: "setAttribute"; target: HfId | HfId[]; name: string; value: string | null }
  | {
      type: "setTiming";
      target: HfId | HfId[];
      start?: number;
      duration?: number;
      trackIndex?: number;
    }
  | { type: "setHold"; target: HfId | HfId[]; hold: ElasticHold }
  | { type: "moveElement"; target: HfId | HfId[]; x: number; y: number }
  | { type: "removeElement"; target: HfId | HfId[] }
  | { type: "addElement"; parent: HfId | null; index: number; html: string }
  | { type: "reorderElements"; entries: Array<{ target: HfId; zIndex: number }> }
  | { type: "setClassStyle"; selector: string; styles: Record<string, string | null> }
  | { type: "setCompositionMetadata"; width?: number; height?: number; duration?: number }
  | {
      type: "setVariableValue";
      id: string;
      value: string | number | boolean | FontValue | ImageValue;
    }
  | { type: "declareVariable"; declaration: CompositionVariable }
  | { type: "removeVariable"; id: string }
  | { type: "addGsapTween"; target: HfId; tween: GsapTweenSpec }
  | { type: "setGsapTween"; animationId: string; properties: Partial<GsapTweenSpec> }
  | { type: "removeGsapTween"; animationId: string }
  | { type: "removeGsapProperty"; animationId: string; property: string; from?: boolean }
  | {
      type: "setGsapKeyframe";
      animationId: string;
      keyframeIndex: number;
      position?: number;
      value?: Record<string, unknown>;
      ease?: string;
    }
  | {
      type: "addGsapKeyframe";
      animationId: string;
      position: number;
      value: Record<string, unknown>;
    }
  | { type: "removeGsapKeyframe"; animationId: string; percentage: number }
  | { type: "removeAllKeyframes"; animationId: string }
  | {
      type: "convertToKeyframes";
      animationId: string;
      resolvedFromValues?: Record<string, number | string>;
    }
  | {
      type: "materializeKeyframes";
      animationId: string;
      keyframes: Array<{
        percentage: number;
        properties: Record<string, number | string>;
        ease?: string;
      }>;
      easeEach?: string;
      resolvedSelector?: string;
    }
  | { type: "splitIntoPropertyGroups"; animationId: string }
  | {
      type: "splitAnimations";
      originalId: string;
      newId: string;
      splitTime: number;
      elementStart: number;
      elementDuration: number;
    }
  | { type: "addLabel"; name: string; position: number }
  | { type: "removeLabel"; name: string }
  | {
      type: "setArcPath";
      animationId: string;
      config: {
        enabled: boolean;
        autoRotate: boolean | number;
        segments: Array<{
          curviness?: number;
          cp1?: { x: number; y: number };
          cp2?: { x: number; y: number };
        }>;
      };
    }
  | {
      type: "updateArcSegment";
      animationId: string;
      segmentIndex: number;
      update: {
        curviness?: number;
        cp1?: { x: number; y: number };
        cp2?: { x: number; y: number };
      };
    }
  | { type: "removeArcPath"; animationId: string }
  | {
      type: "unrollDynamicAnimations";
      animationId: string;
      elements: Array<{
        selector: string;
        keyframes: Array<{ percentage: number; properties: Record<string, number | string> }>;
        easeEach?: string;
      }>;
    }
  | {
      type: "addWithKeyframes";
      targetSelector: string;
      position: number;
      duration: number;
      keyframes: KeyframeSpec[];
      ease?: string;
    }
  | {
      type: "replaceWithKeyframes";
      animationId: string;
      targetSelector: string;
      position: number;
      duration: number;
      keyframes: KeyframeSpec[];
      ease?: string;
    }
  | { type: "deleteAllForSelector"; selector: string };
```

---

## PersistErrorEvent

自动保存写入失败时由 `comp.on('persist:error', handler)` 发出。失败非致命——会话照常运行。

```typescript
interface PersistErrorEvent {
  error: { message: string; hint?: string; cause?: unknown };
}
```

**error.message** `string`

持久化失败的可读描述。

**error.hint** `string`

可选的失败修复建议。

**error.cause** `unknown`

底层错误对象（若有）。

## 相关主题

- [背景强调类型（Background Emphasis Type）](../../catalog/components/mk-emphasis-type.md)
- [变量轴类型（Variable Axis Type）](../../catalog/components/variable-axis-type.md)
- [类型匹配切（Type Match Cut）](../../catalog/components/type-match-cut.md)

---

**原文：** [Types](https://hyperframes.heygen.com/sdk/reference/types)  
**源文件：** `_raw/sdk__reference__types.md`
