# 撤销、重做与 Patches

> 使用 SDK 内置撤销栈、订阅 patch 事件，并与宿主应用自有的历史记录集成。

SDK 为独立会话默认提供撤销/重做，并在每次变更时发出 RFC 6902 JSON patch。Patch 事件是宿主历史、协作编辑、审计日志与嵌入式 override 模式的集成接缝。

## 内置撤销与重做

独立会话（未传 `overrides`）会自动挂载 history 模块。直接在 composition 上调用 `undo()` 与 `redo()`，并用 `canUndo()`、`canRedo()` 守卫 UI 状态。

```typescript
import { openComposition } from "@hyperframes/sdk";

const comp = await openComposition(html);

comp.setText("hf-title", "Draft A");
comp.setText("hf-title", "Draft B");

comp.canUndo(); // true
comp.undo(); // 撤销 "Draft B" → "Draft A"
comp.redo(); // 重新应用 "Draft B"
comp.canRedo(); // false — 已在栈顶
```

> [!TIP]
>
> 栈为空时，以及向 `openComposition` 传入 `history: false` 时，`canUndo()` 与 `canRedo()` 返回 `false`。显示撤销/重做控件前应先检查。

### 退出内置 history

当宿主拥有撤销栈且你希望 SDK 只发 patch、不维护平行内部栈时，传 `history: false`：

```typescript
const comp = await openComposition(html, {
  overrides: storedOverrides,
  history: false,
});
// comp.undo() / comp.redo() 为 no-op — 宿主通过 applyPatches() 驱动历史
```

> [!NOTE]
>
> `history: false` 只关闭 SDK 撤销栈。持久化（自动保存）与之独立——传 `history: false` 不会抑制磁盘写入。

### 合并快速编辑

当在可配置窗口内触碰相同 op 类型与相同元素路径时，history 模块会把 patch 事件合并为一条撤销记录。避免滑杆拖动向栈里灌入数百条条目。

默认合并窗口为 300 ms。在 `openComposition` 中覆盖：

```typescript
const comp = await openComposition(html, {
  coalesceMs: 500, // ms — 较慢交互可适当加大
});
```

合并约定与 `HistoryOptions` 类型详见 [Utilities](../reference/utilities.md)。

---

## Patch 事件

每次已提交的变更都会发出 `patch` 事件。订阅以将 SDK 编辑镜像到宿主状态、审计日志或协作通道。

```typescript
const off = comp.on("patch", ({ formatVersion, patches, inversePatches, origin, opTypes }) => {
  if (formatVersion !== 1) throw new Error("Unexpected patch format version");
  saveToDB({ patches, inversePatches, origin, opTypes });
});

// 完成后取消订阅
off();
```

### PatchEvent 字段

**formatVersion** `1`

当前 SDK 中恒为 `1`。应检查并拒绝未知版本——版本号升高表示破坏性变更。

**patches** `JsonPatchOp[]`

已应用的正向 patch：描述文档如何变化的 add/remove/replace 操作。

**inversePatches** `JsonPatchOp[]`

撤销本次变更的逆 patch。与 `patches` 一并存储以支持宿主撤销。

**origin** `unknown`

传给 `dispatch()` 或 `batch()` 的来源标记。用于路由或过滤事件。

**opTypes** `string[]`

产生本事件的语义操作名（如 `["setStyle"]`）。便于分析与历史标签。未版本化——仅作信息用途。

### JsonPatchOp

SDK 只发出并接受 RFC 6902 的 add/remove/replace 子集：

```typescript
interface JsonPatchOp {
  op: "add" | "remove" | "replace";
  path: string; // JSON Pointer (RFC 6901)，如 "/elements/hf-title/style/color"
  value?: unknown;
}
```

SDK 从不发出 `move`、`copy`、`test`；若传入，`applyPatches()` 会忽略。

---

## Origin 模型

每次变更都带有 origin 字符串。SDK 定义两个内置 origin：

| Constant               | Value                             | 何时使用                              |
| ---------------------- | --------------------------------- | ------------------------------------- |
| `ORIGIN_LOCAL`         | `"local"`                         | 所有 `dispatch()` 与 `batch()` 的默认 |
| `ORIGIN_APPLY_PATCHES` | `"@hyperframes/sdk:applyPatches"` | 由 `applyPatches()` 自动应用          |

二者均从 `@hyperframes/sdk` 导出。

### 设置自定义 origin

在 `dispatch()` 或 `batch()` 的 options 中传 `origin`，供下游路由：

```typescript
import { ORIGIN_LOCAL } from "@hyperframes/sdk";

comp.dispatch(
  { type: "setStyle", target: "hf-title", styles: { color: "#0EA5E9" } },
  { origin: "ui:color-picker" },
);

comp.batch(
  () => {
    comp.setText("hf-cta", "Buy Now");
    comp.setStyle("hf-cta", { backgroundColor: "#22C55E" });
  },
  { origin: "template-wizard" },
);
```

---

## 宿主历史与 applyPatches

当 `history: false` 时，宿主根据 SDK 发出的 patch 事件维护自有撤销栈。要将撤销步回放进 SDK，对该栈条目的 `inversePatches` 调用 `applyPatches()`：

```typescript
// 宿主撤销栈条目（由 PatchEvent 构建）
type HostEntry = {
  patches: JsonPatchOp[];
  inversePatches: JsonPatchOp[];
};

let history: HostEntry[] = [];

comp.on("patch", ({ patches, inversePatches, origin }) => {
  // 跳过 — 这是 SDK 在回放宿主发起的撤销
  if (origin === ORIGIN_APPLY_PATCHES) return;
  history.push({ patches, inversePatches });
});

function hostUndo() {
  const entry = history.pop();
  if (!entry) return;
  comp.applyPatches(entry.inversePatches);
}
```

### 防止撤销循环

`applyPatches()` 会自动将其 patch 事件标记为 `ORIGIN_APPLY_PATCHES`。监听者**必须**跳过该 origin，否则会无限循环：

```typescript
import { ORIGIN_APPLY_PATCHES } from "@hyperframes/sdk";

comp.on("patch", ({ patches, inversePatches, origin }) => {
  if (origin === ORIGIN_APPLY_PATCHES) return; // <-- 必需守卫
  history.push({ patches, inversePatches });
});
```

> [!WARNING]
>
> 省略 `ORIGIN_APPLY_PATCHES` 守卫会导致每次 `applyPatches()` 都向宿主栈压入新条目，再触发另一次 `applyPatches()`，如此往复。务必先检查 `origin`。

`ORIGIN_APPLY_PATCHES` 使用命名空间字符串（`"@hyperframes/sdk:applyPatches"`）而非 `Symbol`，以便在 `postMessage`、structured clone 与 JSON 往返中存活——宿主跨 frame 或 worker 转发 patch 时很重要。

### 带自定义 origin 的 applyPatches

若希望下游监听者收到与默认不同的显式标记：

```typescript
comp.applyPatches(entry.inversePatches, { origin: "host:undo" });
```

任何非 `ORIGIN_APPLY_PATCHES` 的 origin 在仍挂载 `history` 时会进入 history 模块。运行宿主历史时请使用 `history: false` 或 `trackedOrigins` 过滤，避免双栈。

---

## 嵌入式 Override 模式集成

在嵌入式（T3）模式下，宿主为每个用户只存稀疏 override delta。将 `history: false` 与 `applyPatches()` 配对，由宿主驱动撤销，SDK 更新 composition 状态：

```typescript
import { openComposition, ORIGIN_APPLY_PATCHES } from "@hyperframes/sdk";

const comp = await openComposition(baseTemplateHtml, {
  overrides: storedUserOverrides,
  history: false,
});

let hostStack: HostEntry[] = [];

comp.on("patch", ({ patches, inversePatches, origin }) => {
  if (origin === ORIGIN_APPLY_PATCHES) return;
  hostStack.push({ patches, inversePatches });
  // 持久化更新后的 override set
  saveOverrides(comp.getOverrides());
});

function undo() {
  const entry = hostStack.pop();
  if (entry) comp.applyPatches(entry.inversePatches);
}
```

完整 T3 集成模式见 [Embedded Override Mode](./embedded-override-mode.md)。

---

- [Composition API](../reference/composition.md) — `undo`、`redo`、`canUndo`、`canRedo`、`on`、`applyPatches`、`dispatch`、`batch` 的完整方法签名。
- [Types](../reference/types.md) — `PatchEvent`、`JsonPatchOp`、`ORIGIN_APPLY_PATCHES`、`ORIGIN_LOCAL` 及相关类型。
- [Utilities](../reference/utilities.md) — `HistoryOptions`、`coalesceMs`、`trackedOrigins` 与 `createHistory` 内部实现。
- [Embedded Override Mode](./embedded-override-mode.md) — 带宿主历史的完整 T3 嵌入式集成。

## 相关主题

- [Utilities & Constants](../reference/utilities.md)
- [Edit a composition with the SDK](../quickstart.md)
- [Embedded Override Mode](./embedded-override-mode.md)

---

**原文：** [Undo, Redo & Patches](https://hyperframes.heygen.com/sdk/guides/undo-redo-and-patches)
**源文件：** `_raw/sdk__guides__undo-redo-and-patches.md`
