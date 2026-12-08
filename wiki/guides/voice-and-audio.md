# 添加旁白、音乐、音效与字幕

> 用自然语言要旁白、音乐、音效与字幕：哪些免费、HeyGen 加什么、以及如何检查混音。

像给剪辑师 brief 一样说声音。Agent 会找或生成各段素材，放到时间线并混音，音乐会在人声下 duck。

<video aria-label="Narration, music ducking under it, and effects landing on the beat" src="https://static.heygen.ai/hyperframes-oss/docs/images/showcase/voice-audio-demo-v2.mp4" poster="https://static.heygen.ai/hyperframes-oss/docs/images/showcase/voice-audio-demo-v2.jpg" playsInline preload="metadata" />

_打开声音：旁白、在旁白下 duck 的音乐，以及与动作对齐的音效。_

## 怎么说

在 Studio 应用或你自己的 agent 里，一条消息或分条都可以：

```text
给这段脚本加一段温暖、不赶的旁白：[粘贴脚本]
下面铺平静钢琴底，她说话时更轻。
每次切场一个轻 whoosh，别的不要。
字幕：最多两行，关键词用品牌色。
```

文案已定稿时请引用原文；否则给要点，让 agent 写。也要说清不要什么：「不要音乐」「不要音效」会被严格执行。

## 免费，或 HeyGen 品质

|                   | 免费、本机                      | 使用 HeyGen                 |
| ----------------- | ------------------------------- | --------------------------- |
| **Voice**         | Kokoro 多语言                   | HeyGen 音色与你自己的克隆声 |
| **Music**         | 你加入的轨，或安装后的本地生成  | 约 10,000 轨曲库            |
| **Sound effects** | 内置一组 + Openverse            | 相同                        |
| **Captions**      | 本机转写（Parakeet 或 Whisper） | Studio 经 HeyGen 转写       |

Studio 在你加了 HeyGen API key 时用 HeyGen（Home 会提示 **Add a HeyGen API key…**）；没 key 则用本地音色。用自己的 agent 时，登录 HeyGen CLI 或设 API key。各场景可用词见 [旁白、音乐与音效词表](../prompting/media-and-audio.md)。

## 用自己的录音

加入文件并说明角色（「这是旁白」「保留采访原声」）。要从中自己拿带时间戳的词，转写在本地跑、不收费：

```bash
npx hyperframes transcribe interview.mp4 --language es
```

非英语请传 `--language`。也支持导入已有 `.srt` / `.vtt`。口播需要字幕或精剪，见 [字幕与精剪](./captions-and-recuts.md)。

## 读懂参考声轨

先理解已有录音再做新声轨：

```bash
npx hyperframes audio reference.mp4 --read --quality best
```

有 HeyGen 凭证时，录音会分成六轨：vocals、drums、bass、guitar、piano、other。读出结果描述每个可听 stem，再给整体描述。`voice-free mix:` 指向去掉人声 stem 的混音；`bgm prompt:` 描述音乐供生成器用，或说明没有音乐。这些描述走 HeyGen，不用单独的 Google/Gemini key。无凭证或描述服务失败时，会警告为何不可用，而不是瞎猜。

定时音效命名为 `effect`，按 `S1`、`S2`… 分组，不硬贴音效种类。每条保留源 stem、时间、频带、起音、尾音、峰值与相对周围音乐的电平。模型描述可说明声音像什么，时间是近似的；带测量的定时行才是准绳。

使用前先 `npx hyperframes auth login` 或设 `HEYGEN_API_KEY`。转写、区间与本地分析选项见 [audio analysis](../packages/cli.md#audio)。

## 把字幕做好

上屏前先读转写稿：人名、产品词、数字最容易错。行要短、按语义断行，避开脸与按钮，强调两三个关键点。手动改时在浏览器编辑器打开 [Captions](../studio/assets-and-blocks.md#edit-captions)。

## 在时段内循环音乐

用原生 `loop` 让短轨在更长时段内重复：

```html
<audio id="music" src="music.wav" data-start="0" data-duration="30" loop></audio>
```

预览与导出中，轨会重复到 30 秒时段结束。若设了 `data-media-start`，每次重复都从该源入点开始。播放速度与 rate 自动化也作用于重复音频。带 `data-has-audio="true"` 的循环视频会重复其声音（含下一轮前的静音）。

## 检查混音

带声看一遍、静音看一遍，再闭眼听一遍。

- 音乐最响处，人声仍清晰。
- 每个音效落在它归属的动作上。
- 切场不断字、不截呼吸。
- 音乐有意结束，而不是文件戛然而止。

音频分析会给每个声音初判 `voice` / `music` / `sfx`。人声需同时具备类语音电平模式与人声音高区间，因此带类语音尾巴的 hit 不太会被误判为旁白。这是猜测，不是转写标签。检查时间区间时，kind 用整段源跨度；响度、hit 等测量仍描述所选区间。因此音乐床的短切片仍保留 bed 的 kind。同一源/片段未变前，重复区间查询会复用该猜测。若整段无法分析，结果会警告 kind 仅基于所选区间；其他测量仍返回。命令与输出见 [audio analysis](../packages/cli.md#audio)。

只想在人声处压低音乐、而不是整轨压低，用 [voiceover carve](../studio/audio-effects.md#make-music-sit-under-narration)。

音乐可以在旁白开始之后再进来：此时 duck 会从该时刻正确电平起；已结束的话语不会再触发新 duck。

练习课：[Sound](https://hyperframes.heygen.com/lessons/sound)（约 20 分钟，官方页）。

## 相关主题

- [用 AI 加字幕 / 精剪](./captions-and-recuts.md)
- [按音乐做视频](./music-to-video.md)
- [旁白、音乐与音效词表](../prompting/media-and-audio.md)
- [FAQ](../faq.md)

---

**原文：** [Add voiceover, music, sound effects and captions](https://hyperframes.heygen.com/guides/voice-and-audio)  
**源文件：** `_raw/guides__voice-and-audio.md`
