# 为 HyperFrames 做贡献

> 搭建仓库、做一次聚焦的变更，并打开 pull request。

## 搭建仓库

```bash
git clone https://github.com/YOUR_USERNAME/hyperframes.git
cd hyperframes
bun install
bun run build
```

HyperFrames 用 Bun 做工作区操作。不要添加 `pnpm-lock.yaml`，也不要替换 `bun.lock`。

处理 UI 或 composition 行为时启动 Studio：

```bash
bun run dev
```

从 monorepo 运行时，Studio 监听 `http://localhost:5190`。

## 检查你的变更

迭代时跑最小相关测试，打开 pull request 前再跑仓库门禁：

```bash
bun run lint
bun run format:check
bun run --filter '*' typecheck
bun run test
```

对 composition，从项目目录跑门禁，或传入路径：

```bash
npx hyperframes lint ./my-video
npx hyperframes check ./my-video
```

Registry 项需要不同命令。它们以 `<name>.html` 或 `demo.html` 发布，而 CLI 通过查找 `index.html` 解析项目，因此指向项目录会失败并提示 "No composition found"——这正是两个 `gsap_non_transform_motion` 错误曾未 lint 就进入 `main` 的原因。使用先把每项挂进临时项目（与 `hyperframes add` 放置位置相同）的脚本：

```bash
bun run lint:registry-items              # every item
bun run lint:registry-items my-block     # just one
```

Pre-commit hooks 会格式化暂存文件，并对你变更的文件跑检查。

## 在正确的包中工作

| 表面                           | 包或目录                                          |
| ------------------------------ | ------------------------------------------------- |
| Composition 解析、运行时、类型 | `packages/core` 与 `packages/parsers`             |
| 浏览器帧捕获                   | `packages/engine`                                 |
| 编码与音频/渲染编排            | `packages/producer`                               |
| 命令行                         | `packages/cli`                                    |
| 浏览器编辑器                   | `packages/studio` 与 `packages/studio-server`     |
| 可嵌入播放器                   | `packages/player`                                 |
| 无头编辑 API                   | `packages/sdk`                                    |
| AWS 与 GCP 分布式渲染          | `packages/aws-lambda` 与 `packages/gcp-cloud-run` |
| 可复用 block 与片段            | `registry`                                        |
| Agent 说明                     | `skills`                                          |

对 Studio 变更，在浏览器中验证行为，并保留 [Studio 文档](./studio/index.md) 中描述的源码补丁与能力门禁约定。

## Pull request 要求

- 保持变更聚焦，并说明面向用户的理由。
- 行为变化时添加或更新测试。
- 使用约定式 PR 标题，例如 `fix: preserve audio after seeking`。
- 跑格式化、lint、typecheck 与相关测试。
- 视觉变更附上截图或短录屏。
- 仅 prerelease 的工作目标到 [Release channels](./contributing/release-channels.md) 描述的分支。

用 [GitHub Issues](https://github.com/heygen-com/hyperframes/issues) 报 bug 与提案。有用的 bug 报告包含最小复现、第一条精确错误、`npx hyperframes info` 与操作系统。

贡献即表示你同意工作按 [Apache 2.0 License](https://github.com/heygen-com/hyperframes/blob/main/LICENSE) 授权，并遵守 [Code of Conduct](https://github.com/heygen-com/hyperframes/blob/main/CODE_OF_CONDUCT.md)。

## 相关主题

- [测试本地 CLI 变更](./contributing/testing-local-changes.md)
- [贡献 Catalog 项](./contributing/catalog.md)
- [理解发布通道](./contributing/release-channels.md)
- [什么是 HyperFrames？](./introduction.md)
- [HyperFrames FAQ](./faq.md)
- [基于 HyperFrames 构建](./developers/index.md)

---

**原文：** [Contribute to HyperFrames](https://hyperframes.heygen.com/contributing)  
**源文件：** `_raw/contributing.md`
