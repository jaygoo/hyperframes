# @hyperframes/aws-lambda

> 在 AWS 上运行 HyperFrames 分布式渲染的 Lambda 与 Step Functions 适配层。

AWS Lambda 包在 AWS 上执行 HyperFrames 的分布式渲染原语。它提供 Lambda 处理器、Node 客户端 SDK，以及可选的 CDK construct，用于在采用方自己的 AWS 账户内部署渲染栈。

```bash
npm install @hyperframes/aws-lambda
```

## 何时选用

**在以下场景使用 `@hyperframes/aws-lambda`：**

- 在 AWS Lambda 上渲染大型成片，而不是单机本地渲染
- 通过 Step Functions 扇出 `plan`、`renderChunk` 与 `assemble`
- 在 S3 中存放渲染输入、中间 chunk 与输出
- 从 CI、后端服务或自定义 CLI 驱动渲染
- 在 CDK 应用中部署渲染拓扑

**若你需要的是下列能力，请改用其他包：**

- 本地或在自有 Node 进程内渲染 — 使用 [CLI](./cli.md) 或 [producer](./producer.md)
- 在 Google Cloud 上跑同一分布式模型 — 使用 [gcp-cloud-run](./gcp-cloud-run.md)
- 构建或编辑 composition HTML — 使用 [studio](./studio.md)、[sdk](./sdk.md) 或 [core](./core.md)

> [!WARNING]
>
> 本包是面向 AWS 基础设施的部署胶水。它假定你控制 AWS 账户、S3 存储桶、Step Functions 状态机以及 Lambda 运行时配置。

## 包导出

| Import                            | 说明                                                        |
| --------------------------------- | ----------------------------------------------------------- |
| `@hyperframes/aws-lambda`         | 处理器类型、运行时辅助、S3 传输与客户端 SDK 导出            |
| `@hyperframes/aws-lambda/handler` | 供 Step Functions 分发的 Lambda 处理器入口                  |
| `@hyperframes/aws-lambda/sdk`     | 轻量 Node SDK：部署站点、启动渲染、轮询进度、估算成本       |
| `@hyperframes/aws-lambda/cdk`     | 可选 CDK construct：配置渲染桶、Lambda 与 Step Functions 栈 |

`aws-cdk-lib` 与 `constructs` 为可选 peer 依赖。仅使用 SDK 的消费者不必安装它们，除非从 `@hyperframes/aws-lambda/cdk` 导入。

## 架构

Lambda 适配层将分布式 producer 原语包在单一分发边界之后：

**1. Plan**

从 S3 拉取项目输入，探测 composition，准备音频，并发布 plan 工件。Plan v2 把符合条件的恒定帧率 SDR 视频抽帧推迟到 chunk worker；可变帧率源与必需的 HDR 色彩转换仍在规划阶段执行。

**2. Render chunks**

Step Functions 扇出 chunk 作业。每次 Lambda 调用下载所需资源，抽取其推迟的视频帧，渲染一个 chunk 并上传结果。

**3. Assemble**

下载所有已渲染 chunk 与音频资源，组装最终输出，并将成品写入 S3。

三个阶段都必须落在配置的每次调用 Lambda 超时内（最多 15 分钟）以及函数的临时存储容量内。更小的 chunk 可降低每个 worker 的抽帧与渲染负载，但无法拆分仍在 Plan 中发生的视频抽帧。关于 FFmpeg 帧停滞超时以及如何拆分无法容纳的作业，见[长视频规划限制](../deploy/aws-lambda.md#long-video-planning-times-out)。

x86 处理器 ZIP 使用 `@sparticuz/chromium`；`chrome-headless-shell` ZIP 解压后超过 Lambda 250 MiB 上限。arm64 视频镜像运行 Chrome for Testing 的 linux-arm64 `chrome-headless-shell`，并搭配 `@sparticuz/chromium` 字体，使文字解析与 x86 一致。

### 页面网络限制

除非函数已自行设置，处理器会将 `PRODUCER_RESTRICT_PAGE_NETWORK=true`，因此渲染页面只能访问本项目文件与公网地址。回环、私有、链路本地与 IPv6 地址会被拒绝，页面无法加载这些目标上的资源。位于仅 VPC 主机或私有 DNS 后的素材不会出现在成片中。

渲染非你编写的 composition 时请保持开启。要关闭，在函数环境中设置 `PRODUCER_RESTRICT_PAGE_NETWORK=false`。仅 `false`、`0`、`no` 或 `off` 会关闭；任何其他值保持开启，处理器无法识别的值会记录警告。

## 使用 SDK

部署 AWS 资源后，在 Node 中使用 SDK：

```typescript
import { deploySite, getRenderProgress, renderToLambda } from "@hyperframes/aws-lambda/sdk";

const site = await deploySite({
  projectDir: "./my-composition",
  bucketName: "hyperframes-render-bucket",
});

const handle = await renderToLambda({
  siteHandle: site,
  bucketName: site.bucketName,
  stateMachineArn: "arn:aws:states:us-east-1:123456789012:stateMachine:hyperframes-render",
  config: {
    fps: 30,
    width: 1920,
    height: 1080,
    format: "mp4",
    chunkSize: 240,
    maxParallelChunks: 16,
    runtimeCap: "lambda",
  },
});

const progress = await getRenderProgress({ executionArn: handle.executionArn });
console.log(progress.status, progress.overallProgress, progress.costs.displayCost);
```

Plan v2 是唯一支持的分布式 plan 传输。Worker 按 manifest 选取内容寻址工件，SDK 显式发送 v2，无需协议选项。

> [!WARNING]
>
> 对已有安装：暂停新渲染并排空活跃的 Step Functions 执行。在升级应用 SDK 之前，请用同一包版本重新部署 Lambda 处理器与 SAM/CDK 状态机。较旧基础设施可能缺少仅支持 Plan v2 的请求与定位器约定。

`renderToLambda()` 在启动 Step Functions 执行前校验分布式渲染配置，因此无效尺寸、格式、chunk 大小或负载大小会同步失败。

## 使用 CDK Construct

```typescript
import { App, Stack } from "aws-cdk-lib";
import { HyperframesRenderStack } from "@hyperframes/aws-lambda/cdk";

const app = new App();
const stack = new Stack(app, "VideoRender");

const render = new HyperframesRenderStack(stack, "HyperframesRender", {
  // reservedConcurrency: 8,
  // lambdaMemoryMb: 10240,
  // chromeSource: "sparticuz",
});

console.log(render.bucket.bucketName, render.stateMachine.stateMachineArn);
```

## 构建 Handler ZIP

在 monorepo 中：

```bash
bun install
bun run --cwd packages/aws-lambda build:zip
bun run --cwd packages/aws-lambda verify:zip-size
```

构建将 Chromium、Puppeteer、FFmpeg 与处理器 bundle 打入 `packages/aws-lambda/dist/handler.zip`。体积校验确保解压后工件低于 Lambda 部署上限。

## 相关主题

- [AWS Lambda 部署](../deploy/aws-lambda.md) — 端到端部署细节与运维说明。
- [@hyperframes/producer](./producer.md) — Lambda 处理器执行的分布式原语。
- [在 Lambda 上渲染模板](../deploy/templates-on-lambda.md)
- [CLI](./cli.md)

---

**原文：** [@hyperframes/aws-lambda](https://hyperframes.heygen.com/packages/aws-lambda)
**源文件：** `_raw/packages__aws-lambda.md`
