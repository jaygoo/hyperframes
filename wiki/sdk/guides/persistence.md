# 持久化

> 通过可插拔适配器自动保存 composition 编辑——文件系统、内存或你自己的存储后端。

向 `openComposition` 传入 `persist` 适配器后，SDK 会订阅每一次 `change` 事件并自动调度异步写入。你无需在每次编辑后手动保存——适配器会处理。

```typescript
import { openComposition } from "@hyperframes/sdk";
import { createFsAdapter } from "@hyperframes/sdk/adapters/fs";

const adapter = createFsAdapter({ root: "./project" });

const comp = await openComposition(html, {
  persist: adapter,
  persistPath: "composition.html", // 默认；可省略
});

comp.setText("hf-title", "Draft title");
// 下一 tick 自动保存——无需显式 save。
```

## 选项

**persist** `PersistAdapter`

存储适配器。SDK 在每次变更后调用 `adapter.write(persistPath, html)`。省略则不做持久化（无头 / agent 场景）。

**persistPath** `string`

每次写入时传给适配器的路径键。默认：`"composition.html"`。会话生命周期内不可变——不支持会话中途改路径。

## 排空待写入

持久化队列会合并快速编辑，应用关闭时最后一次写入可能仍在排队。退出前调用 `flush()` 排空待写入：

```typescript
// 进程退出前确保最新状态已落盘。
await comp.flush();
comp.dispose();
```

`flush()` 在内飞写入完成后 resolve。若无待处理项则立即 resolve。未提供 `persist` 适配器时为 no-op。

## 处理写入失败

写入错误以事件形式发出，而非抛出异常——自动保存失败不应拖垮交互会话。用 `comp.on('persist:error', …)` 订阅：

```typescript
comp.on("persist:error", ({ error }) => {
  console.error("Autosave failed:", error.message, error.cause);
  showToast("Could not save — retrying next change.");
});
```

事件携带 `{ error: { message: string; hint?: string; cause?: unknown } }`。SDK 会在下一次 `change` 时重试，短暂错误可自动恢复。

## 内置适配器

### `createMemoryAdapter()` — 测试与演示

进程内存储——无文件 I/O，无需 Node.js。用于单元测试、演示或需要版本历史但无法访问磁盘的浏览器会话。

```typescript
import { createMemoryAdapter } from "@hyperframes/sdk";

const adapter = createMemoryAdapter();

const comp = await openComposition(html, {
  persist: adapter,
});

comp.setText("hf-title", "v1");
await comp.flush();
comp.setText("hf-title", "v2");
await comp.flush();

const versions = await adapter.listVersions("composition.html");
// versions[0] 为最新 — key "v2"，versions[1] 为 "v1"

const v1Html = await adapter.loadFrom("composition.html", versions[1].key);
```

`createMemoryAdapter()` 还提供 `injectFault(message)`——测试辅助，使下一次写入触发 `persist:error` 而非提交，便于在无真实 I/O 失败时演练错误路径。

### `createFsAdapter(opts)` — Node.js 本地开发

写入文件系统，并在 `.hf-versions/` 下保留滚动版本历史。仅 Node.js——勿用于浏览器构建。

> [!NOTE]
>
> `createFsAdapter` 从 `@hyperframes/sdk/adapters/fs` **子路径**导入，而非像 `createMemoryAdapter` 那样从主 barrel 导入。fs 适配器依赖 Node 的 `fs` 模块，单独子路径便于浏览器 bundle 摇树去掉——从根导入会把 `node:fs` 拖进浏览器构建。

```typescript
import { createFsAdapter } from "@hyperframes/sdk/adapters/fs";

const adapter = createFsAdapter({
  root: "./project", // 必填 — composition 文件目录
  maxVersions: 20, // 可选 — 每个文件保留版本数（默认 20）
});
```

**root** `string`

根目录。适配器写入 `{root}/{persistPath}`，版本文件放在 `{root}/.hf-versions/{persistPath}/`。

**maxVersions** `number`

每个文件保留的最大版本快照数。最旧的会自动 prune。默认：`20`。

**列出与恢复版本：**

```typescript
const versions = await adapter.listVersions("composition.html");
// [ { key: "1751234567890-0003", timestamp: 1751234567890 }, ... ]
// 条目按时间从新到旧。

const olderHtml = await adapter.loadFrom("composition.html", versions[2].key);
if (olderHtml) {
  // 重新打开旧快照。
  const restored = await openComposition(olderHtml, { persist: adapter });
}
```

版本键为 `{timestamp}-{counter}` 字符串。`listVersions` 从新到旧返回；`timestamp` 为写入时的 Unix 毫秒时间。

## 实现自定义适配器

任何满足 `PersistAdapter` 接口的对象都可直接替换。接口为：

```typescript
export interface PersistAdapter {
  read(path: string): Promise<string | undefined>;
  write(path: string, content: string): Promise<void>;
  flush(): Promise<void>;
  listVersions(path: string): Promise<PersistVersionEntry[]>;
  loadFrom(path: string, versionKey: string): Promise<string | undefined>;
  on(event: "persist:error", handler: (event: PersistErrorEvent) => void): () => void;
}
```

**约定：**

- `read()` 对从未写入的路径返回 `undefined`。
- `write()` 幂等——同一路径第二次写入会覆盖。
- `flush()` 在排队写入提交后 resolve。若写入同步，返回 `Promise.resolve()`。
- `listVersions()` 从新到旧返回条目。未存 `content` 的条目也合法——由消费者惰性调用 `loadFrom`。
- `loadFrom()` 在找不到版本键时返回 `undefined`。
- `on('persist:error', handler)` 注册错误监听。错误**不得**以抛异常形式传播——应通过事件上报。返回取消订阅函数。

**最小示例 — HTTP / S3 风格适配器：**

```typescript
import type { PersistAdapter, PersistVersionEntry, PersistErrorEvent } from "@hyperframes/sdk";

export function createHttpAdapter(baseUrl: string): PersistAdapter {
  const errorHandlers: Array<(e: PersistErrorEvent) => void> = [];

  return {
    async read(path) {
      const res = await fetch(`${baseUrl}/${path}`);
      if (res.status === 404) return undefined;
      return res.text();
    },

    async write(path, content) {
      try {
        await fetch(`${baseUrl}/${path}`, {
          method: "PUT",
          body: content,
          headers: { "Content-Type": "text/html" },
        });
      } catch (err) {
        const message = err instanceof Error ? err.message : String(err);
        errorHandlers.forEach((h) => h({ error: { message, cause: err } }));
      }
    },

    async flush() {
      // 无排队 — 写入立即完成。
    },

    async listVersions(path): Promise<PersistVersionEntry[]> {
      const res = await fetch(`${baseUrl}/${path}/versions`);
      if (!res.ok) return [];
      return res.json() as Promise<PersistVersionEntry[]>;
    },

    async loadFrom(path, versionKey) {
      const res = await fetch(`${baseUrl}/${path}/versions/${versionKey}`);
      if (!res.ok) return undefined;
      return res.text();
    },

    on(event, handler) {
      if (event !== "persist:error") return () => {};
      errorHandlers.push(handler);
      return () => {
        const i = errorHandlers.indexOf(handler);
        if (i !== -1) errorHandlers.splice(i, 1);
      };
    },
  };
}
```

> [!NOTE]
>
> `write()` 绝不可抛错——应捕获错误并通过 `on('persist:error', …)` 发出。SDK 假定写入是 fire-and-forget；抛错会破坏内部持久化队列。

- [Adapter reference](../reference/adapters.md) — 完整的 `PersistAdapter`、`PersistVersionEntry` 与 `PreviewAdapter` 类型定义。
- [openComposition reference](../reference/open-composition.md) — 含 `persist`、`persistPath`、`preview`、`overrides` 在内的全部 `OpenCompositionOptions` 字段。

## 相关主题

- [@hyperframes/sdk](../../packages/sdk.md)
- [Edit a composition with the SDK](../quickstart.md)
- [Embedded Override Mode](./embedded-override-mode.md)

---

**原文：** [Persistence](https://hyperframes.heygen.com/sdk/guides/persistence)
**源文件：** `_raw/sdk__guides__persistence.md`
