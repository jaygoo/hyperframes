# 在浏览器编辑器中编辑

> 浏览器编辑器：一条命令打开任意 HyperFrames 项目，亲手编辑所见内容、时间与运动。

有两套编辑器。**[Studio 应用](../studio-app/index.md)** 是桌面应用，预览旁带 agent：你说或画要改什么。**浏览器编辑器**（本页）在浏览器中打开任意项目文件夹，供你手工编辑，同时你自己的 agent 在终端工作。两者编辑同一套文件。
[下载 HyperFrames Studio 应用](https://hyperframes.studio/studio)，支持 Mac、Windows 或 Linux。

```bash
npx hyperframes preview
```

![The HyperFrames browser editor with the Inkwell project open: compositions, preview, Design panel and timeline](https://mintcdn.com/hyperframes/u4Tzq0wRMlm1q5CS/public/images/studio/editor-overview-v2.jpg?fit=max&auto=format&n=u4Tzq0wRMlm1q5CS&q=85&s=2cf0881c227b1a12bf5a504dc3e547a3)

今天的浏览器编辑器：左侧文件，中间预览，右侧 Design，下方时间线。Open in desktop app 会把项目移到 Studio 应用。

## 从哪里开始

| 你想改                     | 从这里开始                                                                                  |
| -------------------------- | ------------------------------------------------------------------------------------------- |
| 当前帧里能看见的东西       | 在预览中点击它，然后用 **Design** 或 **Layers**                                             |
| 某样东西何时出现或停留多久 | **Timeline**                                                                                |
| 一次运动                   | 动画控件与关键帧                                                                            |
| 故事、多个场景、结构       | 你的 agent：直接提问。选中元素时，**Ask agent about this element** 会复制一条现成请求供粘贴 |

面板可拖到任意位置；**Window** 可重新打开已关闭的面板或重置布局。

## 编辑所见内容

在问题所在处暂停，点击元素（重叠时在 **Layers** 中选取），只改那一项。
拖动以移动、缩放、旋转或裁剪；用 **Design** 处理文本、版式、样式、媒体、运动与颜色。然后播放该时刻：看起来正确的一帧，在运动中仍可能冲突。

> [!WARNING]
>
> **Auto-record manual edits as keyframes** 默认开启，因此你在播放头处的改动会变成动画。
> 若要让修正整段片段保持不变，请在时间线工具栏中关闭它。

更多：[编辑画面](./canvas.md)。

## 改时间

拖动片段以移动，拖边缘以延长或缩短，用 **Split at playhead** 把一个片段切成两段。每次改动后 scrub 过剪辑点。更多：[时间线](./timeline.md)。

## Scrub 预览

点击或拖动预览播放控件上方的 seek 条，可在视频中移动。
时间线隐藏或全屏时它仍可用。
在 seek 条获得焦点时用方向键，或用 Home 与 End 跳到开头与结尾。Seek 会暂停播放，与移动时间线播放头一样。

## 检查与导出

运行 **Lint**（左下），修复它报告的问题，交付前再做完整检查：

```bash
npx hyperframes check
```

在标题栏选择 **Export**，或从 agent / 命令行渲染，分享前先完整看一遍文件。

## 键盘快捷键

快捷键取决于当前活动区域。下表覆盖浏览器编辑器的播放器、画布与时间线所实现的快捷键。

按 `?`（Shift + /）可从时间线工具栏打开快捷键面板，再按一次或按 Esc 关闭。在文本字段中输入时无效。

### 播放

| 快捷键                | 操作                                    |
| --------------------- | --------------------------------------- |
| Space                 | 播放或暂停                              |
| J / K / L             | 倒放、停止或正放                        |
| Left / Right arrow    | 前进/后退一帧，或水平微调选中的画布元素 |
| Up / Down arrow       | 垂直微调选中的画布元素                  |
| Shift + arrow         | 水平步进十帧，或更大幅度微调选中元素    |
| M                     | 静音或取消静音                          |
| Shift + L             | 切换循环播放                            |
| I / O                 | 设置工作区入点或出点                    |
| Shift + I / Shift + O | 清除入点或出点                          |
| A / E                 | 跳到入点或出点                          |
| F                     | 切换全屏                                |

### 编辑

| 快捷键                                | 操作                         |
| ------------------------------------- | ---------------------------- |
| V                                     | 选择工具                     |
| B                                     | 切换刀片工具                 |
| S                                     | 在播放头处分割选中的合格片段 |
| N                                     | 切换时间线吸附               |
| Command/Ctrl + Z                      | 撤销                         |
| Command/Ctrl + Shift + Z，或 Ctrl + Y | 重做                         |
| Command/Ctrl + C / V / X              | 复制、粘贴或剪切选中元素     |
| Command/Ctrl + G                      | 编组选中元素                 |
| Command/Ctrl + Shift + G              | 取消编组                     |
| Delete / Backspace                    | 删除选中的关键帧或元素       |

聚焦区域决定共享快捷键的行为。方向键会微调选中的画布元素；没有可微调对象时步进帧；时间线获得焦点时在时间线目标间移动（见下方 [时间线导航](#timeline-navigation)）。选中画布元素时，`K` 会在播放头处添加或移除关键帧（静态元素会开始动画），否则停止播放。`J` 始终驱动播放。

### 时间线导航

先 Tab 进入时间线再使用这些命令。浏览器编辑器在 Tab 顺序中只保留一个逻辑时间线目标，并在不要求每行或每个片段始终挂载的情况下移动该目标。

| 快捷键                      | 操作                                       |
| --------------------------- | ------------------------------------------ |
| Left / Right arrow          | 移到聚焦行中的上一个或下一个目标           |
| Up / Down arrow             | 移到上一或下一逻辑行中、同一时间最近的目标 |
| Home / End                  | 移到聚焦行的起点或终点                     |
| Command/Ctrl + Home / End   | 移到第一或最后一个逻辑行                   |
| Page Up / Page Down         | 按一屏可见逻辑行移动                       |
| Enter / Space               | 展开或折叠聚焦轨道行上的关键帧属性轨       |
| Context Menu 或 Shift + F10 | 打开聚焦目标的上下文菜单（若可用）         |

在可展开的轨道行上，Right arrow 展开已折叠的关键帧轨，Left arrow 折叠已展开的轨。从关键帧属性行按 Left arrow 返回其父轨道行。当没有展开/收起或父级操作适用时，这些方向键继续在行内移动。

若目标在虚拟化视口之外，浏览器编辑器会将其滚入视图，并在挂载后恢复焦点。

### 关键帧与录制

| 快捷键 | 操作                                       |
| ------ | ------------------------------------------ |
| K      | 在当前选中支持时，于播放头添加或移除关键帧 |
| R      | 开始或停止手势录制                         |

手势录制期间：拖动记录位置，滚动记录深度，
Shift-拖动记录 3D 旋转，Option/Alt-拖动记录旋转，
Command/Ctrl-拖动或滚动记录不透明度或缩放。

### 画布与面板

| 快捷键                | 操作              |
| --------------------- | ----------------- |
| G                     | 切换画布网格      |
| Command/Ctrl + 1      | 打开 Compositions |
| Command/Ctrl + 2      | 打开 Assets       |
| Option/Alt + drag     | 移动整条动画路径  |
| Shift + drag 缩放手柄 | 等比缩放          |

> [!WARNING]
>
> 在文本或源码字段中输入时，快捷键不应触发。若焦点在错误区域，请先点击画布或时间线，再使用编辑快捷键。

使用播放控件旁的 **Shortcuts and tools** 按钮可打开内置快捷键列表、工作区控件与跳转到帧字段。

## 相关主题

- [编辑画面](./canvas.md)
- [在时间线上编辑时间](./timeline.md)
- [Studio 应用](../studio-app/index.md)
- [编辑动画与关键帧](./canvas.md#animate-with-keyframes)
- [HyperFrames FAQ](../faq.md)
- [@hyperframes/studio：浏览器编辑器的 React 组件](../packages/studio.md)
- [用变量复用设计](../concepts/variables.md)

---

**原文：** [Edit in the browser editor](https://hyperframes.heygen.com/studio/index)  
**源文件：** `_raw/studio__index.md`
