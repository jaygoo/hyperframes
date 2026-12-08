# Wiki 构建说明

- **来源：** [HyperFrames Docs](https://hyperframes.heygen.com/)（`llms.txt` 索引，约 135 篇文档页）
- **原文备份：** `_raw/`（文件名用 `__` 代替路径 `/`）
- **译文：** 与官方路径镜像的中文 Markdown
- **入口：** [README.md](./README.md)
- **起点页：** [guides/media-effects.md](./guides/media-effects.md)

## 约定

- 正文中文；代码、CLI、属性名、文件路径保留英文
- 站内链接改为相对路径；CDN 图片/视频 URL 保持官方地址
- 页末标注原文 URL 与 `_raw` 源文件
- 超长页（Changelog、Weekly、完整 CLI flag 表）含中文导读；细节可与 `_raw` 英文对照

## 更新方式

1. 从 `https://hyperframes.heygen.com/<path>.md` 刷新 `_raw/`
2. 按同样路径翻译/覆盖对应 wiki 页
3. 更新本目录 `README.md` 索引（若新增章节）
