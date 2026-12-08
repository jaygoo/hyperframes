# 测试本地 CLI 变更

> 在 monorepo 外，对真实项目运行未发布的 HyperFrames CLI 构建。

包测试不能证明 CLI 在普通视频项目中行为正确。聚焦测试通过后，在 HyperFrames 仓库外的项目上运行变更过的命令。

## 构建工作区

从仓库根：

```bash
bun install
bun run build
```

变更 CLI 代码或 CLI 捆绑的包后重建。

## 运行本地构建

任选一种方法。

### Link CLI

当你要测试多个命令或项目时使用：

```bash
cd packages/cli
bun link

hyperframes --version
which hyperframes
```

解析到的二进制应指向本地 HyperFrames 检出。从单独项目运行：

```bash
cd /path/to/a/video-project
hyperframes lint
hyperframes check
hyperframes preview
```

完成后移除 link。`bun unlink` 不接受包名——它注销你运行时所在的目录，因此先回到 HyperFrames 检出中的 CLI 包（用绝对路径，因为你现在在视频项目内）：

```bash
cd /path/to/hyperframes/packages/cli
bun unlink
```

### 直接调用构建入口

不想改 `PATH` 时使用：

```bash
node /path/to/hyperframes/packages/cli/dist/cli.js preview /path/to/a/video-project
```

### 测试包归档

发布前用它检查实际会发布的文件：

```bash
cd packages/cli
npm pack
npx ./hyperframes-<version>.tgz --help
```

对隔离项目以及你变更的命令也运行该归档。

通过 `npx` 启动的 `hyperframes preview` 在 `npx` 进程停止后仍保持服务器运行。按监听其端口的进程停止服务器，否则下次运行会连到旧的：

```bash
kill "$(lsof -ti tcp:<port> -sTCP:LISTEN)"
```

## 要验证什么

测试面向用户的结果，而不只是退出码：

- 命令接受文档化的参数；
- 错误说明如何恢复；
- 命令支持时 `--json` 仍机器可读；
- Preview 打开正确项目并反映文件变更；
- 渲染产出可播放、时长与媒体符合预期的文件；
- 成功与失败后都清理临时文件与后台进程。

对 Studio 变更，在 Preview 中演练精确交互。对渲染变更，用 `ffprobe` 或仓库现有 fixture 测试检查输出，而不只依赖视觉播放。

## 常见问题

若全局安装的 CLI 遮蔽了 link，检查 `which hyperframes`，移除全局包，再 link。Preview 从端口 `3002` 起步并自动尝试空闲端口；仅在需要固定端口时传 `--port`。

## 相关主题

- [为 HyperFrames 做贡献](../contributing.md)
- [CLI](../packages/cli.md)
- [Changelog](../changelog.md)

---

**原文：** [Test local CLI changes](https://hyperframes.heygen.com/contributing/testing-local-changes)  
**源文件：** `_raw/contributing__testing-local-changes.md`
