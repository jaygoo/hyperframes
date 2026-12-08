# 导出与幻灯片

> 在浏览器编辑器中：在 Renders 面板设置并运行渲染，以及构建可导航的幻灯片。

标题栏的 **Export** 会立即按右侧 **Renders** 面板中的设置开始渲染。因此请先设好这些选项。

![The Renders panel with format, resolution, frame rate, and quality controls](https://static.heygen.ai/hyperframes-oss/docs/images/studio/export-v1.jpg)

Renders 面板包含交付设置与渲染队列。

## 设置文件

| 设置                 | 选择                                                                                                   |
| -------------------- | ------------------------------------------------------------------------------------------------------ |
| **Format**           | **MP4** 用于分享与上传；**WebM** 用于网页与透明叠加；**MOV**（ProRes）用于另一款编辑器需要高质量母带时 |
| **Resolution**       | **Auto** 保持项目尺寸。更大渲染更慢，也不会让低分辨率素材变清晰                                        |
| **Frame rate**       | 除非目标平台或素材需要 24 或 60，否则用 30                                                             |
| **Quality**          | MOV 下隐藏，始终使用 ProRes 质量                                                                       |
| **Use GPU encoding** | 在支持的机器上更快                                                                                     |

设置旁的 **About video formats** 会解释这些选项。

## 渲染队列

每次导出都会在 **Renders** 中成为一行，并显示进度。可取消进行中的任务，下载或删除已完成的任务，并用 **Hide finished** 整理列表而不删除文件。

发送前：打开文件本身，看开头与结尾，在最忙的时刻检查字幕、剪辑与声音，并起一个能说明版本的名字。若渲染失败，保留错误信息并查看 [故障排除](../help.md#in-the-preview-and-browser-editor)。

## 构建幻灯片

幻灯片是可现场导航的演示——不是一条线性视频。当当前 composition 含有 HyperFrames 幻灯片清单时，会出现 **Slideshow** 标签。

![HyperFrames browser editor showing three main-line slides in the Slideshow panel beside the deck timeline](https://static.heygen.ai/hyperframes-oss/docs/images/studio-slideshow-panel-v1.jpg)

Slideshow 面板先用真实场景搭好主路径，再添加可选分支。

### 搭建主路径

先从每个人都应看到的路径开始：

1. 在 **Slides** 中勾选属于主演示的场景。
2. 用箭头调整顺序。
3. 选中每张幻灯片，确认它讲清一个完整要点。
4. 在 **Slide Inspector** 中添加演讲者备注：帮助演讲者，而不是复述幻灯片。

浏览器编辑器会把幻灯片改动保存到项目的清单。备注会在短暂停顿后保存；其他编辑会立即保存，并参与项目历史。

### 添加片段揭示（fragment）

把播放头移到演示应暂停的时刻，然后在 Slide Inspector 中点击 **Mark**。该时间会成为所选幻灯片的 fragment 停顿点。

在演讲者需要先揭示部分想法再继续时使用 fragment。不必为每条要点都设停顿点。

### 添加可选路径

分支把可选细节留在主故事之外：

1. 打开 **Branches**，命名分支并分配其幻灯片。
2. 在出现选择的那张幻灯片上，选中画布上可见的按钮或对象。
3. 打开 **Hotspot Tool**，选择目标分支，添加有用标签，然后点击 **Make hotspot**。
4. 保留一条清晰的返回主故事路径。

删除分支会移除该分支定义以及所有指向它的热点，因此浏览器编辑器会先要求确认。源场景仍留在项目中。

### 按演示方式测试

在本地运行演示器：

```bash
npx hyperframes present <project-directory>
```

测试前进与后退导航、每个 fragment、每个热点、每个分支，以及返回路径。点击 **Present** 或按 **P** 打开同步的观众视图。

> [!NOTE]
>
> 幻灯片保持可交互。若结果只需从头到尾作为 MP4 播放，
> 请改用 [视频工作流](../workflows.md)。

若要在此精修前先用 agent 创建演示稿，请遵循 [用 AI 制作可交互演示](../guides/slideshow.md)。

## 相关主题

- [从命令行渲染](../guides/rendering.md)
- [完成、渲染并分享](../guides/export-and-share.md)
- [用 AI 制作可交互演示](../guides/slideshow.md)
- [使用变量与模板](./assets-and-blocks.md#use-variables)
- [处理源码与 agent](./canvas.md#edit-the-source)
- [@hyperframes/parsers](../packages/parsers.md)
- [导出视频](../studio-app/export.md)
- [更新日志](../changelog.md)

---

**原文：** [Export and slideshows](https://hyperframes.heygen.com/studio/export)  
**源文件：** `_raw/studio__export.md`
