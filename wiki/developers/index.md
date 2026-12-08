# 基于 HyperFrames 构建

> 为自动化、编辑、播放、渲染或生成 composition 选择最小的 HyperFrames 表面。

<video aria-label="A HyperFrames composition shown through the CLI, SDK, Player, and rendering infrastructure." src="https://static.heygen.ai/hyperframes-oss/docs/images/showcase/journey-developers-v3-v2.mp4" poster="https://static.heygen.ai/hyperframes-oss/docs/images/showcase/journey-developers-v3.jpg" playsInline preload="metadata" />

当你想自己写 composition、自动化项目，或把 HyperFrames 加进另一产品时，走这条路径。若只想让 agent 做视频，从[第一个视频指南](../quickstart.md)开始。

## 自己编写并渲染项目

创建空白项目并在 Studio 中打开：

```bash
npx hyperframes init my-video --example blank
cd my-video
npx hyperframes preview
```

项目就是普通 HTML。Composition 从这样的根开始：

```html
<div
  id="root"
  data-composition-id="main"
  data-start="0"
  data-duration="10"
  data-width="1920"
  data-height="1080"
>
  <div class="clip" data-start="0" data-duration="10" data-track-index="1">
    <!-- Ordinary HTML, CSS, images, and timed media. -->
  </div>
</div>
```

项目模板提供 composition 根、视口与时长。HTML 与 CSS 控制出现什么；`data-*` 属性控制何时出现。项目就绪后：

```bash
npx hyperframes check
npx hyperframes render --output video.mp4
```

## 把 HyperFrames 加进应用

选择能完成任务的最小表面：

- [CLI](./cli.md) — 从脚本或 CI 任务运行检查与渲染。
- [SDK quickstart](../sdk/quickstart.md) — 从应用检查并更改 composition HTML。
- [Player](../packages/player.md) — 嵌入 composition 并控制播放。
- [渲染基础设施](../deploy/overview.md) — 从 Node 服务、托管云或自运维基础设施渲染。

项目级自动化从 CLI 开始。仅当代码必须检查或编辑源码时再加 SDK；仅当页面需要实时播放时再加 Player。Producer 与 Engine 是更低层的渲染层，不是必需设置。

## 理解架构

[开发者概览](./overview.md)说明 composition、CLI、SDK、Player、Producer 与 Engine 如何协作。直接生成源码时使用 [HTML schema](../reference/html-schema.md)。

## 相关主题

- [理解完整应用架构](./overview.md)
- [用 CLI 自动化项目](./cli.md)
- [用 SDK 编辑 composition HTML](../sdk/quickstart.md)
- [什么是 HyperFrames？](../introduction.md)
- [HyperFrames FAQ](../faq.md)
- [从 Remotion 迁到 HyperFrames](../prompting/remotion-migration.md)

---

**原文：** [Build on HyperFrames](https://hyperframes.heygen.com/developers)  
**源文件：** `_raw/developers__index.md`
