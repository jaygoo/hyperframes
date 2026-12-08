# CLI 指南

> 查找用于创建、检查、渲染、分享与自动化项目的 HyperFrames 命令。

用本页选择命令。详细标志、示例与环境设置见 [CLI 参考](../packages/cli.md)。已安装版本仍是权威来源：运行 `npx hyperframes <command> --help`。

## 日常项目循环

| 任务                               | 命令                                         |
| ---------------------------------- | -------------------------------------------- |
| 创建项目                           | `npx hyperframes init my-video`              |
| 打开 Studio                        | `npx hyperframes preview`                    |
| 检查 HTML 结构                     | `npx hyperframes lint`                       |
| 运行浏览器、布局、运动与对比度检查 | `npx hyperframes check`                      |
| 捕获审阅帧                         | `npx hyperframes snapshot --at 0,2,5`        |
| 渲染视频                           | `npx hyperframes render --output output.mp4` |
| 分享视频供审阅                     | `npx hyperframes share`                      |
| 诊断本机                           | `npx hyperframes doctor`                     |
| 清理 HyperFrames 占用的磁盘        | `npx hyperframes clean`                      |

## 处理媒体

| 任务           | 命令                                |
| -------------- | ----------------------------------- |
| 查看项目元数据 | `npx hyperframes info`              |
| 测量声音时序   | `npx hyperframes audio <file>`      |
| 转写语音       | `npx hyperframes transcribe <file>` |
| 生成旁白       | `npx hyperframes tts <script>`      |
| 捕获网站       | `npx hyperframes capture <url>`     |

若要把长录音的结尾当作影片中第 4 秒开始测量，可跳过其前 30 分钟：

```bash
npx hyperframes audio recording.wav --place-at 4 --skip-file-seconds 1800 --only moments
```

若被跳过的音频含录音最响时刻，结果会警告。可用测量见[参考中的 `audio`](../packages/cli.md#audio)。

## 复用与检查

| 任务               | 命令                                            |
| ------------------ | ----------------------------------------------- |
| 添加 Catalog 项    | `npx hyperframes add <name>`                    |
| 列出 compositions  | `npx hyperframes compositions`                  |
| 打印轨道与 clip    | `npx hyperframes timeline`（agent 用 `--json`） |
| 检查 keyframe 行为 | `npx hyperframes keyframes`                     |
| 比较两个或多个版本 | `npx hyperframes compare v1/ v2/`               |

`hyperframes timeline` 也接受 agent 编辑动词。对行引用使用 `move`、`trim`、`split` 或 `delete`；加 `--plan` 可检查前后行与 diff 而不写入，或用 `--json` 得到机器可读回执。时间值接受秒、相对偏移、帧，以及 `after:#intro` 这类锚点。

对脚本，`npx hyperframes keyframes --runtime css --json` 向 stdout 写一份 JSON。Anime.js 用 `--runtime anime`。静态创作提示只出现在人类可读输出中。

## 渲染与自动化

CLI 还可按批量与 variables 渲染、写出图像序列与多种视频格式，并在云中运行——托管、AWS Lambda 或 Google Cloud Run。多数命令在需要从脚本读取结果时支持 `--json`。

浏览器安装以及 `snapshot` 与 `remove-background` 使用的媒体探测，会在子进程诊断中保留 Unicode 文件名与非英文文本。

从简单命令开始，再打开[完整参考](../packages/cli.md)查看自动化或基础设施所需的精确选项。

预览与渲染前，HyperFrames 会停止崩溃会话留下的无头 Chrome 进程。它只停止 HyperFrames 启动的浏览器，其他工具的分离浏览器继续运行。要跳过清理，在调用环境设置 `HYPERFRAMES_NO_ORPHAN_CLEANUP=1`：

```bash
HYPERFRAMES_NO_ORPHAN_CLEANUP=1 npx hyperframes preview ./my-video
```

默认仍启用清理。禁用后，崩溃会话留下的浏览器会一直运行，直到你自行停止。

> **提示**
>
> 运行 `npx hyperframes <command> --help` 查看已安装版本的精确语法。

## 相关主题

- [打开完整 CLI 参考](../packages/cli.md)
- [选择渲染路径](../deploy/overview.md)
- [诊断 CLI 或项目问题](../help.md)
- [HyperFrames 如何融入应用](./overview.md)
- [从命令行渲染](../guides/rendering.md)

---

**原文：** [CLI guide](https://hyperframes.heygen.com/developers/cli)  
**源文件：** `_raw/developers__cli.md`
