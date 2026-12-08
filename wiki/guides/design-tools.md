# 引入设计：Figma、Claude Design、Open Design

> 从 Figma 文件、Claude Design 或 Open Design 起步。保留外观，只把必须动的部分重建出来。

已有设计——Figma、设计工具草稿、品牌包？一条规则决定每块如何进来：

**图片仍是图片。必须运动或变化的，重建为真正的 HTML——构成视频的可编辑代码。**

## 什么保留为图片

当这块只是静静放着、看起来对，就保留导出：

- Logo、图标、插画、带纹理的画作。
- 截图——当静止画面就能证明要点时。
- Figma 组件——当精确像素比可编辑更重要时。
- 分镜帧，作为外观参考。

## 什么重建为 HTML

当视频播放时内部有东西在变，就重建：

- 插画各部分分别动画。
- 屏幕展示真实交互，或要裁到另一尺寸。
- 文字、颜色、布局或开/关状态会变。
- 分镜帧的重点是帧与帧之间的运动——做那段运动，不要在成品帧之间硬切。

品牌色与字体：导入一次，处处使用。

不要只因为设计工具产出了一叠成品截图就去动画它们。截图是证明。HTML 才是会变的部分。

<video aria-label="A design frame beside the same design rebuilt as working HTML" src="https://static.heygen.ai/hyperframes-oss/docs/images/showcase/figma-to-html-demo-v1.mp4" poster="https://static.heygen.ai/hyperframes-oss/docs/images/showcase/figma-to-html-demo-v1.jpg" playsInline preload="metadata" />

两侧收到同样的点击。只有重建侧会响应，因为表单的图片无法接收输入。这就是本页的整条规则。

## 从 Figma 起步

把链接与结果告诉 agent：

```text
Use this Figma section as the source for a 20-second product intro:
https://www.figma.com/design/FILE/Project?node-id=10-20

Keep the brand type and colors. Rebuild the states that must move. Treat the
frames as key moments, not slides.
```

`/figma` skill 导入画稿、读取品牌值、把组件重建为可编辑 HTML，并在能翻译处翻译运动。结果都落在项目里，渲染从不依赖 Figma。Tokens、命令与错误见 [Figma 参考](./figma.md)。

## 从 Claude Design 或 Open Design 起步

这些工具先定布局、色板、字体与场景方向。

1. 把 HyperFrames 说明文件与品牌材料交给工具。
2. 要的是可工作的项目，不是零散 mockup。
3. 存到磁盘，再用 coding agent 打开该文件夹。
4. 让 agent 检查时间、运动、媒体、字幕与渲染。

[Claude Design instruction](https://github.com/heygen-com/hyperframes/blob/main/docs/guides/claude-design-hyperframes.md) · [Open Design handoff](https://github.com/heygen-com/hyperframes/blob/main/docs/guides/open-design-hyperframes.md)

## 交接是否合格？

好的交接有清晰方向、真实资源或诚实标注的占位、可变部分的可编辑源、本地媒体与字体，以及能打开的项目。自己检查：

```bash
npx hyperframes check
npx hyperframes preview
```

然后在 [浏览器编辑器](../studio/index.md) 里看它动起来——静帧看不出时间。

## 相关主题

- [使用 Figma 集成](./figma.md)
- [在浏览器编辑器中处理项目](../studio/index.md)
- [三种起步方式](../quickstart.md)
- [用变量复用设计](../concepts/variables.md)
- [品牌、模板与分镜](../prompting/design-systems.md)

---

**原文：** [Bring in a design: Figma, Claude Design, Open Design](https://hyperframes.heygen.com/guides/design-tools)  
**源文件：** `_raw/guides__design-tools.md`
