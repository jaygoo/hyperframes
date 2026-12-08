# Composition（合成会话）

> `openComposition` 返回的主编辑表面——查询、变更、动画化并序列化合成。

[`openComposition`](./open-composition.md) 返回 `Composition` 对象。SDK 中的每次编辑都经此接口。类型化方法是 `dispatch()` 的便捷包装；无论从哪个入口进入，校验都在 `dispatch()` 中执行。

```typescript
import { openComposition } from "@hyperframes/sdk";
import type { Composition } from "@hyperframes/sdk";

const comp: Composition = await openComposition(html);
```

实操走读见[查询与编辑](../guides/querying-and-editing.md)。

---

## 类型化编辑方法

类型化方法是应用常见编辑的推荐方式。内部均调用 `dispatch()`，因此 patch 事件、历史与持久化行为完全一致。

### `setStyle`

```typescript
setStyle(id: HfId, styles: Record<string, string | null>): void
```

对单个元素应用行内 CSS 样式。属性名使用 camelCase（与 `CSSStyleDeclaration` 一致）。值为 `null` 时移除该属性。

```typescript
comp.setStyle("hf-title", { color: "#FFD60A", fontSize: "96px" });
comp.setStyle("hf-card", { borderRadius: null }); // removes border-radius
```

### `setText`

```typescript
setText(id: HfId, value: string): void
```

替换元素的显示文本。作用于元素直接文本内容，而非所有后代文本。

```typescript
comp.setText("hf-headline", "Product launch — June 2026");
```

### `setAttribute`

```typescript
setAttribute(id: HfId, name: string, value: string | null): void
```

设置或移除 HTML 属性。传 `null` 完全移除该属性。

```typescript
comp.setAttribute("hf-logo", "src", "/assets/logo-v2.png");
comp.setAttribute("hf-video", "autoplay", null); // removes autoplay
```

### `setTiming`

```typescript
setTiming(id: HfId, timing: { start?: number; duration?: number; trackIndex?: number }): void
```

更新元素的 `data-start`、`data-duration` 和/或 `data-track-index`。字段均可选；省略的字段保持不变。

```typescript
comp.setTiming("hf-title", { start: 0.5, duration: 2.5 });
comp.setTiming("hf-cta", { trackIndex: 1 });
```

### `removeElement`

```typescript
removeElement(id: HfId): void
```

从合成中移除元素及其所有后代。逆操作是对被移除子树的 `addElement`，故 `undo()` 可精确恢复。

```typescript
comp.removeElement("hf-old-badge");
```

### `addElement`

```typescript
addElement(parent: HfId | null, index: number, html: string): HfId
```

在 `parent` 的零基兄弟 `index` 处插入 HTML 片段。`parent` 传 `null` 表示插到 document body 根。片段须单根且不得含 `<script>`。返回插入根元素 mint 的 `hf-id`。

```typescript
const newId = comp.addElement("hf-scene", 0, '<div class="clip">New clip</div>');
comp.setText(newId, "Inserted clip");
```

### `setVariableValue`

```typescript
setVariableValue(id: string, value: string | number | boolean | FontValue | ImageValue): void
```

更新合成变量。字体变量需 `FontValue` `{ name, source }`；图片变量需 `ImageValue` `{ url, alt?, fit? }`。标量变量接受 `string | number | boolean`。

```typescript
comp.setVariableValue("brandColor", "#6C5CE7");
comp.setVariableValue("brandFont", {
  name: "Inter",
  source: "https://fonts.googleapis.com/css2?family=Inter",
});
comp.setVariableValue("heroImage", { url: "/assets/hero.jpg", fit: "cover" });
```

> [!NOTE]
>
> `setVariableValue` 只更新变量当前值——拒绝创建未声明变量。请用 `declareVariable` 创建。

### `getVariableValue`

```typescript
getVariableValue(id: string, opts?: { base?: boolean }): string | number | boolean | FontValue | ImageValue | undefined
```

返回已声明变量当前的 `default` 值；id 未声明或无值时返回 `undefined`。

```typescript
const color = comp.getVariableValue("brandColor"); // "#6C5CE7"
```

传 `{ base: true }` 读取**打开时作者所写**的 default——早于 T3 override-set 或任何写入声明的 `setVariableValue`。宿主重放移除 `var.<id>` 覆盖的 undo 时，应恢复该值。会话中途声明的变量，`{ base: true }` 返回其 live default（声明即其 base）。

### `listVariables`

```typescript
listVariables(): CompositionVariable[]
```

返回每个已声明变量的完整 schema——`id`、`type`、`label`、`default` 及类型相关字段（数字的 `min`/`max`/`step`、枚举的 `options`、字体的 `source` 等）。无变量声明时返回 `[]`。

```typescript
for (const v of comp.listVariables()) {
  console.log(v.id, v.type, v.default);
}
```

### `declareVariable` / `updateVariableDeclaration` / `removeVariableDeclaration`

```typescript
declareVariable(declaration: CompositionVariable): void
updateVariableDeclaration(id: string, declaration: CompositionVariable): void
removeVariableDeclaration(id: string): void
```

管理 `data-composition-variables` schema 本身。`declareVariable` 新增类型化声明（合成尚无该属性时会创建）；`updateVariableDeclaration` 整体替换已有声明——id 不可变，改名请 remove + declare；`removeVariableDeclaration` 删除声明（删到最后一条会去掉整个属性）。三者均经 `can()` 校验（`E_DUPLICATE_VARIABLE`、`E_VARIABLE_NOT_FOUND`、`E_INVALID_ARGS`、`E_INVALID_VARIABLE_ID`——id 须匹配 `/^[A-Za-z_][A-Za-z0-9_-]*$/`，因其会成为 CSS 自定义属性名、`data-var-*` 值与 CLI `--variables` 键；以及 `E_FRAGMENT_COMPOSITION`）。声明挂在合成的声明根：完整文档为 `<html>`，模板/片段子合成为合成根（`[data-composition-id]`）。尽管名称如此，`E_FRAGMENT_COMPOSITION` 现在仅在源**完全没有**可承载 schema 的根元素时触发——有合成根的片段可接受声明。（代码为兼容保留；修复方式是「添加 composition 根元素」，不一定是「添加 `<html>`」。）

```typescript
comp.declareVariable({ id: "title", type: "string", label: "Title", default: "Hello" });
comp.updateVariableDeclaration("title", {
  id: "title",
  type: "string",
  label: "Headline",
  default: "Hello",
});
comp.removeVariableDeclaration("title");
```

> [!NOTE]
>
> `removeVariable(id)` 是 `removeVariableDeclaration(id)` 的简写别名。

### `getVariableDeclarations` / `getVariableValues` / `validateVariableValues` / `getVariableUsage`

```typescript
getVariableDeclarations(): CompositionVariable[]
getVariableValues(overrides?: Record<string, unknown>): Record<string, unknown>
validateVariableValues(values: Record<string, unknown>): VariableValidationIssue[]
getVariableUsage(): VariableUsageReport
```

只读变量 API（不 dispatch）。`getVariableDeclarations` 返回类型化 schema（与渲染管线相同的严格过滤）。`getVariableValues` 解析本合成文件的值——声明 default 与给定 overrides 合并。运行时还会遍历组装文档中内联子合成的声明，故需要更广视图时请分别查询每个 SDK 合成。`validateVariableValues` 执行与 `--strict-variables` 相同的检查（`undeclared` / `type-mismatch` / `enum-out-of-range`）。`getVariableUsage` 静态扫描每个内联脚本中的 `getVariables()` 读取并对照 schema：`{ usedIds, unusedDeclarations, undeclaredReads, scanIncomplete }`——脚本动态访问变量时 `scanIncomplete` 为 true，使 `usedIds` 仅为下界。

### `setPreviewVariables`

```typescript
setPreviewVariables(values: Record<string, unknown> | null): boolean
```

将临时变量值应用到预览表面（不持久化——改 default 请用 `setVariableValue`）。传 `null` 恢复声明 default。委托给预览适配器可选的 `setPreviewVariables`；无适配器支持时返回 `false`。

### `getElementTimings`

```typescript
getElementTimings(): Record<HfId, ElementTimingSnapshot>
```

返回每个定时元素的入/出时间与活跃 GSAP 标签映射。SDK 优先用 `data-duration` 推导 `enterAt`/`exitAt`，否则回退 `data-end − data-start`。每次调用都会从脚本重新解析 GSAP 标签。无时间属性的元素不包含在内。

```typescript
const timings = comp.getElementTimings();
for (const [id, t] of Object.entries(timings)) {
  console.log(id, t.enterAt, t.exitAt, t.labels);
}
```

### `setElementTiming`

```typescript
setElementTiming(map: Record<HfId, { start?: number; duration?: number; trackIndex?: number }>): void
```

一次性应用稀疏时间映射。所有条目在单次 `batch()` 内 dispatch，历史仅见一步 undo。未知 ID 的条目静默跳过。

```typescript
comp.setElementTiming({
  "hf-title": { start: 0, duration: 2 },
  "hf-caption": { start: 1.5, duration: 1.5 },
  "hf-cta": { start: 3, duration: 2 },
});
```

### `setHold`

```typescript
setHold(id: HfId, hold: ElasticHold): void
```

设置弹性 hold 窗口——`{ start, end, fill }` 区间，在时间线暂停期间冻结或循环元素。

```typescript
comp.setHold("hf-hero", { start: 2, end: 5, fill: "freeze" });
```

### `addGsapTween`

```typescript
addGsapTween(target: HfId, tween: GsapTweenSpec): string
```

向合成时间线添加针对给定元素的 GSAP tween。返回新分配的 `animationId`。

```typescript
const animId = comp.addGsapTween("hf-title", {
  method: "from",
  position: 0,
  duration: 0.6,
  ease: "power3.out",
  properties: { opacity: 0, y: 40 },
});
```

### `setGsapTween`

```typescript
setGsapTween(animationId: string, properties: Partial<GsapTweenSpec>): void
```

更新已有 tween 的属性。仅修改你提供的字段，其余不变。

```typescript
comp.setGsapTween(animId, { ease: "back.out(1.7)", duration: 0.8 });
```

### `removeGsapTween`

```typescript
removeGsapTween(animationId: string): void
```

按 animation ID 移除 tween。

```typescript
comp.removeGsapTween(animId);
```

### `addWithKeyframes`

```typescript
addWithKeyframes(
  targetSelector: string,
  position: number,
  duration: number,
  keyframes: KeyframeSpec[],
  ease?: string,
): string
```

在指定时间线位置与时长为 `targetSelector` 添加新 keyframed tween。返回新 mint 的 `animationId`。`position` 为秒数（非相对标签字符串）。

```typescript
const animId = comp.addWithKeyframes(
  "#hf-logo",
  0.5,
  1.2,
  [
    { percentage: 0, properties: { opacity: 0, scale: 0.8 } },
    { percentage: 100, properties: { opacity: 1, scale: 1 } },
  ],
  "power2.out",
);
```

### `replaceWithKeyframes`

```typescript
replaceWithKeyframes(
  animationId: string,
  targetSelector: string,
  position: number,
  duration: number,
  keyframes: KeyframeSpec[],
  ease?: string,
): string
```

原子地移除已有 tween 并添加替代 keyframed tween。返回替代的 `animationId`。移除后由位置衍生的 ID 会重新编号，返回值可能与输入 `animationId` 不同——请以返回值为新的规范 ID。

```typescript
const newId = comp.replaceWithKeyframes(oldAnimId, "#hf-card", 1.0, 0.8, [
  { percentage: 0, properties: { x: -100 } },
  { percentage: 100, properties: { x: 0 } },
]);
```

### `undo` / `redo`

```typescript
undo(): void
redo(): void
```

在 undo 历史中后退或前进。历史关闭（选项中 `history: false`）或嵌入模式时为 no-op。

```typescript
comp.setText("hf-title", "Draft");
comp.undo(); // reverts to original text
comp.redo(); // re-applies "Draft"
```

### `canUndo` / `canRedo`

```typescript
canUndo(): boolean
canRedo(): boolean
```

该方向尚有一步时返回 `true`。用于驱动 undo/redo UI 的启用状态。

```typescript
undoButton.disabled = !comp.canUndo();
redoButton.disabled = !comp.canRedo();
```

---

## 查询

### `getElements`

```typescript
getElements(): ElementSnapshot[]
```

返回合成中所有元素的扁平数组，含子合成内嵌套元素。每个 `ElementSnapshot` 含 `id`、`scopedId`、`tag`、`inlineStyles`、`classNames`、`attributes`、`text`、时间字段与 `animationIds`。返回新副本；修改返回对象不影响会话。

```typescript
const elements = comp.getElements();
const images = elements.filter((el) => el.tag === "img");
```

> [!NOTE]
>
> 内联子合成内的元素，dispatch 目标请用 `scopedId`（如 `"hf-host/hf-leaf"`），不要用 `id`。顶层元素满足 `scopedId === id`。

### `getRootElements`

```typescript
getRootElements(): ElementSnapshot[]
```

仅返回顶层元素，各带完整子树——id 不重复（与 `getElements` 将嵌套元素全部摊平到同一数组不同）。需要「每个顶层片段一条」而非整棵树每个元素时使用。

```typescript
const roots = comp.getRootElements();
```

### `getElement`

```typescript
getElement(id: HfId): ElementSnapshot | null
```

按 ID 返回单元素快照。接受裸 ID（顶层）与作用域 ID（子合成）。无匹配时返回 `null`。

```typescript
const el = comp.getElement("hf-title");
if (el) {
  console.log(el.tag, el.inlineStyles);
}
```

### `find`

```typescript
find(query: FindQuery): string[]
```

按结构化查询搜索元素。返回匹配元素的 `scopedId` 字符串数组。`FindQuery` 各字段可选，以 AND 组合。

| 字段          | 类型     | 说明                                         |
| ------------- | -------- | -------------------------------------------- |
| `tag`         | `string` | 精确 HTML 标签名，小写（`"div"`、`"img"`）。 |
| `text`        | `string` | 对元素 `text` 字段的子串匹配。               |
| `name`        | `string` | 与 `data-name` 精确匹配。                    |
| `track`       | `number` | 精确轨道索引（`data-track-index`）。         |
| `composition` | `string` | 按宿主 `hf-id` 限定在特定子合成内的元素。    |

```typescript
const headlineIds = comp.find({ name: "headline" });
const allImages = comp.find({ tag: "img" });
const track1Ids = comp.find({ track: 1 });
```

### `getAllAnimationIds`

```typescript
getAllAnimationIds(): Set<string>
```

返回从合成脚本解析出的所有 GSAP tween id，无论其目标选择器当前是否匹配 live DOM。这与某 `ElementSnapshot` 自身的 `animationIds` 不同——后者只列出选择器解析到该元素的 tween。

```typescript
const allIds = comp.getAllAnimationIds();
```

---

## 选区

### `selection`

```typescript
selection(): SelectionProxy
```

返回在调用时解析 `getSelection()` 并向所有选中元素 dispatch 的 `SelectionProxy`。调用 `selection()` 时捕获 ID 列表——之后选区变化不影响已捕获的 proxy。

```typescript
const sel = comp.selection();
sel.setStyle({ opacity: "0.5" });
sel.removeElement(); // removes all currently selected elements
```

### `element`

```typescript
element(id: HfId): ElementHandle
```

返回单个元素的柯里化 `ElementHandle`。句柄只存 ID 字符串，调用间 DOM 变化也无悬空引用风险。

```typescript
const title = comp.element("hf-title");
title.setText("Hello");
title.setStyle({ fontWeight: "700" });
```

### `getSelection`

```typescript
getSelection(): string[]
```

以 `hf-id` 字符串数组返回当前选区副本。未选中时返回 `[]`。

```typescript
const ids = comp.getSelection();
console.log(`${ids.length} elements selected`);
```

### `setSelection`

```typescript
setSelection(ids: string[]): void
```

替换当前选区。触发 `selectionchange`。传 `[]` 清空。重复 ID 自动去重。

```typescript
comp.setSelection(["hf-title", "hf-subtitle"]);
comp.setSelection([]); // clear
```

---

## 高级 / agent

### `dispatch`

```typescript
dispatch(op: EditOp, opts?: { origin?: unknown }): void
```

应用数据形态的编辑 op。所有类型化方法内部均调用此接口。需要无类型化包装的 op、程序化构造 op 的自动化，或自定义 `origin` 时使用 `dispatch`。

```typescript
comp.dispatch({ type: "setStyle", target: "hf-card", styles: { borderRadius: "24px" } });
comp.dispatch({ type: "reorderElements", entries: [{ target: "hf-bg", zIndex: 0 }] });
comp.dispatch({ type: "setCompositionMetadata", width: 1920, height: 1080, duration: 30 });
```

完整 op 目录见[编辑操作](./edit-operations.md)。

也可向 `target` 传入数组，用单次 `dispatch` 作用于多个元素：

```typescript
comp.dispatch({ type: "setText", target: ["hf-title", "hf-subtitle"], value: "Coming soon" });
```

### `batch`

```typescript
batch(fn: () => void, opts?: { origin?: unknown }): void
```

将多次 dispatch 合并为一条 undo 与一个 `patch` 事件。若回调抛出，batch 内已执行的 DOM 变更会原子回滚，模型恢复到调用 `batch()` 之前。

```typescript
comp.batch(() => {
  comp.setText("hf-title", "Version 2");
  comp.setStyle("hf-title", { color: "#22C55E" });
  comp.setTiming("hf-title", { start: 1, duration: 3 });
});
```

### `can`

```typescript
can(op: EditOp): CanResult
```

干跑校验。`dispatch(op)` 会成功时返回 `{ ok: true }`，会失败或为 no-op 时返回 `{ ok: false, code, message, hint? }`。

在渲染依赖 GSAP 时间线的控件，或展示可选编辑 UI 之前，用作特性检测门。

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

稳定错误码：`E_TARGET_NOT_FOUND`、`E_NO_ROOT`、`E_NO_GSAP_TIMELINE`、`E_NO_GSAP_SCRIPT`。

完整 op 目录见[编辑操作](./edit-operations.md)。

---

## 事件

所有 `on()` 重载均返回取消订阅函数。调用即可移除监听。

```typescript
on(event: "change",         handler: () => void): () => void
on(event: "selectionchange", handler: (ids: string[]) => void): () => void
on(event: "patch",           handler: (event: PatchEvent) => void): () => void
on(event: "persist:error",   handler: (event: PersistErrorEvent) => void): () => void
```

### `change`

每次提交变更后触发（类型化方法、`dispatch` 或 `batch`）。用于刷新画布或其他派生视图。

```typescript
const off = comp.on("change", () => {
  canvas.render(comp.getElements());
});

off(); // unsubscribe
```

### `selectionchange`

选区变化时触发，参数为新的 ID 数组。

```typescript
comp.on("selectionchange", (ids) => {
  propertiesPanel.show(ids);
});
```

### `patch`

每次提交变更后触发 `PatchEvent`，含 RFC 6902 正向/逆向 patch、`origin` 与语义 `opTypes`。用于镜像到宿主历史栈、协作层或审计日志。

```typescript
import { ORIGIN_APPLY_PATCHES } from "@hyperframes/sdk";

comp.on("patch", ({ patches, inversePatches, origin, opTypes }) => {
  if (origin !== ORIGIN_APPLY_PATCHES) {
    hostHistory.push({ patches, inversePatches });
  }
});
```

> [!WARNING]
>
> `patch` 监听器中务必过滤 `ORIGIN_APPLY_PATCHES`。未跳过该 origin 时，宿主经 `applyPatches()` 回放逆向 patch 会导致无限循环。

### `persist:error`

持久化适配器写入失败时触发。会话继续；编辑积压在内存，下次变更时队列重试。

```typescript
comp.on("persist:error", ({ error }) => {
  toast.error(`Autosave failed: ${error.message}`);
});
```

undo/redo 与 patch 模式见 [Undo、redo 与 patch](../guides/undo-redo-and-patches.md)。

---

## 序列化

### `serialize`

```typescript
serialize(): string
```

将当前合成序列化为 HTML 字符串，反映自 `openComposition` 以来的所有变更。基础 HTML 永不原地修改；始终返回 live 文档的新序列化结果。

```typescript
const updatedHtml = comp.serialize();
await fs.writeFile("output.html", updatedHtml);
```

---

## 嵌入扩展

这些方法仅在嵌入/覆盖模式有意义。见[嵌入覆盖模式指南](../guides/embedded-override-mode.md)。

### `getOverrides`

```typescript
getOverrides(): OverrideSet
```

返回当前覆盖集副本——叠在基础模板上的稀疏增量。基础模板共享时存此增量而非完整 HTML。

```typescript
const delta = comp.getOverrides();
await db.saveUserOverrides(userId, delta);
```

### `applyPatches`

```typescript
applyPatches(patches: readonly JsonPatchOp[], opts?: { origin?: unknown }): void
```

将 RFC 6902 patch 直接应用到 live 文档。默认 origin 为 `ORIGIN_APPLY_PATCHES`，防止 `patch` 监听器在 undo 循环中回传。宿主拥有 undo 栈并需从自身历史回放逆向 patch 时使用。

```typescript
// Host undo: replay inverse patches from the host stack
const { inversePatches } = hostHistory.pop();
comp.applyPatches(inversePatches);
```

---

## 生命周期

### `flush`

```typescript
flush(): Promise<void>
```

排空持久化队列。待处理写入提交到适配器后 resolve。未提供 persist 适配器时为 no-op。进程退出或离开页面前调用，避免丢失排队写入。

```typescript
comp.setText("hf-title", "Final title");
await comp.flush();
comp.dispose();
```

### `dispose`

```typescript
dispose(): void
```

拆除会话：取消预览适配器监听、停止持久化队列与历史模块、清空事件处理器。`dispose()` 后 `Composition` 对象失效；继续调用为 no-op 或报错。

```typescript
comp.dispose();
```

> [!NOTE]
>
> 会话结束时务必调用 `dispose()`。省略会导致预览适配器监听泄漏。

---

## 相关

> [card] [openComposition](./open-composition.md)
>
> 会话工厂——所有选项与模式。

> [card] [编辑操作](./edit-operations.md)
>
> `dispatch()` 与 `can()` 的完整 op 目录。

> [card] [Types 参考](./types.md)
>
> 所有导出的 TypeScript 类型——ElementSnapshot、PatchEvent、GsapTweenSpec 等。

> [card] [查询与编辑](../guides/querying-and-editing.md)
>
> `find`、`getElements` 与类型化编辑的实操指南。

> [card] [Undo、redo 与 patch](../guides/undo-redo-and-patches.md)
>
> 历史、patch 事件与 ORIGIN_APPLY_PATCHES 防护。

> [card] [嵌入覆盖模式](../guides/embedded-override-mode.md)
>
> 宿主拥有历史的模板驱动产品。

## 相关主题

- [合成（Compositions）](../../concepts/compositions.md)
- [openComposition](./open-composition.md)
- [用 SDK 编辑合成](../quickstart.md)

---

**原文：** [Composition](https://hyperframes.heygen.com/sdk/reference/composition)  
**源文件：** `_raw/sdk__reference__composition.md`
