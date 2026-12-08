# 发布通道

> HyperFrames 如何把仅 alpha 的工作挡在稳定发布之外。

HyperFrames 发布两个通道：

- 稳定发布使用如 `0.4.24` 的版本，并发布到 npm `latest` dist-tag。
- Prerelease 使用如 `0.4.24-alpha.1` 的版本，并发布到由 prerelease 后缀命名的 npm dist-tag，例如 `alpha`。后缀必须是小写的 `alpha`、`beta`、`rc`、`next`、`canary`、`hdr`、`native` 或 `desktop` 之一。发布工作流在发布前拒绝任何其他后缀。

## 分支策略

用分支隔离决定哪些代码有资格进入各发布通道。Dist-tag 只控制 npm 安装默认值；它们不会从包中移除代码。

- `main` 是稳定/可发布。任何合并到 `main` 的内容都有资格进入 `latest`。
- `release/v*` 分支用于稳定补丁发布与热修。
- `next` 与 `alpha` 是 prerelease 分支。Prerelease 标签只发布已在 `main`、`next` 或 `alpha` 上的提交。

若功能应只在 alpha 中发布，把该 PR 合并或改目标到 prerelease 分支，而不是 `main`。

## 稳定发布

稳定发布仅在已审阅的 `release/vX.Y.Z` PR 合并进受保护的 `main` 时发布。创建发布提交前准备并审阅发行说明：

```bash
bun run release:prepare <version>
```

首次运行时，`release:prepare` 起草缺失的 changelog 产物，并以非零退出以便审阅，使链式发布命令在打标签前停止。生成的 TODO 摘要改写后，再跑同一命令以创建发布提交与标签。

完整工作流见 [Changelog 流程](./changelog-process.md)。对稳定发布，维护者直接跑更低层发布命令时，`bun run set-version <version>` 仍强制此检查点。

推送不带本地标签的发布分支，打开到 `main` 的 PR，在批准与 CI 后合并。

把它排到队首，并钉到其最新批准所审阅的提交：

```bash
gh api graphql \
  -f query='mutation($id: ID!, $head: GitObjectID!) { enqueuePullRequest(input: { pullRequestId: $id, jump: true, expectedHeadOid: $head }) { mergeQueueEntry { position } } }' \
  -f id="$(gh pr view <number> --json id -q .id)" -f head="$(gh pr view <number> --json reviews -q '[.reviews[] | select(.state == "APPROVED")][-1].commit.oid')"
```

排在其他 PR 后面的发布，会在那些 PR 先落地时失败其说明检查：其说明不再列出 `main` 上的每个提交。排在队首时，它在与说明起草时相同的 `main` 上测试。若分支在该批准后移动，队列会拒绝它。

发布工作流检出精确的 PR 合并 SHA，在发布前校验，在该提交创建稳定标签，发布 npm 包，并创建 GitHub release。合并后无需再等批准：已审阅的发布 PR 就是审阅。

若该工作流需要恢复，重跑其原始已合并 PR 事件。稳定标签推送与手动 dispatch 不会发布，因此恢复不能选择不同的提交。

对热修，从上一稳定标签分支，只 cherry-pick 修复，发布补丁，再把同一修复合并或 cherry-pick 回 prerelease 分支。

## Alpha 发布

Alpha 发布必须可从 `origin/main`、`origin/next` 或 `origin/alpha` 到达。发布工作流在构建任何东西前拒绝其他提交上的标签。若 prerelease 含用户应知晓的变更，使用同一 changelog 草稿工作流。

```bash
git checkout next
bun run set-version 0.4.25-alpha.1
git push origin next
git push origin v0.4.25-alpha.1
```

标签推送启动发布工作流，它构建、打包并发布，无批准步骤。只有仓库管理员可推 `v*-*` 标签。

消费者可显式安装 alpha 构建：

```bash
npm install hyperframes@alpha
npm install @hyperframes/core@alpha
```

## CI 护栏

发布工作流在发布前校验发布通道边界：

- 稳定版本必须以 `latest` 发布。
- Prerelease 版本必须以 prerelease dist-tag（如 `alpha`）发布。
- 稳定发布必须来自已合并的 `release/vX.Y.Z` PR，其最终提交由有写权限的维护者在 PR 最后一次 base 变更后批准。该维护者不得打开过该 PR、向其分支推送（分支活动日志记录的任何推送），或作为其提交的作者或提交者出现。须有第二位有写权限的人打开过该 PR 或向其分支推送。无写权限账户的审阅既不算批准也不算变更请求。
- Prerelease 标签必须指向已在 `main`、`next` 或 `alpha` 上的提交。
- 只有仓库管理员可推 prerelease（`v*-*`）标签。这是 prerelease 唯一的审阅：prerelease 分支可不经 PR 接受推送，标签后也无批准。
- 每次发布都在 `npm-publish` 环境中运行，该环境由 npm trusted publishing 命名；它不等待批准。
- 已合并的 `release/vX.Y.Z` PR 仅发布稳定版本。
- 每个发布 job 校验其检出与不可变事件 SHA 匹配。
- 构建、生命周期脚本与 `npm pack` 在只读 token、无密钥的 job 中运行。
- 发布到 npm 的 job 不运行发布提交中的代码，也不持有存储的 npm token：npm trusted publishing 用该 job 的 OIDC token 认证。它检查每个打包的 tarball 都是本工作流发布的包、且恰好是发布版本，然后在关闭生命周期脚本的情况下上传。
- 已在 npm 上的版本仅在其内容与原始运行的 tarball 匹配时跳过（含重试）。不同内容会使发布失败。
- Lambda handler zip 与 arm64 视频镜像由该次运行构建，且 `@hyperframes/aws-lambda` 固定这些构建。重跑失败的 job 按精确产物 ID 复用该次运行 pack job 构建的包。重跑全部 job 不行：pack 再构建且其上传会因现有包失败，因此已发布部分包的发布通过重跑失败的 job 或手工恢复。若版本已在 npm 上，其已验证包必须在任何发布变更前固定相同字节。单独的不可变运行回执绑定发布 ID 与资源 digests；外来发布与不匹配资源会失败，而不是被采纳或覆盖。保留与恢复限制见[发布恢复](./changelog-process.md)。

这防止仅 alpha 的功能意外进入稳定热修。

## 相关主题

- [发布 agent 插件](./agent-plugins.md)
- [为 HyperFrames 做贡献](../contributing.md)
- [Canary 发布](./canary-rollouts.md)

---

**原文：** [Release channels](https://hyperframes.heygen.com/contributing/release-channels)  
**源文件：** `_raw/contributing__release-channels.md`
