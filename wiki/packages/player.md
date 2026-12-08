# @hyperframes/player

> 可在任意网页中播放 HyperFrames 成片的可嵌入 Web 组件。

`player` 包提供 `<hyperframes-player>` 自定义元素，用于在纯 HTML 或各类框架应用里嵌入 HyperFrames 成片。

```bash
npm install @hyperframes/player
```

当应用需要播放并 seek 一份 HTML 成片时，使用 Player；编辑请用 [Studio](./studio.md)，渲染视频文件请用 [CLI](../developers/cli.md) 与 [Producer](./producer.md)。

## 嵌入成片

### 通过 CDN

```html title="index.html"
<script
  type="module"
  src="https://cdn.jsdelivr.net/npm/@hyperframes/player/dist/hyperframes-player.js"
></script>

<hyperframes-player
  src="./my-composition/index.html"
  controls
  style="width: 100%; max-width: 800px; aspect-ratio: 16/9"
></hyperframes-player>
```

使用包管理器时：

```js
import "@hyperframes/player";
```

```html title="index.html"
<hyperframes-player src="/compositions/intro.html" controls></hyperframes-player>
```

仅在无需用户手势即应开始播放时，才设置 `autoplay muted`。

可随时添加或移除 `controls`。显示时，控件会反映当前播放状态、位置与速度。点击或拖动进度条时，正在播放的影片会从新位置继续播放（与 `<video>` 自带控件一致），已暂停的影片保持暂停。

## 属性

| Attribute               | Type               | Default  | Description                                                                    |
| ----------------------- | ------------------ | -------- | ------------------------------------------------------------------------------ |
| `src`                   | string             | —        | 成片 HTML 的 URL 或相对路径；若配合 `type` 也可指向视频文件                    |
| `type`                  | string             | —        | `video/...` 类型（如 `video/mp4`）时，将 `src` 作为视频文件播放                |
| `srcdoc`                | string             | —        | 已以字符串形式持有的成片 HTML                                                  |
| `width`                 | number             | 1920     | 用于宽高比的成片原生宽度                                                       |
| `height`                | number             | 1080     | 用于宽高比的成片原生高度                                                       |
| `controls`              | boolean            | false    | 显示播放、拖动、速度、时间、音量与全屏控件                                     |
| `autoplay`              | boolean            | false    | 成片就绪后开始播放                                                             |
| `loop`                  | boolean            | false    | 播完后从头开始                                                                 |
| `muted`                 | boolean            | false    | 静音                                                                           |
| `volume`                | number             | 1        | 播放音量，0 到 1                                                               |
| `poster`                | string             | —        | 首次播放前展示的封面图 URL                                                     |
| `playback-rate`         | number             | 1        | 播放速度倍率                                                                   |
| `audio-src`             | string             | —        | 可选的主音频 URL，在父 frame 中预加载                                          |
| `audio-locked`          | boolean            | false    | 强制静音播放并隐藏音量控件                                                     |
| `assets-loading-ui`     | `player` 或 `none` | `player` | `none` 隐藏加载资源卡片；资源相关事件仍会触发                                  |
| `low-power-idle`        | boolean            | false    | 暂停时每秒检查一次，而非每 80 ms（多播放器页面）                               |
| `disable-click-to-play` | boolean            | false    | 点击播放器不再播放/暂停，由页面自行处理                                        |
| `disable-fullscreen`    | boolean            | false    | 在控件中隐藏全屏按钮（`disableFullscreen`）                                    |
| `no-load-timeout`       | boolean            | false    | 慢加载不会在加载时限失败，由页面自行决定截止时间；脚本与运行时错误仍会立即失败 |
| `range-start`           | number             | —        | 播放起点（影片秒），循环回到此处，暂停时也停在此（`rangeStart`）               |
| `range-end`             | number             | —        | 区间结束前的影片秒：在此前最后一帧停止或循环（`rangeEnd`）                     |

`range-start` 与 `range-end` 播放影片片段 \[start, end)。播放器在 `ready` 时停在 `range-start`；暂停时若播放头落在新区间外，也会再次停到 `range-start`；从区间外调用 `play()` 则从 `range-start` 开始。到达末端时在 `range-end` 前一帧停住并触发 `ended`，或配合 `loop` 回到 `range-start`。此时 `ended` 上的 `currentTime` 落在该帧内，而不是 `range-end` 本身，因此应监听 `ended` 而非比较时间。当前 runtime 会停在该帧本身；video 与 `__timelines` 播放器会早一个时钟节拍停止，依据其后两步中较小者预测；后台标签页中的 video 会在自己的 `timeupdate` 上检查。较旧 runtime 在播放器看到时间越过末端时停止。`currentTime` 与 `duration` 仍为影片时间。超出影片的区间会被裁到末尾，空区间或负区间会被忽略；两种情况都会触发 `rangeclamped`。

全屏按钮让整个播放器（含控件）铺满屏幕。仅当页面可以进入全屏时才显示，因此 iPhone Safari 上不会显示，跨源 iframe 内若无 `allow="fullscreen"` 也不会显示。会跟随包括 Esc 在内的所有退出方式。设置 `disable-fullscreen` 可隐藏。请求被拒时在播放器上触发浏览器的 `fullscreenerror`。

Player 还接受 `shader-capture-scale` 与 `shader-loading`，用于预览使用 shader 转场的项目。这些是预览控件，不是成片创作属性。

在设置 `video/...` 的 `type` 时，`src` 在相同播放 API 与事件背后的 `<video>` 中播放。`scenes`、`setRuntimeData()`、`setColorGrading()`、`iframeElement` 与 `stopMedia()` 仅适用于 HTML 成片；`srcdoc` 优先于视频 `src`，与 iframe 中行为一致。

移除视频播放器的 `src` 属性或设为空字符串会卸载影片并将播放重置为 0:00 暂停。设置新的 `src` 可加载另一段视频。

## JavaScript API

主 API 遵循常见媒体播放器行为：

```js
const player = document.querySelector("hyperframes-player");

player.play();
player.pause();
player.seek(2.5);
player.seek(2.5, { keepPlaying: true });

player.currentTime = 5;
player.playbackRate = 1.5;
player.muted = true;

console.log(player.duration, player.paused, player.ready);
console.log(player.compositionWidth, player.compositionHeight);
```

`seek()` 与设置 `currentTime` 会在新时间处暂停。传入 `{ keepPlaying: true }` 可让正在播放的影片从该处继续播放，与设置 `<video>` 的 `currentTime` 相同；已暂停的影片保持暂停。

在 Studio 预览中，scrub 时会在视频层解码到请求时间的同时保持上一帧完整画面。快速 seek 只保留最新排队目标，字幕与视频层在就绪后一并出现。拖动过程中可能出现完整的中间画面。跳到不同片段会取代更早的待处理 seek；失败的源不会拖住预览。

## 事件

```js
const player = document.querySelector("hyperframes-player");

player.addEventListener("ready", (event) => {
  console.log("Duration:", event.detail.duration);
});

player.addEventListener("timeupdate", (event) => {
  console.log("Time:", event.detail.currentTime);
});
```

| Event            | Detail                                                                    | Description                                                                                                                                                                                                              |
| ---------------- | ------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `ready`          | `{ duration, compositionWidth, compositionHeight, readyMs, loadLimitMs }` | 成片已加载并发现时间线。`readyMs`：从 frame 加载到时间线的毫秒数；`loadLimitMs`：当时的加载上限。视频两者均为 `null`                                                                                                     |
| `durationchange` | `{ duration }`                                                            | `ready` 之后时长变化                                                                                                                                                                                                     |
| `resize`         | `{ compositionWidth, compositionHeight }`                                 | 成片尺寸变化                                                                                                                                                                                                             |
| `timeupdate`     | `{ currentTime }`                                                         | 播放位置变化，约每秒 10 次                                                                                                                                                                                               |
| `play`           | —                                                                         | 开始播放                                                                                                                                                                                                                 |
| `pause`          | —                                                                         | 暂停                                                                                                                                                                                                                     |
| `ended`          | —                                                                         | 播放到末尾                                                                                                                                                                                                               |
| `rangeclamped`   | `{ rangeStart, rangeEnd, duration }`                                      | 超出影片的区间被裁到末尾，或空区间被忽略（null）                                                                                                                                                                         |
| `ratechange`     | —                                                                         | 播放速率变化                                                                                                                                                                                                             |
| `volumechange`   | —                                                                         | 音量或静音状态变化                                                                                                                                                                                                       |
| `scenes`         | `{ scenes }`                                                              | runtime 上报场景列表                                                                                                                                                                                                     |
| `error`          | `{ message }`                                                             | 加载或运行时错误，或在加载时限内无时间线（Windows 90 s，Linux 30 s，其他系统 120 s）。播放器会继续监听，稍后出现的时间线仍会触发 `ready`。视频会附带其 `MediaError` 的 `code`。无监听器且无 `onerror` 时还会在控制台警告 |
| `playbackerror`  | `{ source, error }`                                                       | 浏览器阻止播放，例如未静音自动播放                                                                                                                                                                                       |

## 自定义图标与加载标记

在播放器内放入带 `slot` 属性的元素，可替换控件图标或加载标记。未替换的仍用默认。

| Slot                | Shown when                       | Default size |
| ------------------- | -------------------------------- | ------------ |
| `play-icon`         | 暂停                             | 24 px        |
| `pause-icon`        | 播放中                           | 24 px        |
| `volume-high-icon`  | 未静音，音量 ≥ 0.5               | 20 px        |
| `volume-low-icon`   | 未静音，音量 < 0.5               | 20 px        |
| `volume-muted-icon` | 静音                             | 20 px        |
| `loading-mark`      | 准备 shader 转场、加载资源、缓冲 | 78 px        |

```html title="index.html"
<hyperframes-player src="/compositions/intro.html" controls>
  <svg
    slot="play-icon"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="currentColor"
    aria-hidden="true"
  >
    <path d="M8 5v14l11-7z" />
  </svg>
  <svg
    slot="pause-icon"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="currentColor"
    aria-hidden="true"
  >
    <path d="M6 5h4v14H6zM14 5h4v14h-4z" />
  </svg>
  <img slot="loading-mark" src="/brand-mark.svg" width="78" height="78" alt="" />
</hyperframes-player>
```

图标通过 `currentColor` 继承控件条颜色，尺寸由你设定。把 `slot` 放在作为播放器直接子节点的 `<svg>` 或 `<img>` 上；若用包装元素，需 `display: contents` 才能保持图标居中。自定义标记会替换 HyperFrames 的光扫与光晕，若需要动效请自行加 CSS 动画。

在元素定义完成前，其子节点会作为普通内容显示。可隐藏：

```css title="styles.css"
hyperframes-player:not(:defined) > [slot] {
  display: none;
}
```

## 进阶：访问 iframe

成片在播放器 Shadow DOM 内的 `<iframe>` 中运行。多数场景上述 JavaScript API 与事件已足够。`iframeElement` getter 供同源工具检查成片 DOM 或连接自定义编辑表面：

```js
const player = document.querySelector("hyperframes-player");
const iframe = player.iframeElement;

// 访问成片的 DOM
iframe.contentDocument.querySelectorAll("[data-composition-id]");

// 读取 runtime（GSAP 时间线、元素注册表等）
iframe.contentWindow.__timelines;
```

直接访问 DOM 仅当成片与宿主页面同源时可用。跨源嵌入必须使用 Player API 与事件。

[`@hyperframes/studio`](./studio.md) 导出 `resolveIframe`，供需要把内层 iframe 传给 Studio 时间线钩子的集成方使用：

```ts
import { resolveIframe, useTimelinePlayer } from "@hyperframes/studio";

const { iframeRef } = useTimelinePlayer();
const player = document.createElement("hyperframes-player");
player.setAttribute("src", src);
container.appendChild(player);

// 转发内层 iframe，供 useTimelinePlayer 驱动播放/暂停/seek。
iframeRef.current = resolveIframe(player);
```

## 工作原理

成片在播放器 Shadow DOM 内的沙箱 iframe 中运行。这可隔离样式、缩放到播放器容器，并让播放器通过 `postMessage` 与 HyperFrames runtime 通信。设置 `sandbox-origin="opaque"` 可密封 frame，使成片无法读取你的页面或 cookie，也无法用 fullscreen 占满屏幕；播放器自带的全屏按钮仍可用。播放器会向你自有站点的成片自动注入 runtime；来自其他站点的成片必须自行包含 runtime 脚本。

## 相关主题

- [用 SDK 编辑同一份成片](../sdk/quickstart.md)
- [使用完整 Studio 界面](../studio/index.md)
- [理解成片契约](../reference/html-schema.md)
- [HyperFrames 在应用中的位置](../developers/overview.md)
- [部署预览与渲染 API](../guides/deploy.md)
- [渲染 HDR 视频](../guides/hdr.md)

---

**原文：** [@hyperframes/player](https://hyperframes.heygen.com/packages/player)  
**源文件：** `_raw/packages__player.md`
