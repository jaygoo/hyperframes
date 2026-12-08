# @hyperframes/core

> Composition 类型、生成、编译与浏览器运行时。

`@hyperframes/core` 包含 HyperFrames 共用的 composition 模型与浏览器运行时。

大多数人应使用 [CLI](../developers/cli.md)、[Studio](../studio/index.md) 或 [SDK](../sdk/quickstart.md)。在生成 composition HTML、编译项目、围绕共享类型构建工具，或嵌入运行时的情况下，再直接安装 Core。

```bash
npm install @hyperframes/core
```

## 主要入口

| 需求                   | Import                                   |
| ---------------------- | ---------------------------------------- |
| 类型、生成器与通用工具 | `@hyperframes/core`                      |
| 时序编译与项目打包     | `@hyperframes/core/compiler`             |
| 变量声明与校验         | `@hyperframes/core/variables`            |
| Composition 合约辅助   | `@hyperframes/core/composition-contract` |
| 预构建浏览器运行时     | `@hyperframes/core/runtime`              |

独立的 [Parsers](./parsers.md) 与 [Linter](./lint.md) 包面向新集成承担对应职责。Core 仍对部分旧 import 保留兼容重导出。

## 类型

```ts
import type {
  CanvasResolution,
  CompositionSpec,
  CompositionVariable,
  TimelineCompositionElement,
  TimelineElement,
  TimelineMediaElement,
  TimelineTextElement,
} from "@hyperframes/core";
```

Composition 变量支持 `string`、`number`、`color`、`boolean`、`enum`、`font` 与 `image` 值。

## 解析或生成 HTML

Core 重导出常用解析辅助：

```ts
import { extractCompositionMetadata, parseHtml } from "@hyperframes/core";

const parsed = parseHtml(html);
const metadata = extractCompositionMetadata(html);

console.log(metadata.compositionId, metadata.compositionDuration, metadata.variables);
```

由 `TimelineElement` 数据生成完整 composition：

```ts
import { generateHyperframesHtml } from "@hyperframes/core";

const html = generateHyperframesHtml(elements, 6, {
  compositionId: "product-intro",
  resolution: "landscape",
  animations,
  styles,
});
```

第二个参数为请求的时长（秒）。输出需可复现时请传入稳定的 `compositionId`。

Composition 生成器要求代码类输入来自可信作者。`styles` 与 `generateHyperframesStyles` 保留作者 CSS，可能加载外部资源。`animations` 可含以 JavaScript 输出的 `__raw:` 值；`includeScripts: true` 会包含可执行时间轴代码。`serializeGsapAnimations` 同样接受原始 `preamble`、`postamble` 与带代码的 `timelineVar`。切勿用不可信数据填充这些输入。属性编码与闭合标签 containment 不是沙箱；请在适当隔离的执行环境中渲染不可信 composition，且不要在特权源上提供它们。

文本内容保留受支持的内联格式 sanitizer 约定。clip 解析器有意将内部格式压平为文本，因此 parse/generate 不是编辑源 HTML 的无损替代。

## 读取与校验变量

在 composition 脚本内，`getVariables()` 读取声明的默认值以及当前预览或渲染提供的值：

```ts
import { getVariables } from "@hyperframes/core";

const { title } = getVariables<{ title: string }>();
```

在 Node 工具中，根据从 composition 解析出的声明校验 values 对象：

```ts
import { formatVariableValidationIssue, validateVariables } from "@hyperframes/core";

const issues = validateVariables({ title: "Launch day" }, metadata.variables);

for (const issue of issues) {
  console.warn(formatVariableValidationIssue(issue));
}
```

## 编译项目

当集成需要已解析的媒体时序或单一打包文档时，使用 compiler 入口。

```ts
import { bundleToSingleHtml, compileHtml } from "@hyperframes/core/compiler";

const compiled = await compileHtml(rawHtml, "./project", async (mediaPath) =>
  probeDuration(mediaPath),
);

const bundled = await bundleToSingleHtml("./project", {
  entryFile: "index.html",
});
```

打包会保留 `<img>` 与 `<source>` 上图片 `srcset` URL 内的 data URL 与逗号。符合条件的本地候选默认内联；`inlineAssets: false` 时它们仍为相对于项目根的路径，入口文件在子目录时亦然。宽度与密度描述符会保留。

已挂载场景的 `srcset` 候选在文件存在于场景自身目录时从该目录解析，项目根路径为回退。

本地样式表 `@import` 规则保留每次出现的 media 条件与级联位置，即使多次 import 同一文件。循环 import 在已处于展开中的样式表处停止。重复 import 会向 bundle 添加样式表副本，可能增大体积。

内联的本地资源会去掉缓存破坏查询并保留片段。例如 `image.png?v=2#sprite` 变为以 `#sprite` 结尾的 data URL。`inlineAssets: false` 时，查询与片段都保留在文件 URL 上。

编译器还暴露较低层时序辅助，如 `compileTimingAttrs()`、`injectDurations()`、`extractResolvedMedia()`。

## 检查静态合约

```ts
import { validateHyperframeHtmlContract } from "@hyperframes/core/compiler";

const result = await validateHyperframeHtmlContract(html);

if (!result.isValid) {
  console.error(result.missingKeys);
}
```

完整 composition lint 结果请使用 [`@hyperframes/lint`](./lint.md) 或运行 `npx hyperframes lint`。

## 构建帧适配器

帧适配器使动画运行时可按帧 seek。Core 包含 GSAP 适配器：

```ts
import { createGSAPFrameAdapter } from "@hyperframes/core";

const adapter = createGSAPFrameAdapter({
  id: "product-intro",
  fps: 30,
  timeline,
});

await adapter.init?.({
  compositionId: "product-intro",
  fps: 30,
  width: 1920,
  height: 1080,
});

await adapter.seekFrame(42);
```

## 相关主题

- [Composition schema](../reference/html-schema.md) — Core 读写的 HTML 合约。
- [@hyperframes/parsers](./parsers.md) — 直接操作 HTML 与 GSAP 解析。
- [@hyperframes/lint](./lint.md) — 在自有工具中校验 composition HTML。
- [@hyperframes/producer](./producer.md) — 在 Node.js 中将项目转为成片视频。
- [@hyperframes/sdk](./sdk.md)

---

**原文：** [@hyperframes/core](https://hyperframes.heygen.com/packages/core)
**源文件：** `_raw/packages__core.md`
