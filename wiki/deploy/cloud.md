# 云渲染

> 在 HeyGen 托管云上渲染，无需部署自己的基础设施。

当你希望得到成品文件、又不想安装 Chrome 或 FFmpeg，也不想维护 AWS 或 Google Cloud 基础设施时，使用托管云渲染。

## 渲染项目

登录一次，然后渲染当前项目：

```bash
hyperframes auth login
hyperframes cloud render
```

命令会打包项目、上传、等待渲染，并把成品下载到 `renders/`。

默认不合适时再选 composition 或输出路径：

```bash
hyperframes cloud render . \
  --composition compositions/intro.html \
  --output renders/intro.mp4
```

在有人值守的 SSH 或无头终端中，使用 device flow。在任意浏览器打开显示的 URL 并输入一次性代码：

```bash
hyperframes auth login --device
```

Device login 需要 TTY，在 CI 中会被拒绝。无人值守 agents 与 CI 请改为保存长期 API key：

```bash
echo "$HEYGEN_API_KEY" | hyperframes auth login --api-key
```

凭证优先级与本地替代见[认证与 API keys](../guides/authentication.md)。

## 选择输出

| 选项             | 取值                        | 默认                          |
| ---------------- | --------------------------- | ----------------------------- |
| `--fps`          | 1–240                       | `30`                          |
| `--quality`      | `draft`、`standard`、`high` | `standard`                    |
| `--format`       | `mp4`、`webm`、`mov`        | `mp4`                         |
| `--resolution`   | `1080p`、`4k`               | `1080p`                       |
| `--aspect-ratio` | `16:9`、`9:16`、`1:1`       | 可能时从本地 composition 检测 |

```bash
hyperframes cloud render --quality high --fps 60
hyperframes cloud render --resolution 4k
```

> **警告**
>
> 4K 按 1.5× 计费。

## 检查将上传什么

项目在 200 MB 项目归档限制内时，作为单个 zip 发送。超出时，先省略任何页面、脚本或 variable 未命名的媒体，再按路径把项目命名的最大媒体文件作为 HeyGen assets 上传（一次八个），刚好让其余部分装得下，并以公开、未签名 URL 引用。上传会缓存，因此重新渲染只上传新增或变更媒体。媒体上传时从磁盘流式读取，大文件不必装进内存；在命令准备文件时编辑它会中止运行。开始渲染前检查将上传什么：

```bash
hyperframes cloud render --dry-run
```

需要时把生成或不必要的文件加入 `.hyperframesignore`：

```gitignore
/exports/
/source-masters/
```

不要排除 composition 在渲染时需要的媒体。HyperFrames 已省略常见开发与生成路径，包括 `.git`、`node_modules`、根级 `renders/` 与根级 `snapshots/`。

## 填充模板 variables

使用 composition 声明的 variables：

```bash
hyperframes cloud render \
  --variables '{"title":"Q4 recap","theme":"dark"}' \
  --strict-variables
```

更大载荷用 `--variables-file` 传入 JSON 文件。

对本地项目，variable 校验使用 `--composition` 所选入口，省略时为 `index.html`。`--strict-variables` 在值与该入口声明不匹配时于上传前停止。

第一次上传本地项目的 `hyperframes cloud render` 会打印 `asset_id`。复用它可用不同值渲染同一已上传项目：

```bash
hyperframes cloud render \
  --asset-id asst_abc123 \
  --variables '{"title":"Customer update"}'
```

## 异步运行

提交后不等待，渲染完成时接收 webhook：

```bash
hyperframes cloud render \
  --callback-url https://example.com/hyperframes-hook \
  --no-wait
```

然后按 ID 检查或管理渲染：

```bash
hyperframes cloud list
hyperframes cloud get hfr_abc123
hyperframes cloud delete hfr_abc123
```

自动化重试时传入稳定的 `--idempotency-key`，以便安全重放中断的请求。

## 选择其他渲染器

- 创作时或应由运行命令的机器完成工作时，用 [`hyperframes render`](../guides/rendering.md)。
- 需要拥有渲染基础设施时，用 [AWS Lambda](./aws-lambda.md) 或 [Google Cloud Run](./gcp-cloud-run.md)。
- 需要可用的托管起点而非完整分布式渲染栈时，用[部署模板](../guides/deploy.md)。

每个标志与 JSON 输出形状见 [CLI 参考](../packages/cli.md#hyperframes-cloud)。

## 相关主题

- [比较每条渲染路径](./overview.md)
- [从 CLI 本地渲染](../guides/rendering.md)
- [在自有云账户中运维渲染](./aws-lambda.md)
- [HyperFrames FAQ](../faq.md)

---

**原文：** [Cloud rendering](https://hyperframes.heygen.com/deploy/cloud)  
**源文件：** `_raw/deploy__cloud.md`
