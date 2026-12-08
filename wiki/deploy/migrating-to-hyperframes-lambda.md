# 迁到 HyperFrames Lambda

> 给从另一「一键部署」视频渲染器迁来的采用者的并排对照。

若你已在跑另一种用一条命令部署无服务器视频渲染器的框架，肌肉记忆可干净迁移：单次 `deploy` 供应栈，单次 `render` 启动渲染，单次 `progress` 轮询，单次 `destroy` 拆除栈。本页把你现有概念映射到 HyperFrames 等价物，让你把迁移精力花在真正不同的部分，而不是重新学工作流。

## 概念映射

| 在你当前框架中调用… | 在 HyperFrames 中调用…                                           | 说明                                                                  |
| ------------------- | ---------------------------------------------------------------- | --------------------------------------------------------------------- |
| 一键部署命令        | `hyperframes lambda deploy`                                      | 构建 `packages/aws-lambda/dist/handler.zip` 并跑 `sam deploy`。幂等。 |
| 一键 site 上传      | `hyperframes lambda sites create ./project`                      | 内容寻址文件列表；已在 bucket 共享存储中的文件会跳过。                |
| 触发渲染            | `hyperframes lambda render ./project --width 1920 --height 1080` | 立即返回 `renderId`；加 `--wait` 流式输出每 chunk 进度。              |
| 轮询渲染进度        | `hyperframes lambda progress <renderId>`                         | 同一响应含累计费用。                                                  |
| 拆除                | `hyperframes lambda destroy`                                     | S3 bucket 为 `Retain`——部署指南中有说明。                             |
| 打印/校验 IAM 策略  | `hyperframes lambda policies user`/`role`/`validate`             | 把 `validate` 接到 CI，在下次部署失败前捕获策略漂移。                 |

## Composition 格式

若当前框架是 **基于 React 的**，你写 JSX 组件，在 `Composition` 中注册，渲染器在渲染时编译它们。

在 HyperFrames 中，**composition 是普通 HTML 文件**。Composition 元素声明其 ID 与画布，clip 声明自己的时间。没有 JSX 编译步骤。

```html
<!doctype html>
<html lang="en">
  <body>
    <div
      id="stage"
      data-composition-id="intro"
      data-start="0"
      data-width="1920"
      data-height="1080"
      data-duration="10"
      data-fps="30"
      data-no-timeline
    >
      <h1 id="title" class="clip" data-start="0" data-duration="10" data-track-index="0">Hello</h1>
    </div>
  </body>
</html>
```

对框架无关的动画，HyperFrames 为一等适配 GSAP、Anime.js、CSS keyframes、Lottie、Three.js 与 Web Animations API——见 [Concepts](../concepts/index.md) 与各 skill 文档。

## 渲染配置

多数采用者的渲染配置可直接映射：

| 概念                     | HyperFrames 等价物                                               | 所在位置                                                                                                                                                                                                             |
| ------------------------ | ---------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `fps`                    | `--fps=30`（CLI）或 `config.fps`（SDK）                          | 仅 24、25、30、60——非整数 NTSC 有理数是仅进程内功能。                                                                                                                                                                |
| `width` / `height`       | `--width` / `--height` 标志，或 `config.width` / `config.height` | 偶整数 ≤ 7680（yuv420p 对齐）。                                                                                                                                                                                      |
| `codec: 'h264' / 'h265'` | `--codec=h264` 或 `--codec=h265`（仅 mp4）                       | h265 用 libx265 与 closed-GOP keyint 参数，使分 chunk 的 concat-copy 无损往返。                                                                                                                                      |
| 输出格式                 | `--format=mp4 / mov / webm / png-sequence`                       | webm 用 libvpx-vp9 + closed-GOP concat-copy。分布式模式仍在规划时拒绝 HDR mp4。                                                                                                                                      |
| 质量预设                 | `--quality=draft / standard / high`                              | 映射到 ffmpeg 编码器预设。                                                                                                                                                                                           |
| 按帧的 chunk 大小        | `--chunk-size=240`（默认：auto）                                 | 默认每个 chunk 规模化到在 Lambda 超时内完成并留余量；做不到的渲染在规划时以 `CHUNK_EXCEEDS_WORKER_TIMEOUT` 失败。                                                                                                    |
| 最大并行 chunk           | `--max-parallel-chunks=16`（默认：auto）                         | 默认跨部署的 `--concurrency`（或账户未预留并发的 90%）一轮；当 chunk 会跑超 Lambda 超时时加宽。                                                                                                                      |
| 每 chunk 帧上限          | `--target-chunk-frames=N`（可选）                                | 限制每 chunk 帧数，使长视频上一个 chunk 不会跑过 Lambda 的 15 分钟上限：规划器增加 chunk（至多 `--max-parallel-chunks`）以保持每个 ≤ `N`，短视频仍合并为更少 chunk。是上限而非固定大小；设了 `--chunk-size` 时忽略。 |
| Bitrate / CRF            | SDK 中的 `config.bitrate` 或 `config.crf`                        | 互斥；当前 Lambda CLI 不暴露这两个字段。                                                                                                                                                                             |

## Variables（inputProps）

渲染时载荷——有些框架叫 `inputProps`，HyperFrames 叫 `variables`——同构。在根 `[data-composition-id]` 元素上通过 `data-composition-variables` 声明 composition 的 variable 形状，再在本地用 `hyperframes render --variables '{...}'` 或在 Lambda 面上用 `hyperframes lambda render --variables` 传入每次渲染的值。Lambda 执行输入限 256 KiB，因此大资源用 URL 引用，不要嵌入 base64。

完整映射——`defaultProps` → 声明、`useCurrentFrame()` + `props.<x>` → `__hyperframes.getVariables().<x>`、`renderMediaOnLambda({ inputProps })` → `renderToLambda({ config: { variables } })`——见 [Templates on Lambda](./templates-on-lambda.md#从-remotion-lambda-inputprops-迁移)。

## HyperFrames 的不同之处

若干领域的约定与可比框架有意不同。先摊开，以免部署中途意外。

### 确定性 Chrome 路径是强制的

HyperFrames 在分布式模式下拒绝 `data-gpu-mode="hardware"`——硬件 GL 跨 chunk 边界不确定，且每 chunk 的 concat-copy 假定字节级可复现。进程内选择硬件 GL 的 composition 必须在 Lambda 渲染时去掉。Lambda handler 在规划时触发类型化、不可重试的 `BROWSER_GPU_NOT_SOFTWARE`，在进度输出中容易捕获。

### 字体拉取失败时关闭

`failClosedFontFetch` 在分布式模式下默认开启。引用 HyperFrames 无法拉取的 `font-family` 的 composition 会在规划时失败（`FONT_FETCH_FAILED`），而不是默默回退到操作系统默认字体。若你目前依赖系统字体回退，请通过 `<link rel="stylesheet">` 或 `@fontsource/*` 导入显式列出所需字体。

### 不支持 HDR

`hdrMode: 'force-hdr'` 在规划时被拒绝。HDR 输出请在 Lambda 外使用进程内渲染器。

### webm 使用 closed-GOP VP9

webm 分布式渲染默认走 libvpx-vp9，带 `-g <chunkSize>`、`-keyint_min <chunkSize>`、`-auto-alt-ref 0` 与 `-cpu-used 4`。禁用 alt-ref 是关键：libvpx-vp9 默认的不可显示 alt-ref 帧可落在 GOP 任意位置，从而在 chunk 接缝处破坏 concat-copy。Closed-GOP 在每个 chunk 边界强制关键帧，使 `ffmpeg -f concat -c copy` 无损往返。输出为 `yuva420p` 以保留 alpha。音频以 Opus 混入。

分布式 WebM 可能比同一 composition 单次渲染更大，因为 closed-GOP 编码强制更多关键帧。VP9 编码速度由 `PRODUCER_VP9_CPU_USED`（`-8` 到 `8`）控制；对质量敏感或长 WebM 用更低值，当墙钟编码时间比压缩效率更重要时用更高值。在选择路径前用实际 composition 基准本地与分布式渲染。

### 状态文件默认本地

`hyperframes lambda deploy` 写入 `<cwd>/.hyperframes/lambda-stack-<name>.json`，以便后续动词不必再推导 bucket / state-machine ARN。两个 worktree 产生两个不同状态文件。共享栈的 CI worker 部署一次并把文件拷进每个检出，或每次调用显式传 `--stack-name`。CLI 拒绝作为符号链接的状态文件或 `.hyperframes` 文件夹。

### IAM 策略是先打印再收窄

`hyperframes lambda policies user/role` 发出的默认策略文档使用 `Resource: "*"`，因为 CloudFormation 栈在每个采用者首次部署时创建新 ARN。首次成功部署后，把 `Resource` 收窄到已部署 ARN——可从 CFN 输出预测。CI 用户通常把收窄后的策略检入源控，并在每次预部署门禁跑 `hyperframes lambda policies validate ./infra/policy.json`。

## 迁移清单

1. **盘点**要迁移的 composition。过滤掉需要 HDR 的——那些暂时留在当前框架。webm 渲染通过 closed-GOP VP9 + concat-copy 分布式（见上文 webm 节）。
2. **翻译**每个 composition 为普通 HTML。[Concepts](../concepts/index.md) 页覆盖 data-attribute 约定；安装 skills（`npx hyperframes skills update`）也会让 Claude / Cursor / Codex 知晓——从 `/hyperframes` 开始，它携带 composition 约定并指向 `references/format.md` 细节。
3. **接入**新 composition 到构建管线，与旧的并行。HyperFrames 不需要外部 bundler——可直接对 HTML 跑 `npx hyperframes preview`。
4. **部署**到单独 AWS 账户或先用 `--stack-name=hyperframes-staging`。用 `--wait` 跑真实渲染；校验输出字节。
5. **把策略加进 CI。** `hyperframes lambda policies user > infra/iam/hyperframes.json`，然后每个 PR 上 `hyperframes lambda policies validate infra/iam/hyperframes.json`。
6. **切换**现有自动化到新渲染端点。在一个发布周期内验证滚动渲染前保持旧部署存活，然后 `hyperframes lambda destroy` 拆除暂存栈并退役先前那套。

## 非 Lambda 运行时

若你并不特别想要 Lambda，同一套 `@hyperframes/producer/distributed` 原语可在任何有 Node + Chrome + ffmpeg + S3 的地方运行。参考 Dockerfile 在 `examples/k8s-jobs/Dockerfile.example`，适用于：

- Google Cloud Run Jobs
- Azure Container Apps Jobs
- AWS ECS Fargate
- Kubernetes Jobs / Argo Workflows
- 强壮 VM 上的普通 Docker

自行构建——我们不向 registry 发布 Docker 镜像。Dockerfile 有内联文档，烘焙 Node 22 + chrome-headless-shell + ffmpeg + 你检出上的 producer 版本。

## 相关主题

- [在 AWS Lambda 上部署 HyperFrames](./aws-lambda.md)
- [在 Lambda 上渲染模板](./templates-on-lambda.md)
- [使用更低层的 Producer 管线](../packages/producer.md)
- [HyperFrames FAQ](../faq.md)
- [为 HyperFrames 做贡献](../contributing.md)
- [HyperFrames vs Remotion](../guides/hyperframes-vs-remotion.md)

---

**原文：** [Migrating to HyperFrames Lambda](https://hyperframes.heygen.com/deploy/migrating-to-hyperframes-lambda)  
**源文件：** `_raw/deploy__migrating-to-hyperframes-lambda.md`
