# Changelog 流程

> HyperFrames 如何起草、审阅与发布发行说明。

HyperFrames changelog 有两类受众：

- 阅读文档 changelog、了解面向用户变更、迁移说明与升级理由的开发者。
- 在 npm 发布过程中发布 GitHub Releases 的维护者。

发布工作流在保留人工编辑步骤的同时，让两类受众保持同步。

## 目标

- 让每个稳定发布在文档站上都易于扫读。
- 发布有用的 GitHub Release 说明，而不只依赖原始提交日志。
- 在发布前保持发行说明可编辑。
- 避免过度记录不改变用户行为的仅内部提交。

## 真相源

每份已审阅的发行说明住在 `releases/vX.Y.Z.md`。

文档 changelog 住在 `docs/changelog.mdx`，使用 Mintlify `<Update>` 条目。草稿生成器可前置文档条目，但维护者应在打标签前编辑生成文案。任何手工改写后，保持 `releases/vX.Y.Z.md` 与匹配的文档 `<Update>` 条目同步。

## 稳定发布工作流

**1. 准备发布**

从仓库根运行稳定发布命令：

```bash
bun run release:prepare 0.6.53
```

首次运行会创建或更新 changelog 草稿，然后在打标签前退出：

- `releases/v0.6.53.md`
- `docs/changelog.mdx`

该检查点有意以非零退出，以便链式发布命令停止。审阅生成文案，去掉 TODO 摘要标记，再跑同一命令。两份 changelog 产物都审阅后，`release:prepare` 会跑 `set-version` 创建发布提交与标签。

**2. 审阅与改写**

阅读生成说明，并为用户改写。优先影响，而非实现细节。

点出：

- 破坏性变更与必需迁移步骤
- 新能力
- 重要 bug 修复
- 性能或可靠性改进
- 安全修复

若发布为别人做的项目加了修复，skills 启动器必须停止启动更旧发布。在下次发布前的独立 PR 中，把 `skills/hyperframes/scripts/plugin-cli.mjs` 的 `CLI_FLOOR` 设为本版本，以及点名它的两份文档。发布提交不能携带该变更。

**3. 再跑发布命令**

审阅后，再跑同一命令：

```bash
bun run release:prepare 0.6.53
```

对稳定发布，`release:prepare` 检查 `releases/v0.6.53.md` 存在、`docs/changelog.mdx` 有匹配的 `HyperFrames v0.6.53` 条目，且两份产物都不再含生成的 TODO 摘要。更低层的 `set-version` 对直接运行它的维护者强制同一已审阅 changelog 检查点。Prerelease 与 `--no-tag` 版本提升跳过此检查。仅对紧急稳定发布使用 `--skip-changelog-check`。

发布提交可包含版本提升、`releases/v0.6.53.md` 与文档 changelog 更新。

**4. 发布**

推送不带本地标签的 `release/v0.6.53` 分支，打开到 `main` 的 PR，在批准与 CI 后合并。发布工作流把检出钉到精确合并 SHA，校验该 SHA，创建 `v0.6.53`，并用 `releases/v0.6.53.md` 作为 GitHub Release 正文。若没有已审阅的发布文件，则回退到 GitHub 生成的说明。

恢复失败的发布时，在发布 PR 合并进 `main` 的那次发布运行上重跑失败的 job。不要推稳定标签或用手动 dispatch；那些路径有意禁用，以免恢复发布不同的提交。

重跑失败的 job 会复用该次运行 pack job 构建的 `release-bundle` 产物（含 npm tarball 与 Lambda 资源）：publish 按 pack 报告的产物 ID 下载。重跑全部 job 不会复用它。Pack 会再构建，其上传会因第一次尝试留下的包而失败，因此恢复部分已发布的发布只能重跑失败的 job，或手工处理。Pack 从不采用它未在该次尝试中构建的包，且每次发布都自行编译 arm64 ffmpeg，而不是恢复共享缓存。Publish job 在上传资源前把发布 ID、源 commit、运行 ID 与 Lambda digests 存到单独的 `lambda-release-receipt` 产物。仅当该回执匹配时才接受现有发布，且仅当 digest 与原始包匹配时才跳过现有资源。部分上传的资源对可从那些原始字节恢复。已有但内容不同的 npm 版本即使重试也会失败。

两份产物保留七天。过期或删除的回执、重建的发布、不匹配的字节，或在发布创建与回执持久化之间的失败，都会停止自动恢复。在选择新发布版本前，检查原始运行与任何已发布包；不要从发布元数据重建回执，也不要仅为让重试通过而删除已发布资源。此工作流不启用仓库级不可变发布，也不添加部署时证明校验。

生成的比较链接指向未来的 `v0.6.53` 标签。在发布 PR 合并且发布工作流创建标签前，它可能无法解析。

## 草稿再生

需要在审阅前再生 changelog 文案时，使用更低层的草稿命令：

```bash
bun run changelog:draft 0.6.53 --write --force
```

没有 `--force` 时，草稿命令保持现有 `releases/vX.Y.Z.md` 不变，并在缺失时仍添加文档 changelog 条目。若文档 changelog 已有该版本，请手工编辑现有文档条目。

## 周报工作流

周报包是编辑素材，不是公开文档页。保持 `docs/changelog.mdx` 按版本。仅在有真实故事、有负责人、且有足够上下文帮助用户行动时，才发布可读的产品更新。

当 `docs/product-updates.mdx` 公开时，发布负责人在每月第一次稳定发布时审阅它。仅当多项变更形成有用用户故事时再更新；否则保留最新日期版，并确认其声明仍描述当前产品。若无人负责该审阅，从导航中移除该页。

从仓库根生成可编辑的周报包：

```bash
bun run changelog:weekly --from 2026-06-01 --to 2026-06-07 --write
```

从最新的 `main` 分支运行，使所选范围反映公开历史，而不是功能分支。

这会写出三份内部编辑草稿：

- `updates/weekly/2026-06-07.md`
- `updates/social/2026-06-07.discord.md`
- `updates/social/2026-06-07.x.md`

> **警告**
>
> 它还会写第四个文件，且那一个是公开的。`--write` 把生成条目直接前置进 `docs/weekly-updates.mdx`，该页在侧栏 **Explore** 下随站发布。用对待页面本身的同等谨慎审阅该 diff——它不是草稿。对已存在范围重跑是空操作，因此之后可就地编辑条目。

在发布任何东西前审阅并改写全部四份。社交草稿绝不会自动发布。精确版本化的发行说明留在 [Changelog](../changelog.md)；[Weekly updates](../weekly-updates.md) 承载精选亮点与 RSS。

## 写作风格

使用平实、面向用户的语言。偏好「Fixed Studio render failures when FFmpeg is missing」，而不是「Added pre-flight check in render activity。」在有助于用户行动时链接相关文档、迁移指南或 pull request。

适用时按此顺序分组变更：

1. Breaking Changes
2. Features
3. Fixes
4. Performance
5. Docs & Examples
6. Catalog
7. Internal

避免列出发布提交、仅依赖更新、生成文件搅动，以及标为 `skip-changelog` 的变更。

## 相关主题

- [Changelog](../changelog.md)

---

**原文：** [Changelog process](https://hyperframes.heygen.com/contributing/changelog-process)  
**源文件：** `_raw/contributing__changelog-process.md`
