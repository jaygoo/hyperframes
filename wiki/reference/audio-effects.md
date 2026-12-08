# 音频效果实现

> 四个音频属性、每个效果与参数、自动化目标、voiceover carve、音频组，以及预览与渲染如何保持一致。

当浏览器编辑器控件不够用时查阅本参考：你需要把混音写进 HTML、知道参数的确切范围、自动化某个旋钮，或理解为何某事在渲染与预览里表现不同。日常使用从 [混音并应用效果](../studio/audio-effects.md) 开始；向 agent 要什么见 [音频效果与混音](../prompting/media-and-audio.md#mix-it)。

合成在 HTML 里携带整条混音。没有会话文件，除 markup 外无需加载任何东西。

## 四个属性

| 属性               | 存放                       | 形态           | 写在                                     | 播放时读取                   |
| ------------------ | -------------------------- | -------------- | ---------------------------------------- | ---------------------------- |
| `data-fx-chain`    | 效果，按信号顺序           | JSON           | `<audio>`、`<video>`、`<hf-audio-group>` | 是                           |
| `data-automation`  | volume 或效果参数上的包络  | JSON           | `<audio>`、`<video>`、`<hf-audio-group>` | 是                           |
| `data-fx-carve`    | voiceover carve 自身的设置 | JSON           | `<audio>`、`<video>`                     | 否——见[下文](#data-fx-carve) |
| `data-audio-group` | 本片段所属组的 id          | 纯 id，非 JSON | `<audio>`、有声 `<video>`                | 是                           |

`data-audio-group` 是异类：裸字符串，且在静音 **`<video>` 上被忽略**（`muted`，或 `data-has-audio="false"`）。其余三个是 JSON。其中只有 `data-fx-chain` 与 `data-automation` 也可挂在 `<hf-audio-group>` 上，作用于整条组总线；`data-fx-carve` 属于片段。

**JSON 属性用双引号书写，把 JSON 自身的引号转义为 `&quot;`、把 `&` 转义为 `&amp;`**——本页每个例子都如此。浏览器经 `getAttribute` 读取，两种写法都不介意，但 `carve.mjs` 用 `name="..."` 正则找它们，因此单引号属性对它不可见：carve 会报告没有已有链，并覆盖它看不见的工作。

没有任何静态校验会验证链。预览对不可读链**干放**，好让合成仍可工作；渲染会**让整条混音失败**，而不是交付听起来合理却错误的干轨。

### `data-fx-chain`

```html
<audio
  id="narration"
  src="assets/vo.wav"
  data-start="0"
  data-duration="12"
  data-fx-chain='{"version":1,"nodes":[
    {"type":"highpass","id":"n1","label":"Remove Rumble",
     "params":{"frequency":120,"q":0.707,"poles":"2"}},
    {"type":"peaking","id":"n2","label":"Reduce Mud",
     "params":{"frequency":250,"gain":-3,"q":1.2}},
    {"type":"limiter","id":"n3","enabled":false,
     "params":{"limit":-1,"attack":5,"release":50,"level_out":0}}
  ]}'
></audio>
```

未转义时，这条链读作：标为 Remove Rumble 的高通、标为 Reduce Mud 的 peaking 衰减，以及被旁路的 limiter。

- **顺序即信号顺序。** 每个节点处理前一个产出的结果。
- `type` 是[注册表](#effect-registry)中的效果 id。`params` 用人会想的单位——dB、ms、Hz。越界值在读取时钳位，因此能解析的链总是安全可实现的。
- `id` 是稳定句柄。自动化按 id 寻址节点，从不按位置，因此重排链不会把某条 lane 指到另一个效果。没有 id 的节点可以加载，但不能被自动化。浏览器编辑器会发第一个空闲的 `n1`、`n2`、…
- `label` 在机架里替换效果自有名称。节点在做有名工作时就写一个——两个 `peaking` 否则会显示两行同名，你分不清 mud cut 与 clarity lift。
- `enabled: false` 是旁路：节点留在链里，但不在信号路径上。缺省表示启用。
- `fromCarve: true` 标记 carve 分析生成的节点。`fromPreset` 携带写出该节点的预设 id，这就是重新应用预设时能就地替换自有节点的方式。**不要手写 `fromCarve`**——下一次 carve 会精确删除那些节点。

### `data-automation`

```html
data-automation="{&quot;version&quot;:1,&quot;lanes&quot;:[
{&quot;target&quot;:&quot;volume&quot;,&quot;points&quot;:[{&quot;t&quot;:0,&quot;v&quot;:1},{&quot;t&quot;:2.5,&quot;v&quot;:0.4}]},
{&quot;target&quot;:&quot;fx.n2.gain&quot;,&quot;points&quot;:[{&quot;t&quot;:0,&quot;v&quot;:0},{&quot;t&quot;:1,&quot;v&quot;:-6,&quot;curve&quot;:0.4}]}
]}"
```

这是两条 lane：轨 volume 在 2.5 s 降到 0.4，以及节点 `n2` 的 gain 沿弯曲段在 1 s 移到 −6 dB。

| 字段            | 含义                                                           |
| --------------- | -------------------------------------------------------------- |
| `target`        | 轨自身电平用 `volume`，或 `fx.<nodeId>.<param>`                |
| `t`             | 秒——**走哪只钟取决于 lane 写在哪**，见下                       |
| `v`             | 参数自身单位——gain 用 dB，频率用 Hz，volume 用线性倍率         |
| `curve`         | −1 到 1，弯曲*离开*某点的那段；正值先压低再晚升                |
| `viaX` / `viaY` | 段经过的内点（进度 0–1，走过的值 0–1）；二者并存时覆盖 `curve` |

### 两只钟

| Lane 写在                     | `t: 0` 表示                                                   |
| ----------------------------- | ------------------------------------------------------------- |
| 片段（`<audio>` / `<video>`） | **该片段**起点。`data-start="8"` 的床在合成时间 8 处有 `t: 0` |
| 组（`<hf-audio-group>`）      | **合成时间。** 组没有 `data-start`，因此其钟从零开始          |

弄反是本页最昂贵的错误：用片段相对时间写的组 lane 会落在第一个成员碰巧开始的地方。预览与渲染对两只钟意见一致。

### Volume 不以 1 为上限

`volume` lane 上的 `v` 是线性增益倍率，天花板为 **+12 dB**，约 `3.981`——与 `data-volume` 同一天花板。把电平抬过 unity 的 lane 合法且会播放；`1` 是 unity，不是最大值。

Lane 乘以 `data-volume`，像编辑器里 clip gain 偏移 volume 关键帧：`data-volume="0.5"` 在 lane 为 `1` 下以 `0.5` 播放。乘积共用同一 +12 dB 天花板。片段与组皆然。

在片段上，`data-volume` 应用在效果**之前**，因此其 `data-fx-chain` 里的 compressor 或 limiter 会对它起反应；lane 在它们之后。组的 `data-volume` 留在效果之后，像轨推子。

Lane 把第一个值向后保持到片段起点，把最后一个值向前保持到终点。**因此在人声之前开始的床需要在 `t: 0` 有显式「不 duck」点，否则开场就已经被 duck。** 每条 lane 最多 512 点。节点已消失的 lane 在读取时被剪掉而不是报错——因此打错的 `nodeId` 会静默丢掉包络。从链里读回 id，不要假设铸出了什么。

`volume` lane 与 GSAP 对 `volume` 的 tween 冲突：lane 赢，tween 被忽略。Linter 以 `audio_volume_double_automation` 报告。

### 轨相加；没有任何东西做平均

渲染按 unity 把每条轨相加。`data-volume="1"` 的轨无论独奏还是与另外二十条并放，都以源电平进入混音；一条片段结束不会抬高仍在播的轨。加轨从不压低其他轨。

- `data-volume`、`volume` lane、淡入淡出与组推子各自只缩放自己的轨或组。把人声加倍让人声 +6 dB；整条混音动多少取决于当下还在播什么。
- 没有任何东西限制总和。重叠的响轨可以越过 0 dBFS。留出余量，或在[主总线](#the-master-bus-data-fx-chain-on-the-composition-root)上放 `truepeak`；`limiter` 可能让快峰穿过。
- 导出把交付文件压在 -1 dBTP 下。通过的混音会经 -3 dBTP 的 `truepeak`，因此只有峰被压下。若峰仍越界，导出把**整条混音**按一个平坦量压低，含安静段落，CLI 打印 `audio_lowered` 警告。
- 渲染的主增益 `PRODUCER_AUDIO_GAIN`（默认 `1`）在主总线链之前把完成的总和乘一次。
- 要核对电平，在只有该轨播放的窗口里，把导出与按你写的 `data-volume` 缩放后的源比较。

### `data-fx-carve`

```html
data-fx-carve="{&quot;enabled&quot;:true,&quot;sources&quot;:[&quot;voiceover&quot;],&quot;strength&quot;:0.25}"
```

未转义：`{"enabled":true,"sources":["voiceover"],"strength":0.25}`。

- `sources` 命名**本床要为谁让路**——元素 id，或组 id（每次分析展开为当前成员）。
- `strength` 为 0–1，推导整套机制。
- `enabled: false` 保留设置并停止 carve。它存在是因为恰好只有一个候选语音的床默认会被 carve；若「关」是缺省属性，关掉会读成从未配置，默认又会把它开回来。

此属性**不在播放时读取**——它产出的链与 lane 才是播放内容。它存在是为了能在已有 carve 上改 strength，而不是从滤波器反推。

较旧项目可能携带六个机制数（`maxCutDb`、`bands`、`q`、`intelligibilityBias`、`duckDb`、`headroomDb`）而非 `strength`。它们仍能加载：深度映回 strength，其余重新推导。没有 `enabled` 的已存 carve 读作开；单个 `source` 读作单人声 `sources` 列表；已存 `dynamic` 被忽略——每个 carve 现在都跟随语音。

### `data-audio-group`

```html
<style>
  hf-audio-group {
    display: none !important;
  }
</style>

<hf-audio-group id="voiceover" data-label="Voiceover" data-volume="1"></hf-audio-group>

<audio id="vo-intro" data-audio-group="voiceover" src="assets/vo1.wav" …></audio>
<audio id="vo-middle" data-audio-group="voiceover" src="assets/vo2.wav" …></audio>
```

成员关系由**成员**持有，不是由组嵌套成员，因此删除片段后下次解析时它会从组中消失，不会悬空。

- `<hf-audio-group>` 是可选元数据：`data-label`、`data-volume`、`data-hidden`，以及自有的 `data-fx-chain` / `data-automation`。有成员但无元素的组仍会解析，用其 id 作标签。
- **音频与有声视频。** 有声的 `<video>`（`data-has-audio="true"`，无 `muted`）在预览与渲染中加入其组；静音视频上 `data-audio-group` 被忽略。组不嵌套。
- `data-audio-group=""` 等于完全不在组里。
- 元素必须惰性。运行时注入 `hf-audio-group{display:contents!important}`，使未知自定义元素不能吃掉 flex 间隙，而其内部仍渲染——除非组被静音（`data-hidden` 仍像以前一样隐藏）——但你自己写这条规则，以免裸预览把它排进布局。用 `</hf-audio-group>` 关闭：HTML 在自定义元素上忽略 `/>`。
- 组 id 与元素 id 共享一个命名空间。

### 主总线：合成根上的 `data-fx-chain`

```html
<div
  id="root"
  data-composition-id="main"
  data-width="1920"
  data-height="1080"
  data-fx-chain='{"version":1,"nodes":[
    {"type":"truepeak","id":"m1","label":"Delivery ceiling",
     "params":{"ceiling":-1.5,"lookahead":3,"release":80}}
  ]}'
></div>
```

主总线是顶层合成根上的 `data-fx-chain`。它在每条组自有链与推子之后，对所有片段与组的总和跑一次，因此这里的 limiter 看到整条混音的峰。片段只能属于一个组，所以这是跨一切放一个效果的方式。

- 只有**顶层**合成根被读作主总线。在片段或组上 `data-fx-chain` 保持各自含义；在子合成根上，当父合成包含它时不应用。单独预览或渲染的子合成文件是顶层根，因此其链在那里是主总线。
- 没有主自动化：根上的 `data-automation` 不读作主总线的。
- 渲染把轨合成 float WAV、跑链，然后才编码 AAC，因此链读到的是未 clipping 的采样。预览把链插在片段总和与监听之间。
- 根上有主链时，预览也像渲染一样把每个有声 `<video>` 送过该总线。没有时，volume 为 1 且无自有链、组或自动化的视频留在原生输出。
- 不可读的主链**让整条混音失败**：渲染在每种严格度下都以 `audio_processing_failed` 停止，且不导出任何东西。预览无提示干放。`audio_attribute_unreadable` 抓住非 JSON、没有 `"version": 1` 或没有 `nodes` 数组的链；未知效果类型仍只在渲染时出现。渲染前在预览里检查主链。

## 效果注册表

十六个效果。越界值在读取时钳位。**AUTO** 标记自动化 lane 可驱动的参数；未标记的不能随时间移动。`@hyperframes/core/audio-fx` 中的 `HF_AUDIO_FX` 是真相来源。

### Filter——轨可占据哪些频率

| 效果        | 参数                                                                                                        |
| ----------- | ----------------------------------------------------------------------------------------------------------- |
| `highpass`  | `frequency` 20–20000 Hz（300，log）**AUTO** · `q` 0.1–20（0.707，log）**AUTO** · `poles` `1`\|`2`（2）      |
| `lowpass`   | `frequency` 100–20000 Hz（8000，log）**AUTO** · `q` 0.1–20（0.707，log）**AUTO** · `poles` `1`\|`2`（2）    |
| `peaking`   | `frequency` 20–20000 Hz（1000，log）**AUTO** · `gain` −40–40 dB（0）**AUTO** · `q` 0.1–20（1，log）**AUTO** |
| `lowshelf`  | `frequency` 20–2000 Hz（200，log）**AUTO** · `gain` −40–40 dB（0）**AUTO**                                  |
| `highshelf` | `frequency` 500–20000 Hz（4000，log）**AUTO** · `gain` −40–40 dB（0）**AUTO**                               |

`q` 是带宽——越高越窄。`poles` 是斜率：`2` 是常见双二阶（12 dB/oct），`1` 更缓（6 dB/oct）。搁架滤波没有 `q`；Web Audio 规范对它们未使用该参数。

### Dynamics——电平如何随时间表现

| 效果         | 参数                                                                                                                                                                            |
| ------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `gain`       | `gain` −60–12 dB（0）**AUTO**                                                                                                                                                   |
| `compressor` | `threshold` −60–0 dB（−24）· `ratio` 1–20（4）· `attack` 0.01–2000 ms（20，log）· `release` 0.01–9000 ms（250，log）· `knee` 1–8（2.83）· `makeup` 0–36 dB（0）· `mix` 0–1（1） |
| `limiter`    | `limit` −24–0 dB（−1）· `attack` 0.1–80 ms（5）· `release` 1–8000 ms（50，log）· `level_out` −24–24 dB（0）                                                                     |
| `truepeak`   | `ceiling` −24–0 dBTP（−1）· `lookahead` 0.5–10 ms（3）· `release` 10–2000 ms（80，log）                                                                                         |
| `gate`       | `threshold` −80–0 dB（−35）· `range` −80–0 dB（−24）· `ratio` 1–20（10）· `attack` 0.01–9000 ms（1，log）· `release` 0.01–9000 ms（100，log）· `knee` 1–8（2.83）               |

`gain` 上的衰减到 −60 dB，提升止于 +12：它是让路用的电平级，能加 40 dB 的链早在那有用之前就会 clipping。`knee` 为 1 是硬拐角。`mix` 低于 1 把干信号混回（并行压缩）。`range` 是门关闭时压多深。

`limiter` 是包络跟随器：它响应信号电平，没有 lookahead，可能让采样峰或样本间峰穿过。交付天花板要用 `truepeak`。它在 4x 过采样信号上估计真峰值，向前读 `lookahead` ms，好让峰到达时增益已压下，并把该估计钉在 `ceiling`。各声道共享一个增益。它把输出延迟 `lookahead` 加约 0.3 ms（范围上为 3.3 到 10.3 ms）：离线渲染修剪该延迟，实时预览播放它，因此声音比画面落后那么多。Seek 会清空组或主总线上 limiter 的延迟线与保持增益。改 `lookahead` 会重建节点。

天花板钉在那份 4x 估计上，而不是波形本身。4x 插值器看不见接近 Nyquist 的内容峰，因此真峰可能最终高于 `ceiling`。对照理想 16x 插值测得，音调、粉噪与密集混音最多超出 0.6 dB。被推入 limiter 8 dB 或更多的全带白噪超出 1.2 到 1.7 dB（中位 1.4 dB，28 次 10 到 30 s 运行）。同样以 4x 读的表，如 ffmpeg 的 `ebur128=peak=true`，报告那份噪声约超出 0.1 dB，因此不会显示失手。在硬交付限下把 `ceiling` 至少设低 2 dB：对 −1 dBTP 限用 −3 dBTP。

### Nonlinear——改变波形形状

| 效果       | 参数                                                                                                                                                                        |
| ---------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `saturate` | `type` `tanh`\|`atan`\|`cubic`\|`exp`\|`alg`\|`quintic`\|`sin`\|`erf`\|`hard`（tanh）· `threshold` −40–0 dB（−6）· `output` −24–24 dB（0）**AUTO** · `oversample` 1–8×（4） |
| `bitcrush` | `bits` 1–32（8）· `samples` 1–250×（1）· `mix` 0–1（1）                                                                                                                     |

`tanh` 是最柔的曲线，`hard` 是直接 clipping。更高的 `oversample` 更耗 CPU 并压低混叠。`samples` 把每个采样重复 N 次——粗降采样，lo-fi 性格来自这里。

### Time——轨坐在哪，以及如何移动

| 效果         | 参数                                                                                                                                                                 |
| ------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `delay`      | `time` 1–5000 ms（250，log）**AUTO** · `feedback` 0.01–0.95（0.35）**AUTO** · `mix` 0–1（0.4）**AUTO**                                                               |
| `reverb`     | `size` 0.05–1（0.7）· `damping` 0–1（0.5）· `wet` 0–1（0.35）**AUTO** · `dry` 0–1（0.7）**AUTO**                                                                     |
| `chorus`     | `delay` 1–100 ms（7）**AUTO** · `depth` 0–10 ms（2）**AUTO** · `speed` 0.01–10 Hz（1）**AUTO** · `mix` 0–1（0.5）**AUTO**                                            |
| `phaser`     | `in_gain` 0–1（0.4）**AUTO** · `out_gain` 0–2（0.74）**AUTO** · `delay` 0.1–5 ms（3）· `decay` 0–0.99（0.4）· `speed` 0.1–2 Hz（0.5）**AUTO** · `type` `0`\|`1`（0） |
| `pitchshift` | `semitones` −12–12 st（0，整半音）· `mix` 0–1（1）                                                                                                                   |

`pitchshift` 移动音高而不改播放速度，这是它与改 playback-rate 的区别。两个参数都不能自动化——它是 worklet。

Reverb 卷积*生成*的冲激，预览与渲染生成同一个，因此房间可复现，无需附带冲激文件。更高的 `damping` 更快滚掉尾音高频。`feedback` 限制在低于 1，因为到 1 就永不衰减。

## 为何有些参数不能自动化

自动化一次性交给音频线程，作为原生 `AudioParam` ramp 与曲线——这正是它采样精确且预览与渲染一致的原因。因此参数只有在有 `AudioParam` 支撑时才能自动化。三类没有：

| 种类                   | 效果                                                                  | 后果                               |
| ---------------------- | --------------------------------------------------------------------- | ---------------------------------- |
| Worklet processor 选项 | `compressor`、`limiter`、`truepeak`、`gate`、`bitcrush`、`pitchshift` | **没有任何参数可自动化**           |
| WaveShaper 曲线        | `saturate` 的 `type`、`threshold`、`oversample`                       | 只有其 `output` 级是真参数         |
| 卷积冲激               | `reverb` 的 `size`、`damping`                                         | `wet` / `dry` 是增益级，自动化正常 |

**不可自动化参数上的 lane 静默无效。** 要让其中之一随时间表现不同，在其周围自动化 `gain` 级：compressor 前 `gain` 上的 lane 改变驱动强度，这大体就是自动化其 threshold 本会做的事。

## 预设、Jobs 与单旋钮配置

这些每一个都是你本可手建之链的捷径。打开任一个，都会看到带参数的普通效果。

### 预设

二十二个，四个家族。应用一个会**追加**；重新应用已存在的那个会就地替换其自有节点，因为位置即信号顺序。

| 家族      | Ids                                                                                                                         |
| --------- | --------------------------------------------------------------------------------------------------------------------------- |
| Voice     | `voice-clean`、`voice-broadcast`、`voice-warm`                                                                              |
| Repair    | `rumble-cut`、`room-gate`、`boom-tame`、`harsh-tame`                                                                        |
| Character | `telephone`、`radio-am`、`megaphone`、`lofi-tape`、`pa-system`、`intercom`、`doofus-worble`、`chipmunk`、`giant`、`monster` |
| Space     | `room-tight`、`room-natural`、`hall`、`slap-echo`、`dub-throw`                                                              |

`chipmunk`、`giant` 与 `monster` 建在 `pitchshift` 上，因此改变的是说话人而非通道。

`voice-clean` 是 Remove Rumble → Reduce Mud → Even Out Loudness → Add Clarity → Peak Ceiling。`voice-broadcast` 更密、更靠前；`voice-warm` 加身体感而非切掉它。

预设节点包在 wet/dry 混合里，因此 `presetAmount`（0–1）淡入淡出整套，`fx.preset.<id>` 是随时间 ramp 它的自动化目标。这是把预设作为整体自动化的唯一方式——其节点不共享公共参数。

### Jobs

五个已选好频率的命名 `peaking` 滤波。选 job 就是选范围，这才让单个「多少」旋钮诚实。

| Job              | 症状             | 设置                  |
| ---------------- | ---------------- | --------------------- |
| Tame Boominess   | 胸腔太多——轰     | 200 Hz，−4 dB，Q 1.4  |
| Reduce Mud       | 闷，像隔着纸板   | 250 Hz，−3 dB，Q 1.2  |
| Reduce Boxiness  | 像小房间，或盒子 | 400 Hz，−3 dB，Q 1.4  |
| Add Clarity      | 字难听清         | 3 kHz，+2.5 dB，Q 1   |
| Soften Harshness | 刺耳、听久累     | 3.2 kHz，−3 dB，Q 1.6 |

手写时把名字放进 `label`——单靠参数不是 job。

**每个 job 也以相同设置装在某个预设里**，五个 job 即由此而来。因此在上面加 job 前先看预设已含什么：`voice-clean` 再加 Reduce Mud job 是 250 Hz 处 −6 dB，而本意是 −3。

### 单旋钮配置

五个效果没有能诚实当门面的单一参数——compressor 的 threshold 离开 ratio 毫无意义。它们得到派生控件，0–1，一并设置多个参数。

| 效果         | 旋钮      | 0 → 1                     | 设置                                      |
| ------------ | --------- | ------------------------- | ----------------------------------------- |
| `compressor` | Evenness  | 几乎未碰 → 很匀、相当压扁 | threshold、ratio、attack、release、makeup |
| `gate`       | Tightness | 只真静音 → 也切掉轻声字   | threshold、range、release                 |
| `saturate`   | Warmth    | 只一层光泽 → 公然失真     | threshold、output                         |
| `reverb`     | Space     | 小紧房间 → 大敞大厅       | size、wet、dry                            |
| `bitcrush`   | Crush     | 略砂 → 毁掉               | bits、samples、mix                        |

Evenness、Warmth 与 Space 是**电平匹配**的：makeup 增益、output trim 与 dry 腿随驱动移动，因此拧大旋钮不会同时把轨拧响。Tightness 与 Crush 不是，因为两者没有可移动的 trim。

链存储机制值，不是旋钮位置——旋钮通过反转曲线读回，因此在配置下手改参数是允许的，只会移动旋钮。

## Voiceover carve

Carve 是一种**关系，不是效果**。设置住在*床*上——被处理的那条轨——并命名要监听的语音，恰如 sidechain 压缩器。永远不要把 carve 放在人声轨上。

`strength` 推导在真实混音里一起动的六个数：切多深、多少频带、多宽、多偏向可懂度而非原始人声能量、电平可降多远、以及瞄准人声下方多远。

| Strength       | 结果                                     |
| -------------- | ---------------------------------------- |
| `0`            | 仅频谱——一个频带，完全没有电平匹配       |
| `0.25`（默认） | 三频带 6 dB 凹，带 6 dB 电平余量         |
| `0.5`          | 凹到 10 dB——carve 开始像效果被听见的地方 |
| 高于 `0.5`     | 大声床压安静人声的刻意领地               |

每个值变成语音自身电平的包络：静音放过床，大声段落把 carve 推到全深。没有静态模式。

在被 carve 的床内，信号先过凹，再电平匹配，再是你自己建的一切——因此你加的 limiter 仍作最后天花板。

语音在测量前先合到床的钟上，因此一次分析覆盖全部。从不与床同时播放的语音被排除；它们无法遮盖床。

**点名组，不要点名一串片段 id。** id 列表必须穷尽正确，且只保持到下一次编辑——后来加的第四条旁白在 carve 感知外播放，床会静默无法 duck。`sources` 列表命名两个或更多纯片段 id 会报告为 `audio_carve_ungrouped_sources`。

有两种安排下点名组**比**点名 id **更糟**，两者都来自组形态比写出它的分析更晚、更宽地解析：

| 安排                               | 会发生什么                                             |
| ---------------------------------- | ------------------------------------------------------ |
| 床本身是人声组的成员               | 床被当作人声交给自己，对着自己的内容 carve             |
| 组还持有分类为 music 或 SFX 的成员 | 该成员在之后的分析进入 sidechain，在 whoosh 下 duck 床 |

两者在写出它们的那次运行上都不会出现——分析对它检测到的语音求和，因此第一遍无论存储属性多错都正确。它在下次再分析时浮出，对着前次声明为好的文件。把床留在自己的组里。

Carve 写出的是普通的 `peaking` 滤波链加一个 `gain` 级，打上 `fromCarve`，以及每个被 carve 参数一条自动化 lane。这套标记就是全部技巧：重跑替换先前 carve，并让你手建的每个效果与 lane 原样留在原处。

### 从命令行

脚本随 `media-use` skill 附带；`<SKILL_DIR>` 是该 skill 的文件夹。

```bash
node <SKILL_DIR>/audio/scripts/carve.mjs --comp index.html
```

这就是整条命令——它自己找人声与床，并打印决定：

```text
bed    music-bed (name looks like music)
voice  narration (only track left)
carve  strength 0.25
bands  400Hz -6dB q1.4, 1000Hz -3dB q1.4, 1600Hz -3.17dB q1.4
level  216-point envelope, floor -6 dB
```

自动选择不对时用 `--bed` / `--voice`（可重复）点名轨，用 `--strength` 推深，用 `--dry-run` 看报告且不写任何东西。分不清哪条是床时它会拒绝，而不是 carve 错的那条。

合成必须是项目的常规文件。`--comp` 是链接，或经命令运行目录下的链接文件夹到达时，会被拒绝，且不读不写。保存以原名替换文件并保留权限；只读合成不会被写入。

**它在 `sources` 里记录什么。** 当它分析的每个人声恰好共享一个组，且该组可安全点名时，它写入组 id。当组含床或分类为 music / SFX 的成员时——因上表原因——回退到各片段 id，并说明。本轮未分析、分类为 voice 或 unknown 的组成员*不是*回退理由：拾起稍后才播放的片段正是点名组的全部意义。

轨选择先看名字，用与浏览器编辑器选择器相同的分类器，因此二者不会分歧：看起来像音乐的 id 或文件名（`music`、`bgm`、`bed`、`score`…）是床，盖在其上且非 SFX 形的其余一切是人声。需要 `PATH` 上有 `ffmpeg`，且项目里安装了 `@hyperframes/core`。

## 组与静音

组经一条总线汇总成员，总线携带组自有的 volume、FX 链与自动化。渲染中每个组在进入主混音前被子混到全合成长度的单轨，因此组级效果听到的是总和，而非各成员分开。

| 控件 | 住在哪                         | 到达导出                         |
| ---- | ------------------------------ | -------------------------------- |
| Mute | 组元素或片段上的 `data-hidden` | **是**——静音成员从渲染混音中丢弃 |

## 预览与渲染

两者经同一套 builder 读同一对属性，这就是预览能预测渲染的原因：

|              | 预览                     | 渲染                                 |
| ------------ | ------------------------ | ------------------------------------ |
| 上下文       | 实时 `AudioContext`      | 无头浏览器中的 `OfflineAudioContext` |
| 不可读链     | **干放**，让合成仍可工作 | **让整条混音失败**                   |
| Volume lane  | 排在图上                 | 由混音器烘焙进 PCM                   |
| 播放中改属性 | `MutationObserver` 拾取  | 不适用                               |

带尾音的效果——`reverb`、`delay`——让渲染轨比源**更长**，混音会被告知多出多少。因此带 reverb 的床不再精确在其 `data-duration` 结束。这是预期行为。

## Linter 检查什么

几乎没有静态闸门覆盖混音。有四条规则：

| 规则                                | 报告                                                                                                                                                                                        |
| ----------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `audio_attribute_unreadable`        | 渲染无法解析的 `data-automation` 或 `data-fx-chain`：非 JSON、没有 `"version": 1`、没有 `lanes` / `nodes` 数组、lane 没有 `target` 或 `points`、节点没有 `type`。本地与云端渲染都会因此失败 |
| `audio_carve_ungrouped_sources`     | carve 点名两个或更多纯片段 id 而非组                                                                                                                                                        |
| `audio_volume_double_automation`    | 轨上同时有 `volume` lane 与 GSAP 对 `volume` 的 tween——lane 赢，tween 被忽略                                                                                                                |
| `audio_volume_tween_overrides_gain` | 轨上有手写 `data-volume`，而其 `volume` 被 tween——tween 的值是绝对的，替换该增益而非缩放它                                                                                                  |

没有任何东西检查 lane 的 target 或效果的 type 与参数。强制那些的是渲染。除此之外，混音靠渲染并聆听来验证。

## 相关主题

- [混音](../studio/audio-effects.md)
- [用 data-vfx-chain 做逐像素效果](../guides/vfx-chain.md)
- [调色实现](./color-grading.md)

---

**原文：** [Audio effects implementation](https://hyperframes.heygen.com/reference/audio-effects)  
**源文件：** `_raw/reference__audio-effects.md`
