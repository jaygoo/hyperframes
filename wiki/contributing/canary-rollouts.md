# Canary 发布

> 把变更推给一定比例的安装，而不是全有或全无。

本仓库多数标志是二元的：变更关闭，或对所有人开启。Canary 是中间一档——同一变更对稳定切片的安装启用，并在信号站稳时放量。

> **说明**
>
> Canary 是*可测量*的发布：切片被纳入以便与其他人比较。因此**退出遥测即退出 canary**——已退出的安装根本不会被分桶。退出路径见 [`telemetry` 命令](../packages/cli.md#telemetry)。

## 添加一个

**1. 在 `packages/core/src/canaryRegistry.ts` 以 0% 注册：**

```ts
{
  name: "my-feature",
  percentage: 0,
  description: "One line on what turning this on actually changes.",
  owner: "your-handle",
  sunsetAfter: "2026-12-01",
}
```

在 `0` 时它是惰性的，因此可单独安全合入。

**2. 在决策点读取它。**

```ts
import { isCanaryEnabled } from "../telemetry/canary.js";

if (isCanaryEnabled("my-feature")) {
  // new path
} else {
  // existing path
}
```

这就是全部 API。百分比在 registry 中，从不在调用点。

**3. 通过在补丁发布中编辑 `percentage` 放量：** `0 → 5 → 25 → 100`。放量是包含式的——已在 10 的每个人仍在 25，因此前后比较在放量后仍成立。不要重命名进行中的 canary：名称是桶哈希的一部分，重命名会在发布中途重排队列。

**4. 在 100 并稳住后删除它**——registry 条目*以及*它守护的分支。定时的 **Canary sunset** 工作流强制执行：每周运行，一旦 `sunsetAfter` 过期就失败，并在运行日志中点名逾期发布及其 owner。它不通知任何人，因此若你拥有 canary 请自行关注。也可自己跑 `bun scripts/check-canary-sunset.ts`。

## 覆盖一个

```bash
HF_CANARY_MY_FEATURE=on   # or off / true / false / 1 / 0 / yes / no
```

把名称写成 UPPER_SNAKE_CASE。在 Studio 中用 `?hf_canary_my_feature=on`。覆盖总是胜过百分比，双向皆然——升级、dogfooding、二分、紧急关闭。它也是在遥测关闭时演练 canary 的方式。

其他一切在低于 100% 时失败关闭：无桶种子、未注册名称或 CI 机器都解析为*未纳入*。恰好 100% 时这些排除停止适用，因此删除时不会有人第一次走上新路径。

## 从本机移除一个

队列按 `install-state.json` 中的种子分桶，该文件与 `config.json` 同在 `~/.hyperframes`——不按遥测 id。因此完整重置是一条命令：

```bash
rm -rf ~/.hyperframes    # clears telemetry id, canary cohorts, and breaker state
```

若想单独检查或删除，`hyperframes telemetry status` 会打印两条路径。没有任何 canary 相关内容存在别处。

## 它住在哪里

| 文件                                      | 角色                                |
| ----------------------------------------- | ----------------------------------- |
| `packages/core/src/canaryRegistry.ts`     | 每次发布，带 owner 与日落日期       |
| `packages/core/src/canary.ts`             | 纯求值器——无 fs、无网络、浏览器安全 |
| `packages/cli/src/telemetry/canary.ts`    | CLI 绑定：桶种子、环境覆盖、CI 检测 |
| `packages/studio/src/telemetry/canary.ts` | Studio 绑定：采纳 CLI 已发布的决策  |

求值器无依赖，以便 Studio 与可嵌入播放器也能用；每个表面通过薄绑定提供自己的单位 id。Studio 采纳 CLI 的决策而不是重新推导，因此跨越两个表面的一次渲染不会半纳入。

## 相关主题

- [测试本地变更](./testing-local-changes.md) — 在别人拿到之前演练你的 canary。
- [Release channels](./release-channels.md) — 放量属于哪条分支。
- [`telemetry` 命令](../packages/cli.md#telemetry) — 收集什么，以及用户如何关闭。
- [Changelog](../changelog.md)
- [故障排除](../help.md)
- [CLI](../packages/cli.md)

---

**原文：** [Canary rollouts](https://hyperframes.heygen.com/contributing/canary-rollouts)  
**源文件：** `_raw/contributing__canary-rollouts.md`
