# @hyperframes/parsers

> GSAP + HTML 解析/写入套件 — 独立、零 `@hyperframes/*` 依赖。

parsers 包拥有 GSAP 动画解析/写入、HTML composition 解析、hf-id 打标与 spring-ease 生成。它没有 `@hyperframes/*` 运行时依赖，因此可在不拉取框架其余部分的情况下使用。

```bash
npm install @hyperframes/parsers
```

## 何时使用

> **提示**
>
> **多数用户无需直接安装 `@hyperframes/parsers`。** [`@hyperframes/core`](./core.md) 会重导出其所需的解析 API，[CLI](./cli.md) / [studio](../studio/index.md) 亦通过传递依赖使用它。仅当你想要解析层而**不**需要 core 的其余部分时再直接使用。

**在以下场景使用 `@hyperframes/parsers`：**

- 将 HTML composition 解析为结构化 TypeScript 对象
- 解析、编辑并重新序列化 GSAP 时间轴脚本（AST 往返）
- 为文档打上确定性 `hf-id` 属性
- 构建触碰解析层但不需要 core 运行时、编译器或生成器的工具

## 包导出

| Import                                          | 说明                                                                   |
| ----------------------------------------------- | ---------------------------------------------------------------------- |
| `@hyperframes/parsers`                          | HTML 解析、GSAP 序列化/校验辅助、hf-ids、共享类型                      |
| `@hyperframes/parsers/gsap-parser`              | GSAP 解析导出、`parseGsapScript`、`SUPPORTED_PROPS`、`SUPPORTED_EASES` |
| `@hyperframes/parsers/gsap-parser-acorn`        | 基于 Acorn 的 GSAP 解析器（浏览器安全，只读路径）                      |
| `@hyperframes/parsers/gsap-writer-acorn`        | 基于 Acorn 的 GSAP 写入器（变更辅助）                                  |
| `@hyperframes/parsers/gsap-parser-recast`       | 基于 Recast 的 GSAP 解析/写入（旧实现）                                |
| `@hyperframes/parsers/gsap-constants`           | `SUPPORTED_PROPS`、`SUPPORTED_EASES`、属性分组                         |
| `@hyperframes/parsers/spring-ease`              | Spring-ease 曲线生成                                                   |
| `@hyperframes/parsers/hf-ids`                   | 确定性元素 id 打标                                                     |
| `@hyperframes/parsers/slideshow`                | 幻灯片 manifest 解析（`parseSlideshowManifest`、`resolveSlideshow`）   |
| `@hyperframes/parsers/composition`              | 纯浏览器安全的 composition 原语（数据类型、字体别名、URL 辅助）        |
| `@hyperframes/parsers/asset-paths`              | 仅 Node 的资源路径重写辅助（`rewriteAssetPath` 等）                    |
| `@hyperframes/parsers/sub-composition-validity` | 子 composition 校验工具                                                |

> **说明**
>
> 包提供聚焦的子路径入口。不需要 GSAP AST machinery 时可导入 `@hyperframes/parsers/hf-ids`。

## HTML 解析

在 HTML 与结构化数据间往返：

```typescript
import {
  parseHtml,
  extractCompositionMetadata,
  validateCompositionHtml,
} from "@hyperframes/parsers";
import type { ParsedHtml, CompositionMetadata } from "@hyperframes/parsers";

// 将 HTML 解析为结构化数据
const parsed: ParsedHtml = parseHtml(htmlString);
// parsed.elements, parsed.gsapScript, parsed.styles, parsed.resolution, parsed.keyframes

// 提取 composition 元数据（id、时长、尺寸、变量）
const meta: CompositionMetadata = extractCompositionMetadata(htmlString);

// 校验 HTML 结构
const result = validateCompositionHtml(htmlString);
// result.valid, result.errors
```

### 修改 HTML

```typescript
import { updateElementInHtml, addElementToHtml, removeElementFromHtml } from "@hyperframes/parsers";

const updated = updateElementInHtml(html, "el-1", { start: 5 });
const added = addElementToHtml(html, newElement);
const cleaned = removeElementFromHtml(html, "el-1");
```

## GSAP 脚本解析

Acorn 解析/写入是主路径（浏览器安全）。解析时间轴脚本、变更并序列化回文本，且不丢失周围代码：

```typescript
import { parseGsapScriptAcorn, extractGsapLabels } from "@hyperframes/parsers/gsap-parser-acorn";
import {
  updateAnimationInScript,
  addAnimationToScript,
  removeAnimationFromScript,
  updateKeyframeInScript,
  addKeyframeToScript,
  shiftPositionsInScript,
  scalePositionsInScript,
} from "@hyperframes/parsers/gsap-writer-acorn";
import type { GsapAnimation, GsapMethod, ParsedGsap } from "@hyperframes/parsers";

const parsed: ParsedGsap = parseGsapScriptAcorn(scriptContent);
// parsed.animations, parsed.timelineVar, parsed.preamble, parsed.postamble

// 变更辅助在脚本文本上操作并保留无关代码
const next = updateAnimationInScript(scriptContent, animationId, { duration: 2 });
```

简单数组 keyframe 会在整个 tween 上分布各属性的值，即使数组长度不同。例如 `keyframes: { x: [0, 100, 200], opacity: [0, 1] }` 在 50% 处为 `x: 100`，在 100% 处为 `opacity: 1`。将辅助展开为可编辑 tween 会保留这些位置。

高级序列化 / 校验 / keyframe 转换辅助在主入口：

```typescript
import {
  serializeGsapAnimations,
  getAnimationsForElementId,
  validateCompositionGsap,
  keyframesToGsapAnimations,
  gsapAnimationsToKeyframes,
} from "@hyperframes/parsers";
```

### GSAP 常量

```typescript
import {
  SUPPORTED_PROPS, // 可动画属性
  SUPPORTED_EASES, // 可用缓动函数
  PROPERTY_GROUPS,
} from "@hyperframes/parsers/gsap-constants";
import type { PropertyGroupName } from "@hyperframes/parsers/gsap-constants";
```

## hf-ids

用于稳定 diff 与编辑的确定性元素身份：

```typescript
import { ensureHfIds, mintHfId } from "@hyperframes/parsers/hf-ids";

// 为文档中每个可编辑元素打上 hf-id 属性
const withIds = ensureHfIds(htmlString);
```

## Spring Ease

```typescript
import { generateSpringEaseData, SPRING_PRESETS } from "@hyperframes/parsers/spring-ease";
```

## 相关主题

- [@hyperframes/core](./core.md) — 类型、生成器、运行时与编译器 — 重导出其所需的解析 API。
- [@hyperframes/lint](./lint.md) — 基于 parsers 的 composition linter。
- [@hyperframes/studio-server](./studio-server.md) — 基于 parsers 的 Studio 预览服务器。
- [CLI](./cli.md) — 创建、预览、lint 与渲染 composition。
- [Changelog](../changelog.md)

---

**原文：** [@hyperframes/parsers](https://hyperframes.heygen.com/packages/parsers)
**源文件：** `_raw/packages__parsers.md`
