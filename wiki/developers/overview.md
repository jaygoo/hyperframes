# HyperFrames 如何融入应用

> 在选择集成方式前，先理解 composition 约定、编辑表面、Player、CLI 与渲染层。

基于 HyperFrames 构建，意味着把可编辑的 HTML composition 作为自动化、播放、编辑与渲染的共享源。

## 从 composition 约定开始

Composition 是有限 HTML 文档，带有显式视口、定时 clip、媒体，以及零个或多个可 seek 的动画运行时。

```html
<!doctype html>
<html lang="en">
  <body>
    <div
      id="main"
      data-composition-id="intro"
      data-start="0"
      data-duration="5"
      data-width="1920"
      data-height="1080"
      data-no-timeline
    >
      <img
        id="product"
        class="clip"
        data-start="0"
        data-duration="5"
        data-track-index="1"
        src="./assets/product.png"
      />
    </div>
  </body>
</html>
```

运行时读取时间属性，并控制 clip 可见性与媒体播放。当 composition 使用动画运行时，HyperFrames 也会 seek 其已注册时间线。HTML 仍可用普通 Web 工具检查与编辑。

生成 composition 或构建新创作表面时，使用 [composition 与 schema 参考](../reference/html-schema.md)。

## 选择最小集成表面

| 应用必须做什么               | 从这里开始                 | 第一个有用结果                       |
| ---------------------------- | -------------------------- | ------------------------------------ |
| 校验、预览、渲染或自动化项目 | CLI                        | 检查并渲染一个已知项目               |
| 查询并更改 composition HTML  | SDK                        | 找到一个元素、改它并保存             |
| 嵌入可 seek 的 composition   | Player                     | 在页面中播放并 seek 一个 composition |
| 构建编辑器                   | SDK + Player               | 编辑源码并在实时预览中反映           |
| 从 Node 服务渲染             | Producer                   | 把一个 composition 变成编码文件      |
| 控制帧捕获或构建渲染基础设施 | Engine                     | 从可 seek 页面捕获精确帧             |
| 运行托管或分布式渲染         | Cloud、Lambda 或 Cloud Run | 提交一个项目并取回结果               |

CLI 已能完成整件事时，不要从渲染引擎开始。应用只需播放时，不要加 SDK。

## CLI：操作完整项目

CLI 是最高层技术表面。它创建项目、打开 Studio、校验 composition、捕获审阅帧、渲染文件、发布项目，并驱动云渲染后端。

```bash
npx hyperframes check
npx hyperframes render --output video.mp4
```

日常命令见 [CLI 指南](./cli.md)；标志与自动化见[完整 CLI 参考](../packages/cli.md)。

## SDK：检查与编辑

`@hyperframes/sdk` 打开 composition HTML，为元素给出稳定 `data-hf-id`，应用类型化编辑操作，发出 JSON patch，支持 undo/redo，并通过 adapter 持久化。

```ts
import { openComposition } from "@hyperframes/sdk";

const html = `<div class="clip" data-start="0" data-duration="5"
  data-hf-id="hf-title">Old title</div>`;

const comp = await openComposition(html);
comp.setText("hf-title", "A new title");
const updatedHtml = comp.serialize();
```

适用于 agent、后端任务、自定义编辑器、版本化模板系统，或任何必须改源码而不只是播放的应用。

从 [SDK quickstart](../sdk/quickstart.md) 开始。

## Player：嵌入与 seek

`@hyperframes/player` 是 Web 组件，在隔离 iframe 中加载 composition，并暴露类视频的播放控件。

```html
<script
  type="module"
  src="https://cdn.jsdelivr.net/npm/@hyperframes/player/dist/hyperframes-player.js"
></script>

<hyperframes-player src="/compositions/intro.html" controls></hyperframes-player>
```

用其 JavaScript API 播放、暂停、seek、改播放速率，并监听时间线事件。它不编辑或渲染 composition。

见 [Player 参考](../packages/player.md)。

## 渲染：选择需要的层

- **CLI** — 完整的本地与自动化渲染。
- **Producer** — Node 渲染管线：捕获、编码与音频混音。
- **Engine** — 更低层的可 seek 页面捕获与精确帧控制。
- **Managed cloud** — 托管渲染，无需运维 Chrome 或 FFmpeg。
- **AWS Lambda 或 Google Cloud Run** — 你部署并控制的基础设施。

多数应用应从 CLI 或 Producer 开始。仅在构建专门捕获或渲染系统时再碰 Engine。

用[渲染基础设施](../deploy/overview.md)比较托管、本地与自管路径。

## 完整心智模型

```text
composition → inspect or edit → play or render
```

每个表面都作用于同一源。选择能产生应用所需结果的最小层；仅当更高层真正拿走了你需要的控制时，再往下走。

## 相关主题

- [从 CLI 运行完整项目](./cli.md)
- [用 SDK 编辑 composition HTML](../sdk/quickstart.md)
- [用 Player 嵌入 composition](../packages/player.md)
- [基于 HyperFrames 构建](./index.md)
- [HyperFrames FAQ](../faq.md)
- [HyperFrames 项目如何工作](../concepts/index.md)

---

**原文：** [How HyperFrames fits into an application](https://hyperframes.heygen.com/developers/overview)  
**源文件：** `_raw/developers__overview.md`
