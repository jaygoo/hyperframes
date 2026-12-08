# 选择渲染路径

> 为本地工作、应用后端、托管云或自运维基础设施选择最小的 HyperFrames 渲染表面。

每条渲染路径都从同一 HyperFrames 项目开始。差别在于谁运维 Chrome 与 FFmpeg、请求如何提交，以及应用需要对管线控制多少。

| 需求                                 | 从这里开始            | 你运维                   |
| ------------------------------------ | --------------------- | ------------------------ |
| 创作时或 CI 中渲染                   | **CLI**               | 运行命令的机器           |
| 从 Node 应用渲染                     | **Producer**          | Node 服务及其运行时      |
| 控制精确帧捕获                       | **Engine**            | 捕获、编码与编排         |
| 提交渲染且不管理基础设施             | **HyperFrames Cloud** | 仅请求与结果之外的无其他 |
| 在你的 AWS 账户中分布式渲染          | **AWS Lambda**        | 已部署的 AWS 栈          |
| 在你的 Google Cloud 账户中分布式渲染 | **Cloud Run**         | 已部署的 GCP 资源        |
| 从模板部署预览与渲染 API             | **Hosted templates**  | 所选托管账户             |

## 本地或 CI：用 CLI

CLI 拥有完整的常规管线：项目加载、检查、浏览器捕获、音频混合与编码。

```bash
npx hyperframes check
npx hyperframes render --output video.mp4
```

除非是应用——而不是人或 CI 任务——必须发起渲染，否则从这里开始。常规工作流见[渲染](../guides/rendering.md)，自动化标志见[完整 CLI 参考](../packages/cli.md)。

## Node 应用：用 Producer

`@hyperframes/producer` 是完整的可编程渲染管线。适合需要提供项目输入、接收进度、取消工作或控制编码且不生成 CLI 子进程的后端。

```ts
import { createRenderJob, executeRenderJob } from "@hyperframes/producer";

const job = createRenderJob({ fps: 30, quality: "standard" });
await executeRenderJob(job, "./project", "./video.mp4");
```

当前配置与导出 API 见 [Producer](../packages/producer.md)。仅当 Producer 做的事必须由应用替换时再用 Engine。

## 精确帧捕获：用 Engine

`@hyperframes/engine` 打开可 seek 的 composition 并捕获精确帧。它不替代完整的 Producer 管线。

用于构建专用捕获、检查或渲染基础设施。普通编码视频请留在 CLI 或 Producer。见 [Engine](../packages/engine.md)。

## 无基础设施：用 HyperFrames Cloud

托管云渲染接受项目、运行渲染并返回成品文件，无需本机 Chrome 或 FFmpeg。

```bash
npx hyperframes cloud render ./project --output video.mp4
```

认证、variables、webhooks 与任务管理见[云渲染](./cloud.md)。

## 你控制的基础设施

当渲染必须在你自己的云账户内运行时，使用 [AWS Lambda](./aws-lambda.md) 或 [Google Cloud Run](./gcp-cloud-run.md)。两条路径都把工作分发给 workers，并把中间与最终媒体存到对应云存储。

当期望结果是 Vercel、Cloudflare 或 Modal 上的小型预览应用加渲染 API——而不是通用分布式渲染平台时，使用[托管模板](../guides/deploy.md)。

## 决策

选择能完成任务的最高层表面：

```text
CLI → Producer → Engine
```

向右移动会给应用更多控制与更多管线责任。Managed Cloud、AWS Lambda、Cloud Run 与托管模板决定管线在何处运行。

## 相关主题

- [用 CLI 渲染](../guides/rendering.md)
- [用 HyperFrames Cloud 渲染](./cloud.md)
- [从 Node 应用使用 Producer](../packages/producer.md)
- [CLI 指南](../developers/cli.md)
- [部署预览与渲染 API](../guides/deploy.md)
- [HyperFrames vs Remotion](../guides/hyperframes-vs-remotion.md)

---

**原文：** [Choose a rendering path](https://hyperframes.heygen.com/deploy/overview)  
**源文件：** `_raw/deploy__overview.md`
