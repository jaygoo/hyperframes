# 二开改动登记

记录 `workbench` 分支相对官方 `main` 做了什么。用途有两个：同步上游遇到冲突时知道每处改动的来由；需要时能判断某个文件是不是自己加的。

分支与同步流程见 `WORKBENCH_SYNC.md`。

## 登记规则

- 每个子任务完成时更新本文件，与代码在同一个提交里。
- 改了上游已有的文件，必须登记到“触碰的上游文件”，写明改了什么、为什么不能放到新文件里。
- 新增的文件登记到“新增的文件与目录”，按目录登记即可，不必逐个文件列出。
- 改动被撤销后，把对应的行删掉。

核对方法：下面这条命令列出的文件，应当与“触碰的上游文件”一致。

```bash
git diff --name-only --diff-filter=M origin/main...workbench
```

## 触碰的上游文件

| 文件                                                        | 改动                        | 原因                                      | 对应任务    |
| ----------------------------------------------------------- | --------------------------- | ----------------------------------------- | ----------- |
| `packages/studio/src/components/**`（见本提交 diff）        | 文案改为 `t(...)` 调用      | Studio 中英切换需改挂载点，无法只放新文件 | studio-i18n |
| `packages/studio/src/hooks/useClipboard.ts`                 | 同上                        | 剪贴板提示文案                            | studio-i18n |
| `packages/studio/src/main.tsx`                              | 挂载 i18n provider / locale | 入口必须接线                              | studio-i18n |
| `packages/studio/src/player/components/**`（见本提交 diff） | 快捷键与空状态文案          | 播放器 UI 文案                            | studio-i18n |
| `packages/studio/src/utils/studioHelpers.ts`                | 文案辅助改为 i18n           | 与组件共用词条                            | studio-i18n |

## 新增的文件与目录

| 路径                            | 内容                                 | 对应任务    |
| ------------------------------- | ------------------------------------ | ----------- |
| `WORKBENCH_SYNC.md`             | 分支与同步流程                       | 01          |
| `WORKBENCH_CHANGES.md`          | 本文件                               | 01          |
| `wiki/`                         | 官方文档中文镜像（含 `_raw` 英文源） | wiki-zh     |
| `packages/studio/src/i18n/`     | Studio 中英文案与类型                | studio-i18n |
| `scripts/check-studio-i18n.mjs` | i18n 词条检查脚本                    | studio-i18n |

## 依赖变更

二开增删的 npm 依赖登记在这里。只有这种情况才提交 `bun.lock`。

| 包   | 变更 | 原因 | 对应任务 |
| ---- | ---- | ---- | -------- |
| 暂无 |      |      |          |
