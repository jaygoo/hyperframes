# 用 variables 复用设计

> 在不重建 composition 的情况下更换已批准的文案、颜色、媒体与选项。

Variables 暴露 composition 中本意可变的部分。同一客户卡可接受不同名称、logo、颜色与套餐，同时保持布局与运动。

设计应跨版本保持稳定时用 variable。结构本身需要改变时做普通源码编辑。

<video src="https://static.heygen.ai/hyperframes-oss/docs/images/prompting/validate-variables-default.mp4#t=0.1" autoPlay muted loop playsInline preload="metadata" />

默认值

<video src="https://static.heygen.ai/hyperframes-oss/docs/images/prompting/validate-variables-variant.mp4#t=0.1" autoPlay muted loop playsInline preload="metadata" />

同一设计，不同取值

## 在浏览器编辑器中使用 variables

浏览器编辑器可创建与绑定 variables、预览覆盖，并把审阅后的值复制到渲染命令。完整工作流见 [使用 variables 与模板](../studio/assets-and-blocks.md#use-variables)。

## 进阶：声明已批准输入

Variables 写在 composition 声明上：

```html
<html
  data-composition-variables='[
  {"id":"title","type":"string","label":"Title","default":"Pro"},
  {"id":"accent","type":"color","label":"Accent color","default":"#6c5ce7"},
  {"id":"logo","type":"string","label":"Logo","default":"assets/logo.svg"}
]'
></html>
```

### 什么可以成为 variable

Variable 有七种 kind。Kind 决定浏览器编辑器显示何种控件，以及渲染接受什么值。

| Kind      | 容纳内容               | 示例              |
| --------- | ---------------------- | ----------------- |
| `string`  | 文本，或指向文件的链接 | 客户名、视频链接  |
| `number`  | 数量、位置、尺寸或强度 | 套餐席位数、速度  |
| `color`   | 一个已批准颜色         | 品牌强调色        |
| `boolean` | 开或关                 | 是否显示徽章      |
| `enum`    | 你批准列表中的一个值   | `light` 或 `dark` |
| `font`    | 字体系列               | 标题字体          |
| `image`   | 指向图片的链接         | 客户 logo         |

视频与声音没有单独 kind。把链接声明为 `string`，再绑定到 `<video>` 或 `<audio>`，见 [换入视频或声音](#换入视频或声音)。

### 说清槽位含义，而不是位置

`label` 与 `description` 给人与 agent 读。只写位置（「每个横幅角落的小署名」）会让含义靠猜；写出含义（「本视频推广的品牌名称」）可不打开 HTML 就正确填写。

若模板会按他人品牌 remix，加上 `portrays`——列出槽位代表什么。这是可选元数据，渲染忽略；它告诉编辑 agent 哪些槽位承载身份、不可填编造文案：

```html
{"id":"appName","type":"string","label":"App name", "description":"Name of the brand this video
promotes, credited in the corner of every banner.",
"portrays":["subject_name"],"default":"HyperFrames"}
```

| 值                     | 槽位代表                                    |
| ---------------------- | ------------------------------------------- |
| `subject_name`         | 被推广品牌自己的名称                        |
| `subject_domain`       | 其域名、URL 或 handle                       |
| `subject_tagline`      | 其自身定位语                                |
| `subject_logo`         | 其标志或字标                                |
| `recommended_position` | 排名中的胜出/精选位，以便被推广品牌放在那里 |
| `competitor_name`      | 被推广品牌以外的真实产品                    |
| `authority_badge`      | 背书、排名权威、评分或来源声明              |
| `host_identity`        | 画面中应用自身身份；remix 应保留不动        |

`portrays` 与 `role` 正交：`role` 说明旋钮影响 composition 哪方面（`content`、`style`、`timing`、`motion`、`layout`），`portrays` 说明该值对观众意味着什么。

## 无需脚本绑定常见值

常规情况用直接绑定：

```html
<h1 data-var-text="title">Pro</h1>

<img data-var-src="logo" src="assets/logo.svg" alt="" />

<style>
  .card-title {
    color: var(--accent);
  }
</style>
```

- `data-var-text` 替换元素自身文本。
- `data-var-src` 替换图片、视频、音频或 source URL。
- 标量 variables 可作为 CSS 自定义属性使用，例如 `var(--accent)`。

仅当结果需要条件、循环或派生值时，才用 `window.__hyperframes.getVariables()`：

```js
const { featured = false } = window.__hyperframes.getVariables();
document.querySelector(".badge").hidden = !featured;
```

## 换入视频或声音

用 `data-var-src` 把链接绑到媒体元素。在元素上保留 `src` 作为占位：

```html
<html
  data-composition-variables='[
  {"id":"welcomeClip","type":"string","label":"Welcome clip","default":"assets/placeholder.mp4"}
]'
>
  <video
    data-var-src="welcomeClip"
    src="assets/placeholder.mp4"
    data-start="0"
    data-track-index="0"
    playsinline
  ></video>
</html>
```

对同一保存项目按账户传入不同片段，各渲染一次：

```bash
npx hyperframes render \
  --variables '{"welcomeClip":"https://example.com/clips/northstar.mp4"}' \
  --output northstar.mp4
```

成片取你传入片段的长度与声音，而不是占位符的。3 秒占位换成 5 秒片段会渲染 5 秒，且该片段声音只混一次。

限制：

- `data-var-src` 适用于 `<video>`、`<audio>`、`<img>`、`<source>`。其他元素上会被忽略。
- 链接必须是路径，或 `http`、`https`、`blob` URL。其他值（含 `data:` 视频）会被丢弃并渲染占位，同时警告。
- 嵌套 composition 内收到自己的 `data-variable-values` 的片段，由浏览器在渲染期间解析，而非渲染前。
- 根 composition 长度跟随它播放的片段。它本身不是 variable。

## 给每个嵌套 composition 不同值

父级可多次复用同一 composition：

```html
<div
  data-composition-id="card-pro"
  data-composition-src="compositions/card.html"
  data-start="0"
  data-duration="3"
  data-track-index="1"
  data-variable-values='{"title":"Pro","accent":"#ff4d4f"}'
></div>

<div
  data-composition-id="card-enterprise"
  data-composition-src="compositions/card.html"
  data-start="card-pro"
  data-duration="3"
  data-track-index="1"
  data-variable-values='{"title":"Enterprise","accent":"#22c55e"}'
></div>
```

两个实例保持同一源，接收不同内容。

## 进阶：从数据渲染一个版本

从 CLI 覆盖顶层值：

```bash
npx hyperframes render \
  --variables '{"title":"Enterprise","accent":"#22c55e"}' \
  --strict-variables \
  --output enterprise.mp4
```

更大载荷用 `--variables-file` 传 JSON 文件；同一 composition 需按数据行各渲染一次时用 `--batch`。[CLI 参考](../packages/cli.md)覆盖批量输出、校验与自动化。

### 批量渲染

在 JSON 数组中每行一个 variable 对象，再用行内占位符命名各输出。批量文件可用 UTF-8（可带或不带 BOM），或带 BOM 的 UTF-16LE。

```json
[
  { "name": "acme", "title": "Acme Pro" },
  { "name": "northstar", "title": "Northstar Pro" }
]
```

```bash
npx hyperframes render \
  --batch rows.json \
  --strict-variables \
  --output "renders/{name}.mp4"
```

每个输出都留在第一个占位符之前写出的文件夹内（这里是 `renders/`）。行值可命名其子文件夹，但若指向其外（如 `../other`），批量会在任何渲染前停止。以占位符开头的模板（如 `{name}.mp4`）会把每个输出留在你运行命令的文件夹内。只有 `--output "{path}"`（单独一个占位符）会把每行的值当作完整输出路径，含绝对路径。

从默认单行并发开始。仅在一次真实渲染稳定、且机器内存够同时跑多次渲染后，再提高 `--batch-concurrency`。

## 什么不能成为 variable

Variables 改变 composition 内的内容。它们不改变：

- composition 视口；
- 根 composition 的总渲染时长；
- 帧率；
- 输出格式、编解码器或质量；
- 父级或兄弟 composition（除非显式向其传值）。

这些选择在 composition 逻辑运行前，从源码或渲染设置读取。

## 检查约定

运行：

```bash
npx hyperframes lint
```

Linter 会捕获畸形声明、缺字段、默认类型错误与无效 enum 选项。`--strict-variables` 会把未声明或类型错误的渲染值变成错误。

嵌套见 [Compositions](./compositions.md)；完整属性约定见 [HTML schema](../reference/html-schema.md)。

## 相关主题

- [HyperFrames 项目如何工作](./index.md)
- [Compositions](./compositions.md)
- [字幕、资源与 variables](../studio/assets-and-blocks.md)

---

**原文：** [Reuse a design with variables](https://hyperframes.heygen.com/concepts/variables)  
**源文件：** `_raw/concepts__variables.md`
