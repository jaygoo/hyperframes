# 分享中的可编辑源码

> 选择 CLI 审阅是否包含其渲染视频所用项目文件。

`hyperframes share` 可将可编辑项目文件附到与 Desktop 相同的审阅页。每次上传（含更新）都需 `--include-source` 才会上传源码。没有它时，终端、JSON 与无人值守命令只分享视频。Studio 在已同步快照与所选工作区中保存的项目及视频一致时附加该快照。无匹配时，Share 只上传视频。选择 **Sync project files** 可在创建或更新分享前先上传便携文件。同步文件不会自动创建链接。

![Studio 分享面板：两个被引用资源与独立的 Sync project files 按钮](https://mintcdn.com/hyperframes/QPzBugnFck-H5sdq/public/images/sharing/sync-project-files.png?fit=max&auto=format&n=QPzBugnFck-H5sdq&q=85&s=ad4d6d9809cbf2f3887735f8cc40f100)

Studio 在 **Sync project files** 旁列出被引用的隐藏资源。Update shared version 发布视频。

当工作区的分享与 Composition Sync 权限允许时，源码才可用。接收方访问仍取决于分享设置与其套餐。

```bash
hyperframes share --public               # 仅视频（默认）
hyperframes share --public --include-source # 同时上传可编辑项目文件
hyperframes share --update               # 更新现有审阅
hyperframes share --update --video-only  # 显式省略可编辑源码
```

五次免费项目分享限额不变。无法使用 Composition Sync 的工作区仍可分享渲染视频。命令在 JSON 中报告 `source.at: "video_only"` 及原因；这是成功的视频分享。上传源码本身不会授予任何人编辑权。通过 `hyperframes share --manage` 管理访问。

## 会上传什么

源码使用与 Desktop 相同的便携项目策略：创作的 HTML、脚本、样式、资源，以及受支持的 Studio 编辑元数据。已知凭据文件名（如 `.env`、`.npmrc`、`*.pem`）、依赖目录、聊天历史、本地分享状态与录制的渲染输出均排除。Git 工作流文件与受支持的 Studio 编辑元数据可便携。

若项目使用 Keynote 讲演稿，将幻灯片导出为图片或视频并在 composition 中引用该导出。可编辑分享现在会把每个 `.key` 文件留在发送方电脑上。

CLI 在上传可编辑源码前列出被引用的隐藏资源。Studio 在 **Sync project files** 旁显示这些路径。例如，加载 `brand/.fonts/Inter.woff2` 的 composition 在分享项目文件时可包含该字体。对 `<script src="effects/.modules/fade.js"></script>` 加载的脚本同样适用：该脚本随可编辑项目一起传输。旁边未使用的脚本仍留在本地。

源码捕获遵循字面的本地资源引用。若资源路径在运行时计算，在 HTML 中用 preload 链接声明路径，例如 `<link rel="preload" as="image" href="art/.images/logo.png">`。字面字体源如 `new FontFace("Brand", "url(brand/.fonts/Inter.woff2)")` 会自动发现。未引用且位于未识别隐藏文件夹的资源留在本地。已知私有路径即使 composition 引用也会排除。

这些是文件名规则，不是秘密扫描器。`.gitignore` 不控制源码捕获。其他常规文件可能被包含，即使 Git 忽略。例如，可编辑源码可包含 `.github/workflows/` 下的创作文件。把私密材料放在项目外，或在不想上传项目文件时使用 `--video-only`。不支持的符号链接与无效文件名会阻止源码准备，而不是静默产生不完整的可编辑项目。

要排除草稿文件，在项目根添加 `.hyperframesignore`：

```text
# Literal paths, relative to the project root
out.json
scratch/
```

每行从源码捕获与分享变更检测中排除该文件或文件夹及其内容。空行与以 `#` 开头的行忽略。路径使用 `/` 分隔符或单个 `*` 通配（如 `*.log` 或 `scratch/*.json`）。basename 模式应用于每个文件夹。否定、绝对路径与排除 `index.html` 会被拒绝。不要排除 composition 使用的资源。这些规则只能排除文件，不能重新包含凭据或便携项目策略阻止的其他文件。

通过 `readSourceIgnore` 选择 gitignore 语法的宿主还支持锚定文件夹、`**` 与有序 `!` 规则。gitignore 读取器接受 256 条活跃规则，每条最多 256 个 UTF-16 码元。规则最多四个通配分量，各含一个星号，含一个递归 globstar。文件名模式内两个星号（如 `*draft*` 或 `*.min.*`）在其余分量为字面或文件名以 `**/`` 为前缀时支持。递归内容规则如 `**/cache/**` 在 globstar 之间为字面分量时支持。含多个星的规则避免字符类与反斜杠转义。有活跃规则时，路径超过 64 个分量或 1024 个 UTF-16 码元会停止捕获。简化规则或缩短路径以继续。

云渲染以相同文件读取 gitignore 语法，因此可能包含本读取器拒绝的规则，如 `/exports/` 或 `**/*.mov`。源码捕获及任何选择上传项目文件的路径随后会报错停止。变更检测仍工作并忽略文件规则，因此那些文件仍算作变更。

上传使用工作区的文件数、单文件、项目大小与 manifest 限制。大媒体上传统分块。仅当已验证的已发布快照仍与渲染项目匹配时，才可附到视频版本。CLI 检查渲染资源内容，包括保留文件大小与时间戳的变更。部署必须在 `HYPERFRAMES_REVIEW_UPLOAD_ORIGINS` 中包含与视频存储源完全一致的源码存储源。

## 中断的上传与不可用源码

网络中断后重试同一命令。本地记录保留 composition 身份、上传幂等键与已完成分片。存储上传 60 秒无进展会在重试限制内停止并重试。Studio 与 CLI 在本地 HyperFrames 配置目录的 `source-bindings/` 下保留源码记录。同步副本会创建新的云 composition。移动项目或从将连接存在项目内的版本升级后，可保留云历史。首次同步前，在 Studio 选择 **Reconnect a moved or upgraded project**，或运行 `hyperframes share --reconnect`（可选 `--space <id>`）。选择现有云项目并确认名称与工作区。若文件夹与最新发布版本不同，Studio 与 CLI 会询问下次同步是否将本地文件发布为新版本。取消则文件夹保持断开，先审阅云端编辑。若确认期间任一方版本变化，重新选择项目。重连会在本地记录目标。下次显式同步可在该处发布版本。此前分享版本保留其快照。若首次同步无法确认创建了目标，会在上传文件前停止。重试以使用新目标。若服务创建了首个 composition 但回复丢失，该 composition 仍计入工作区限额。新的同步需要可用 composition 槽位。

若源码变更、与另一快照冲突或仍在验证下，命令会说明停止原因。解决问题后重试，或传 `--video-only` 只分享渲染视频。意外的源码上传失败绝不会静默把符合条件的源码分享变成仅视频。若服务器确认上传过期或失败，重试会开始新上传。若文件在较早上传仍 pending 时变更，CLI 用其上传 ID 在启动新上传前取消。若连接在 CLI 收到 ID 前断开，可再次发送原始 manifest 恢复 ID。这要求每条路径通过当前策略，且每个标记的隐藏资源仍在当前分享中且内容相同。否则 CLI 重新开始，较早的 pending 上传在服务器过期。CLI 在能识别时等待已在验证的上传，并保留冲突供显式解决。

仅视频重试不会恢复已含源码的中断视频上传。重试前检查状态。要在较早上传完成后把同一渲染作为新的仅视频版本发布，使用 `hyperframes share --update --video-only`。先前版本保留其文件。

`--status` 读取审阅而不上传任何内容。其源码状态为 `not_checked`；不保证本地文件与分享版本一致。上传结果仅在源码验证与附件准备后使用 `ready`；视频就绪仍是独立的顶层 `ready` 字段。

## 被拒绝的上传

被拒绝的上传会本地保存，以便 `--status` 报告失败（跨 CLI 重启亦然）。用同一命令重试未完成的首分享；用 `--update` 替换先前分享的视频。结果仍未知的上传保留恢复记录，以免创建重复版本。

`export_blocked` 表示近期内容审核 strike 阻止此工作区的新视频版本。联系 HeyGen 支持申诉。再次渲染、改受众或付费套餐不会解除封禁。`can_register_project` 描述项目配额资格，不是审核允许上传视频的权限。

`--manage` 需要已有分享。受众标志用于首次创建分享，不能与 `--status`、`--manage` 或 `--update` 组合。进度每步写入 stderr 一次；`--json` 抑制进度与无关 skill 更新通知。仅在诊断渲染初始化时设置 `HF_DEBUG_RENDER=1`。

## 集成其他本地宿主

`@hyperframes/share` 导出 `shareSources` 与 `createProjectShareSourceStore`。在 `addVersion` 前调用 `prepare(projectPath, renderedFingerprint)`，然后在就绪源码结果中传 `filesForExport` 与 `requireSource: true`。`requireSource` 防止后续不匹配降级为仅视频版本。传 `omitSource: true` 进行必须不复用带源码版本或 pending 上传的仅视频操作。

宿主可注入已有 binding store，或为 Desktop binding 提供只读 `existingBinding` 解析器。精确快照只能在同一账号与所有者工作区、且无 pending 同步操作时复用。Desktop 拥有的 binding 中未同步变更需先在 Desktop 同步。独立 CLI 保留自己的项目本地同步记录；不会发现或修改 Desktop 应用数据目录。

## 相关主题

- [CLI 参考](../packages/cli.md#share) — 受众、更新与处理状态。
- [CLI 指南](cli.md) — 按任务选命令。
- [CLI](../packages/cli.md)
- [帧源](../guides/frame-sources.md)
- [Share-Sheet Carousel](../catalog/blocks/share-sheet-carousel.md)

分享默认从渲染变更检测与上传项目文件中排除草稿 `*.log` 与 `*.swp`。其他文件仍是输入，因为 composition 可动态加载。无效规则报告 `invalid_source_ignore`；分享停止而不是静默上传被排除文件。

---

**原文：** [Editable source in a share](https://hyperframes.heygen.com/developers/share-source)  
**源文件：** `_raw/developers__share-source.md`
