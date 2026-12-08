# 包参考

> HyperFrames monorepo 中各 npm 包的中文参考索引。

按职责选择最小表面：创作与命令行用 CLI；无头编辑用 SDK；嵌入播放用 Player；可编程渲染用 Producer；精确帧捕获用 Engine；自有云账户部署用 AWS Lambda / GCP Cloud Run。

## 包列表

| 包                                            | 说明                                       |
| --------------------------------------------- | ------------------------------------------ |
| [CLI](./cli.md)                               | 命令行：创建、检查、预览、渲染与自动化     |
| [core](./core.md)                             | Composition 类型、生成、编译与浏览器运行时 |
| [parsers](./parsers.md)                       | HTML composition 解析                      |
| [engine](./engine.md)                         | 浏览器帧捕获                               |
| [producer](./producer.md)                     | 编码与音频/渲染编排                        |
| [sdk](./sdk.md)                               | 无头 composition 编辑 API                  |
| [player](./player.md)                         | 可嵌入播放器                               |
| [studio](./studio.md)                         | 浏览器编辑器                               |
| [studio-server](./studio-server.md)           | Studio 配套服务                            |
| [lint](./lint.md)                             | Composition lint 规则与检查                |
| [shader-transitions](./shader-transitions.md) | Shader 转场                                |
| [aws-lambda](./aws-lambda.md)                 | AWS Lambda 分布式渲染包                    |
| [gcp-cloud-run](./gcp-cloud-run.md)           | Google Cloud Run 分布式渲染包              |

## 相关主题

- [选择渲染路径](../deploy/overview.md)
- [基于 HyperFrames 构建](../developers/index.md)
- [SDK 指南与参考](../sdk/README.md)
