# 让 Agent 驱动 Studio

> Studio 把编辑能力暴露为 WebMCP 工具，浏览器里的 agent 能看到 composition，并与你一起改。

Studio 把自己的能力注册为 WebMCP 工具，因此浏览器中的 AI agent 能读取 Studio 所知，并做你能做的同样编辑。

> **注意：** 这与 [通过 AI 聊天创建](./mcp.md) 不同。那页讲托管 HyperFrames MCP connector——从对话构建并渲染视频。本页讲的是 agent _在 Studio 内_、对已打开的 composition 工作。

## 长什么样

工具可用时，agent 可检查源支持的场景、做一次定向编辑并核对结果：

```text
studio_look                                      -> 找到标题并复制其 handle
studio_select    {"handle":"hf:abc123"}          -> 与 Studio 里的人对齐选中目标
studio_inspect   {"handle":"hf:abc123"}          -> 读样式、文本与能力
studio_set_style {"handle":"hf:abc123",
                  "styles":{"color":"red"}}     -> 写该源支持元素
studio_frame     {"time":2.4}                    -> 捕获 2.4 秒处的 composition
```

最后一条最关键：让 agent 用画面判断改动，而不是瞎猜。

## 如何开启

Studio 加载时自动注册工具。agent 能否*触达*取决于浏览器。

| 浏览器          | 状态         |
| --------------- | ------------ |
| Chrome 149      | Origin Trial |
| Edge 150        | Origin Trial |
| ChatGPT Desktop | 已上线       |
| Brave (Leo)     | 实验性       |
| Firefox, Safari | 尚无         |

本机 Chrome 开发：打开 flag 并重启：

```text
chrome://flags/#enable-webmcp-testing
```

再在 Studio 控制台确认工具存在：

```javascript
const tools = await document.modelContext.getTools();
console.log(tools.map((tool) => tool.name));
// ["studio_look", "studio_select", "studio_seek", ...]
```

> **注意：** 注册是异步的；Studio 刚加载时读 `getTools()` 可能只看到部分列表。等 `toolchange` 事件，或轮询到数量稳定在十二个。

> **警告：** API 是 `document.modelContext`，不是 `navigator.modelContext`。许多公开示例用后者——那是部分 polyfill 的兼容垫片，不是规范一部分，用它做特性检测会误导。

无原生支持的浏览器上，Studio 会加载内置 polyfill，以便 WebMCP bridge 扩展仍可连接。已有 API 的浏览器不下载任何东西。Studio 偏好关闭时不注册工具。

## Agent 能做什么

### 读

| 工具             | 回答什么                                                                          |
| ---------------- | --------------------------------------------------------------------------------- |
| `studio_look`    | 打开的项目与 composition、播放头、选中、undo 状态，以及有界、嵌套顺序的源支持场景 |
| `studio_inspect` | 单个元素全貌：解析样式、文本字段、盒、动画，以及它接受什么                        |
| `studio_frame`   | 任意时刻的 composition PNG                                                        |

`studio_look` 返回的每个元素有一个 **handle**。还报告 `sourceFile`、`parentHandle`、`depth`、`childCount`，以便区分两个嵌套场景文件中相同的作者 ID。写回时原样传 handle。Handle 是源安全地址，不是 CSS 选择器。

### 改

| 工具                      | 做什么               |
| ------------------------- | -------------------- |
| `studio_select`           | 选中元素，等同点击   |
| `studio_seek`             | 移动播放头           |
| `studio_set_text`         | 改写文本             |
| `studio_set_style`        | 设 inline 样式       |
| `studio_transform`        | 移动、缩放或旋转     |
| `studio_add_animation`    | 在播放头加 GSAP 动画 |
| `studio_update_animation` | 改时长、ease 或位置  |
| `studio_add_keyframe`     | 给动画加关键帧       |
| `studio_delete_animation` | 删除动画             |

元素写入走 Studio 同一套 commit actor。当 actor 转发带版本的持久化证据时，回执点名源文件与内容版本，编辑进入同一 undo 历史。无该证据的 actor 停在 `dispatched`。

## 两条值得知道的规则

**先亮意图，再显式寻址每次写入。** 对目标首次写入前调用 `studio_select`，让 Studio 里的人看到与 agent 相同的选中框与 inspector。选中传达意图，不授予写权限。`studio_set_text`、`studio_set_style`、`studio_transform` 与动画工具仍需要来自 `studio_look` 的该目标 handle，因此之后的人点击不能劫持已寻址的写入。

**读回执阶段。** 写入结果把「接受」与「证明」分开：

| 阶段         | 证明什么                                                                                  |
| ------------ | ----------------------------------------------------------------------------------------- |
| `refused`    | 没有 commit actor 跑。先修 handle、输入、能力或 Studio 状态再重试                         |
| `dispatched` | Actor 接受了请求，但工具没有持久版本或独立回读。接着用 `studio_inspect` 或 `studio_frame` |
| `saved`      | Studio 收到带版本证据：点名的源文件已持久化该写入                                         |
| `verified`   | 已保存，且独立回读观察到结果                                                              |
| `failed`     | Commit actor 跑了然后失败。查看 `kind`、`reason`、任何 `hint`                             |

`changed` 与阶段分开。已保存的 no-op 仍真实：文件接受了请求，但值本来就在。样式写入按属性给回执，可为部分成功。动画处理器在持久化与实况预览同步落定后目前报告 `dispatched`；底层不能提供证据时，不声称带版本持久化或独立回读。迟到的取消请求也不会撤销已 dispatched 或 saved 的编辑。

## 与 Agent 并肩工作

设计给你和 agent 看着同一 composition。Studio 正常显示选中，并在事务解决期间给被寻址元素加 **Topology Lens**。新目标被获取、重复编辑更快本地化、持久结果封存。Lens 仅 Studio 事务反馈：不会写进作者 HTML、预览 iframe、捕获帧或缩略图。

写工具成功结束后，打开的 Studio 预览已同步该编辑。观看者不需要 scrub 时间线或刷新浏览器。

源文件变更被接受后，Studio 推进项目缩略图修订并重生可见 composition 缩略图，侧栏会收敛到已保存项目，而不是继续显示缓存的编辑前像素。

> **注意：** auto-save 暂停，或外部文件改动正等你决定时，Studio 拒绝 agent 写入并告知原因。处理完横幅即可继续。

## 关闭

尚无设置开关。开关是 Studio 偏好，从控制台设置并重载：

```javascript
const KEY = "hf-studio-ui-preferences";
const prefs = JSON.parse(localStorage.getItem(KEY) ?? "{}");
localStorage.setItem(KEY, JSON.stringify({ ...prefs, agentToolsEnabled: false }));
location.reload();
```

像上面一样读出现有对象再展开。单独写 `{agentToolsEnabled: false}` 会整份替换偏好，丢掉面板尺寸、缩放与时间线设置。

设回 `true` 或删除该键以重新启用。

浏览器在自己的权限提示后才放行工具访问，因此注册工具 ≠ 授权访问。多久问一次（每站点一次或每次调用）由浏览器决定，Origin Trial 期间仍在变。

## 相关主题

- [通过 AI 聊天创建](./mcp.md)
- [安装与更新 agent skills](./skills.md)
- [Changelog](../changelog.md)
- [连接你的 agent](../studio-app/connect-your-agent.md)
- [Studio 应用里做第一个视频](../studio-app/first-video.md)

---

**原文：** [Let an agent drive Studio](https://hyperframes.heygen.com/guides/webmcp)  
**源文件：** `_raw/guides__webmcp.md`
