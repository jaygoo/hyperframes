# 字幕、资产与变量

> 在浏览器编辑器中：导入并复用媒体，添加 Catalog 视觉，重设字幕词样式，并把数值变成模板变量。

用 **Assets** 管理媒体文件。用 **Catalog** 获取可复用的视觉场景与组件。

<video src="https://static.heygen.ai/hyperframes-oss/docs/images/showcase/studio-assets-catalog-loop-v1.mp4#t=0.1" poster="https://static.heygen.ai/hyperframes-oss/docs/images/showcase/studio-assets-catalog-loop-v1.jpg" autoPlay muted loop playsInline preload="metadata" />

导入项目媒体，再在播放头处添加兼容的 Catalog 场景。

## 导入资产

1. 打开 **Assets**。
2. 选择 **Import media**，或把文件拖进面板。
3. 加入项目前先预览。
4. 拖到时间线，或从相关 inspector 控件使用。

文件名要清晰。`product-dashboard-dark.png` 比 `Screenshot 42.png` 更容易复用。

## 复用项目资产

**This project** 包含当前打开项目可用的文件。**All projects** 是全局 `~/.media` 缓存的只读索引，可在多个项目间再次找到已解析的媒体。它不是文件管理器，因此不能从该视图删除或替换文件。

若大型视频仍在准备预览或代理，请等该过程完成后再判断播放性能。

## 添加 Catalog 项

打开 **Catalog**，搜索或选择分类（**Captions**、**Code Animations**、**VFX**、**Transitions**、**Effects**）并预览所需内容。在提供 **Add** 的地方选择它，即可放到播放头；或选 **Ask agent** 复制一条现成请求给你的 agent，由它把该项适配到你的 composition。然后把示例内容换成你的，并对齐项目的时间与观感。

想比较各分类与单个示例时，可浏览完整 [Catalog](../catalog.md)。

> [!TIP]
>
> 可复用并不等于成品。请去掉示例内容，以及不支撑故事的装饰性动效。

## 编辑字幕

当 composition 有字幕时，编辑器会切换到字幕编辑：在画面上点击某个词，或在预览下方的字幕轨中找到它。

![HyperFrames browser editor with one caption word selected, word blocks in the caption rail, and position and transform controls](https://static.heygen.ai/hyperframes-oss/docs/images/studio-captions-panel-v1.jpg)

选中的词会连通画布、字幕轨，以及浏览器编辑器当前会保存的控件。

### 在这里可以改什么

选中一个词（Shift-click 可多选），然后在画面上拖动、缩放或旋转。方向键每次微调 1 像素，Shift + 方向键为 10。颜色、不透明度、字号、字重与字体族在面板中。这些编辑会在你改完后片刻保存到 `caption-overrides.json`。

### 要让 agent 做什么

措辞、时间、词如何分成行，以及字幕样式本身，都在字幕源中，不在编辑器里。请问你的 agent（「把字幕拆成两词一组」「修正 HeyGen 的拼写」）或直接改源。

然后带声音看一遍、静音再看一遍：人名与数字正确、没有挡住脸或按钮，最后一条字幕干净收掉。可复用样式请浏览 [字幕组件](../catalog/components/caption-highlight.md)。

## 使用变量

变量让一个项目在不重建版式或动画的情况下产出许多版本。

![HyperFrames browser editor showing a composition beside the Variables panel with Title, Subtitle, and Background inputs](https://static.heygen.ai/hyperframes-oss/docs/images/studio-variables-panel-v1.jpg)

当前 Variables 面板会在真实 composition 旁预览数值。

### 创建一个可复用输入

最快路径从画布开始：

1. 选中元素。
2. 打开右侧面板的 **Variables**。
3. 绑定文本、媒体源、文字颜色、背景或字体属性。
4. 创建新变量，或选择兼容的已有变量。

绑定到已有变量前，浏览器编辑器会显示其保存的默认值；对象值会使用字体名或图片 URL。

若数值不绑定到当前选中元素，点击 **Add variable**。浏览器编辑器支持 string、number、color、boolean、enum、font 与 image 变量。Number 变量可含最小值、最大值与步长；enum 可定义允许的选项。

按含义命名输入——`customerName`、`headline` 或 `brandColor`——而不是按它在设计中的位置。

### 预览而不改模板

在 Variables 面板中改值即可立即预览该版本。预览是覆盖：不会替换已保存的默认值。

面板会告诉你正在预览默认值还是自定义值。用 **Reset** 清除全部预览覆盖。当某个标量预览应成为新默认时，用 **Set default**。

用 **Edit** 更改变量的标签、描述或已保存默认值。对于 font 与 image 对象，**Default** 编辑字体名或图片 URL。保存会保留字体源、图片 alt 与 fit，以及其他已存元数据，即使你只改了标签或描述。

> [!NOTE]
>
> 其他 composition 的变量会单独列出。你可以编辑它们的声明，但
> 其数值不会在当前 composition 中实时预览。

### 交接项目

面板底部的 **Use this template** 可复制以下任一内容：

- 生效值的 JSON；
- 一条可直接运行的 `npx hyperframes render -c <composition> --variables-file .hyperframes/render-variables.json` 命令。

复制命令时也会把你正在预览的值保存到 `.hyperframes/render-variables.json`，因此请从项目文件夹运行。值走该文件而不是命令行，因此在 bash、zsh、fish、PowerShell 或 Command Prompt 中都不会被当成 shell 语法。若 composition 文件名含有字母、数字、`_`、`.`、`/`、`-` 以外的字符，浏览器编辑器只提供 JSON；重命名文件后即可获得命令。

这样，你刚审过的值会附在渲染请求上，而不用让下一个人重新拼装。

### 测试回退

有用的模板要经得起真实变化。交接前请测试：

- 长短不一的名字或标题；
- 图片宽高比；
- 颜色对比；
- 数字格式；
- 缺失的可选值。

关于 schema、HTML 绑定与批量渲染示例，见 [Variables](../concepts/variables.md)。

## 相关主题

- [处理媒体](../guides/video-components.md)
- [浏览 Catalog](../catalog.md)
- [为视频添加字幕](../guides/captions-and-recuts.md)
- [旁白、声音与字幕](../guides/voice-and-audio.md)
- [理解变量契约](../concepts/variables.md)
- [渲染由变量驱动的版本](../guides/rendering.md#batch-and-cloud-work)
- [Variable Axis Type](../catalog/components/variable-axis-type.md)
- [Camera Follow Captions](../catalog/components/caption-camera-follow.md)
- [Weight Wave](../catalog/blocks/weight-wave.md)

---

**原文：** [Captions, assets and variables](https://hyperframes.heygen.com/studio/assets-and-blocks)  
**源文件：** `_raw/studio__assets-and-blocks.md`
