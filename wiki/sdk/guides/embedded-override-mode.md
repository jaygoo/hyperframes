# 嵌入式 Override 模式

> 在可复用的基础 composition 之上叠加稀疏 delta，宿主仅存变更内容。

嵌入式 override 模式适用于模板驱动产品：你维护一份基础 composition HTML，每台实例旁只存*增量*（`OverrideSet`）。用户编辑实例时，SDK 将后续变更累加到同一 delta——基础文件不受影响。

画布嵌入方（例如 AI Studio）正是用此模式把 composition 内编辑持久化为稳定、可重新打开的 delta。

## 带 overrides 打开

调用 `openComposition` 时把已存 delta 作为 `overrides` 传入。SDK 将保存的变更应用到基础模板，会话立即呈现用户编辑后的状态：

```typescript
import { openComposition } from "@hyperframes/sdk";

// 已存 delta — 从你的数据库或存储层加载。
const storedOverrides = {
  "hf-title.text": "Acme Corp Launch",
  "hf-logo.attr.src": "/customers/acme/logo.png",
  "hf-subtitle.style.color": "#0EA5E9",
};

const comp = await openComposition(templateHtml, {
  overrides: storedOverrides,
  history: false, // 宿主拥有撤销 — 见下文
});
```

`openComposition` 返回后，`comp.getElements()` 反映 override 后的状态。之后的任何编辑都会自动累加到同一 delta。

## 读取当前 delta

调用 `getOverrides()` 获取当前 delta 以便存储。返回可复制、可序列化的副本：

```typescript
comp.setText("hf-cta", "Get started free");
comp.setStyle("hf-cta", { backgroundColor: "#22C55E" });

const nextOverrides = comp.getOverrides();
// { "hf-title.text": "Acme Corp Launch", ..., "hf-cta.text": "Get started free", ... }

await db.saveOverrides(sessionId, nextOverrides);
```

下次打开会话时再次传入 `nextOverrides` 作为 `overrides`——用户看到完全一致的状态。

用 `addElement()` 插入的元素也会写入 delta，包括其父节点与兄弟位置。之后的文本、样式或属性编辑会回放至恢复后的元素：

```typescript
const id = comp.addElement("hf-stage", 1, "<p>Available today</p>");
comp.setText(id, "Available worldwide");

const reopened = await openComposition(templateHtml, {
  overrides: comp.getOverrides(),
});
reopened.getElement(id)?.text; // "Available worldwide"
```

`getOverrides()` 会保存每个新增或恢复元素在所有子节点中的当前位置，包括周围文本。删除临时兄弟节点不会在重新打开时挪动该元素。

返回的集合存储时**不要**对键排序。SDK 保留最近编辑顺序，使后续子节点编辑在父快照之后应用。

## Override set 键格式

键遵循 `hfId.prop.path` 模式。常见形式：

| Key                     | 含义                                        |
| ----------------------- | ------------------------------------------- |
| `"hf-title.text"`       | 元素 `hf-title` 的内部文本                  |
| `"hf-logo.attr.src"`    | `hf-logo` 上的 `src` 属性                   |
| `"hf-x.style.fontSize"` | `hf-x` 的内联 `fontSize` 样式               |
| `"hf-card"` 配元素快照  | 新增或恢复的元素，含 HTML、父节点与兄弟位置 |
| `"hf-card"` 值为 `null` | 删除标记——元素已被删                        |

`null` 值表示删除标记。SDK 序列化 composition 时会完全省略该元素。宿主可区分「从未触碰」（键不存在）与「用户删除」（键存在、值为 `null`）。

子 composition 元素使用 scoped ID——`"hf-host/hf-leaf.text"`——宿主与叶子以 `/` 分隔。

作者 ID 中的句点仍是 ID 的一部分：编辑 `hf-title.main` 会得到 `"hf-title.main.text"`，重新打开时会还原到同一元素。非 null 的整元素值必须是 `getOverrides()` 返回的快照。打开 delta 时会跳过整元素键下不完整的标量值与快照。

### 字体与图片变量 override

变量 override（来自 `setVariableValue`）位于 `var.{id}` 键下。字体与图片值为对象，不是字符串：

```typescript
import type { FontValue, ImageValue } from "@hyperframes/sdk";

// 字体变量 — name 为 CSS font-family，source 为样式表 URL。
const fontOverride: FontValue = {
  name: "Inter",
  source: "https://fonts.googleapis.com/css2?family=Inter:wght@400;700&display=swap",
};

// 图片变量 — url 为 src；alt 与 fit 可选。
const imageOverride: ImageValue = {
  url: "/customers/acme/hero.jpg",
  alt: "Acme hero image",
  fit: "cover",
};

comp.setVariableValue("brand-font", fontOverride);
comp.setVariableValue("hero-image", imageOverride);

const overrides = comp.getOverrides();
// {
//   "var.brand-font": { name: "Inter", source: "https://…" },
//   "var.hero-image": { url: "/customers/acme/hero.jpg", alt: "…", fit: "cover" },
// }
```

读取 `OverrideSet` 中 `var.*` 键的值时，在当作标量使用前需先收窄类型——类型为 `string | number | boolean | Record<string, unknown> | null`。

## 关闭 SDK 撤销

嵌入式模式下通常由宿主拥有撤销栈。SDK 在嵌入式模式（任何带 `overrides` 打开的会话）下**默认**关闭 history，一般无需额外操作。仅在独立代码路径中想显式表达意图，或调用点可能不一定传入 `overrides` 作为保险时，才传 `history: false`：

```typescript
const comp = await openComposition(templateHtml, {
  overrides: storedOverrides,
  history: false,
});
```

> [!NOTE]
>
> `history: false` 只关闭 SDK 内部撤销栈。持久化（若你提供了 `persist` 适配器）与之独立——省略不影响自动保存。不过在嵌入式模式里宿主通常同时拥有撤销与持久化，因此往往两者都不传。

## 宿主撤销 via `applyPatches()`

宿主弹出撤销条目并需将逆 patch 回放进 SDK 时，使用 `applyPatches()`。SDK 将 patch 应用到 live 文档、更新内部 override set，并发出带 `ORIGIN_APPLY_PATCHES` 标记的 `patch` 事件。

```typescript
import { ORIGIN_APPLY_PATCHES } from "@hyperframes/sdk";

// 宿主撤销栈条目 — inversePatches 来自先前的 'patch' 事件。
function hostUndo(inversePatches: JsonPatchOp[]) {
  comp.applyPatches(inversePatches);
}

// 防止撤销循环 — 在 patch 监听里跳过 ORIGIN_APPLY_PATCHES 事件。
comp.on("patch", ({ patches, inversePatches, origin }) => {
  if (origin === ORIGIN_APPLY_PATCHES) return; // 已来自宿主撤销 — 勿再次压栈
  hostHistory.push({ patches, inversePatches });
});
```

`applyPatches()` 可选接受 `opts.origin` 覆盖标记，但宿主撤销/重做流程的预期默认值为 `ORIGIN_APPLY_PATCHES`。

完整 patch 事件约定与逆 patch 处理见 [Undo, Redo, and Patches](./undo-redo-and-patches.md)。

## 完整示例

```typescript
import { openComposition, ORIGIN_APPLY_PATCHES } from "@hyperframes/sdk";
import type { JsonPatchOp, OverrideSet } from "@hyperframes/sdk";

async function openUserSession(templateHtml: string, storedOverrides: OverrideSet) {
  const hostHistory: Array<{
    patches: readonly JsonPatchOp[];
    inversePatches: readonly JsonPatchOp[];
  }> = [];
  let historyIndex = hostHistory.length;

  const comp = await openComposition(templateHtml, {
    overrides: storedOverrides,
    history: false,
  });

  // 将每次用户编辑记入宿主撤销栈。
  comp.on("patch", ({ patches, inversePatches, origin }) => {
    if (origin === ORIGIN_APPLY_PATCHES) return;
    // 丢弃光标之后的重做条目。
    hostHistory.splice(historyIndex);
    hostHistory.push({ patches, inversePatches });
    historyIndex = hostHistory.length;
  });

  return {
    comp,

    undo() {
      if (historyIndex === 0) return;
      const { inversePatches } = hostHistory[--historyIndex];
      comp.applyPatches([...inversePatches]);
    },

    redo() {
      if (historyIndex >= hostHistory.length) return;
      const { patches } = hostHistory[historyIndex++];
      comp.applyPatches([...patches]);
    },

    async save() {
      // 只存 delta — 不是完整 HTML。
      return comp.getOverrides();
    },
  };
}
```

- [openComposition reference](../reference/open-composition.md) — 含 `overrides`、`history`、`persist` 的完整 `OpenCompositionOptions`。
- [Types reference](../reference/types.md) — `OverrideSet`、`FontValue`、`ImageValue`、`PatchEvent`、`ORIGIN_APPLY_PATCHES`。
- [Undo, Redo, and Patches](./undo-redo-and-patches.md) — Patch 事件格式、逆 patch 约定与防循环。
- [Canvas integration](./canvas-integration.md) — 在编辑器画布内将 SDK 接到 live 预览 iframe。

## 相关主题

- [@hyperframes/sdk](../../packages/sdk.md)
- [Canvas & Preview Integration](./canvas-integration.md)
- [Undo, Redo & Patches](./undo-redo-and-patches.md)

---

**原文：** [Embedded Override Mode](https://hyperframes.heygen.com/sdk/guides/embedded-override-mode)
**源文件：** `_raw/sdk__guides__embedded-override-mode.md`
