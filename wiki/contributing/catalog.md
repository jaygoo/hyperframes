# 为 Catalog 做贡献

> 向 HyperFrames registry 添加可复用的 block 或 component。

Catalog 由 HyperFrames 仓库中的 registry 生成。你可以贡献一个视觉点子，或构建任何人都能安装的项。

## 选择贡献方式

### 提出点子

打开 [GitHub issue](https://github.com/heygen-com/hyperframes/issues)，附上视觉参考并说明效果在何处有用。屏幕录制、Figma 草图或另一工具中的例子足以起步。

### 构建一项

让你的 agent 使用 `/hyperframes-registry` skill，或按下方同一工作流操作。

## 选择项类型

| 类型      | 用途                               | 必需文件                                                |
| --------- | ---------------------------------- | ------------------------------------------------------- |
| Block     | 有固定尺寸与时长的独立 composition | `registry-item.json` 与 composition HTML                |
| Component | 安装进另一 composition 的片段      | `registry-item.json`、片段 HTML，以及独立的 `demo.html` |

每项在 `registry/blocks/` 或 `registry/components/` 下有自己的目录。给每个元素 ID 加上项名的短缩写前缀，以免作为子 composition 安装时冲突。

```text
registry/blocks/my-block/
  my-block.html
  registry-item.json

registry/components/my-effect/
  my-effect.html
  demo.html
  registry-item.json
```

没有 `demo.html` 的 component 会被 Catalog 预览生成器跳过。

## 定义 manifest

`registry-item.json` 遵循 [registry item schema](https://github.com/heygen-com/hyperframes/blob/main/packages/core/schemas/registry-item.json)。Block 声明 `dimensions` 与 `duration`；component 不得声明。

```json
{
  "$schema": "https://hyperframes.heygen.com/schema/registry-item.json",
  "name": "my-block",
  "type": "hyperframes:block",
  "title": "My Block",
  "description": "What this block does in one sentence",
  "tags": ["category", "subcategory"],
  "dimensions": { "width": 1920, "height": 1080 },
  "duration": 5,
  "params": [
    {
      "key": "--accent",
      "label": "Accent",
      "type": "color",
      "default": "#ff4d4d"
    }
  ],
  "files": [
    {
      "path": "my-block.html",
      "target": "compositions/my-block.html",
      "type": "hyperframes:composition"
    }
  ]
}
```

用 `params` 放某人应能在 Studio 中不改 HTML 就变更的值。支持的控件是 `color`、`text`、`number` 与 `select`。

其他有用的可选字段包括 `author`、`authorUrl`、`relatedSkill`、`registryDependencies`、`license`、`sourcePrompt`、`minCliVersion` 与 `deprecated`。TypeScript registry 类型与现有 manifest 是当前权威。已发布的 JSON schema 校验共享 manifest 字段，但尚未描述仅 block 的 `params` 字段。

### 二进制资源

Registry 直接从仓库提供服务，因此项附带的每个字节会永远留在历史中。Composition 是文本、几乎不占空间；图片、视频、音频与字体则不然。

在 pull request 中照常提交这些资源。合并前，维护者运行 `bun run host:registry-assets <item-name>`，把它们上传到 CDN，给每个 `files[]` 条目加 `url`，并从树中移除字节：

```json
{
  "path": "assets/carousel-images/one.jpg",
  "url": "https://static.heygen.ai/hyperframes-oss/registry-assets/deadbeefdeadbeef.jpg",
  "target": "assets/carousel-images/one.jpg",
  "type": "hyperframes:asset"
}
```

`path` 不变。它仍是相对该项的落盘位置，因此你的 composition HTML、Catalog 预览渲染器与 `hyperframes add` 行为与从前完全一样——只是字节来源变了。键按内容寻址，因此多个项共享的图片只上传一次，变更的图片得到新 URL 而不是陈旧缓存。

### 安装器元数据

用 `registryDependencies` 命名必须先安装的 registry 项。安装器传递解析依赖，并拒绝缺失项或环。引用精确项名，并保持依赖图小。

把 `minCliVersion` 设为支持该项的第一个 CLI 版本。所有已解析项（含依赖）必须在安装任何项文件前通过兼容性检查。不兼容的 CLI 会报告所需版本与升级命令。

当项有替代时，把 `deprecated` 设为短迁移消息。安装器会警告，并仍对现有项目可用。

用标签安装 `npx hyperframes add <tag>` 会刷新 registry 索引与项 manifest，因此已发布标签变更无需等 24 小时缓存过期即可生效。若无法到达 registry，先前缓存的 manifest 仍可作为回退。

```json
{
  "minCliVersion": "0.6.96",
  "registryDependencies": ["grain-overlay"],
  "deprecated": "Use my-block-v2 instead."
}
```

## 为复用而构建

每个 registry 项必须：

- 使用注册在 `window.__timelines` 上的暂停 GSAP 时间线；
- 让 `data-composition-id` 与已注册时间线 ID 匹配；
- 使用带前缀的元素 ID；
- 避免 `Date.now()`、未设种子的 `Math.random()` 与实时动画循环；
- 在任意帧正确 seek；
- 安装到源目录外后仍可用。

一次性例子属于 [Examples](../examples.md)，不属于 Catalog。

## 校验与预览

按用户收到它的方式 lint 该项——挂进真实项目。裸的 `npx hyperframes lint` 无法校验 registry 目录，因为 CLI 查找 `index.html`，而项以 `<name>.html` 或 `demo.html` 发布：

```bash
bun run lint:registry-items my-block
```

要演练完整门禁，把项装进临时项目并在那里运行：

```bash
npx hyperframes init scratch && cd scratch
npx hyperframes add my-block
npx hyperframes check
```

生成 Catalog 页与预览资源：

```bash
npx tsx scripts/generate-catalog-pages.ts
npx tsx scripts/generate-catalog-previews.ts --only my-block
```

这些生成器直接从工作树读取项。`add` 命令不能按名安装未发布的本地项：它从 `hyperframes.json` 中的 registry URL 解析项。在项出现于该 registry manifest 后，从干净项目测试 `npx hyperframes add my-block`。

不要手改生成的项页。修好其 registry manifest 或生成器并重新生成。

以全速观看预览。通过 `check` 证明 composition 有效；不证明运动可读或有用。

| 审阅问题                 | 好的样子                 |
| ------------------------ | ------------------------ |
| 是否有一个视觉主角？     | 第一秒眼睛就知道看哪里   |
| 重要文案能否读一次就懂？ | 信息落地，再在切镜前稳住 |
| 运动是否加速并落稳？     | 不像幻灯片那样匀速漂移   |
| 别人能否改风格？         | 面向品牌的值暴露为参数   |
| 是否真正可复用？         | 解决重复出现的制作问题   |

## 打开 pull request

包含：

- 项目录；
- `registry/registry.json` 中的对应条目；
- 重新生成的 Catalog 输出；
- 来自 `npx hyperframes share` 的视频审阅链接（从预览项目运行，并选择包含审阅者的受众）；
- 何时使用、有用时长范围，以及任何已知陷阱。

外部贡献者应附上预览 MP4。维护者会发布最终 Catalog 媒体。HeyGen 贡献者可在预览审阅后使用 `scripts/upload-docs-images.sh`，且从只持有重新生成媒体的检出运行，而不是从贡献者分支。脚本只发布常规文件；若 `docs/images/` 下有任何符号链接会停止。

## 相关主题

- [Catalog](https://hyperframes.heygen.com/catalog)
- [为 HyperFrames 做贡献](../contributing.md)
- [安装与更新 agent skills](../guides/skills.md)

---

**原文：** [Contribute to the Catalog](https://hyperframes.heygen.com/contributing/catalog)  
**源文件：** `_raw/contributing__catalog.md`
