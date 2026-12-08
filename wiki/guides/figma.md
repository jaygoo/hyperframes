# Figma 集成

> 把 Figma 设计带进 HyperFrames——冻结资源、品牌 tokens、可编辑组件、分镜重建，以及翻译为 GSAP 的 Figma Motion 时间线。

导入应进入项目的设计部分：资源、品牌值、可编辑组件、运动或分镜状态。HyperFrames 把结果存本地，渲染不依赖 Figma。

<video aria-label="A Figma frame beside the same design imported as working HTML" src="https://static.heygen.ai/hyperframes-oss/docs/images/showcase/figma-to-html-demo-v1.mp4" poster="https://static.heygen.ai/hyperframes-oss/docs/images/showcase/figma-to-html-demo-v1.jpg" playsInline preload="metadata" />

同一光标、同样点击落在两侧。只有导入侧会响应——输入框收文字，按钮跑状态。一侧是像素，另一侧是组件。

## 可以导入什么

| 能力              | 你得到什么                                               | 入口                                                               |
| ----------------- | -------------------------------------------------------- | ------------------------------------------------------------------ |
| **Static assets** | 帧/层渲染为 SVG/PNG/JPG/PDF，冻结在 `.media/`            | `hyperframes figma asset`                                          |
| **Brand tokens**  | Figma 变量/样式作为构图品牌变量                          | `hyperframes figma tokens`，或经 Figma connector 的 `/figma` skill |
| **Components**    | 帧变为可编辑 HTML，颜色绑定品牌                          | `hyperframes figma component`                                      |
| **Motion**        | Figma Motion 时间线变为可编辑、已 pause 的 GSAP timeline | `/figma` skill（agent、MCP）                                       |
| **Shaders**       | Shader fill/effect 变为冻结静帧或片段                    | `/figma` skill（agent、MCP）                                       |
| **Storyboards**   | 场景帧重建为运动——帧当作状态，不是幻灯片                 | `/figma` skill（agent；REST assets 即可）                          |

Assets、tokens 与 components 使用 Figma 的 **REST API**，可无头运行。Motion 与 shader 数据可经兼容的 **Figma connector**；若该入口不可用，请提供原生导出。分镜重建使用普通帧导出加 agent 分析。

## 一次性设置

多数人只需一种连接：

| 你要导入…                                     | 设置                                                                                                    |
| --------------------------------------------- | ------------------------------------------------------------------------------------------------------- |
| Logo、图片，或整帧 HTML（assets、components） | 一个 **token** — 下方步骤 A                                                                             |
| 品牌色（tokens）                              | 两种都行，但非 Enterprise 方案上 **MCP connector**（步骤 B）一键可达——token 路径拉取该项需要 Enterprise |
| Motion 或 shaders                             | 兼容的 **Figma connector**，或原生导出                                                                  |
| 分镜帧                                        | 帧导出用 token；不需要 connector                                                                        |

项目若都要，两种都做；彼此独立，先设哪个都行。

### 步骤 A — Figma token（assets、tokens、components）

凡从 `hyperframes figma` CLI 运行的都需要。

**1. 生成 token**

在 Figma：**Settings → Security → Personal access tokens → Generate new token。**

**2. 勾选这些 scopes**

只读就够——集成从不写回 Figma。**多数账号（非 Figma Enterprise）请精确勾这三项：**

- **File content** — Read-only
- **File metadata** — Read-only
- **Library content** — Read-only — 易漏；没有它时 `tokens` 一走 published-styles 回退就会 403

在 **Figma Enterprise** 方案上，再勾 **Variables — Read-only**，以便经 `tokens` 直接拉品牌色。非 Enterprise？跳过——`tokens` 会自动回退到 published styles，或改用 MCP connector（步骤 B），任意方案都能读 variables。

**3. 导出它**

```bash
export FIGMA_TOKEN="figd_…"
```

把该行加到 shell profile 或项目的 `.env`，以后会话可跳过。Token 可读其 Figma 账号与 scopes 允许的文件。

### 步骤 B — Figma connector（motion、shaders，以及免 token 的品牌色路径）

无需 token、无需勾 scopes——agent 要求时连接一次（一键 OAuth）即可保持连接。

这也是在你方案上 REST variables 端点不可用时，读取选区所用品牌值的便捷方式。Connector 可用性与用量取决于 Figma 当前方案与客户端规则，因此 agent 应批量请求并缓存结果。

## 导入资源

```bash
hyperframes figma asset 'https://www.figma.com/design/KEY/Title?node-id=1-2'
```

节点经 REST 渲染，冻结落地到 `.media/images/`，命令打印可粘贴的 `<img>` 片段：

```text
imported image_007 → .media/images/image_007.svg
<img src=".media/images/image_007.svg" alt="image_007" data-figma-id="1:2" />
```

- `--format svg|png|jpg|pdf`（默认 `svg`）。Logo 与矢量用 SVG——可缩放、可动画。栅格保真用 `--format png --scale 2`。
- 接受的引用：带 `?node-id=…` 的完整 Figma URL（右键图层 → Copy link），或 `fileKey:nodeId` 简写。Asset 与 component 导入始终针对具体节点；只有 `tokens` 接受裸 `fileKey`。
- 幂等：manifest 记录 `fileKey:nodeId:format:scale:version`，因此重跑会复用文件，除非 Figma 设计真的变了。

## 拉取品牌

```bash
hyperframes figma tokens KEY
```

读取文件的 variables（或 published style 元数据），写出 `figma-tokens.json` sidecar 与绑定索引，并打印构图 `data-composition-variables` 的条目。引用这些角色的场景使用同一本地值。Figma 文件变更时再跑 `tokens`。

> **提示**
>
> 先导入 tokens，再导入 components。这样导入组件的颜色才能链到品牌变量，而不是烘焙重复字面量。

## 导入组件

```bash
hyperframes figma component 'https://www.figma.com/design/KEY/Title?node-id=10-20'
```

帧的节点树按精确 Figma 几何变成可编辑 HTML，打包在 `compositions/components/<name>/`。无法映射为干净 HTML 的矢量与 boolean-op 节点会经 asset 路径自动栅格化。

绑定到 Figma variable 的颜色会对照已导入 tokens 解析：

- 绑定到**已导入** token → 发出 `var(--brand-slug, #0066FF)` — 之后品牌刷新会传到组件。
- 绑定到**尚未导入**的 token → 使用字面色，元素标 `data-figma-unresolved`。命令会提示；对源（或 library）文件跑 `tokens` 再重新导入以链接。

匹配仅按精确 Figma ID——从不按 hex——因此碰巧相同的颜色不会产生错误品牌链接。

## Motion、shaders 与分镜

这些经 `/figma` agent skill 运行：

- **Motion** — Figma Motion 时间线（keyframes、easing、repeats）在结构上翻译为 pause、有限的 GSAP timeline，注册在 `window.__timelines`，可像手写动画一样逐帧 seek，之后可编辑。无法忠实翻译的轨道会回退为烘焙视频片段——agent 会说明走了哪条路径及原因。
- **Shaders** — Figma 导出路径不执行 shaders，因此默认是原生 Figma 导出（PNG 或 Motion MP4）再导入为 asset/clip。
- **Storyboards** — 一段场景帧是被解码，而不是做成幻灯片：重复元素成为连续性线索，帧间差异成为运动或交互。此路径不需要 connector。

## 溯源与刷新

每次导入在 `.media/manifest.jsonl` 记录来源（`fileKey`、`nodeId`、`version`）。渲染构图中没有任何指向 Figma 的东西——assets 是文件，tokens 是变量，motion 是时间线。Figma 文件继续演进时，重跑同一导入命令只会重拉变更部分。

## 故障排除

| 错误                         | 含义                                                                               | 修复                                                                                               |
| ---------------------------- | ---------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------- |
| `NO_TOKEN`                   | 未设置 `FIGMA_TOKEN`                                                               | 按 [一次性设置](#一次性设置)                                                                       |
| `BAD_TOKEN`                  | Token 无效、过期或已撤销（坏 PAT 时 Figma 返回 **403 `Invalid token`**，不是 401） | 重新生成 token                                                                                     |
| `FORBIDDEN`（403）           | 缺读 scope，或无权访问文件                                                         | 消息会点名 Figma 要的精确 scope（如 styles 回退的 `library_content:read`）——补上，或检查文件可见性 |
| `REQUIRES_ENTERPRISE`（403） | Variables API 需要 Figma Enterprise                                                | 不是失败——`tokens` 回退到 published styles（需要上面的 Library content scope）                     |
| `RATE_LIMITED`（429）        | Figma 每分钟限额                                                                   | 客户端自动退避重试（遵守 `Retry-After`）；若仍出现，等一分钟或减少每批节点                         |
| 批导出 “Render timeout”      | 一次 `/v1/images` 调用帧过大过多                                                   | 每调用切到约 4 个 id                                                                               |
| `ref has no node id`         | 链接指向文件而非节点                                                               | 复制带 `?node-id=…` 的链接（右键图层 → Copy link）                                                 |

## 相关主题

- [把设计带进项目](./design-tools.md)
- [在浏览器编辑器中处理导入项目](../studio/index.md)
- [管理项目媒体](./media.md)
- [CLI](../packages/cli.md)
- [Changelog](../changelog.md)

---

**原文：** [Figma integration](https://hyperframes.heygen.com/guides/figma)  
**源文件：** `_raw/guides__figma.md`
