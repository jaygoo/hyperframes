# AWS Lambda

> 将 HyperFrames 分布式渲染部署到 AWS Lambda，并从笔记本或 CI 驱动渲染。

HyperFrames 提供一等公民 AWS Lambda 部署：一个 Lambda 函数前置 Step Functions 标准工作流，将渲染扇出到许多并行分块 worker，中间产物存放在 S3。配置好 AWS 凭据后，端到端只需三条命令。

```bash
hyperframes lambda deploy
hyperframes lambda render ./my-project --width 1920 --height 1080 --wait
hyperframes lambda destroy
```

带 [variables](../concepts/variables.md) 的模板在同一 Lambda 栈上可用——在 composition 上声明 `data-composition-variables`，再用 `--variables` 为每次渲染传值，或用 `lambda render-batch` 扇出整批。个性化渲染管线（单次渲染、JSONL 批量、编程式 SDK）见 [在 Lambda 上渲染模板](templates-on-lambda.md)，以及 256 KiB 的 Step Functions 执行输入上限。

## 架构

```
┌──────────────────────────────────────────────────────────────────┐
│ Step Functions 状态机                                            │
│   Plan → Map(N) RenderChunk → Assemble                           │
└──────────────────────────────────────────────────────────────────┘
                              │ 按 event.Action 分发
                              ▼
┌──────────────────────────────────────────────────────────────────┐
│ 单个 Lambda 函数 (packages/aws-lambda/dist/handler.zip)          │
│   handler.mjs                                                    │
│     ├─ Action="plan"        → @hyperframes/producer/distributed  │
│     ├─ Action="renderChunk" → @hyperframes/producer/distributed  │
│     └─ Action="assemble"    → @hyperframes/producer/distributed  │
│   bin/ffmpeg                — ffmpeg-static                      │
│   node_modules/@sparticuz/chromium/ — 为 Lambda 优化的 Chromium  │
└──────────────────────────────────────────────────────────────────┘
                              │ 对本地路径的纯函数
                              ▼
┌──────────────────────────────────────────────────────────────────┐
│ S3 bucket — plan tarball + 各分块输出 + 最终 mp4                   │
└──────────────────────────────────────────────────────────────────┘
```

Lambda handler 是薄分发层：解析 Step Functions 事件，从 S3 下载输入到 `/tmp`，调用 `@hyperframes/producer/distributed` 的 OSS 原语，再上传输出并返回小型 JSON 结果。捕获、编码、音频混音等重活都在 OSS 原语内部完成。

## 前置条件

| 工具                              | 用途                                                                                                                                                                                                                                                                                                                                                     | 安装                                                                                                            |
| --------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------- |
| AWS 凭据                          | CLI 与 deploy 步骤都会调用 AWS API。                                                                                                                                                                                                                                                                                                                     | 环境变量、`~/.aws/credentials`、SSO 或 IMDS——AWS SDK for JavaScript v3 能解析的任意链。                         |
| AWS SAM CLI                       | `hyperframes lambda deploy/destroy` 会调用 `sam deploy`/`sam delete`。                                                                                                                                                                                                                                                                                   | [安装指南](https://docs.aws.amazon.com/serverless-application-model/latest/developerguide/install-sam-cli.html) |
| Lambda 适配器                     | 发布的 CLI 仅在 Lambda 命令时加载 AWS 适配器。每个版本固定预构建 Lambda handler ZIP（GitHub release 资产）；`lambda deploy` 下载、校验 SHA-256 并用适配器的 SAM 模板部署。无需仓库 checkout。                                                                                                                                                            | 与 CLI 同版本：`npm install -g @hyperframes/aws-lambda`                                                         |
| HyperFrames 仓库 checkout（可选） | 在 checkout 内，或通过 `HYPERFRAMES_REPO_ROOT` 指向 checkout 时，`lambda deploy` 会从源码构建 handler ZIP（需要 `bun`）。用于部署未发布变更、`--chrome-source=chrome-headless-shell`，或比预构建 handler 更旧的适配器版本。在 arm64 上从 checkout 部署还需要用该 checkout 构建的视频镜像（`HYPERFRAMES_LAMBDA_VIDEO_IMAGE`），或 `--video-arch x86_64`。 | `git clone https://github.com/heygen-com/hyperframes`，以及 `npm install -g bun` 或 [bun.sh](https://bun.sh)    |

## 三条部署路径

### 路径 1 — `hyperframes lambda` CLI（推荐）

CLI 是 SAM 模板与 `@hyperframes/aws-lambda` SDK 的薄封装。大多数采用者应从这儿开始。

```bash
hyperframes lambda deploy \
  --stack-name=hyperframes-prod \
  --region=us-east-1 \
  --memory=10240
```

默认栈不预留并发。每次渲染在规划时读取账户未预留的 Lambda 并发，并最多同时运行其中的 90%（最多 256 个分块），留给账户内其他函数。规划日志会打印所选数量。传 `--concurrency=N` 可为该函数预留 `N` 次执行；此后每次渲染最多同时运行 `N` 个分块。

升级：在不带 `--concurrency` 的情况下重新部署已有栈会保留已有预留，`deploy` 会打印该值。更早 CLI 版本默认预留 8，因此会一直保持 8，直到传入 `--concurrency=N`。传 `--concurrency=none` 可移除预留，使每次渲染按账户规模自行调整。

`deploy` 会在当前目录的 `.hyperframes/lambda-stack-<stack-name>.json` 中记录栈的 bucket 与状态机。其他 `lambda` 命令都读该文件，因此请在同一目录、同一 `--stack-name` 下运行，否则会因「无栈状态」停止。为升级而重新部署会覆盖同一文件。命令会校验文件字段，并拒绝符号链接状态文件。上传只会进入状态文件中状态机所属 AWS 账户拥有的 bucket，因此他人项目中的状态文件无法把项目送到对方的 bucket。

`deploy` 之后可渲染任意项目：

```bash
hyperframes lambda render ./my-project --width 1920 --height 1080 --wait
```

`--wait` 会阻塞并流式输出各分块进度与累计成本；去掉该标志可 fire-and-forget，再按需用 `hyperframes lambda progress <renderId>` 轮询。

完整标志文档见 [CLI 参考](../packages/cli.md#hyperframes-lambda)。

#### 用 `sites create` 预置项目

每次不带 `--site-id` 的 `lambda render` 都会哈希项目树并对照 bucket 检查每个文件。对紧密内循环（CI 冒烟、演示流程中的 prompt 迭代），可预置一次并复用上传：

```bash
hyperframes lambda sites create ./my-project
# → Site ID: a1b2c3d4e5f6g7h8（内容寻址）

hyperframes lambda render ./my-project --site-id=a1b2c3d4e5f6g7h8 \
  --width 1920 --height 1080 --wait
```

`siteId` 通过对项目树的 SHA-256 做内容寻址。site 是较小的 `sites/<siteId>/files.json`，列出每个文件路径与 SHA-256。文件本身在 bucket 的 `cas/sha256/` 下各存一份，由所有 site 与渲染共享，因此其他项目已上传的文件不会再次上传。同一 `--site-id` 可传给任意多次 `lambda render`。

栈的 bucket 对 `cas/sha256/` 下对象在最后一次写入 30 天后过期（`ExpireSharedContent` 生命周期规则）。每次渲染或 `sites create` 复用至少 7 天前的文件时会原地重写，因此使用中的文件不会过期。若 site 的文件已过期，`lambda render --site-id` 会在项目目录副本仍匹配时从项目目录重新上传。否则，或当 `renderToLambda` 有 `siteHandle` 但没有 `projectDir` 时，渲染会在开始前以 `SITE_FILES_MISSING` 停止；请再运行 `sites create` 恢复。

#### 从仅部署 x86 的版本升级

`lambda deploy` 现在默认在 arm64 容器镜像函数上运行 plan 与 render chunk；audio 与 assemble 仍在 x86 函数上。在不带 `--video-arch` 的情况下重新部署现有栈会迁到 arm64 并添加 `<stack>-video` ECR 仓库。要保持 x86，每次 deploy 都传 `--video-arch x86_64`。`--chrome-source chrome-headless-shell` 也需要 `--video-arch x86_64`，因为 arm64 镜像由 sparticuz handler ZIP 构建。arm64 镜像本身运行 Chrome for Testing 的 linux-arm64 `chrome-headless-shell`，与 `--chrome-source` 无关。

#### 从共享内容存储之前版本升级

- **在升级启动渲染的 CLI 或 SDK 之前先重新部署栈。** 更早版本部署的栈无法读取 `files.json` site。CLI 与 `renderToLambda` 会先检查状态机，在上传前以 `STACK_TOO_OLD` 停止；请运行 `hyperframes lambda deploy`（或用同版本重新部署 SAM 模板或 CDK construct）后再渲染。
- **现有 site id 仍可用。** 当缺少 `sites/<siteId>/files.json` 时，渲染会使用旧版该 site 的 `project.tar.gz`。若两者都不存在，渲染以 `SITE_NOT_FOUND` 停止并命名两个 key；请再运行 `sites create`。
- **每个项目会再上传一次。** site id 方案已变（现也覆盖符号链接文件），因此升级后每个项目的首次 `sites create` 或 `lambda render` 会返回新 site id 并上传一次文件。

### 路径 2 — 直接 SAM 部署

若要在部署前阅读 CloudFormation，或需要自定义拓扑（额外告警、SNS 订阅、KMS 密钥等），可直接对 `examples/aws-lambda/template.yaml` 的模板调用 SAM：

```bash
cd packages/aws-lambda
bun run build:zip                     # 生成 dist/handler.zip
cd ../../examples/aws-lambda
sam deploy \
  --stack-name=hyperframes-prod \
  --region=us-east-1 \
  --resolve-s3 \
  --capabilities CAPABILITY_IAM \
  --no-confirm-changeset \
  --parameter-overrides ChromeSource=sparticuz ReservedConcurrency=8
```

模板会输出三个启动渲染所需的 CloudFormation 输出：

- `RenderBucketName` — 存放 plan tarball、各分块输出与最终渲染的 S3 bucket。
- `RenderStateMachineArn` — 编排 Plan → Map → Assemble 的 Step Functions 标准工作流。
- `RenderFunctionArn` — 状态机分发的单个 Lambda 函数。

> **警告**
>
> SAM 模板中 `ReservedConcurrency` 默认为 `-1`（未预留），与路径 1 CLI 相同：每次渲染最多运行账户未预留并发的 90%。设置该值可限制同时运行的分块数。

### 路径 3 — CDK construct

已在用 CDK 的用户可使用 `@hyperframes/aws-lambda` 包导出的 `HyperframesRenderStack` L2 construct，拓扑与 SAM 模板相同：

```ts
import { App, CfnOutput, Stack } from "aws-cdk-lib";
import { HyperframesRenderStack } from "@hyperframes/aws-lambda/cdk";

const app = new App();
const stack = new Stack(app, "MyApp");
const render = new HyperframesRenderStack(stack, "Render", {
  projectName: "hyperframes",
  lambdaMemoryMb: 10240,
  reservedConcurrency: 8,
  chromeSource: "sparticuz",
});

new CfnOutput(stack, "RenderBucketName", { value: render.bucket.bucketName });
new CfnOutput(stack, "StateMachineArn", { value: render.stateMachine.stateMachineArn });
```

`aws-cdk-lib` 与 `constructs` 声明为 `@hyperframes/aws-lambda` 的**可选 peer dependencies**，因此只需 SDK 的消费者不必承担 CDK 导入成本。

construct 暴露 `.bucket`、`.renderFunction` 与 `.stateMachine`，便于挂接仪表板、SNS 主题或其他 AWS 资源，而无需自行推导 ARN。

## IAM 权限

CLI 内置 IAM 引导，避免首次部署「User is not authorized to perform iam:CreateRole」：

```bash
# 打印内联策略文档，附到运行 CLI 的 IAM 用户。
hyperframes lambda policies user

# 打印 CloudFormation 服务角色的 { TrustRelationship, InlinePolicy }。
hyperframes lambda policies role

# 校验入库策略仍覆盖 CLI 需求（缺失时非零退出）。
hyperframes lambda policies validate ./infra/iam/hyperframes-deploy.json
```

用自己的角色调用 SDK `renderToLambda` 的代码，除 `states:StartExecution` 与 bucket 上的 S3 读写外，还需要状态机上的 `states:DescribeStateMachine`：每次渲染会读定义以确认栈足够新。

生成的文档对 CLI 所需操作集授予 `Resource: "*"`。首次成功部署后可将 `Resource` 收窄到已部署 ARN——按上文 CloudFormation 输出可预测。在 CI 中运行 CLI 的采用者通常将策略文档入库，并在部署前运行 `policies validate` 以发现漂移。

## 成本形态

Lambda 渲染按 GB-秒（Lambda 计费时长 × 配置内存）计费，另加 Step Functions 标准工作流极小的按状态转换费。`hyperframes lambda progress` 暴露运行累计：

```bash
hyperframes lambda progress my-render-id
# Status:    SUCCEEDED
# Progress:  100%
# Frames:    480 / 480
# Lambdas:   5
# Cost:      $0.0214 (Lambda $0.0210 + SFN $0.0004)
# Output:    s3://hyperframes-renders/.../output.mp4
```

成本数字为估算：Lambda 时长来自 handler 结果，不含 S3 传输。实际支出请以 AWS 账单为准。

## 故障排除

### `sam deploy` 失败并提示「Stack already exists」

传入首次使用的同一 `--stack-name`。SAM 幂等——在已有栈上重跑会变为无操作或就地更新。

### `User is not authorized to perform iam:CreateRole`

运行 `lambda deploy` 的 IAM 凭据无权创建 CloudFormation 所需的服务角色。运行 `hyperframes lambda policies user` 并将打印的策略附到 IAM 用户（或用 `policies role` 输出请管理员创建部署角色）。

### `Lambda function failed: PLAN_HASH_MISMATCH`

Step Functions 调用的 `renderChunk` 的 plan hash 与 S3 上 planDir 不一致。几乎总是本地 `plan()` 构建与已部署 Lambda ZIP 的 producer 版本不同。重新运行 `hyperframes lambda deploy`（会重建 ZIP）并重新渲染。

### `Lambda function failed: BROWSER_GPU_NOT_SOFTWARE`

handler 启动了 Chromium，但运行时探测发现非 SwiftShader GL 后端。硬件 GL 在分块边界上非确定性，因此分布式渲染在运行时镜像/启动标志层拒绝（而非 composition 层）。重建 handler ZIP 并重新部署：

```bash
bun run --cwd packages/aws-lambda build:zip
hyperframes lambda deploy --stack-name=<your-stack>
```

构建流水线固定 `@sparticuz/chromium` 与 Chrome 标志（`--use-gl=swiftshader --use-angle=swiftshader`），新鲜部署几乎总能解决。若仍存在，栈的 Lambda 可能指向旧 handler ZIP——`lambda deploy` 总会重建，重跑即可。

### 渲染长时间停在 `RUNNING`

常见原因是多分块渲染上的 Lambda 冷启动链。Map 状态的预留并发限制并行分块数——若 `--concurrency=4` 而渲染有 16 个分块，状态机会每批 4 个处理。`hyperframes lambda progress <id>` 显示飞行中的调用数。

若超过 10 分钟无进展，在 AWS 控制台查看 Step Functions 执行——失败的 Lambda 调用包含类型化错误名（`FONT_FETCH_FAILED`、`FFMPEG_VERSION_MISMATCH` 等），会短路状态机。

### 长视频规划超时

在失败的调用的 CloudWatch 日志中区分 Plan 与 RenderChunk。当前版本中，`VIDEO_EXTRACTION_FAILED` 且 `ffmpeg_timeout` 表示提取在配置间隔内未产生新帧，默认 300,000 ms。帧进展会重置该计时器，因此持续产帧时提取可超过五分钟。常规划帧提取将长范围拆成最多两分钟一段，含可变帧率源。

Plan v2 在短时序探测后，将符合条件的恒定帧率 SDR 提取留给分块 worker。可变帧率源与必需的 HDR 色彩转换仍在 Plan 期间提取；已弃用的 v1 路径也在 Plan 期间提取视频。更小的分块或更高的 `maxParallelChunks` 可减少每块工作，但无法拆分仍在 Plan 发生的提取。

若日志显示慢提取需要更长帧间隔，且工作 fit 在 Lambda 调用预算内，在运行失败阶段的已部署函数上提高 `FFMPEG_PROCESS_TIMEOUT_MS`。默认 arm64 部署用 video 函数跑 Plan 与 RenderChunk。仅在运行 `lambda render` 的终端设置该变量不会配置远端函数。CDK 用户可在部署前在 construct 的 render 函数上配置。此处 `render` 为上文 CDK 示例中的 `HyperframesRenderStack` 实例：

```ts
render.renderFunction.addEnvironment("FFMPEG_PROCESS_TIMEOUT_MS", "600000");
```

这允许提取在无新帧时等待十分钟。每次 Plan、RenderChunk 与 Assemble 调用仍须在各自配置的 Lambda 超时内完成（最多 15 分钟），包括下载、处理、上传，并 fit `/tmp` 存储。在 CloudWatch 测量失败阶段的耗时与存储。

若规划无法 fit，将 composition 拆成更短、帧对齐的项目，分别渲染再合并结果。根据测得的规划时间选分段长度。没有固定最大视频长度：分辨率、帧率、编解码器与 Lambda 资源都会影响提取时间。

### 拆除未收回 S3 存储

渲染 bucket 创建时 CloudFormation 删除策略为 `Retain`——`hyperframes lambda destroy`（或 `sam delete`）会拆掉函数与状态机，但 bucket 保留。这是有意的：避免重新部署时丢失最终 MP4。要完全收回存储，请在 AWS 控制台或通过 `aws s3 rb` 清空并删除 bucket。

默认 arm64 部署的栈还有 ECR 仓库 `<stack>-video`，存放 video 函数镜像。`hyperframes lambda destroy` 会在栈之后删除它。

### `STACK_TOO_OLD`

栈由无法读取本版 site 的早期版本部署。请重新部署（`hyperframes lambda deploy`）后再渲染。见[从共享内容存储之前版本升级](#从共享内容存储之前版本升级)。

### `SITE_FILES_MISSING` 或 `SITE_NOT_FOUND`

`SITE_FILES_MISSING`：site 的部分文件在 `cas/sha256/` 中 30 天未使用后过期。从创建 site 时的项目目录渲染，或再运行 `sites create`。`SITE_NOT_FOUND`：bucket 下该 id 两种格式都没有 site；再运行 `sites create` 并使用打印的 id。

## 当前限制

- 无完成 webhook。请用 `hyperframes lambda progress` 轮询或观察 Step Functions 执行。
- 无 Lambda 专用 composition 发现动词。将 `lambda render` 指向含 `index.html` 的项目目录。
- 每个 `--region` 是独立栈。未内置跨区域故障转移。
- 分布式 AWS 路径仅 SDR。
- Plan v2 在短时序探测后，将符合条件的恒定帧率 SDR 视频提取留给各 render chunk。每块只提取它显示的帧。在 10,240 MB 函数上，26 分钟 576×1024 24 fps H.264 片段约 20 秒完成规划。每块只从 bucket 读取其显示视频的字节范围。可变帧率源与必需的 HDR 色彩转换仍须在 Plan 期间提取。常规划帧提取使用最多两分钟一段，含可变帧率源；`FFMPEG_PROCESS_TIMEOUT_MS` 限制提取在无新帧时能持续多久。超时配置与无法 fit 的作业拆分见[长视频规划超时](#长视频规划超时)。
- Plan、各 RenderChunk 与 Assemble 须在各自配置的 Lambda 超时内完成（最多 15 分钟），并 fit 函数 `/tmp` 存储。对长渲染，提高 `--max-parallel-chunks`（SDK 中为 `maxParallelChunks`），使每块覆盖更少帧。

## 相关主题

- [在 Lambda 上渲染由变量驱动的模板](templates-on-lambda.md)
- [使用 AWS Lambda 包](../packages/aws-lambda.md)
- [选择其他渲染路径](overview.md)
- [迁移到 HyperFrames Lambda](migrating-to-hyperframes-lambda.md)

---

**原文：** [AWS Lambda](https://hyperframes.heygen.com/deploy/aws-lambda)  
**源文件：** `_raw/deploy__aws-lambda.md`
