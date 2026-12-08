# Speed ramps

> 用 data-automation 里的 rate lane 改变片段播放速度随时间的变化。同一条曲线同时驱动预览、渲染与浏览器编辑器。

Speed ramp 会在 `<video>` 或 `<audio>` 片段播放过程中改变其播放速度：慢进某个 beat，再快出。它是 [`data-automation`](./audio-effects.md#四个属性) 里的 `rate` lane——与承载音量包络的是同一属性。

```html
<video
  src="clip.mp4"
  data-start="0"
  data-duration="4"
  data-track-index="0"
  data-automation='{"version":1,"lanes":[{"target":"rate","points":[{"t":0,"v":1},{"t":2,"v":4},{"t":4,"v":0.5}]}]}'
></video>
```

## Lane

| 字段             | 含义                                                     |
| ---------------- | -------------------------------------------------------- |
| `target`         | `"rate"`                                                 |
| `points[].t`     | 相对片段起点的秒数，不是相对 composition 起点            |
| `points[].v`     | 速度倍率。`1` 为正常，`2` 为两倍速。钳制在 `0.1` 到 `10` |
| `points[].curve` | 可选，`-1` 到 `1`。弯曲离开该点的那一段                  |

速度在点与点之间按对数尺度插值，因此从 `0.5` 到 `2` 会在中点经过 `1`。同一元素上有 lane 时，lane 优先于常量 `data-playback-rate`。没有 lane 时使用常量。

## 各处保持一致的部分

每一时刻显示的源帧都来自同一个函数 `sourceTimeAt`，预览与渲染器共用，因此渲染看到的帧就是预览看到的帧。在片段上设置 `data-duration` 可固定它占用时间线的长度；不设则长度由源片时长与速度推算。

若浏览器探测发现现有片段上有 rate lane，导出时会同时保留场景裁剪在 ramp 位置与源媒体入点上。

音高会保持。预览保留浏览器默认的音高校正。渲染时把音频按短段恒速切片做时间拉伸（约四分之一秒；超过一分钟的片段更粗），以此近似曲线并保持音高，因此声音会紧密跟随 ramp，但不是逐点精确。

## 预设

浏览器编辑器的 **Speed preset** 菜单会在片段上画出现成曲线：Montage、Hero、Bullet、Jump cut、Flash in、Flash out。Agent 也可以手写相同的点。

## 在浏览器编辑器中编辑

选中片段并打开其 Media 区。**Speed** 滑杆设置恒定速率。旁边的 **A** 开关开启速度自动化，时间线上会出现可像音量 lane 一样编辑的 rate lane。

## 限制

- 只有 `<video>` 与 `<audio>` 片段可携带 rate lane。
- `0.1` 到 `10` 之外的速度会被钳制。
- 播放器自身的 transport 速度是另一套控制，会与片段速度相乘，且范围更窄：浏览器编辑器速度菜单提供 `0.25` 到 `2`，播放器菜单最高到 `4`，运行时把 transport 请求钳制在 `0.1` 到 `5`。

## 相关主题

- [Lint 规则](./lint-rules.md)
- [Beat Freeze Cut](https://hyperframes.heygen.com/catalog/blocks/beat-freeze-cut)
- [Whip Pan Cut](https://hyperframes.heygen.com/catalog/components/whip-pan-cut)

---

**原文：** [Speed ramps](https://hyperframes.heygen.com/reference/speed-ramps)  
**源文件：** `_raw/reference__speed-ramps.md`
