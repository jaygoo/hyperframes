# Google Cloud Run

> 把分布式 HyperFrames 渲染部署到 Cloud Run、Cloud Workflows 与 Google Cloud Storage。

当渲染必须在你的 Google Cloud 账户中运行时使用此路径。Cloud Workflow 规划渲染、并行把 chunks 发给 Cloud Run，并在 Google Cloud Storage 中组装结果。

```text
Cloud Workflow: Plan → Render chunks in parallel → Assemble
                         ↓
                  Cloud Run service
                         ↓
                         GCS
```

若要托管渲染且不拥有基础设施，使用 [HyperFrames Cloud](./cloud.md)。若要小型预览应用与渲染端点，使用[托管模板](../guides/deploy.md)。

## 先决条件

- 已启用计费的 Google Cloud 项目
- 已为该项目认证的 `gcloud`
- Terraform 1.5 或更新
- Cloud Build 访问权限，或已有兼容容器镜像
- 与 CLI 一并安装的 `@hyperframes/gcp-cloud-run`

CLI 从 HyperFrames 仓库检出运行时可自动构建 renderer。在仓库外时，用 `--image` 传入从 `packages/gcp-cloud-run/Dockerfile` 构建的镜像。

Renderer 镜像使用 Chrome 158，与 CLI 托管浏览器一致，因此变换子元素内的渐变文字在 Cloud Run 中也会渲染。现有部署需要重建镜像并重新部署才能收到浏览器更新。

## 部署

```bash
hyperframes cloudrun deploy --project my-gcp-project
```

命令会启用所需 Google Cloud APIs，在需要时构建并推送 renderer，应用捆绑的 Terraform 模块，并把结果 bucket、服务 URL 与 workflow 名称存入 `~/.hyperframes/`。

默认区域是 `us-central1`。机器与扩缩控制包括 `--region`、`--cpu`、`--memory`、`--max-instances` 与 `--timeout`。

## 渲染

宽度与高度描述创作画布。编码结果应超采样且不改变布局时，使用 `--output-resolution`。

```bash
hyperframes cloudrun render ./my-project \
  --width 1920 \
  --height 1080 \
  --wait
```

命令接受与本地及 AWS 渲染相同的模板 variables：

```bash
hyperframes cloudrun render ./card-template \
  --width 1920 \
  --height 1080 \
  --variables '{"name":"Ada"}' \
  --wait
```

支持的分布式输出为 MP4、MOV、WebM 与 PNG 序列。MP4 可用 H.264 或 H.265。分布式渲染目前仅为 SDR。

## 复用上传

项目按内容寻址。未变更项目上传一次，之后用其 site ID 再渲染。更早版本的 site ID 仍可用，但 ID 方案已变更，因此每个项目会在新 ID 下再上传一次：

```bash
hyperframes cloudrun sites create ./my-project
```

一个模板需要多组 variables 时，用带 JSONL 文件的 `render-batch`：

```bash
hyperframes cloudrun render-batch ./card-template \
  --batch ./recipients.jsonl \
  --width 1920 \
  --height 1080 \
  --max-concurrent 10
```

每行 JSONL 含输出 key 与可选 variables：

```json
{ "outputKey": "renders/ada.mp4", "variables": { "name": "Ada" } }
```

## 进度与拆除

无 `--wait` 时，渲染立即返回其 workflow execution 名称。

```bash
hyperframes cloudrun progress <execution-name>
hyperframes cloudrun destroy --project my-gcp-project
```

`destroy` 移除 Terraform 管理的栈及其渲染 bucket。运行前先下载任何必须保留的内容。

## 编程使用

`@hyperframes/gcp-cloud-run/sdk` 为 Node 后端暴露 `deploySite`、`renderToCloudRun` 与 `getRenderProgress`。包还导出已部署服务使用的 Terraform 模块与 HTTP handler。

SDK 约定与完整基础设施形态见 [GCP 包参考](../packages/gcp-cloud-run.md)。

## 相关主题

- [使用 Google Cloud Run 包](../packages/gcp-cloud-run.md)
- [选择其他渲染路径](./overview.md)
- [与 AWS Lambda 比较](./aws-lambda.md)
- [云渲染](./cloud.md)
- [Changelog](../changelog.md)

---

**原文：** [Google Cloud Run](https://hyperframes.heygen.com/deploy/gcp-cloud-run)  
**源文件：** `_raw/deploy__gcp-cloud-run.md`
