# 添加旁白、音乐与音效

> 用媒体管线会执行的措辞，要求 composition 需要的旁白、音乐、音效、字幕、抠像与资产。

用白话要旁白、音乐与音效；agent 会找或做每一项。两种付费方式：

- **免费、无需账户：** 本机 Kokoro 语音、本地转录、捆绑与 Openverse 音效；若安装了本地音乐也可。
- **HeyGen（质量最佳）：** HeyGen 语音与克隆、一万轨音乐目录、presenter。登录 HeyGen CLI 可获免费额度，或用按 HeyGen credits 计费的 API key。

你描述视频需要什么；agent 找或做每个文件（旁白、音乐、音效、图片、图标、logo、字幕、抠像）并保存到项目，使任意处渲染一致。

这里的整套手艺就是精确。含糊请求会回来错。“Add some music” 与 “no sound” 最常咬人，因为管线会严格按字面执行。

## 旁白（TTS）

agent 按固定顺序选语音引擎。若已配置 HeyGen 账户，先走 HeyGen Starfish。其次若有 ElevenLabs key 则用它。否则跑本地 Kokoro，无需 API key。

描述内容，让 agent 选合适声音。或自己点名声线、语气与速度：

> Generate narration for this script with a professional female voice.

> Add TTS voiceover, British male voice, at 1.1× speed.

下表把内容类型映射到 Kokoro 声线。`af_heart` 与 `af_nova` 适合产品演示。`am_adam` 与 `bf_emma` 适合教程。`af_sky` 与 `am_michael` 适合营销。若已知声线可直接点名；否则描述读法让 agent 选。

- **避免：** `add a voice`
- **改为：** `warm, unhurried female narration of the quoted script` —— 真正改变交付的是语气与节奏

### Gemini 旁白

当你想用描述来导演叙述者的读法时选 Gemini。配置 [Gemini 凭证](../guides/authentication.md)，再问 agent：

> Use Gemini 3.8 Flash TTS with the Kore voice to narrate this script. Make the delivery warm and unhurried. Use the media-use audio engine, transcribe the generated audio, and sync the captions and visual reveals to the spoken words.

共享音频工作流支持 3.8 Flash 与 Flash-Lite TTS、3.1 Flash TTS Preview，以及 2.5 Pro 与 Flash TTS Preview。Gemini 是显式选择；不替换上面的自动提供方顺序。把脚本与读法说明分开。helper 对 3.8 用结构化风格元数据，对旧模型用读法提示；审听生成语音以防误入指令。

agent 会把旁白存到本地，并通过单独转录获得词级时码。最终渲染前对照音频检查姓名、数字与停顿。新旁白 take 需要新时码。

## 背景音乐

音乐按情绪从大目录解析。几乎总应*垫在*旁白下，而不是与之竞争。

给出情绪**以及**响度目标。管线可 duck 与归一化到某电平，因此显式目标落地的是混音，而不是猜测。

> Add subtle electronic BGM, kept under −18 dB so it stays beneath the voiceover.

> Upbeat tech-launch music bed at a low level, ducking under narration.

- **避免：** `add background music` —— 你会得到满音量轨与 VO 打架
- **改为：** `subtle background music, ducked ~12 dB under the voice` —— 管线可执行的混音指令

> [!TIP]
>
> 明确的响度目标（“under −18 dB”、“ducked under the voice”）决定音乐是支撑还是淹没。有旁白时，总要说床底在其下。

## 音效

SFX 来自捆绑的 19 文件库加目录。把它们点到具体时刻——转场、stamp-in、冲击。不要乱撒。

> Add a whoosh on each of the three scene transitions.

> Put a soft click on the button press at 0:04.

## 让揭示跟旁白走

片子一旦有声，声音就是时钟。要求屏幕元素**落在其说出的 cue 上**。统计在叙述者说它时出现，而不是 builder 目测的独立时间。跳过这点，旁白与画面会漂成碰巧共享一个文件的两条平行轨。

> VO-paced reveals: each scene's elements land on their spoken cues; secondary elements keep resolving while the narrator is mid-thought; the scene is complete just as the narration moves on.

capstone 片子对每个区域应用了完全同一规则。其 Direction 块写着：

> VO-paced reveals: each region's elements land on their spoken cues as the camera arrives; secondary elements keep resolving while the camera is present; the region is complete just as the camera accelerates away.

两条实用说明。

agent 免费获得词级时码。旁白会带每词时间戳转录——与[字幕](#字幕与转录)同一机制。因此 “on its spoken cue” 是真实可执行指令。

反向规则同样重要。旁白从不 waiting 画面。让镜头与揭示跟着声音走，而不是让声音跟着动画走。

## 字幕与转录

字幕来自词级时码。生成旁白时计时一并到来。对已有素材，转录产生时码：安装了 Parakeet 就用它，否则 whisper。从源视频脚手架项目时可直接从其音频生成字幕。

> Transcribe the narration and add karaoke-style captions synced to it.

> Generate captions from `assets/interview.mp4` and style them hype, scale-pop.

字幕*外观*另有词汇——语气、尺寸、逐词强调。见 [字幕目录](./captions-catalog.md)。本页关于产出定时文字；那页关于样式化。

## 背景去除（透明抠像）

`remove-background` 命令在本地把主体从视频或图片抠出。你得到可当 `<video>` 丢进任意场景的透明 WebM。

> Remove the background from `assets/presenter.mp4` and float the subject over the scene.

一条 caveat 很关键。内置模型（`u2net_human_seg`）**专为人设计**：头肩或全身、构图相对稳定、背景与主体有对比。对**非人主体**——产品、动物、物体——它返回几乎空的蒙版。

因此若要抠产品，请说清楚。agent 应改走其他工具，而不是跑人像模型得到空结果。

- **避免：** 对内置命令说 `remove the background from this product shot` —— 人像模型看不见它
- **改为：** 对人说 `matte the presenter out of assets/talk.mp4`。对产品，标明非人主体以便改用其他 matting。

[去除背景指南](../guides/remove-background.md) 覆盖仅人 caveat、文字在主体后的双层 plate，以及对物体与细发蒙版的替代方案。

## 画中画与 video-in-video

叠素材是合成提示：访谈叠场景、主体挡标题、PiP 小窗。agent 会替你应用帧准确规则。点名布局仍有帮助。

> Put the transparent presenter cutout in the bottom-right, over the chart scene.

> Layer the headline _behind_ the presenter so their silhouette occludes the text.

> [!NOTE]
>
> skills 自动处理的两条机制，来自 [去除背景指南](../guides/remove-background.md)：
>
> - 揭示入画的抠像放在非定时 `<div>` 内，被动画的是*包装*。HyperFrames 拥有片段可见性，直接动画媒体元素会与片段生命周期打架。
> - 底视频与抠像都挂在 `data-start="0"`，使解码器在切点保持同步。
>
> 你很少需要说出这两条。这就是为什么“晚挂载”PiP 片段可能偏一帧。

## 引入任意素材

在提示词中点名素材前不必先转码。

有些编解码器在浏览器中播不干净。HEVC（H.265）是常见情况，直接来自 iPhone 或屏录。框架会探测资产并自动构建有界 H.264 代理，缓存在 `.transcode-cache/`。

`preview`、`play`、浏览器编辑器与已发布播放器页用该代理播放。渲染总是解码原文件，因此最终质量与色彩不受影响。`snapshot` 也用 FFmpeg 从原文件读帧，除非你传 `--proxy`，否则不建代理。

`hyperframes lint` 也会在 info 级别标记资产（`hevc_preview_codec`），让你知道代理在起作用。代理可选。按命令传 `--no-proxy`，或在 `hyperframes.json` 设 `media.autoProxy: false`。

同一机制覆盖带 alpha 的源。ProRes 4444 与 alpha WebM 会得到 VP8 + Opus WebM 代理，而不是被拒绝，因此敌对编解码器中的透明抠像也不再是阻断。

这不改变你的措辞。像任何已供资产一样按路径点名素材，并描述要由此构建的 composition。

> Build a short picture-in-picture piece from `source-hevc.mp4` — inset it bottom-right over a full-bleed background scene, with a soft rounded border.

<video aria-label="Proxy footage" src="https://static.heygen.ai/hyperframes-oss/docs/images/prompting/proxy-footage.mp4#t=0.1" loop playsInline preload="metadata" />

_由上面提示词渲染，未经剪辑。源片段是普通 H.265/HEVC 文件。渲染经 FFmpeg 直接解码。预览会用自动 H.264 代理。_

机制见 [渲染指南](../guides/rendering.md)。

> [练习：编辑你自己的素材](https://hyperframes.heygen.com/lessons/edit-your-footage)
>
> 免费 20 分钟课：短片、测验与可试 brief。目标是一份素材 brief：在哪播放、两三项剪辑与确切标题词。

## 已供资产规则

对你已有的任何资产，显式路径消除最多歧义。你只描述时 agent 会搜索。路径敲定*哪一个*文件。

- **避免：** `use my logo`
- **改为：** `use assets/logo.svg`

即使搜索本可成功，这也重要。品牌与实体资产应指向*你的*文件，而不是解析出的相似物。

第三方 logo 是另一回事。管线从 logo cascade 拉官方标记，从不手绘。因此 “add the LinkedIn logo” 可以。“Add my company's logo” 需要路径。

## “no sound” 实际意味着什么

最常见的音频错误是否定词比你想的更窄。“No narration” 去掉旁白。它**不会**静音音乐或音效。若要真正静音，请说清：

- **避免：** 想要完全无声视频时说 `no narration` —— 音乐与 SFX 仍可能加入
- **改为：** `no audio at all` —— 要求静音的明确说法

这呼应 [解剖](./overview.md) 中的否定纪律。显式关闭缺口，因为引擎按字面词行动。

## 混音

把旁白、音乐与音效放进视频只是一半工作。这一部分让它们*一起好听*。

音频工作容易以特定方式写错提示词：很想点名机器。“Add a high-pass at 80 Hz with a Q of 0.7” 是真实指令，却比产生它的请求更差，因为在确立问题前就承诺了修复。混音存为每轨上的效果——滤波、动态、性格、空间，以及随时移动它们的包络——agent 会替你伸进工具箱。你的工作是准确描述症状。

### 说听起来怎样，而不是要加什么

架上每个效果都为回答一种抱怨而存在。点名抱怨。

```text
The narration sounds muffled, like it's behind cardboard. Fix it.
```

```text
The voice sounds amateur — clean it up but don't make it sound processed.
```

```text
There's a hum under the interview audio the whole way through.
```

每一条都会落到具体的小改动：在 250 Hz 切一刀、`voice-clean` 链、旁白下的高通。你不必知道是哪一个——若点错机制，就会自信地应用错误机制。

这比画面工作更要紧，因为**你能听见混音，agent 不能**。描述声音的提示词是证据。点名滤波器的提示词是穿证据衣服的猜测。

### 值得按名学会的一个请求

旁白下的音乐是最常见音频问题，反射性修复是错的。

把整条音乐轨 duck 下去可行，但代价是整段旁白期间音乐失去全部存在感——只要有人说话它就发软。旁白并不需要整个频谱。它只需要实际占用的几段。只从音乐中拿走那些频段叫做 **carve**，它保留低频与高频，使床底仍是音乐，而旁白仍可辨。

用这些词来要：

```text
Put the music under the narration properly — carve it so the voice stays clear
without the track going limp.
```

```text
The music is fighting the voiceover. Make room for the voice in the music
rather than just turning the music down.
```

值得知道两点以便判断结果：

- **它跟随言语。** 静音时不动音乐；响段推到全深度。不是贯穿每个停顿的固定下陷。
- **它活在音乐上**，并点名它为谁腾位。若有人说他们 carve 了旁白轨，那是 bug 而不是品味。

若回来的音乐听起来*空心*而不只是更轻，就用这个词说——意味着深度过高，且是有明显听感的失败模式：

```text
Too far — the music sounds notched now. Back it off.
```

### 先要电平，再要更多深度

carve 修不好单纯比旁白响的音乐。旁白被埋时，有用指令关于**电平**，而不是频谱：

```text
Check the actual loudness of the voiceover against the music before touching
the carve — the voice may just be quieter than the bed.
```

机器生成语音常远低于母带级音乐轨。那是算术差距，不是品味，再多 carve 也填不上。先要测量，把一轮猜测变成数字。

### 把该在一起的东西分组

五段旁白片段要一套效果、一个推子、一个静音——而不是五个随编辑漂移的副本。说清楚：

```text
Group all the narration clips as one voiceover group, then carve the music
against that group.
```

这句多出来的从句值得。指向单个片段的 carve 必须列出每一个，且只在你不加第六段时保持正确——第六段落在 carve 感知外，音乐会默默不 duck。指向*组*的 carve 会拾取运行时组内所有成员。

音效多于两三个时也用组。一处把它们全压低，胜过你永远不会再看的精确单独电平。

### 静态设置不够时，要求运动

任何应随视频长度变化的东西都是包络，用时间上的形状来描述：

```text
Fade the music out over the last three seconds.
```

```text
Bring the ambience up while the wide shot is on screen, then pull it back
under the interview.
```

一条值得记住的 caveat：有些效果根本不能随时间移动——压缩器、limiter、gate、bitcrush 与 pitch shift 是整体配置，而不是逐旋钮。若你要“场景建立时收紧的压缩器”，诚实答案是在其前移动电平级。若 agent 默默在这些效果之一上写包络，那是惰性的；若请求的改动听不见，首先怀疑这个。

### 三个没有诚实答案的请求

点名缺口比接受最近预设并称之为那件事更有用。

**De-essing。** 尖锐的 `s` 需要比工具箱里任何东西更快的检测器。最近的修复是在 5–9 kHz 窄切，扫到该声线真正喷口处。它始终开启，因此每个词都付一点空气。这交易通常值得——但要知道它是交易：

```text
The s sounds are spitting. I know there's no real de-esser — put a narrow cut
where this voice actually sibilates and tell me what it cost.
```

**降噪。** Gate 关闭短语间空隙；词*下面*的嘶声不被任何可用工具触及。带可闻嘶声的源需要更好的源；agent 这样告诉你是准确而不是懒。

**把一个声音匹配到另一个。** 没有 match-curve 工具。两段 take 可用 EQ 手工拉近，这比推导曲线更可预期——但这是手工活，应按此要求。

### 最后一次描述整个混音

个别修复会累积成无人整体判断过的东西。一条收尾指令胜过再调三次：

```text
Render an audio-only pass and check the mix end to end: voice clear through
the loudest musical moment, effects where the action is, nothing surprising
at the open, and the music finishing on purpose rather than at the file edge.
```

画面不争注意力时，音频问题更容易注意到。不看画面听一遍，能抓住二十轮提示词抓不到的东西。

> [练习：Sound](https://hyperframes.heygen.com/lessons/sound)
>
> 免费 20 分钟课：短片、测验与可试 brief。在 brief 里说声音：音乐情绪、声线，以及音乐起止。

## 在真实片子里

这条来自[更长 HyperFrames 片子](./capstone.md)的从句产出了下面镜头。你可借用措辞：

> […] a real talking-head clip (generate a short clip of a person speaking one neutral line via the media pipeline's avatar video generation […] **transcode it to HEVC `hvc1`** so the automatic proxy subsystem carries preview) sits as a clip on the wire. The order of operations IS the story: as the camera arrives and BEFORE the person speaks, the framework mattes the footage — **the background peels away via background removal** […] THEN they speak, and the main **keywords of their own line — derived from the clip's transcription — land word-synced** […] The clip's own audio ducks the BGM briefly; the VO resumes as the camera pulls away.

<video aria-label="Capstone region material" src="https://static.heygen.ai/hyperframes-oss/docs/images/prompting/capstone-region-material.mp4#t=0.1" loop playsInline preload="metadata" />

_该从句渲染结果：从成片切出的镜头。_

## 相关主题

- [字幕目录](./captions-catalog.md) —— 样式化本页产出的定时文字
- [去除背景](../guides/remove-background.md) —— matting 命令、仅人 caveat 与替代方案
- [使用图片与视频](../guides/video-components.md)
- [怎样要流畅运动与转场](./motion.md)
- [一部完整片子](./capstone.md)
- [品牌、模板与分镜](./design-systems.md)

---

**原文：** [Add voice, music and sound](https://hyperframes.heygen.com/prompting/media-and-audio)  
**源文件：** `_raw/prompting__media-and-audio.md`
