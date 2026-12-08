# @hyperframes/sdk

> 面向 agent 与自定义编辑器的无头、框架无关 composition 编辑引擎。

SDK 包为 HyperFrames composition 提供可编程编辑层。它打开 composition HTML，暴露查询与变更 API，发出 JSON patch，支持撤销/重做，并可通过可插拔适配器持久化变更，而无需 React、Studio 或浏览器 UI。

```bash
npm install @hyperframes/sdk
```

## 何时使用

**在以下场景使用 `@hyperframes/sdk`：**

- 在自有应用中构建自定义 composition 编辑器
- 让 agent 在不驱动浏览器 UI 的情况下检查并编辑 composition HTML
- 用代码批量修改文本、样式、时序、资源、变量或动画
- 为主机应用历史跟踪撤销/重做与 patch 事件
- 通过内存、文件系统或自定义存储适配器持久化编辑后的 HTML
- 在可复用基础 composition 模板上叠加稀疏覆盖

**若你需要的是：**

- 将 composition 渲染为 MP4 或 WebM — 使用 [CLI](./cli.md) 或 [producer](./producer.md)
- 开箱即用的可视化预览与编辑 — 使用 [CLI](./cli.md)（`npx hyperframes preview`）或 [studio](../studio/index.md)
- 解析 composition HTML — 使用 [parsers](./parsers.md)
- Lint composition HTML 或项目 — 使用 [lint](./lint.md)
- 编译或生成底层 composition HTML — 使用 [core](./core.md)
- 从无头浏览器捕获帧 — 使用 [engine](./engine.md)

> **提示**
>
> SDK 是适合产品集成与需要结构化编辑的 agent 的层。CLI 与 Studio 是围绕同一 composition 格式的面向用户的工具；SDK 是你嵌入在自有 UI 或自动化背后的编辑引擎。

> **说明**
>
> 本页为包概览。从 [SDK 快速入门](../sdk/quickstart.md) 开始，再查阅聚焦指南与参考页以获取精确方法、操作、类型与适配器。

## 包导出

| Import                               | 说明                                                 |
| ------------------------------------ | ---------------------------------------------------- |
| `@hyperframes/sdk`                   | 主编辑 API、类型、内存/无头适配器、iframe 预览适配器 |
| `@hyperframes/sdk/adapters/memory`   | 内存持久化适配器，用于测试、演示与临时会话           |
| `@hyperframes/sdk/adapters/fs`       | 带版本历史的 Node.js 文件系统持久化适配器            |
| `@hyperframes/sdk/adapters/headless` | 无操作预览适配器，用于 agent、CI 与服务端编辑        |

## 快速入门

打开 HTML，编辑显式元素 ID，然后序列化更新后的 composition：

```typescript
import { openComposition } from "@hyperframes/sdk";

const comp = await openComposition(html);

const [headlineId] = comp.find({ text: "Old headline" });
if (headlineId) {
  comp.setText(headlineId, "New headline");
  comp.setStyle(headlineId, {
    color: "#FFD60A",
    fontSize: "96px",
  });
}

const updatedHtml = comp.serialize();
comp.dispose();
```

## 核心概念

### 显式元素 ID

所有编辑针对稳定的 HyperFrames 元素 ID。这使 SDK 对无头 agent 与后端作业安全，因为变更不依赖鼠标状态或当前 UI 选择。

```typescript
const allElements = comp.getElements();
const imageIds = allElements
  .filter((element) => element.tag === "img")
  .map((element) => element.id);

for (const id of imageIds) {
  comp.setAttribute(id, "loading", "eager");
}
```

### 类型化方法

常见编辑操作提供类型化便捷方法：

```typescript
comp.setText("hf-title", "Launch day");
comp.setStyle("hf-title", { color: "#ffffff", transform: "translateY(24px)" });
comp.setAttribute("hf-logo", "src", "/assets/logo.png");
comp.setTiming("hf-title", { start: 0.5, duration: 2.5 });
comp.setVariableValue("brandColor", "#6C5CE7");
comp.removeElement("hf-old-caption");
```

若干变更应成为一次撤销条目、一次持久化写入与一次变更通知时，使用 `batch()`：

```typescript
comp.batch(() => {
  comp.setText("hf-title", "Version 2");
  comp.setStyle("hf-title", { color: "#22C55E" });
  comp.setTiming("hf-title", { start: 1, duration: 3 });
});
```

### 高级 dispatch API

Agent 与自动化可通过 `dispatch()` 发出数据形状的操作：

```typescript
comp.dispatch({
  type: "setStyle",
  target: "hf-card",
  styles: { borderRadius: "24px" },
});
```

展示 UI 控件或应用可选操作前，调用 `can()`：

```typescript
const result = comp.can({
  type: "setGsapTween",
  animationId: "anim-1",
  properties: { ease: "power3.out" },
});

if (result.ok) {
  comp.setGsapTween("anim-1", { ease: "power3.out" });
}
```

## 持久化

传入持久化适配器以自动保存编辑。SDK 自带内存与文件系统适配器，主机应用可为 S3、HTTP、IndexedDB 或应用专属存储实现同一 `PersistAdapter` 接口。

```typescript
import { openComposition } from "@hyperframes/sdk";
import { createFsAdapter } from "@hyperframes/sdk/adapters/fs";

const comp = await openComposition(html, {
  persist: createFsAdapter({ root: "./project" }),
  persistPath: "index.html",
});

comp.setText("hf-title", "Saved title");
await comp.flush();
```

持久化失败以事件发出，而非崩溃会话：

```typescript
comp.on("persist:error", ({ error }) => {
  console.error("Autosave failed:", error.message);
});
```

## 撤销、重做与 Patch 事件

独立会话默认包含撤销/重做：

```typescript
comp.setText("hf-title", "Draft");
comp.undo();
comp.redo();
```

Patch 事件让主机应用将 SDK 编辑镜像到自有状态、协作层或审计日志：

```typescript
const unsubscribe = comp.on("patch", ({ patches, inversePatches, origin }) => {
  saveToHostHistory({ patches, inversePatches, origin });
});

unsubscribe();
```

## 嵌入式覆盖模式

对模板驱动产品，用 `overrides` 对象打开 composition。SDK 在基础 HTML 上应用稀疏覆盖集，将额外编辑累积到该覆盖集，并让主机仅存储增量。

```typescript
const comp = await openComposition(templateHtml, {
  overrides: {
    "hf-title.text": "Customer-specific title",
    "hf-logo.attr.src": "/customers/acme/logo.png",
  },
  history: false,
});

comp.setStyle("hf-title", { color: "#0EA5E9" });

const nextOverrides = comp.getOverrides();
```

主机拥有撤销/重做且需将逆 patch 重放到 SDK 而不形成循环时，使用 `applyPatches()`。

## 预览适配器

SDK 可完全无头运行，也可连接预览表面：

```typescript
import { openComposition, createHeadlessAdapter } from "@hyperframes/sdk";

const comp = await openComposition(html, {
  preview: createHeadlessAdapter(),
});
```

浏览器集成时，`createIframePreviewAdapter()` 将 SDK 桥接到同源 composition iframe，使命中测试、选择与草稿预览更新可留在模型变更路径之外。

## 相关主题

- [@hyperframes/core](./core.md) — 底层类型、HTML 工具、运行时辅助与 linter API。
- [@hyperframes/studio](./studio.md) — 可嵌入 SDK 驱动编辑流程的开箱即用可视化编辑器 UI。
- [@hyperframes/producer](./producer.md) — 将编辑后的 HTML 转为视频的编程渲染管线。
- [CLI](./cli.md) — 命令行创建、预览、lint 与渲染工作流。
- [适配器](../sdk/reference/adapters.md)
- [HyperFrames 如何融入应用](../developers/overview.md)
- [用 SDK 编辑 composition](../sdk/quickstart.md)

---

**原文：** [@hyperframes/sdk](https://hyperframes.heygen.com/packages/sdk)
**源文件：** `_raw/packages__sdk.md`
