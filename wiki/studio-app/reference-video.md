# 用任意视频作参考，复刻其风格

> 在 Studio 应用里给出你喜欢的视频（链接、文件或灵感流）。它会复制剪辑、字幕与特效；你再换成自己的人物、文案与品牌。

发现剪辑风格很喜欢的片子？把它交给 Studio 应用。你的成片会沿用其剪辑、字幕与特效，但换成你自己的人物、文案与品牌。给一个视频看一遍，通常比纯文字描述更快；哪怕只喜欢一半，也比从空白页起步更好。

<video aria-label="Reference any video: copy its editing style, choose who's on camera, say what it's about" src="https://static.heygen.ai/hyperframes-oss/docs/studio-demos/reference-demo-v2.mp4" poster="/public/images/studio-app/reference-demo-v2.jpg" muted loop playsInline preload="metadata" />

_从灵感流选参考：是人对着镜头说话，应用就会走 **Copy editing style**。选好谁上镜，再说视频要讲什么。_

参考功能属于 [HyperFrames Pro](https://hyperframes.studio/pricing)：应用通过 HeyGen 观看视频，有额度时用 Pro credits 支付这次读取。若计划无法支付，且 **Settings** > **HeyGen API key** 里有可用的 HeyGen API key，则用该 key 付费。已保存的 key 余额为空时，应用会在读取开始前要求提供 key；在 **Settings** 里移除它即可让 Pro 付费。既没有可支付的计划、也没有可用 key 时，应用会请你开通 Pro 或添加 key；若本月 Pro 额度已用完，会打开 **Plan & usage**。计划能支付后，会再次接上你已选的视频。

## 1. 选择视频

在 Home 打开 **Reference**，然后：

- **粘贴任意 URL**，再点 **Use link**。支持 TikTok、Instagram 或 X 上最长 30 分钟的公开视频，或已发布的 HyperFrames 项目。不支持 YouTube 链接：请先下载再上传文件。
- **Upload your reference**：从电脑拖入文件。
- **Pick a reference**：从旁边的灵感流挑选（也可在 Home 的 **Remix from inspiration** 看到），这些视频就是为 remix 准备的。

## 2. 应用读取并选择方式

应用会观看参考片并决定如何重做：

- **人对着镜头说话** → **Copy editing style**：你的片子沿用其剪辑、字幕与特效，素材可以是你的实拍或 AI avatar。
- **画面上无人的图形与动画** → **Video brief**：按你的主题与文件复刻运动。

若无法判断，会请你在这两种之间选择，再点 **Continue**。

## 3. 说明内容

**Copy editing style** 时，应用会问 **Who's on camera?**

- **Upload your own takes。** 如需可加 **Editing instructions**，例如 “Cut the pauses, keep it under 30 seconds”。
- **An AI avatar：** 你的照片或 HeyGen presenter。写清 avatar 要说什么；一两句即可。

**Video brief** 时，填写 **What will your video talk about**（一两句），并用 **Upload assets** 加上自己的图片或片段。

## 4. 换成你自己的内容

**What to swap** 列出应用在参考片中找到的部分，并标出出现位置，例如 “Your opening question 0:00-0:02” 或 “Your website URL 0:02-0:05”。为每一项选择填充方式：

| 选择                                      | 会发生什么                               |
| ----------------------------------------- | ---------------------------------------- |
| **Framey writes it** / **Framey decides** | Framey 按你的主题填写                    |
| **Type yours**                            | 写入确切文案                             |
| **Upload**                                | 使用你自己的文件                         |
| **Generate**                              | 生成图片或片段；选定后该行下方会显示价格 |

为视频选择品牌套件，或选 **No brand kit**。工作区默认保持你原先的设置。然后点 **Continue**；Framey 可能就视频里仍开放的问题再问一两句。

## 5. 与原片对照

Framey 制作时，预览顶部的 **Show original** 会在画面上叠放参考片。制作完成后，同一按钮会把两部片并排、同一时间轴播放，方便对照哪些匹配、哪些不同。然后像其他视频一样 [编辑结果](./edit-with-the-agent.md)。

## 公平使用他人视频

应用复制的是剪辑风格，不是原片素材：你的成片由你自己的实拍、avatar、文案与媒体构成。除非你拥有相应权利，否则不要复用原片的画面、音乐或 logo。

## 相关主题

- [可以做什么](../workflows.md)
- [用 agent 编辑视频](./edit-with-the-agent.md)
- [添加品牌套件](./brand-kits.md)
- [灵感](../examples.md)
- [用 AI 制作解说视频](../guides/faceless-explainer.md)
- [制作其他类型视频](../guides/general-video.md)

---

**原文：** [Reference any video to recreate its style](https://hyperframes.heygen.com/studio-app/reference-video)  
**源文件：** `_raw/studio-app__reference-video.md`
