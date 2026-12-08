# 从 agent harness 运行 CLI

> Agent harness 如何通过 `HF_TOOL_CONTEXT` 声明其能力，以及 CLI 如何回报。

Agent harness（Claude Code、Codex 或你自己的）代表 agent 运行 `hyperframes` 命令。`HF_TOOL_CONTEXT` 让 harness 告知单次调用它支持什么，以便 CLI 能多做一些事：汇报它产出的图片，或排队等待而不是在同一项目里与另一命令竞态。没有该变量时，每个命令的行为与在终端中完全相同。

```bash
export HF_TOOL_CONTEXT='{"version":1,"capabilities":{
  "events": {"transport": {"type": "ndjson-file", "path": "/tmp/call-42/events.ndjson"}},
  "project-lock": {"waitMs": 90000}
}}'
npx hyperframes snapshot --at 1,3
```

Harness 为一次工具调用设置变量，读取调用产出，再删除其文件。

## 声明

| 字段           | 值                                        |
| -------------- | ----------------------------------------- |
| `version`      | `1`。其他版本，或非 JSON 值，视为无声明。 |
| `capabilities` | 以能力名为键的对象。每个值配置该能力。    |

CLI 忽略它不认识的能力名，以及已知但值无效的能力，因此 harness 可声明比所运行 CLI 更新的能力。变量只携带数据：没有任何能力会运行 harness 命名的代码。

## `events`：命令产出了什么

```json
{ "transport": { "type": "ndjson-file", "path": "/absolute/events.ndjson" } }
```

CLI 向 `path` 追加每行一个 JSON 对象。它从不创建父目录；写入失败会打印警告但不会让命令失败。在命令退出后读取该文件；同一次 shell 调用中的多个命令会追加到同一文件。

每行是一个事件：

```json
{
  "version": 1,
  "type": "artifact.created",
  "command": "snapshot",
  "artifact": {
    "role": "contact-sheet",
    "path": "/project/.hyperframes/artifacts/snapshots/…/contact-sheet.jpg",
    "mediaType": "image/jpeg"
  }
}
```

| 命令       | `role`          | 含义                         |
| ---------- | --------------- | ---------------------------- |
| `snapshot` | `frame`         | 每张捕获帧（PNG）            |
| `snapshot` | `contact-sheet` | 供审阅的帧网格每一页（JPEG） |
| `check`    | `check-report`  | 保存的 JSON 报告             |
| `check`    | `frame`         | 浏览器检查捕获的每一帧       |
| `check`    | `finding`       | 每个 finding 周围的裁剪      |

路径是绝对路径，且留在命令保存的位置。如何处理 artifact 由 harness 决定：把 contact sheet 附到工具结果、链接报告，或忽略。忽略不认识的事件类型与 role；新类型可不改版本号就加入。

## `project-lock`：一次只跑一个浏览器命令

```json
{ "waitMs": 90000 }
```

`check` 与 `snapshot` 在启动浏览器前会对项目加锁，结束后释放。第二个命令最多等待 `waitMs` 毫秒；超时则失败，并点名持锁的命令与进程。持锁进程已退出的锁可被接管。被杀掉的进程留下的 `project.lock.break` 不会被接管：超时信息会点名该文件及其进程 id，并说明删除它才能继续。锁文件是 `.hyperframes/project.lock`。

把 `waitMs` 设得低于工具调用自身超时，这样等待会以 CLI 消息结束，而不是被 harness 杀掉。

## `check-review`：`check` 的审阅开关

```json
{ "skipContrastInMotion": true, "findingFrames": true, "inspect": true }
```

每个字段都是布尔值，默认 `false`；非 `true` 即关闭，未知字段忽略。没有该能力时，`check` 输出与终端中相同。

| 字段                   | 作用                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| ---------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `skipContrastInMotion` | 省略在 GSAP tween 移动文本或其祖先、或文本部分透明时测得的对比度失败（见 [check](../packages/cli.md#check)）。计数、`ok` 与持久化也会省略它们。                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| `findingFrames`        | 为 `layout` 与 `contrast` 中带 bbox 的 error/warning finding（不含 `motion` 或 `craft`）的每个不同 `frameTime` 保存一张未标注全帧，并给这些 finding 加两个字段：`frameTime`（其 `times` 中最长 held 段的中点样本，间隔规则与 `heldMs` 相同），以及 `frame`（该 PNG 的绝对路径，同一时刻的 finding 共享）。`bbox` 在 finding 的 `time` 测量，因此移动中的元素在帧上可能别处。仅有限非负样本时间合格；无合格时间的 finding 没有帧。最多捕获 60 个不同的 `layout` 时间（error 优先），外加最多五个因样式失败或按像素判定失败的对比度样本时间；没有任何 finding 所在的帧不会保存。帧落在本次运行的 snapshot 文件夹，但不列入 `snapshots`、不记入项目历史、也不作为 `events` 报告。                                                                                                                                                                                                                                                                        |
| `inspect`              | 仅在 `findingFrames` 开启时有效；单独无效。当每帧在屏幕上时，对那一时刻成帧的每个 `layout` finding 及对应文本运行 [component inspector](https://github.com/heygen-com/hyperframes/tree/main/packages/inspector)，并把其报告原样加为这些 finding 的 `inspect` 字段：`results`（元素、瞄准它的 GSAP 动画数量），以及 `snippets`（各带源 `id`（`file:start-end`）、`kind`（如 `html opening tag`、`matched CSS candidate`、`animation creation`）与精确源 `code`）。目标优先用 finding 的 `data-hf-id`，否则用其 `selector`，不含后代，在 inspector 默认 12,000 字节预算下。匹配多个元素的 selector 视为检查失败，以免附上无关源片段。每次运行最多检查 300 个元素，`layout` finding 优先；超出者无 `inspect`。检查失败的 finding 得到 `inspect: { "error": "<message>" }`；检查本身不会因此失败。检查计入 check 截止时间的 `frames` 阶段。超时或停止会结束捕获且不附加帧或检查字段。仅能看到 GSAP 动画，看不到 CSS 动画、Web Animations 或 canvas 绘制。 |

## 检查实时预览

`@hyperframes/inspector/live` API 可跨每个 composition（含停在预览播放头以外的场景）读取组件、时间线与元素映射。每次查询会临时挂载这些场景且不 seek，结束或失败时释放自己的持有。并发查询会保持场景挂载直到各自完成；Studio 的选择持有保持独立。预览随后为当前播放头恢复场景窗口。若挂载后场景仍停放，查询会报告 `scenes_not_mounted` 及其名称，而不是把其元素报为缺失。挂载通过预览的正常场景生命周期运行场景脚本。

## 运行代码的钩子

在 CLI 命令前后运行你自己的命令，不是也不会成为 `HF_TOOL_CONTEXT` 能力：任何可设环境变量的东西就都能跑代码。此类钩子若存在，只来自人控制的配置。

## 一致性

`packages/cli/src/utils/toolContext.test.ts` 与 `projectLock.test.ts` 固定上述解析、事件与锁行为。正确的 harness 会在它想要该行为的每次调用上设置变量，仅在调用退出后读取 `events`，并在 CLI 忽略某能力时仍同样工作。

## 相关主题

- [CLI](../packages/cli.md)
- [安装与更新 agent skills](../guides/skills.md)
- [@hyperframes/lint](../packages/lint.md)

---

**原文：** [Running the CLI from an agent harness](https://hyperframes.heygen.com/developers/harness-tool-context)  
**源文件：** `_raw/developers__harness-tool-context.md`
