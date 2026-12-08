# 用 AI 给视频加字幕

> 给出 talking-head 片段，得到字幕、设计卡片，或去掉长停顿后更紧的剪辑。

给出 talking-head、采访或播客片段。你会得到按词定时的字幕、设计卡片（标题、引语、数字、lower thirds），或去掉长停顿后更紧的剪辑。真实片段上的字幕样式见 [HyperFrames Studio 中的 animated captions](https://hyperframes.studio/tools/animated-captions)。

<video aria-label="Five caption treatments on the same untouched clip" src="https://static.heygen.ai/hyperframes-oss/docs/images/showcase/captions-recut-demo-v1.mp4" poster="https://static.heygen.ai/hyperframes-oss/docs/images/showcase/captions-recut-demo-v1.jpg" playsInline preload="metadata" />

逐字 rail、嵌入的高潮词、kinetic 强调、lower third 与 pull-quote。底下素材从不重剪——全部由叠加层承载。

## 制作

在 **Make something** 中加入片段并说明要什么：

```text
Add clear animated captions to this interview. Keep the footage and its spoken edit unchanged.
```

**喜欢别人视频里的字幕？** 也粘上链接并说「captions like this」。不用应用、用自己的 agent 时，消息以 `/hyperframes` 开头。

## 三选一提出需求

- **Captions：** 把所说的词上屏，对齐声音。多数视频用说话人下方的干净一行；或把大词放在说话人背后，做成电影感。
- **Designed cards：** 标题、pull-quotes、数字 callout、lower thirds，或说话人缩到角落同时卡片停留——都同步到所说内容。
- **更紧的剪辑：** 去掉长停顿或你点名的段落（[HyperFrames Studio 中去除填充词与长停顿](https://hyperframes.studio/tools/remove-filler-words)）。先做剪辑，再给剪后片加字幕，让字幕跟随最终时间：

```text
cut the pauses longer than 0.8 s out of assets/interview.mp4, then add clean
captions to the tighter cut.
```

要从长录音重排故事或挑最佳时刻，把想要的视频描述为 [custom video](./general-video.md)。

告诉 agent 转写可能漏掉的人名或术语，以及说话人脸与任何屏上文字的位置，好让图形避开它们。

<details>
<summary>练习：Edit your own footage</summary>

免费约 20 分钟课程，含短视频、测验与可试做的 brief。Footage brief 包括目标、播放位置、两三处剪辑，以及精确标题用词。

[打开课程](https://hyperframes.heygen.com/lessons/edit-your-footage)

</details>

## 有效的提示词

两个词有用：**rail** 是承载所说词的字幕线；**embed** 是在最强一刻放在说话人背后的一个大词。

> Add captions to ./interview\.mp4. Clean verbatim rail carrying the spoken words, readable lower-third. Promote the single hardest-hitting word to an embed behind the speaker; highlight one key word in each rail line. Keep the source aspect ratio. Footage stays untouched.

<video aria-label="Captions anchor rail" src="https://static.heygen.ai/hyperframes-oss/docs/images/prompting/captions-anchor-rail-v2.mp4#t=0.1" loop playsInline preload="metadata" />

_由上面提示词在生成的 presenter 素材上做出：一个 embed 在说话人背后，其余都在 rail 上。_

Rail 承载大部分文字；**embed** 是稀缺、挣来的峰值——高潮时垫在主体背后的一个大词，绝不是每一行。把整份转写都 embed 是最常见错误。

### Designed cards

> Package ./founder-clip.mp4 with designed graphic overlay cards synced to the transcript. 9:16 portrait, warm-paper style. Open with a fullscreen kicker + title hook, drop a lower-third when she names the company, a data callout card counting up the "200+ teams / \$1.2M ARR" stat, and a pull-quote card for the strongest line. Speaker stays full-bleed under the cards; shrink her into a corner PiP while the data card holds. The clip plays untouched underneath.

你描述的是 _卡片_——内容、时间，以及说话人如何与之共享画布（full-bleed、split、PiP 或 glass overlay）。Agent 设计并撰写每张卡；没有固定原型列表，因此叠加层跟随转写实际内容。

### 重要时说这些

**Look and tone（字幕）。** 按内容描述观感：explainer / interview / 必须读清的词 → 干净可读 rail；poetic / social / cinematic → 说话人背后的英雄排版；hype → 更粗、更冲的字。不确定 → 干净 rail：词可读且场景安全。现成字幕样式见 [captions catalog](../prompting/captions-catalog.md)。

**Verbatim rail vs climax embed。** Rail 是默认，承载大部分文字。Embed 是提升——垫在主体背后的一个峰值词，稀缺且有间隔（大约每个 beat 一个，从不同时可见，至多一个 apex）。告诉 agent _哪些_ 行配得上 embed；其余留在 rail。

**Style、layout 与 canvas（叠加卡片）。** 点名风格（warm paper、clinical…）、布局（split / stack / PiP / overlay）与画布比例。匹配源比例是安全默认，但由你选——桌面 / YouTube 用 16:9，Reels / Shorts 用 9:16，信息流用 4:5。

**Keyword highlighting。** 在字幕 rail 上，冲击词可带行内 `emphasis`——强调色或活动词弹出——而不离开 rail。要求「highlight the key word in each line」即保持可读。

### 变体

<details>
<summary>Cinematic caption embed（情绪重于逐字）</summary>

> Cinematic captions on ./poem.mp4 — no rail, lowercase-italic hero typography composited behind the speaker, words accumulating as a column. One apex word per thought, air between them. 4:5. Never grade the footage.

去掉 rail、全部放在说话人背后，适合 poetic / social /「cinematic」需求——情绪重于严格可读；explainer 上不要这样做，因为词必须可读。

</details>

<details>
<summary>Bright-scene captions</summary>

> Add verbatim captions to ./outdoor-vlog.mp4. It's a bright daylight scene, so use near-black type printed onto the surface — not a light-on-bright look that washes out. Keep it a readable rail. 16:9.

浅色、screen-blend 的字在亮背景上会洗掉（亮度约 \>180）；深色不透明字站得住。让观感匹配场景。

</details>

<details>
<summary>VFX-grade themed captions</summary>

> Bring the energy on ./hype-clip.mp4 — I want the captions to hit hard: a stamped verbatim rail with a detonation apex. Rail carries the verbatim; the payoff line is the setpiece. 9:16.

点名处理——stamped type、payoff 行上的 detonation——而不是「make it explode」。A-roll 仍然从不调色。

</details>

<details>
<summary>Landscape data recut</summary>

> Recut ./analyst-interview\.mp4 as a 16:9 explainer with a clinical style. Split layout: speaker on the right, data cards on the left. Cards for each claim — a count-up for the headline number, a swiss-grid comparison for the two options, a terminal-style callout for the technical bit. Auto-pace the card count for a 5-minute clip. Footage untouched.

布局（split / stack / pip / overlay）决定说话人与卡片如何共享画布；未说明时，卡片密度跟随片段长度——约 5 分钟片每 12–20 秒一张卡。

</details>

### 常见错误

**先加字幕再剪。** 字幕按当前片段定时。先剪再加字幕，否则字幕会漂离词。

- **避免：** `add captions, then remove the pauses`
- **改用：** `remove the pauses, then add captions to the cut`

**每个词都 embed。** Talking head 上 rail 是逐字默认；把每条字幕都垫在主体背后会埋掉词，并把高潮浪费在无物上。

- **避免：** `composite every caption behind the speaker for a cinematic look`（在 explainer 上）
- **改用：** `verbatim rail; promote only the two payoff lines to an embed`

**多主体片段。** 说话人背后的文字是对着一个人 matting；两个说话人或硬切会闪。

- **避免：** `caption this two-person podcast in one pass`
- **改用：** `split the clip per shot / per speaker first, then caption each` — 或用单主体剪辑。

## 审看重点

- 人名、产品术语与数字正确。
- 字幕跟随所说的词。
- 图形避开脸与素材重要部分。
- 开声音与静音都成立。
- 最后一条字幕或图形在视频结束前清干净。

然后 [改它](../studio-app/edit-with-the-agent.md)：让 agent 改正词或时间，或在编辑器里手工移动字幕。

要从转写文件导入改正后的词，运行 `hyperframes transcribe transcript.json --dir ./my-video`。
它会替换现有字幕中的完整转写，并保留周围的字幕代码。

## 相关主题

- [在浏览器编辑器中编辑字幕](../studio/assets-and-blocks.md#edit-captions)
- [处理旁白、音乐、音效与字幕](./voice-and-audio.md)
- [用 custom video 改变口述剪辑](./general-video.md)
- [HyperFrames FAQ](../faq.md)
- [添加 AI avatar presenter](./avatar-presenter.md)

---

**原文：** [Add captions to a video with AI](https://hyperframes.heygen.com/guides/captions-and-recuts)  
**源文件：** `_raw/guides__captions-and-recuts.md`
