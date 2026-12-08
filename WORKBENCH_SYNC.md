# 二开分支与上游同步

本仓库是官方 `heygen-com/hyperframes` 的本地二开副本，供 `video-workbench`（获客工作台桌面客户端）使用。本文件说明分支怎么用、怎么跟上游同步。二开约定的其余部分见 `WORKBENCH_CHANGES.md`。

## 当前状态

- 二开起点：官方 `main` 的 `93309f35c`，版本 0.9.90。
- `origin` 指向官方仓库 `heygen-com/hyperframes`，只用于拉取；推送地址已设为无效值，防止误推官方。
- 自有远端：`fork` → `git@github.com:jaygoo/hyperframes.git`，用于推送 `workbench`（以及需要时同步 `main`）。
- `workbench` 上的本地中文文档镜像在 `wiki/`（不替代上游 `docs/`）。

## 分支

| 分支                             | 用途                                                  |
| -------------------------------- | ----------------------------------------------------- |
| `main`                           | 只跟随官方 `main`，不放自有提交                       |
| `workbench`                      | 二开主分支，所有改动合到这里                          |
| `gyj/<type>/<short-description>` | 功能分支，从 `workbench` 切出，完成后合回 `workbench` |

## 降低合并冲突的约定

- 新功能放新文件，上游文件里只留挂载点（几行调用）。
- 自有代码集中在可识别的位置：`packages/studio/src/host/`、`packages/studio/src/i18n/`、`skills/workbench-style/`，以及根目录下 `WORKBENCH` 开头的文件。
- 每次改到上游已有的文件，都登记到 `WORKBENCH_CHANGES.md`。
- 不改上游的 `AGENTS.md`、`CLAUDE.md`、`packages/*/AGENTS.md`。

## 关于 bun.lock

官方提交的 `bun.lock` 里工作区包的版本号落后于各包的 `package.json`，所以在本机执行 `bun install` 后它总会显示为已修改。处理方式：

- **不提交** `bun.lock` 的本机改动。提交了会在每次上游同步时产生冲突。
- 同步上游之前先还原它，同步之后重新 `bun install`，见下面的步骤。
- 只有在二开确实增删了依赖时才提交 `bun.lock`，并在 `WORKBENCH_CHANGES.md` 里登记。

## 同步上游的步骤

在仓库根目录执行。工作区有未提交的改动时先提交或暂存。

```bash
# 1. 还原 bun.lock 的本机改动
git checkout -- bun.lock

# 2. 拉取官方更新并快进 main
git fetch origin
git switch main
git merge --ff-only origin/main

# 3. 合入二开分支。用 merge 不用 rebase，保留已有历史
git switch workbench
git merge main

# 4. 有冲突时，对照 WORKBENCH_CHANGES.md 的清单逐个处理

# 5. 安装、构建、测试
bun install
bun run build
bun run test

# 6. 同步到外壳并冒烟（脚本由 video-workbench 提供）
node ../video-workbench/scripts/sync-hyperframes.cjs
```

第 2 步如果 `--ff-only` 失败，说明 `main` 上有不该有的自有提交，先查清再继续，不要强行合并。

## 提交钩子

仓库用 lefthook 在提交时运行检查（`lefthook.yml`），二开分支保留这些检查。需要知道的几点：

- `fallow` 检查以 `origin/main` 为基准。所以 `origin` 这个名字必须始终存在，并且它的 `main` 要与官方一致。
- 提交信息要符合 commitlint 的约定式提交格式，例如 `feat(studio): ...`、`docs: ...`。
- Studio 下的单个源文件不超过 600 行，由钩子强制。
- 上游文档里写的“PR 必须附截图”“改动必须同步更新 `docs/`”是向官方提 PR 的要求，二开分支不适用。

## 建好自己的远端之后

目前没有远端。建好之后按下面的方式接入，并更新本文件的“当前状态”一节：

```bash
# 官方仓库改名为 upstream，自己的仓库作为 origin
git remote rename origin upstream
git remote add origin <自己的仓库地址>
git push -u origin main workbench
```

改名后 `origin/main` 指向自己仓库的 `main`，它始终跟随官方，所以提交钩子的基准不受影响。同步步骤里的 `git fetch origin`、`origin/main` 相应改为 `upstream`，并在快进 `main` 之后多一步 `git push origin main`。

## 构建并同步到视频工作台

```bash
# 在 video-workbench 目录
npm run sync:hf:build   # 先全量构建再同步
npm run sync:hf         # 只同步已有的构建产物
npm run build:main && npm run smoke:hf -- <工程目录>   # 冒烟：version、check、render
```

- 同步脚本会把 `packages/cli` 的 `bin/`、`dist/` 和三个 Skills 拷到 `video-workbench/runtime`，并写 `BUILD_INFO.json` 记下提交号。
- 全量构建在 Windows、bun 1.4.5、Node v26.12.1 下实测约 196 秒，只有警告。
- 构建时带 `VITE_HYPERFRAMES_NO_TELEMETRY=1`，同步脚本的 `--build` 已自动加上。

## 同步记录

每次同步上游后在这里加一行。

| 日期       | 上游提交    | 上游版本 | 冲突文件 | 耗时 | 备注                 |
| ---------- | ----------- | -------- | -------- | ---- | -------------------- |
| 2026-11-26 | `93309f35c` | 0.9.90   | 无       | 无   | 二开起点，未发生合并 |
