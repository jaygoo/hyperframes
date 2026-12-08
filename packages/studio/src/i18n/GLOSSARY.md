# Studio 文案术语表

所有中文文案以本表为准。改词先改这里。

## 命名规范

key 用 `.` 分隔，按区域分层，最后一段是语义：

| 前缀          | 范围                             |
| ------------- | -------------------------------- |
| `panel.*`     | 面板标题（`panelRegistry.ts`）   |
| `header.*`    | 顶部栏、导出、分享               |
| `menu.*`      | 菜单项                           |
| `timeline.*`  | 时间轴轨道头、右键菜单、吸附提示 |
| `inspector.*` | 右侧属性面板分组与字段           |
| `empty.*`     | 空状态                           |
| `toast.*`     | 轻提示                           |
| `dialog.*`    | 弹窗标题、按钮、确认语           |
| `error.*`     | 用户可见错误                     |
| `shortcut.*`  | 快捷键面板                       |
| `render.*`    | 渲染队列                         |

不使用 `common.ok` 这类过度泛化的 key，避免同一中文在不同语境里被误用。

## 核心术语

| 英文          | 中文     | 说明                       |
| ------------- | -------- | -------------------------- |
| composition   | 合成     | 不译「作品」「合成物」     |
| clip          | 片段     |                            |
| timeline      | 时间轴   |                            |
| track         | 轨道     |                            |
| keyframe      | 关键帧   |                            |
| tween         | 补间     |                            |
| ease / easing | 缓动     |                            |
| layer         | 图层     |                            |
| asset         | 素材     |                            |
| variable      | 变量     |                            |
| render        | 渲染     |                            |
| export        | 导出     |                            |
| capture       | 截帧     | 顶栏按钮；名词「当前帧」   |
| motion blur   | 运动模糊 | 面板标签 `Blur` 译「模糊」 |
| inspector     | 检查器   | 与右栏「设计」区分         |
| gesture       | 手势     |                            |
| catalog       | 镜头库   | 面板名，不译「目录」       |
| slideshow     | 幻灯片   |                            |
| preset        | 预设     |                            |
| stage         | 舞台     |                            |

## 排版约束

- **不使用破折号**：禁 `—`、`–`、`——`、`&mdash;`、`&ndash;`。上游 `check:studio-copy-dashes` 会拦。需要停顿用冒号、逗号或括号。
- 中文与英文、数字之间不加空格（`导出 MP4` 这类混排可保留一个空格）。
- 按钮文案尽量 2 到 4 字；面板标题 2 到 4 字。
- 句子结尾用中文句号「。」，不用英文句点。
- 省略号用「…」，不用「...」。

## 不翻译的内容

- `hyperframes check`、`lint` 等 CLI 终端输出。
- `packages/studio/AGENTS.md`、Skills 文档、prompt 文本。
- `src/webmcp/tools/*.ts` 的工具描述（供模型选择工具，翻中文会降低准确率）。
- 遥测事件名、日志。
- 模型名、格式名、单位符号（`px`、`fps`、`MP4`）。
