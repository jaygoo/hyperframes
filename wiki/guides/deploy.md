# 部署预览与渲染 API

> 需要托管预览与 MP4 渲染端点时，从官方 Vercel、Cloudflare 或 Modal 模板起步。

HyperFrames 有三套官方托管模板。每一套都在 `<hyperframes-player>` 中预览捆绑的 composition，并在服务端 Chrome 与 FFmpeg 上渲染为 MP4。

这些模板适合小型托管应用。若需要托管渲染、分布式基础设施或 Node 后端，请从 [选择渲染路径](../deploy/overview.md) 开始。

| 模板                                                                        | 渲染运行时            | 输出存储     | 最适合                                    |
| --------------------------------------------------------------------------- | --------------------- | ------------ | ----------------------------------------- |
| [Vercel](https://github.com/heygen-com/hyperframes-vercel-template)         | Vercel Sandbox        | Vercel Blob  | 已部署在 Vercel 上的 Next.js 应用         |
| [Cloudflare](https://github.com/heygen-com/hyperframes-cloudflare-template) | Cloudflare Container  | R2           | 需要容器化渲染器的 Workers 应用           |
| [Modal](https://github.com/heygen-com/hyperframes-modal-template)           | 派生的 Modal Function | Modal Volume | 渲染任务在 Web 请求之外运行的 Python 服务 |

<video aria-label="The four places a render can run, and what each one changes" src="https://static.heygen.ai/hyperframes-oss/docs/images/showcase/render-targets-demo-v1.mp4" poster="https://static.heygen.ai/hyperframes-oss/docs/images/showcase/render-targets-demo-v1.jpg" playsInline preload="metadata" />

本地机器、HeyGen 云、AWS Lambda、Google Cloud Run——各自用途与取舍。未实时执行的部分会在画面上标注。

## Vercel

Vercel 模板是一个 Next.js 应用。其 `/api/render` 路由会恢复已准备好的 Sandbox，运行 `hyperframes render`，把 MP4 上传到 Blob，并返回公开 URL。

[部署 Vercel 模板](https://vercel.com/new/clone?demo-title=HyperFrames+on+Vercel&demo-description=Preview+HTML+video+compositions+in+the+browser+and+render+MP4s+server-side+on+Vercel+Sandbox.&demo-image=https%3A%2F%2Fraw.githubusercontent.com%2Fheygen-com%2Fhyperframes-vercel-template%2Fmain%2Fdocs%2Fpreview.png&demo-url=https%3A%2F%2Fhyperframes-on-vercel.vercel.app&from=templates&project-name=hyperframes-on-vercel&repository-name=hyperframes-on-vercel&repository-url=https%3A%2F%2Fgithub.com%2Fheygen-com%2Fhyperframes-vercel-template&stores=%5B%7B%22type%22%3A%22blob%22%2C%22access%22%3A%22public%22%7D%5D)

部署会开通 Blob 存储。Sandbox 访问使用 Vercel 的运行时身份。请按仓库 README 查看当前账号要求与平台限制。

## Cloudflare

Cloudflare 模板是跑在 Workers 上的 TanStack Start 应用。`RenderContainer` Durable Object 运行渲染器，并把结果流式写入 R2。模板还包含可选的基于提示词的生成，使用访问者自己的 OpenRouter 凭证。

[部署 Cloudflare 模板](https://deploy.workers.cloudflare.com/?url=https://github.com/heygen-com/hyperframes-cloudflare-template)

Cloudflare Containers 需要 Workers Paid 计划。除非你希望访客提交自己的 composition，否则在托管公开演示前请关闭可选的 AI 生成界面。

## Modal

Modal 模板暴露一个 FastAPI 应用。`POST /api/render` 启动独立的渲染函数并返回 call ID；浏览器轮询，直到可从 Modal Volume 取得 MP4。

```bash
uv sync
source .venv/bin/activate
modal setup
modal deploy src/app.py
```

## 使用你自己的 composition

先在本地编写并检查项目：

```bash
npx hyperframes init my-video
cd my-video
npx hyperframes preview
npx hyperframes check
```

然后替换所选模板中捆绑的 composition：

| 模板       | Composition 文件夹            | 选择 composition                                               |
| ---------- | ----------------------------- | -------------------------------------------------------------- |
| Vercel     | `public/compositions/<name>/` | 更新 `lib/preview.ts` 中的 `PREVIEW_COMPOSITION_DIR`           |
| Cloudflare | `public/compositions/<name>/` | 构建或部署时设置 `PREVIEW_COMPOSITION_DIR=compositions/<name>` |
| Modal      | `compositions/<name>/`        | 更新 `src/app.py` 中的 `PREVIEW_COMPOSITION`                   |

若编写的画布不是 1920×1080，还需更新模板中的播放器尺寸。各仓库 README 会标明当前文件。

## 对外暴露端点之前

这些仓库是可运行示例，不是完整的多租户渲染服务。在接受公开渲染请求前，请加入身份验证、请求限制、输入校验与成本控制。任务需要重试、优先级或受控并发时，请加入队列。

若基础设施面向分布式任务设计，请使用 [AWS Lambda](../deploy/aws-lambda.md) 或 [Google Cloud Run](../deploy/gcp-cloud-run.md)。

## 源码

- [Vercel](https://github.com/heygen-com/hyperframes-vercel-template) — Next.js、Sandbox 与 Blob
- [Cloudflare](https://github.com/heygen-com/hyperframes-cloudflare-template) — TanStack Start、Containers 与 R2
- [Modal](https://github.com/heygen-com/hyperframes-modal-template) — FastAPI、派生函数与 Volume 存储

## 相关主题

- [对比所有渲染路径](../deploy/overview.md)
- [在 AWS Lambda 上部署分布式渲染](../deploy/aws-lambda.md)
- [在 Google Cloud Run 上部署分布式渲染](../deploy/gcp-cloud-run.md)
- [修复缓慢的预览或渲染](./performance.md)
- [故障排查](../help.md)

---

**原文：** [Deploy a preview and render API](https://hyperframes.heygen.com/guides/deploy)  
**源文件：** `_raw/guides__deploy.md`
