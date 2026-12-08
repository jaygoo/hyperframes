# 在 Lambda 上渲染模板

> 用不同 variable 值渲染同一 HyperFrames composition，可单个或从 JSONL 批量。

HyperFrames 模板是声明了 variables 的 composition。同一项目可不改写 HTML 就产出许多视频。

本指南在部署 [AWS Lambda 渲染栈](./aws-lambda.md) 之后使用。

## 声明输入

在文档上声明 variables，再在 composition 中绑定。下例暴露标题与强调色：

```html
<!doctype html>
<html
  data-composition-variables='[
    {"id":"title","type":"string","label":"Headline","default":"Welcome"},
    {"id":"accent","type":"color","label":"Accent","default":"#6d5dfc"}
  ]'
>
  <body>
    <div
      id="stage"
      data-composition-id="welcome"
      data-start="0"
      data-width="1920"
      data-height="1080"
      data-duration="5"
      data-no-timeline
      style="color:var(--accent)"
    >
      <h1 data-var-text="title">Welcome</h1>
    </div>
  </body>
</html>
```

每种类型与绑定方法见 [Variables](../concepts/variables.md)。

## 本地测试

使用云基础设施前，先渲染一份真实载荷：

```bash
hyperframes render ./my-template \
  --variables '{"title":"Hello Ada","accent":"#ff4d67"}' \
  --strict-variables \
  --output renders/ada-preview.mp4
```

`--strict-variables` 拒绝未声明键与类型错误的值。

## 在 Lambda 上渲染一个版本

```bash
hyperframes lambda render ./my-template \
  --width 1920 \
  --height 1080 \
  --variables '{"title":"Hello Ada","accent":"#ff4d67"}' \
  --output-key renders/ada.mp4 \
  --wait
```

没有 `--wait` 时，命令返回 render ID。稍后用以下命令检查：

```bash
hyperframes lambda progress <render-id>
```

## 复用项目上传

`lambda render` 可为每次调用上传项目。对重复渲染，先创建一次内容寻址 site：

```bash
hyperframes lambda sites create ./my-template
```

后续渲染传入返回的 ID：

```bash
hyperframes lambda render ./my-template \
  --site-id <site-id> \
  --width 1920 \
  --height 1080 \
  --variables '{"title":"Hello Lin"}'
```

未变项目保持同一 site ID，并跳过再次 S3 上传。

## 批量渲染

每行一个 JSON 对象。`outputKey` 必需；`variables` 与 `executionName` 可选。

```jsonl
{"outputKey":"renders/ada.mp4","variables":{"title":"Hello Ada","accent":"#ff4d67"}}
{"outputKey":"renders/lin.mp4","variables":{"title":"Hello Lin","accent":"#36b37e"}}
```

启动批量：

```bash
hyperframes lambda render-batch ./my-template \
  --batch ./recipients.jsonl \
  --width 1920 \
  --height 1080 \
  --max-concurrent 10
```

命令上传项目一次，并为每行输入返回一行 manifest。启动某一行失败不会丢弃其他已启动的渲染。

不启动 AWS 执行地校验文件：

```bash
hyperframes lambda render-batch ./my-template \
  --batch ./recipients.jsonl \
  --width 1920 \
  --height 1080 \
  --strict-variables \
  --dry-run \
  --json
```

## 保持 variables 小

完整 Step Functions Standard 执行输入限 256 KiB。HyperFrames 在启动执行前检查。

Variables 用于 JSON 数据。图片、音频与视频分开存放，传 URL 而非 base64 内容。

```json
{
  "title": "Hello Ada",
  "avatarUrl": "https://cdn.example.com/avatars/ada.png"
}
```

## 从 Remotion Lambda inputProps 迁移

HyperFrames variables 扮演 Remotion Lambda 渲染中 `inputProps` 的角色：

| Remotion 模式           | HyperFrames 等价物                                               |
| ----------------------- | ---------------------------------------------------------------- |
| `defaultProps`          | `data-composition-variables` 中的 `default`                      |
| `inputProps`            | `--variables` 或 SDK 渲染配置的 `variables`                      |
| `props.title`           | `data-var-text="title"`、CSS variable，或 `getVariables().title` |
| `renderMediaOnLambda()` | `renderToLambda()`                                               |

在 composition 中声明允许的值，只传每次渲染的数据，并把大媒体留在执行载荷外。迁移时用 `--strict-variables`，让旧的或拼错的输入在渲染开始前失败。

## 控制并发

三层设置控制不同层次：

| 设置                                   | 控制                             |
| -------------------------------------- | -------------------------------- |
| `lambda deploy --concurrency`          | 已部署 Lambda 函数的最大并发调用 |
| `lambda render --max-parallel-chunks`  | 单次渲染使用的最大 chunk worker  |
| `lambda render-batch --max-concurrent` | 批量命令并发启动的最大渲染执行数 |

先保守起步，用真实 composition 测量后再提高。

## 使用 SDK

对后端服务，`@hyperframes/aws-lambda/sdk` 暴露 `deploySite`、`renderToLambda` 与 `getRenderProgress`。当前类型与可运行示例见 [AWS 包参考](../packages/aws-lambda.md)。

## 相关主题

- [部署 AWS Lambda 栈](./aws-lambda.md)
- [使用 AWS Lambda 包](../packages/aws-lambda.md)
- [理解 composition variables](../concepts/variables.md)
- [迁到 HyperFrames Lambda](./migrating-to-hyperframes-lambda.md)
- [品牌、模板与分镜](../prompting/design-systems.md)
- [CLI](../packages/cli.md)

---

**原文：** [Render templates on Lambda](https://hyperframes.heygen.com/deploy/templates-on-lambda)  
**源文件：** `_raw/deploy__templates-on-lambda.md`
