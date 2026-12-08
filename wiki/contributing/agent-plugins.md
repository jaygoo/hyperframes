# 发布 agent 插件

> 从一次已提交的发布构建、校验并发布 HyperFrames 插件包。

`skills/` 是规范发布的 skill 源。Claude、Agent Plugins 1.0、Cursor、Codex 与 Gemini 的 manifest 共享 CLI 发布版本。在可移植格式被采用期间，为现有客户端保留厂商 manifest。

## 构建已提交发布

使用常规已审阅的[发布流程](./release-channels.md)。`set-version` 更新全部五个插件 manifest。打包前先提交发布；打包器有意排除未提交变更。

```bash
bun run package:agent-plugin
bun run package:codex-plugin
```

Codex 打包器从已提交的 `HEAD` 写出带 `hyperframes/` 根文件夹的 `dist/hyperframes-plugin.zip`；若归档超过 Codex 的 100 MB 上传限制则失败。

可移植打包器在 `dist/` 下写出这些文件：

- `hyperframes-agent-plugin.zip`：带 `hyperframes/` 根的归档，含 manifest、skills、skill catalog、品牌资源与许可。
- `hyperframes-agent-plugin.json`：源 commit、版本、skill 清单、归档大小与 SHA-256。
- `hyperframes-agent-plugin.sha256`：归档校验和。

发布工作流在 npm 发布后把可移植文件附到 GitHub release。Codex ZIP 仍是单独的提交产物。构建它不会更新 OpenAI 目录列表。

## 在宣称支持前校验

1. 跑打包测试、skill 校验、skill manifest 检查与 manifest 校验。确认载荷未混入仅贡献者可用的 skills、运行时需要的 LFS 指针，或对未打包仓库文件的依赖。
2. 在隔离配置中安装完整包并检查其 skill 清单。同时演练 Claude 的命名空间路由与各客户端的原生发现。
3. 通过实际分发源从发布 N 升级到 N+1。重载后确认新版本；校验固定安装仍留在 N。本地目录重载不能证明市场自动更新。
4. 跑本地标题卡工作流。确认 `init` 不刷新全局 skills、CLI 版本与插件匹配，且插件文件保持不变。检查现有项目依赖而不改写其 lockfile。
5. 测试从 `core-skills` 与重复独立 skills 的迁移，再卸载。保留无关 skills 与用户编辑。
6. 在 PR/发布说明中记录测试过的客户端版本、操作系统、源 commit 与结果。把不可用客户端标为未验证。

Claude marketplace 为迁移保留旧的 `core-skills` 安装身份；新用户应安装 `hyperframes@hyperframes`。在未于支持的 Claude 版本上测试迁移前，不要移除旧条目。

## 分发状态与回滚

分别跟踪自托管仓库安装、release 产物发布、原生客户端校验与公共市场批准。Cursor 公共更新需要审阅。OpenAI 目录提交遵循其自身流程。切勿把成功的 manifest 检查说成已验证的原生安装。

回滚时，重新安装先前测试过的 release 标签或归档，并暂时禁用更新。不要为变更后的插件内容复用版本号。若公共市场有单独已发布修订，也通过其自身流程回滚。

## 相关主题

- [安装 agent 插件](../guides/plugins.md)
- [Release channels](./release-channels.md)
- [测试本地变更](./testing-local-changes.md)
- [安装与更新 agent skills](../guides/skills.md)
- [CLI](../packages/cli.md)

---

**原文：** [Release agent plugins](https://hyperframes.heygen.com/contributing/agent-plugins)  
**源文件：** `_raw/contributing__agent-plugins.md`
