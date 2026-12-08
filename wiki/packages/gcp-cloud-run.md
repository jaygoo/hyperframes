# @hyperframes/gcp-cloud-run

> 在 Google Cloud 上运行 HyperFrames 分布式渲染的 Cloud Run 与 Workflows 适配器。

GCP Cloud Run 包在 Google Cloud 上运行 HyperFrames 的分布式渲染原语。它提供 Cloud Run HTTP 服务、Node 客户端 SDK，以及用于配置 bucket、服务、workflow 与服务账号的 Terraform 模块。

```bash
npm install @hyperframes/gcp-cloud-run
```

## 何时使用

**在以下场景使用 `@hyperframes/gcp-cloud-run`：**

- 在 Google Cloud 基础设施上渲染大型 composition
- 通过 Cloud Workflows 编排 `plan`、`renderChunk` 与 `assemble`
- 在 GCS 中存储项目归档、分块输出与最终视频
- 将渲染器部署为带固定 Chrome 运行时的 Cloud Run 服务
- 从 CI、后端服务或自定义内部工具驱动渲染

**若你需要的是：**

- 在本地或单个 Node 进程中渲染 — 使用 [CLI](./cli.md) 或 [producer](./producer.md)
- 在 AWS 上运行同一分布式模型 — 使用 [aws-lambda](./aws-lambda.md)
- 构建或编辑 composition HTML — 使用 [studio](../studio/index.md)、[sdk](./sdk.md) 或 [core](./core.md)

> **提示**
>
> Cloud Run 使用容器镜像，可避免 Lambda ZIP 体积压力，并可安装与标准渲染器相同的固定 `chrome-headless-shell` 运行时。

## 包导出

| Import                              | 说明                                                  |
| ----------------------------------- | ----------------------------------------------------- |
| `@hyperframes/gcp-cloud-run`        | 服务 handler、事件类型、GCS 传输与客户端 SDK 导出     |
| `@hyperframes/gcp-cloud-run/server` | Cloud Run HTTP 服务入口                               |
| `@hyperframes/gcp-cloud-run/sdk`    | 轻量 Node SDK：部署站点、启动渲染、轮询进度与估算成本 |

发布包还包含 `terraform/` 与用于部署的 `Dockerfile`。

## 架构

Cloud Workflows 以不同 `Action` 值调用同一 Cloud Run 服务：

**1. Plan**

从 GCS 下载项目归档，运行 producer 规划器，并上传 plan 目录。

**2. Render chunks**

Cloud Workflows 对 Cloud Run 服务并行发起 `renderChunk` 调用。每个请求渲染一个分块并上传到 GCS。

**3. Assemble**

下载所有分块与音频资源，组装交付物，并上传最终文件。

该服务刻意贴近 AWS Lambda 适配器：在相同的 `@hyperframes/producer/distributed` 原语外包一层薄薄的云传输。

## 部署

构建并推送容器，然后应用 Terraform 模块：

```bash
gcloud builds submit . \
  --tag REGION-docker.pkg.dev/PROJECT/REPO/hyperframes-render:TAG

terraform -chdir=node_modules/@hyperframes/gcp-cloud-run/terraform init
terraform -chdir=node_modules/@hyperframes/gcp-cloud-run/terraform apply \
  -var project_id=PROJECT \
  -var region=us-central1 \
  -var image=REGION-docker.pkg.dev/PROJECT/REPO/hyperframes-render:TAG
```

Terraform 输出 SDK 所需的 bucket 名称、服务 URL、workflow 名称与 region。

### 页面网络限制

服务设置 `PRODUCER_RESTRICT_PAGE_NETWORK=true`，因此渲染页只能访问自身项目文件与公网地址。回环、私有、链路本地与 IPv6 地址会被拒绝（页面加载的任何资源皆然）。位于仅 VPC 主机或私有 DNS 后的资源不会出现在视频中。ffmpeg 的 https 输入仅允许 https，因此重定向到 http 的 https 源或加密 HLS 无法加载。

渲染非自写 composition 时应保持开启。要关闭时，在应用模块时传入 `-var restrict_page_network=false`，或在 `hyperframes cloudrun deploy` 前设置 `TF_VAR_restrict_page_network=false`。

## 使用 SDK

```typescript
import { getRenderProgress, renderToCloudRun } from "@hyperframes/gcp-cloud-run/sdk";

const handle = await renderToCloudRun({
  projectDir: "./my-composition",
  config: { fps: 30, width: 1920, height: 1080, format: "mp4" },
  bucketName: "hyperframes-render-my-project",
  projectId: "my-project",
  location: "us-central1",
  workflowId: "hyperframes-render",
  serviceUrl: "https://hyperframes-render-abc.us-central1.run.app",
});

let progress = await getRenderProgress({ executionName: handle.executionName });
while (progress.status === "running") {
  await new Promise((resolve) => setTimeout(resolve, 5000));
  progress = await getRenderProgress({ executionName: handle.executionName });
}

console.log(progress.status, progress.outputFile, progress.costs.displayCost);
```

Plan v2 是唯一支持的分布式 plan 传输。Worker 拉取 manifest 选定的内容寻址制品，SDK 显式发送 v2，无需协议选项。

> **警告**
>
> 对既有安装，暂停新渲染并排空进行中的 workflow 执行。在升级应用 SDK 之前，用同一包版本重新部署 Cloud Run 镜像与 Cloud Workflows 定义。较旧 workflow 可能缺少仅 Plan v2 的请求与定位器合约。

可传入 `projectDir` 做一次性上传，或单独调用 `deploySite()` 并在多次渲染间复用返回的站点句柄。

## 相关主题

- [GCP Cloud Run 部署](../deploy/gcp-cloud-run.md) — 端到端部署细节与冒烟测试说明。
- [@hyperframes/producer](./producer.md) — Cloud Run 服务执行的分布式原语。
- [Google Cloud Run](../deploy/gcp-cloud-run.md)
- [Changelog](../changelog.md)
- [CLI](./cli.md)

---

**原文：** [@hyperframes/gcp-cloud-run](https://hyperframes.heygen.com/packages/gcp-cloud-run)
**源文件：** `_raw/packages__gcp-cloud-run.md`
