# @hyperframes/studio：浏览器编辑器的 React 组件

> 面向开发者：npm 包，包含 HyperFrames 浏览器编辑器背后的 React 组件与 hooks。若在找可下载的 AI 视频编辑器 HyperFrames Studio，请下载 HyperFrames Studio 应用。

> **说明**
>
> 若在找可下载制作视频的 **HyperFrames Studio** AI 视频编辑器？
> [下载 HyperFrames Studio 应用](https://hyperframes.studio/studio)（Mac、Windows 或 Linux），或参阅[安装 Studio 应用](../studio-app/index.md)。本页面向基于浏览器编辑器代码进行开发的开发者。

`@hyperframes/studio` 包含 HyperFrames 浏览器编辑器背后的 React 应用、编辑器组件、播放器、时间轴与 hooks。

在浏览器编辑器中打开项目无需本包：

```bash
npx hyperframes preview
```

仅在扩展 Studio 或构建使用其较低层部分的编辑器时安装：

```bash
npm install @hyperframes/studio react react-dom zustand
```

> **警告**
>
> 导出的组件是构建块，而非即插即用的嵌入式编辑器。`EditorShell`、`NLEPreview`、`Timeline`、`PropertyPanel`、`FileTree` 等组件需要项目状态、回调或 Studio 上下文。需要完整编辑器时使用 `StudioApp`，或在组合自定义宿主前查阅组件类型。

从 monorepo 运行 Studio 时，开发服务器监听 `http://localhost:5190`。

## 入口点

| Import                                | 包含                                             |
| ------------------------------------- | ------------------------------------------------ |
| `@hyperframes/studio`                 | React 组件、hooks、工具及其公开类型              |
| `@hyperframes/studio/ui`              | 不含编辑器的 UI 原语（按钮、菜单、弹出层、字段） |
| `@hyperframes/studio/player`          | 单独的 `Player` 组件，不含时间轴                 |
| `@hyperframes/studio/tailwind-preset` | Studio 使用的 Tailwind preset                    |

Peer 依赖为 React 19、React DOM 19 与 Zustand 4 或 5。

## 主要导出

### 完整应用

| Export      | 用途             |
| ----------- | ---------------- |
| `StudioApp` | 完整 Studio 应用 |

### 编辑器结构

| Export                  | 用途                     |
| ----------------------- | ------------------------ |
| `EditorShell`           | 预览、侧边栏与时间轴外壳 |
| `NLEPreview`            | Composition 预览表面     |
| `CompositionBreadcrumb` | 嵌套 composition 导航    |
| `SourceEditor`          | 源码编辑器               |
| `PropertyPanel`         | 选中元素的检查器         |
| `FileTree`              | 项目文件浏览器           |

### 播放与时间轴

| Export                 | 用途                          |
| ---------------------- | ----------------------------- |
| `Player`               | Composition iframe 与播放桥接 |
| `PlayerControls`       | 播放、seek 与帧控制           |
| `Timeline`             | 时间轴编辑表面                |
| `VideoThumbnail`       | 视频片段缩略图                |
| `CompositionThumbnail` | 嵌套 composition 缩略图       |

### Hooks 与工具

| Export                                                      | 用途                           |
| ----------------------------------------------------------- | ------------------------------ |
| `useTimelinePlayer`                                         | 读取并控制共享播放器状态       |
| `usePlayerStore`                                            | 访问 Zustand 播放器 store      |
| `useCompositionStack`                                       | 钻入并返回嵌套 composition     |
| `useElementPicker`                                          | 通过预览 iframe 选择并编辑元素 |
| `resolveSourceFile`、`applyPatch`                           | 定位并 patch 源码              |
| `parseStyleString`、`mergeStyleIntoTag`、`findElementBlock` | 处理内联源码样式与元素         |

包还导出 `CompositionLevel`、`TimelineElement`、`PickedElement` 与 `PatchOperation`。

### 底层时间轴注水

`clipTreeParentMap`、`collectSubCompositionDomChildren`、`buildTimelineElementsFromClips` 与 `syncManifestTimeline` 是 `useTimelinePlayer` 在每个 composition manifest 上执行的步骤，配合 `ClipManifestClip` 与 `DomClipChild` 类型。它们让宿主读取子 composition 自有元素，例如在自有时间轴中为场景构建行。它们是底层 API：库存 `Timeline` 仅显示顶层 clip，这些导出不会改变这一点；播放器拥有 `usePlayerStore`，勿将其输出写入其中。

`useElementPicker` 在检查激活时记住当前选择。在 Studio 或预览中按 Escape 可取消并恢复该选择。悬停目标在预览旁标识为 `tag#id`、`tag.class` 或仅标签名。

## Studio 如何与项目保持连接

1. Studio 在带 HyperFrames 运行时的 iframe 中加载 composition。
2. 播放器控件与该运行时通信以播放、暂停与 seek。
3. 编辑器与时间轴通过 Studio API 发送变更。
4. Studio 服务器将变更写回项目文件。
5. 外部文件变更会刷新预览，并尽可能保持当前位置。

预览与渲染使用同一可 seek 的 composition 合约。预览仍依赖浏览器实时播放，而渲染逐帧捕获。繁重项目因此在预览时可能卡顿，但仍能渲染每一帧。

暂停时的视频 scrub 会在推进 composition 动画之前解码并 staging 可见视频层。拖动过程中会出现完成帧，较新的指针位置合并到下一次解码。Canvas 与 GPU 效果消费相同的 staging 像素。连续播放使用原生视频；Studio 在视频赶上之前保持暂停画面，再按 Play。原生交接最多等待就绪帧十秒；Pause 或新 seek 会取消。到截止时间后其余部分继续播放，每个未就绪视频保持其上一张全质量画面。播放期间，原生帧呈现或播放进度释放该画面；正常传输同步修正漂移。暂停恢复仍等待其请求的帧。跳过的源在恢复前于后续 Play 请求保持其画面。超过等待时间的暂停回退保留已呈现的时钟与画面，而暂停同步继续；视频就绪时仍可发布；新手势取消该恢复。Studio 在准备原生播放前请求释放暂停解码器，并在恢复暂停 scrub 时重新打开读取器。暂停读取器释放最多等待透明视频查询排空两秒；之后取消其下载并让播放继续，未完成的合并在后台关闭；输入处置仍等待合并完成。与传输不同步超过半秒的恢复视频，在其保留画面被移除前，每次恢复注册最多一次纠正 seek。Scrubbing 与暂停逐帧在整个过程中以源分辨率解码原始视频。自动播放质量降级不会降低这些帧，帧解码器也不会用重编码 seek 副本替代。播放质量设置不会降低这些暂停帧。无法使用帧解码器的浏览器或媒体回退到原生 seek。长 GOP 源 seek 可能更慢，尤其是向后或跨远切点。

## Tailwind preset

```typescript
import studioPreset from "@hyperframes/studio/tailwind-preset";

export default {
  presets: [studioPreset],
};
```

## 在自有应用中预览参考线

宿主应用可组合 Studio 在自有预览 iframe 上使用的标尺、安全边距、网格与吸附工具栏。Provider 拥有 iframe 几何与共享偏好，宿主提供当前 iframe 元素并选择要渲染的部分：

```tsx
import {
  GridOverlay,
  PreviewGuides,
  PreviewOverlayProvider,
  SnapToolbar,
} from "@hyperframes/studio";
function Preview({ iframe }: { iframe: HTMLIFrameElement | null }) {
  return (
    <PreviewOverlayProvider iframe={iframe}>
      <PreviewGuides />
      <GridOverlay />
      <SnapToolbar />
    </PreviewOverlayProvider>
  );
}
```

## 相关主题

- [使用 Studio](../studio/index.md) — 学习完整编辑工作流。
- [Studio server](./studio-server.md) — 连接项目文件、媒体、lint 与渲染 job。
- [Player](./player.md) — 无编辑界面的嵌入播放。
- [SDK](../sdk/quickstart.md) — 不用 Studio 查询并编辑 composition。
- [HyperFrames 与 Remotion 对比](../guides/hyperframes-vs-remotion.md)
- [安装 Studio 应用](../studio-app/index.md)

---

**原文：** [@hyperframes/studio: React components for the browser editor](https://hyperframes.heygen.com/packages/studio)
**源文件：** `_raw/packages__studio.md`
