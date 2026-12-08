# 在时间线上编辑时间

> 在 HyperFrames 浏览器编辑器中移动、修剪、分割并对齐片段，以及各时间线按钮的作用。

时间线决定每样东西何时出现、停留多久。每次改动都会直接保存到项目文件。

![HyperFrames browser editor timeline with the edge of a selected clip ready to trim](https://static.heygen.ai/hyperframes-oss/docs/images/studio/timeline-v1.jpg)

选中片段的边缘会改变时长，同时画布与相邻轨道仍可见。

## 移动、修剪、分割

- **移动：** 拖动片段中间。长度不变。
- **修剪：** 拖左边缘改变开始时间，拖右边缘改变结束时间。
- **分割：** 把播放头放到要切开的位置，选择 **Split at playhead**，或按 **B** 使用 Split 工具后点击片段（Shift-click 会切开该时刻的所有片段）。按 **V** 回到 Select。
- **Copy、Duplicate、Delete：** 右键点击片段。

每次改动后，播放一遍该处：入场、出场与旁白不会自动重写。

## 工具栏

| 按钮                                                             | 作用                                                            |
| ---------------------------------------------------------------- | --------------------------------------------------------------- |
| **Linked Selection**                                             | 点击与编辑会作用到与你所点片段关联的全部片段，例如视频及其声音  |
| **Snapping**                                                     | 边缘会吸附到播放头、其他片段与节拍                              |
| **Ripple edit**                                                  | 默认开启：删除主轨上的片段会闭合空隙，而不是留下空档            |
| **Audio meters**                                                 | 播放时显示电平                                                  |
| **Add keyframe at playhead** / **Auto-record**                   | 用于动画的关键帧；见 [动画](./canvas.md#animate-with-keyframes) |
| **Add beat at playhead**                                         | 用于卡点的时间标记，配合音乐很方便                              |
| **Select leftward / rightward**（**\[** 与 **]**，在工具菜单中） | 选中播放头之前或之后开始的全部片段，便于整体挪动一段            |

要添加媒体，把文件丢到时间线上（**Drop media here**）。要编辑嵌套场景内部，展开或打开它，并用面包屑返回；留意你改的是内部时间，还是它在整段视频中的位置。

撤销（⌘Z）覆盖移动、修剪与分割。

> [accordion] 键盘与屏幕阅读器导航
>
> Tab 进入时间线，聚焦到当前逻辑目标。用 Left 与 Right 在该行内移动。用 Up 与 Down 移到上一行或下一行中、同一时间最近的目标。
>
> Home 与 End 移到当前聚焦行的起点或终点。按住 Command 或 Ctrl 可移到第一或最后一个逻辑行。Page Up 与 Page Down 按一屏可见行移动。
>
> 在可展开的轨道行上，Right 展开已折叠的关键帧属性轨，Left 折叠已展开的属性轨。从关键帧属性行按 Left 返回其父轨道行。Enter 或 Space 切换同一组属性轨。可用 Context Menu 键或 Shift + F10 打开聚焦目标的菜单（若有）。
>
> 时间线在 Tab 顺序中只保留一个逻辑时间线目标。原生表头控件（如可见性与关键帧操作）仍是独立的 Tab 停靠点。当逻辑目标在虚拟化视口之外时，浏览器编辑器会保持其挂载、滚入视图，然后恢复焦点。
>
> 屏幕阅读器将时间线识别为 treegrid。轨道行会播报层级与展开状态。片段与关键帧会播报名称、时间与选中状态。缓动控件会播报名称与时间。
>
> 完整列表见 [键盘快捷键](./index.md#timeline-navigation)。

## 相关主题

- [编辑画面](./canvas.md)
- [编辑动画与关键帧](./canvas.md#animate-with-keyframes)
- [键盘快捷键](./index.md#keyboard-shortcuts)
- [在浏览器编辑器中编辑](./index.md)
- [Lint 规则](../reference/lint-rules.md)

---

**原文：** [Edit timing on the timeline](https://hyperframes.heygen.com/studio/timeline)  
**源文件：** `_raw/studio__timeline.md`
