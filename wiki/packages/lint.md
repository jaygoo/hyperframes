# @hyperframes/lint

> 独立的 composition linter 库 — 无需 CLI 即可对目录或单个 HTML 文件执行 lint。

lint 包将 composition linter 从 core 抽离为可独立安装的专用包。它是 **lint 的单一事实来源**：CLI 的 `hyperframes lint` 与渲染时 render-gate 都从此处消费同一套规则引擎。

```bash
npm install @hyperframes/lint
```

## 何时使用

> **提示**
>
> 本包的价值在于以**库**方式运行校验，而非 fork 出 CLI。Node 应用（agent 框架、CI 步骤、编辑器插件）可 `import { lintProject } from '@hyperframes/lint'`，直接 lint composition 目录 — 无需 `npx hyperframes lint` 子进程，也无需解析 stdout。

**在以下场景使用 `@hyperframes/lint`：**

- 从 Node 对 composition 项目（index + 子 composition）执行 lint
- 以编程方式 lint 单个 HTML 字符串
- 根据 lint 结果阻止渲染（`shouldBlockRender`）
- 在自有 UI 或 CI 注解中展示 lint 发现

> **说明**
>
> `@hyperframes/core/lint` 仍可解析（通过向后兼容的重导出桩），既有 import 继续可用。新代码应直接从 `@hyperframes/lint` 导入。

## 包导出

lint 包仅有单一入口：

```typescript
import {
  lintHyperframeHtml,
  lintMediaUrls,
  lintProject,
  shouldBlockRender,
} from "@hyperframes/lint";
import type {
  HyperframeLintResult,
  HyperframeLintFinding,
  HyperframeLintSeverity, // "error" | "warning" | "info"
  HyperframeLinterOptions,
  ProjectLintResult,
} from "@hyperframes/lint";
```

## Lint 单个 composition

```typescript
import { lintHyperframeHtml, lintMediaUrls } from "@hyperframes/lint";

const result = await lintHyperframeHtml(html, { filePath: "index.html" });
// result.ok, result.errorCount, result.warningCount, result.findings

for (const finding of result.findings) {
  console.log(finding.severity, finding.code, finding.message);
  // finding.file, finding.selector, finding.elementId, finding.fixHint, finding.snippet
}

// 额外的媒体 URL 校验
const mediaFindings = await lintMediaUrls(html);
```

## Lint 整个项目

`lintProject` 遍历 composition 目录（index 及任意子 composition），返回聚合后的发现。它接受**目录路径字符串**，因此在任意 Node 上下文中仅需路径即可调用：

```typescript
import { lintProject, shouldBlockRender } from "@hyperframes/lint";
import type { ProjectLintResult } from "@hyperframes/lint";

const result: ProjectLintResult = await lintProject("./my-composition");
// result.totalErrors, result.totalWarnings, result.results[]
//   每条 result：{ file, result: HyperframeLintResult }

if (shouldBlockRender(true, false, result.totalErrors, result.totalWarnings)) {
  throw new Error(`Lint found ${result.totalErrors} blocking error(s)`);
}
```

## 浏览器用法

规则引擎**完全在客户端运行** — 无需 Node.js、文件系统或服务器往返。从 `@hyperframes/lint/browser` 入口导入，即可在纯浏览器编辑器或工具中校验 composition HTML：

```typescript
import { lintHyperframeHtml, shouldBlockRender } from "@hyperframes/lint/browser";

const result = await lintHyperframeHtml(htmlString, { filePath: "index.html" });
if (!result.ok) {
  for (const f of result.findings) console.warn(f.code, f.message);
}
```

浏览器入口暴露 `lintHyperframeHtml`、`lintMediaUrls` 与 `shouldBlockRender` — 凡对 HTML 字符串运作的 API。它以 browser 为目标构建，**不含任何 `node:` 内置模块**，便于打客户端包（构建时验证）。

> **说明**
>
> `lintProject`（遍历项目**目录**）依赖文件系统，**不属于**浏览器入口 — 在 Node 中从主入口 `@hyperframes/lint` 导入。

## Linter 能捕获什么

每条 finding 的代码、严重级别、含义与修复方式见参考页 [Lint 规则](../reference/lint-rules.md)。

检测到的问题包括：

- 无效的内联 JavaScript 语法。`type="x-shader/x-fragment"`、`type="x-shader/x-vertex"` 或 `type="text/glsl"` 的 GLSL 数据块会跳过 JavaScript 语法检查，仍会收到 shader 警告。
- 缺少时间轴注册（`window.__timelines`）
- 带时序的 `<video>` 既未声明 `muted`（无声画面）也未声明 `data-has-audio="true"`（有声音）— `video_missing_muted`
- 带时序的可见元素缺少 `class="clip"`
- 已弃用属性名
- 缺少 composition 尺寸（`data-width`、`data-height`）
- composition 根或其祖先上的 CSS `zoom`（`root_zoom_rescales_a_fixed_canvas`）；后代的 zoom 允许，含 `#root .badge` 等作用域选择器
- 无效的 `data-start` 引用不存在的 clip ID
- 在冷渲染 worker 上表现不同的 seek 顺序风险：某属性存在第二个并发写入者的相对 tween 值（`"+=..."`）（`gsap_relative_value_second_writer`）、`repeatRefresh` 与相对值组合（`gsap_repeat_refresh_relative_value`）、测量 DOM 或误用 index 参数的函数式 tween 变量（`gsap_function_value_hazard`）、时间轴回调可达的 DOM 测量（`gsap_callback_dom_measurement`），以及 `gsap.utils.random()` / `"random(...)"` 等非确定性值（`non_deterministic_code`）
- CSS `transition` 声明在浏览器时钟上运行，并在冷渲染 worker 上重启（`css_transition_used`，警告）；`none` 与全零时长允许
- SVG 描边动画陷阱：在 CSS 声明多分量 `stroke-dasharray` 的元素上写入 GSAP `strokeDasharray`（`svg_drawon_css_dasharray_conflict`）、对尚无 `d` 的路径调用 `getTotalLength()`（`svg_measure_before_path_d`），以及 `tl.set(..., 0)` 初始隐藏导致第 0 帧永不渲染（`gsap_timeline_set_initial_hide`）

> **说明**
>
> 常见失败与修复见[疑难排解](../help.md)。

## 相关主题

- [@hyperframes/parsers](./parsers.md) — linter 所依赖的 HTML + GSAP 解析层。
- [@hyperframes/core](./core.md) — 类型与运行时；为向后兼容重导出 linter。
- [CLI](./cli.md) — `npx hyperframes lint` 封装本包。
- [Studio](../studio/index.md) — 在编辑器中展示 lint 发现。
- [Lint 规则](../reference/lint-rules.md)

---

**原文：** [@hyperframes/lint](https://hyperframes.heygen.com/packages/lint)
**源文件：** `_raw/packages__lint.md`
