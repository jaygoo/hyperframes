# 在画布上编辑

> 在浏览器编辑器中：选中并改你看见的内容，用关键帧做动画，编辑代码或交给你的 agent。

适用于当前帧中你能指到的任何东西。

![HyperFrames browser editor with a headline selected on the canvas and its Design controls open](https://static.heygen.ai/hyperframes-oss/docs/images/studio/canvas-v1.jpg)

选中的标题会露出画布手柄以及适用的 Design 控件。

## 选中它

在元素完全可见处暂停并点击。若选错了（或它被隐藏、出画、在组内），改在 **Layers** 标签中选取。预览、面板与时间线中的选中是同一份。

## 改它

在预览上：在选区内拖动以移动，拖手柄缩放，使用旋转控件，在不移动外框的情况下裁剪图片或视频，用方向键微调。吸附时会出现参考线。

精确数值请用 **Design**。其分区取决于你选中的内容：

| 需求                                     | 在 Design 中查看       |
| ---------------------------------------- | ---------------------- |
| 改措辞或排版                             | Text                   |
| 设位置、尺寸、间距或对齐                 | Layout                 |
| 改填充、边框、圆角、阴影、不透明度或效果 | Style                  |
| 替换或适配图片、视频或音频源             | Media                  |
| 调整透视或 3D 变换                       | Layout（3D Transform） |
| 校正图片或视频外观                       | Grade                  |
| 改时间或动画                             | Motion                 |
| 应用观感或媒体效果                       | Effects                |

一次只做一类改动，播放后再决定下一步。

输入精确数值时按 **Enter** 应用。若使用输入法，确认组字的 Enter 会先结束输入；再按一次 Enter 才应用数值。

> [!WARNING]
>
> **Auto-record manual edits as keyframes** 默认开启，因此在某一帧移动某物可能悄悄变成动画。
> 若要做整段片段保持不变的修正，请在时间线工具栏关闭它。

## 图层、编组与嵌套场景

在 **Layers** 中拖动以改变前后顺序。时间线轨道管时间，不管堆叠。一起动的东西用 **⌘G** 编组（取消编组 **⌘⇧G**）。打开嵌套场景以改场景本身；留在父级则只改它出现的位置或时间。

## 替换媒体

选中图片、视频或音频，从 Design 的 **Media** 或从 **Assets** 换文件。然后检查裁剪、时长与出入点：新文件可能有不同形状或时长。

## 播放检查

从编辑前播到编辑后：最终尺寸仍可读、没有挡住重要内容、入场与出场仍正常、文字在经过的每个背景上都可读。⌘Z 撤销。

## 在这里不可编辑时

某些生成或嵌套元素不会暴露全部属性。试在 Layers 中选中精确的父级或子级，或打开嵌套场景。否则在 Design 中选择 **Ask agent about this element**（会复制元素与你的请求给你的 agent），或直接提出更大改动：

```text
Keep this scene's content, but rebuild its layout so the product stays readable at phone size.
```

## 用关键帧做动画

关键帧是某一时刻的值；运动是两个关键帧之间发生的事。关键帧在时间线上显示为菱形。

<video src="https://static.heygen.ai/hyperframes-oss/docs/images/showcase/studio-animation-keyframe-loop-v1.mp4#t=0.1" poster="https://static.heygen.ai/hyperframes-oss/docs/images/showcase/studio-animation-keyframe-loop-v1.jpg" autoPlay muted loop playsInline preload="metadata" />

选中元素，放置播放头，并添加关键帧。

### 先读懂运动

选中元素，在时间线上展开其动画轨，从移动前播到移动后。先点名真正的问题：开始太晚、耗时太长、路线不对，或加速方式不对。每种都需要不同修法。

### 添加、移动或删除关键帧

把播放头放到该时刻，选择 **Add keyframe at playhead**（或选中元素时按 **K**），再改属性。拖动菱形重定时（靠得越近越快），改其值，或按 **Delete**。

开启 **Auto-record manual edits as keyframes**（默认）时，你在播放头处的任何改动都会成为关键帧。这是快速摆两个姿态的方法：设第一处，移动播放头，设第二处，播放。若要让修正整段保持，请关闭它。

### 缓动与路径

- **Easing** 是关键帧之间如何加速与减速。先从预设开始；起点或停点仍不对时用速度曲线；要无中间过程的跳变则用 hold。边播边判断，不要只看曲线。
- **Paths：** 位置关键帧会在预览上画出路线。拖点改路径，弯折线段以曲线化，按住 **Option** 拖动元素可移动整条路径。仅当元素应朝向行进方向时再开启 auto-rotate。

### 录制手势

当动作更容易做出来而不是描述时：选中元素，按 **R**（**Record a gesture**），移动指针，再按 **R**。拖动记录位置，滚动记录深度；快捷键面板列出旋转、不透明度与缩放的按键。把它当第一条：简化路径并重定时。

### Agent 写的运动

有些运动来自代码中的循环或 helper。**Unroll to edit** 会把支持的情况变成普通关键帧。
若代码对同一 tween 写了两次 `duration`，Studio 显示并编辑最后一个值，它控制播放。
当某值显示 **Computed value. Edit it in the Code tab.** 时，只能在代码中改，或问你的 agent：

```text
Keep the same curved route, but make the move finish with the voiceover instead of two beats later.
```

好的运动会揭示、指向或连接；文字有时间被阅读；两个无关动作不会抢同一时刻。代码层规则见 [GSAP 动画指南](../guides/gsap-animation.md)。

## 编辑源码

浏览器编辑器、你的 agent 与 CLI 都在同一套文件上工作。对你理解的小改动用 **Code**；跨文件、改结构，或从你不认识的错误起步时用 agent。（在 [Studio 应用](../studio-app/edit-with-the-agent.md) 中 agent 就在预览旁，因此下面的复制步骤都不需要。）

### 选择最小安全面

| 改动                                           | 最佳起点                   |
| ---------------------------------------------- | -------------------------- |
| 可见文本、版式、样式、媒体、时间或受支持的运动 | Canvas、Inspector 或时间线 |
| 一个已知文件中的一个已知值                     | Code                       |
| 故事、多个场景、生成动画或项目结构             | Agent                      |
| 有明确直接修法的已报告 lint 问题               | 浏览器编辑器或 Code        |
| 不熟悉的失败，或跨文件的修法                   | Copy to Agent              |

选择针对的是这次改动，不是永久工作流。你可以在各表面之间切换，无需导出或转换项目。

### 做一次聚焦的源码编辑

1. 打开左侧栏的 **Code**。
2. 在项目树中选中确切文件。
3. 找到决定可见结果的那个值。
4. 做一次聚焦改动。
5. 等预览刷新，然后播放受影响的时刻。

编辑会自动保存并可撤销。若保存失败，编辑器会说明；在继续前先修复与预览服务器的连接。

> [!WARNING]
>
> 创建、重命名、移动或删除文件可能破坏项目中其他地方的引用。
> 搜索旧路径，或让 agent 更新每一处引用。

不要同时在这里与另一工具中编辑同一文件。若另一处改动先落盘，你的保存会被拒绝并提示；重新加载文件，查看改了什么，再应用你的编辑。

### 询问选中元素

当可见元素需要源码工作时，选中它并选择 **Ask agent about this element**。浏览器编辑器会准备元素与项目上下文，与你的指令合并，并把提示复制到剪贴板。把该提示粘贴到你的 agent 聊天中。

![HyperFrames browser editor dialog for copying a prompt about the selected element and project context](https://static.heygen.ai/hyperframes-oss/docs/images/studio/ask-agent-v1.jpg)

浏览器编辑器为选中元素准备提示；你粘贴到 agent 聊天中。

```text
Keep the current narration and scene order. Make this product panel readable
at the final video size, and do not change the following scene.
```

复制的上下文告诉 agent 去哪里看。你的句子告诉它什么必须保持为真。

### 运行 Lint

在左侧栏底部选择 **Lint**。浏览器编辑器打开 **HyperFrame Lint Results**，含错误、警告、文件位置，以及可用的修复提示。

对简单、已理解的问题直接修复，然后再次运行 Lint。当源位置不熟悉或修法可能影响其他文件时，用 **Copy to Agent**。补充错误前发生了什么，以及你期望什么：

```text
This appeared after I shortened the intro clip. I expected the title animation
to keep its current timing. Fix the issue without changing the rest of the
opening.
```

当预期结果很重要时，不要只粘贴错误信息。技术上有效的修复仍可能做出错误的创意改动。

### 交付前使用项目级门禁

Lint 是编辑器内的快速检查。项目级命令仍是最终门禁，尤其当项目含嵌套 composition 时：

```bash
npx hyperframes lint
npx hyperframes check
```

`lint` 检查 composition 结构。`check` 增加浏览器、运行时、版式、运动与 WCAG 对比度验证。

通过检查并不等于认可故事或最终编码。源码修复后播放项目，分享前再看渲染文件。

### 当预览与源码不一致时

1. 停止编辑，直到最近一次保存完成。
2. 保留第一条确切错误或保存警告。
3. 仅在确认另一工具是否改过文件后再重新加载项目。
4. 运行项目检查。
5. 把错误、项目路径、导致它的操作以及你期望的结果一并交给 agent。

编辑器、预览与渲染队列失败见 [故障排除](../help.md#in-the-preview-and-browser-editor)。完整审批、验证、渲染与交付路径见 [完成并分享](../guides/export-and-share.md)。

## 相关主题

- [在时间线上编辑时间](./timeline.md)
- [键盘快捷键](./index.md#keyboard-shortcuts)
- [从浏览器编辑器问题中恢复](../help.md#in-the-preview-and-browser-editor)
- [理解 HyperFrames 项目](../concepts/index.md)
- [完成、渲染并分享](../guides/export-and-share.md)
- [在浏览器编辑器中编辑](./index.md)
- [Canvas & Preview Integration](../sdk/guides/canvas-integration.md)
- [Editing Affordances](../sdk/guides/editing-affordances.md)

---

**原文：** [Edit on the canvas](https://hyperframes.heygen.com/studio/canvas)  
**源文件：** `_raw/studio__canvas.md`
