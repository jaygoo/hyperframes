# Lint 规则

> 每个 lint finding 代码及其严重级别、抓什么、如何修。

`hyperframes lint`、`hyperframes check` 与 `@hyperframes/lint` 包以稳定代码报告 finding。本页列出每个代码及其严重级别、抓什么、如何修。代码直接来自 `packages/lint/src/rules/` 中的规则集，以及作为项目 lint 一部分运行的项目级探针。

严重级别：

- **Error** — 合成已坏，或渲染会失败或明显偏离。默认让 `hyperframes check` 失败。
- **Warning** — 质量、确定性或可维护性风险。除非传入 `--strict`，否则不让 `hyperframes check` 失败；在 `render` 中，警告仅在 `--strict-all` 下中止。
- **Info** — 无需行动的提示。由 `hyperframes lint --verbose` 显示。

> **说明**
>
> 在找渲染或 check 日志里的代码？代码出现在 `npx hyperframes lint [dir]` 的输出中——加 `--json` 以便脚本处理。`check` 还会在这些 lint 规则之外跑运行时、布局与运动审计；见 [排障](../help.md)。

## 结构与时间线

来源：`packages/lint/src/rules/structure.ts`。

标为 **Warning or error** 的五个代码：CLI lint 项目时为警告，浏览器编辑器 lint 正在编辑的文件时为错误。

### `nested_structure_needs_subcomposition`

**警告或错误。** 顶层时间线元素包含另一嵌套结构，而不是子合成挂载。时间线每个顶层元素画一行，根合成只由子合成构成。

**修复：** 把该元素及其内容移入子合成文件，并用 `data-composition-src` 挂载。

### `timeline_element_missing_timing`

**警告或错误。** 时间线元素没有 `data-duration`，时间线无法画出它在哪里结束。

**修复：** 给元素加上 `data-duration`（秒）。

### `caption_track_kind_missing`

**警告或错误。** 元素看起来像字幕行但未标记为字幕，时间线无法把它归到字幕轨。

**修复：** 给元素加上 `data-track-kind="captions"`。

### `multiple_caption_tracks`

**警告或错误。** 字幕分散在多条时间线轨上，而不是一条字幕 lane。

**修复：** 给每个字幕元素相同的 `data-track-index`。

### `multiple_scene_templates`

**警告。** 文件有多个持有合成根的 `<template>`，且它们之外没有合成根。只有第一个会渲染；消息会点名每个 template。

**修复：** 每文件只保留一个合成根，或把其他场景移到各自文件。

### `clip_ends_past_root_duration`

**警告。** 片段跑过根合成的 `data-duration`，因此在预览、海报与渲染中被切断。

**修复：** 延长根 `data-duration`，或让片段在其结束时或之前结束。

### `nested_clip_never_visible`

**警告或错误。** 定时片段坐在另一定时元素内，且其时间窗口从不与该元素重叠，因此永不出现。嵌套片段的 `data-start` 从合成起点计，不是从周围元素计。子合成文件也会跑。

**修复：** 给片段一个在父窗口内的 `data-start`（合成时间），或把它移出父级。

## 合成契约

来源：`packages/lint/src/rules/composition.ts`。

### `invalid_composition_variables_declaration`

**错误。** `data-composition-variables` 不是合法 JSON，或不是变量声明数组。

**修复：** 提供 JSON 数组，例如 `data-composition-variables='[{"id":"title","type":"string","label":"Title","default":"Hello"}]'`——属性用单引号，JSON 用双引号。

### `invalid_variable_values_json`

**错误。** `data-variable-values` 不是合法 JSON。

**修复：** 属性用单引号，JSON 键值用双引号，例如 `data-variable-values='{"title":"Hello"}'`。

### `unknown_variable_binding`

**警告。** 元素绑定了未在 `data-composition-variables` 中声明的变量，因此绑定静默保留手写回退。

**修复：** 在合成根上声明变量（`<html>`，或 template / fragment 合成的 `data-composition-id` 根）。

### `unloadable_media_variable_default`

**错误。** 变量默认是运行时拒绝加载的 URL，因此绑定元素渲染手写回退 src，而渲染仍以 0 退出。

**修复：** 使用相对路径、`http(s)`、`blob:` 或 `data:image/*` URI。把文件拷进项目并以相对路径引用。

### `deprecated_data_end`

**错误。** 使用了遗留 `data-end` 且没有 `data-duration`，或陈旧的 `data-end` 与旁边的 `data-duration` 不一致。

**修复：** 用 `data-duration` 替换 `data-end`。编译器会自动从 `data-duration` 生成 `data-end`。

### `deprecated_data_layer`

**错误。** 使用了遗留 `data-layer` 属性。

**修复：** 用 `data-track-index` 替换——浏览器编辑器与 linter 读取的规范名。

### `invalid_data_duration`

**错误。** `data-duration` 值不是合法秒数，因此片段得到与所写不同的时长。

**修复：** 使用纯秒数，例如 `data-duration="2"`。

### `invalid_data_track_index`

**错误。** `data-track-index` 值不是整数，因此片段落到轨 0 而不是所写的轨。

**修复：** 使用整数，例如 `data-track-index="1"`。

### `duplicate_composition_id`

**错误。** 同一文件里多个元素出现相同 `data-composition-id`——常见是 `<meta>` 标签带着与根 `<div>` 相同的 id。

**修复：** 只在一个元素上保留 `data-composition-id`：合成根。从元数据或重复宿主上移除。

### `invalid_parent_traversal_in_asset_path`

**错误。** 资源路径用 `../` 穿越到项目根之上；渲染与预览会钳位或错解它们。

**修复：** 把路径指到项目内的文件——从 `compositions/scene.html`，`../assets/x.png` 与 `assets/x.png` 都能到达项目的 `assets` 文件夹。

### `composition_exceeds_inspection_viewport_cap`

**警告。** 合成大于 `check`、`validate`、`snapshot`、`compare` 与布局审计钳到的 4096px 视口上限。`render` 不受影响，但干净的检查结果不再覆盖整块画布。

**修复：** 若输出需要可保留手写尺寸，并从渲染而非检查命令验证上限以外的区域。

### `composition_file_too_large`

**警告。** HTML 合成文件已大到难以阅读、迭代与 diff。

**修复：** 拆成子合成，并从父级用 `data-composition-src` 挂载。

### `composition_heavy_overlay_count_high`

**警告。** 许多元素携带沉重 overlay CSS（`filter: blur`、`radial-gradient`、`clip-path`），可能限制捕获性能——包括隐藏的。

**修复：** 拆分合成并拼接各片，让每次捕获只看到少量沉重 overlay；移除本来就不可见的 overlay。

### `missing_data_no_timeline`

**警告。** `data-composition-id` 元素（或根）既没有匹配的 `window.__timelines` 注册，也没有 `data-no-timeline`，因此 producer 在超时前轮询最多 45 秒。

**修复：** 注册时间线，用 `data-composition-src` 挂载合成，或对真正静态的部分加 `data-no-timeline`。

### `negative_z_index`

**警告。** 低于 0 的 `z-index` 把元素画在最近堆叠上下文内容之后；没有堆叠上下文祖先时就是合成根，那里的不透明背景会完全盖住元素。

**修复：** 给元素的父级一个堆叠上下文（`isolation: isolate` 最便宜；`transform`、`filter`、低于 1 的 `opacity`、`contain: paint`、`will-change` 也可）。

### `requestanimationframe_in_composition`

**错误。** `requestAnimationFrame` 跑在挂钟时间上，不是 GSAP 时间线，因此与帧捕获失步，并可能在渲染中闪烁或丢帧。

**修复：** 改用 GSAP tween 或时间线 `onUpdate` 回调做动画逻辑。

### `root_composition_duration_derived`

**警告。** 根没有 `data-duration` 也没有 GSAP 时间线，因此长度从片段推断。

**修复：** 给根元素加 `data-duration="<seconds>"` 自行设定长度。

### `root_composition_missing_duration_source`

**错误。** 根没有 `data-duration`、没有 GSAP 时间线，也没有可从中推断时长的 CSS、WAAPI、Lottie 或 Three.js 动画，因此渲染引擎无法确定捕获多久并失败。

**修复：** 给根加 `data-duration="<seconds>"`，或加暂停的、注册在 `window.__timelines` 上的 GSAP 时间线。

### `root_composition_missing_html_wrapper`

**错误。** 携带 `data-composition-id` 的 `index.html` 是没有 `<!DOCTYPE html>`、`<html>` 或 `<body>` 的裸片段，因此浏览器以 quirks 模式处理，预览服务器也会错误提供它。

**修复：** 用 `<!DOCTYPE html><html><head><meta charset="UTF-8"></head><body>...</body></html>` 包裹合成。

### `root_zoom_rescales_a_fixed_canvas`

**错误。** 画布上的 CSS `zoom` 在捕获帧内重缩放已绘制的合成，而捕获帧不会随之缩放——帧尺寸来自根的布局像素 `data-width` 与 `data-height`。

**修复：** 按真实尺寸编写：设置 `data-width` 与 `data-height`（以及根的 width 与 height），并去掉画布级 `zoom`。要在不改布局的情况下缩放输出，向 render 传 `--output-resolution`。后代上的 `zoom` 没问题。

### `split_data_attribute_selector`

**错误。** CSS 选择器在一个 `[...]` 块内组合两个属性，浏览器会拒绝——GSAP 时间线或 `querySelector` 调用在注册前失败。

**修复：** 使用分开的属性选择器：`[data-composition-id="x"][data-track-index="1"]`。

### `standalone_composition_wrapped_in_template`

**错误。** 根 `index.html` 包在 `<template>` 标签里，运行时无法播放——只有经 `data-composition-src` 加载的子合成使用 `<template>` 包裹。

**修复：** 去掉 `<template>` 包裹，把合成作为真实文档提供。

### `subcomposition_blanks_before_host`

**警告。** 挂载的子合成在其宿主窗口的一部分为空白，因为其自有 `data-duration` 短于所填槽位。

**修复：** 把子合成的 `data-duration` 设成填满宿主窗口，或用另一片段盖住空隙。

### `subcomposition_linked_style_names_root_id`

**警告。** 子合成链接的样式表有针对 `#<root id>`（子合成根的 id）的规则。合成编译时根合并进宿主，因此该选择器匹配不到任何东西。内联 `<style>` 里的同一规则会被改写并生效。

**修复：** 把规则移进 `<template>` 内的 `<style>`，或在链接文件里选择根的子元素而不是根本身。

### `subcomposition_dimensions_mismatch`

**警告。** 直接挂在根内的子合成挂载有显式正数 `data-width` 与 `data-height`，与根同宽高比但画布尺寸不同。挂载内容不会自动缩放填满根。嵌套挂载不检查。

**修复：** 要用 1920×1080 的块填满 3840×2160 的根，保持挂载原生尺寸并从左上角缩放。仅靠百分比宽高或 `inset: 0` 不会缩放块的画布。

```html index.html theme={null}
<div
  id="title"
  class="clip"
  data-composition-id="lt-side-rule"
  data-composition-src="compositions/lt-side-rule.html"
  data-start="0"
  data-duration="4.8"
  data-track-index="1"
  data-width="1920"
  data-height="1080"
  style="position: absolute; left: 0; top: 0; width: 1920px; height: 1080px; transform: scale(2); transform-origin: 0 0"
></div>
```

该规则保守地跳过自定义定位、固定尺寸覆盖、缩放与已识别的脚本布局写入。脚本目标使用字面选择器或直接 DOM 查找；动态解析的目标不会被推断。不移动任何东西的声明，如 `* { margin: 0 }` 重置或 `animation: none`，不算定位。若故意在原点保留较小块——否则会让 `check --strict` 失败——把其缩放写成 `transform: scale(1)`。此 finding 仅诊断，不改变运行时缩放。

### `subcomposition_root_styled_by_class`

**错误。** 子合成的根元素通过类选择器设样式，但渲染时每条规则都作用域到 `[data-composition-id=...]`，因此按类键控的样式停止生效。

**修复：** 给根 `id="root"`，并用 `#root` 加普通后代选择器设样式。

### `subcomposition_style_outside_template`

**警告。** 带 `<template>` 的子合成文件有 `<style>`，或 `<head>` 外的 `<link rel="stylesheet">`，坐在 template 之外。挂载只保留 template 内容与 `<head>` 中的样式表链接，因此那些样式在预览、快照或渲染中永不生效。

**修复：** 移进 `<template>`，放在合成根旁边。

### `template_literal_selector`

**错误。** 用模板字面量变量调用 `querySelector`，打包器的 CSS 解析器会崩溃。

**修复：** 使用硬编码字符串选择器，不要插值。

### `three_d_layer_far_larger_than_stage`

**警告。** 带 3D 变换（`rotateX`、`rotateY`、`translateZ`、`perspective()` 等）的元素大于舞台面积 4 倍以上。3D 变换层几乎整层绘制，不只是台上部分，因此为无人看到的像素占用 GPU 内存，并可能在编辑器预览中让编辑器自有面板空白。

**修复：** 把元素尺寸做到相机能看到的范围，或在舞台尺寸元素上用重复背景。

### `timed_element_missing_clip_class`

**警告。** 元素有定时属性但没有 `class="clip"`。运行时仍会定时它，但浏览器编辑器与 clip 归属规则用 `.clip` 识别它，因此更难编辑与 lint。

**修复：** 给元素加 `class="clip"`。

### `timeline_track_too_dense`

**警告。** 本文件有超过 3 个定时元素，不论落在哪些轨（不计入音频、视频、字幕 cue 与子合成挂载），使时间线更难阅读、迭代与 diff。

**修复：** 把元素拆进子合成，并从父级用 `data-composition-src` 挂载。

## 文档、CSS 与脚本

来源：`packages/lint/src/rules/core.ts`。

### `host_missing_composition_id`

**错误。** `data-composition-src` 宿主元素没有自有的 `data-composition-id`。

**修复：** 在每个 `data-composition-src` 宿主元素上设置 `data-composition-id`。

### `css_parse_error`

**错误。** `<style>` 块无法解析为 CSS。

**修复：** 修好报告的 CSS 语法错误。

### `css_transition_used`

**警告。** CSS `transition` 声明跑在浏览器时钟上，无法跨渲染 worker 确定性 seek。`transition: none` 与全零时长允许。

**修复：** 状态仍用类或属性交换，但把视觉变化放在暂停的 GSAP 时间线上。

### `id_override_reduced_specificity`

**警告。** 选择器通过 `[id=...]` 或 `:where(#id)` 设置定位属性，特异度为类级或零，因此同元素上的复合类规则可能静默胜出。

**修复：** 使用普通 `#id` 选择器；id 特异度胜过仅由类构成的任何选择器。

### `id_requires_css_escape`

**Error / warning.** id 以数字开头，因此 `#id` 选择器在 `querySelector` 与 GSAP 中抛 `SyntaxError`，CSS 会丢掉规则。合成中实际用到此类选择器时为 Error，否则为 Warning。

**修复：** 把 id 重命名为以字母开头（推荐），或在运行时用 `CSS.escape(id)` 构建选择器。

### `inline_style_attribute_selector`

**错误。** 选择器读取内联 `style` 属性（`[style]`、`[style*=...]` 及其他形式）。GSAP 每帧写内联样式，每次写入会重样式远超被动画元素。预览会慢到爬行。

**修复：** 让运行时隐藏已隐藏片段；它已隐藏其内容。对自有状态，从脚本切换类或 data 属性并据此选择。

### `html_read_unlike_browser`

**错误。** 文件持有浏览器与 HyperFrames HTML 读取器读法不同的 markup。一例是 `<svg>` 或 `<math>` 内 `title`、`style`、`script`、`textarea` 或 `xmp` 中的标签或注释。预览、渲染与编辑都会拒绝该文件。Lint 对该文件报告这一错误，并继续 lint 项目其余部分。消息会点名所发现内容。

**修复：** 在消息点名的元素内只保留纯文本，不要标签或注释。

### `invalid_inline_script_syntax`

**错误。** 内联 `<script>` 以畸形语法关闭。

**修复：** 用合法的 `</script>` 标签关闭内联脚本。

### `missing_timeline_registry`

**错误。** 合成完全没有注册 `window.__timelines` 注册表。

**修复：** 在 `window.__timelines[compositionId]` 上注册每个合成时间线。

### `linked_files_not_checked`

**警告。** 文件链接的样式表与脚本合计超过一页可容纳量（64 MB），因此 lint 停止读取它们。每个文件在任意名称下只读一次；超限的不被检查，且当跳过的脚本可能持有注册表时不报告 `missing_timeline_registry`。

**修复：** 每个文件只链接一次，并把大数据留在链接的样式表与脚本之外。

### `non_deterministic_code`

**错误。** 脚本使用非确定性值源（`Math.random`、`Date.now`、`gsap.utils.random`、`"random(...)"`），因此渲染可能跨帧或跨次不同。

**修复：** 在构建时预计算一次并传常量，或种子化并冻结。

### `repeated_id_descendant_selector`

**错误。** 选择器要求 id 嵌套在另一个相同 id 的元素内。Id 必须唯一，因此选择器永远匹配不到。

**修复：** 去掉重复祖先：把 `#x #x` 改成 `#x`。

### `root_dimensions_mismatch`

**警告。** 根的 `data-width`/`data-height` 被直接改过，但脚手架的 `html, body` CSS 与 `<meta viewport>` 仍持有旧分辨率，陈旧的 `overflow: hidden` body 会在视觉上裁掉尺寸正确的根。

**修复：** 更新 body CSS 与 viewport 以匹配，或用 `hyperframes init --resolution portrait` 脚手架。

### `root_missing_composition_id`

**错误。** 根合成缺少 `data-composition-id`。

**修复：** 给入口合成包装器加上稳定的 `data-composition-id`。

### `root_missing_dimensions`

**错误。** 根合成缺少 `data-width` 或 `data-height`。

**修复：** 在入口合成根上设置数值 `data-width` 与 `data-height`。

### `runtime_hidden_style_opacity`

**错误。** 选择器观察运行时拥有的隐藏样式（用于在帧拷贝期间隐藏原生视频）并强制 `opacity` 为零，破坏视频替换管线。

**修复：** 移除该规则；运行时已隐藏隐藏片段及其内容。要自己淡出或隐藏，在时间线上动画，或切换类 / data 属性并据此选择。

### `scoped_css_missing_wrapper`

**警告。** 作用域 CSS 针对本 HTML 中不存在匹配包装器的合成 id。

**修复：** 保留匹配的合成包装器，或把 CSS 作用域对齐到现有包装器。

### `studio_missing_editable_id`

**警告。** 时间线可见元素没有 `id`，因此浏览器编辑器无法为时间线与画布编辑稳定定位它。

**修复：** 给 agent 或浏览器编辑器应编辑的元素加上稳定、可读的 id，例如 `id="hero-title"`。

### `timeline_id_mismatch`

**错误。** 时间线注册在某个键下，却没有元素携带匹配的 `data-composition-id`，因此运行时无法自动嵌套它。

**修复：** 让 `window.__timelines["<key>"]` 匹配元素的 `data-composition-id`，或反过来。

### `unbalanced_style_tags`

**错误。** `<style>` 块从未关闭（后续 markup 被当作 CSS 解析并消失），或多余的 `</style>` 过早关闭样式表并把 CSS 倒进 body 成为可见文字。

**修复：** 保持 `<style>` 与 `</style>` 成对。

### `unclosed_tag_swallowed_element`

**错误。** 标签在下一个 `<` 前缺少关闭的 `>`，因此后续元素被吞为假属性文本，永不成为真实节点。

**修复：** 在打开下一元素前关闭上一标签的 `>`。

### `visible_markup_comment`

**错误。** CSS 或 JS 块注释语法（`/* ... */`）出现在可见 HTML markup 中，那里只有 `<!-- ... -->` 才是注释——因此会渲成屏上文字。

**修复：** 删除该文字或改成真 HTML 注释；把 CSS 注释留在 `<style>` 内，JS 注释留在 `<script>` 内。

## GSAP 动画

来源：`packages/lint/src/rules/gsap.ts`。

### `audio_reactive_single_tween_per_group`

**警告。** 音频反应字幕基于峰值对每组使用单个 tween，设置的是静态值，作为音频反应不可感知。

**修复：** 在每组生命周期内按 100–200ms 间隔采样音频数据，并为每个采样点创建 tween。

### `gsap_animates_clip_element`

**错误。** GSAP 直接在框架拥有可见性的 clip 元素上设置影响可见性的属性（`opacity`、`visibility`、`autoAlpha`）。

**修复：** 去掉可见性或 autoAlpha tween，或把内容移进子 `<div>` 并针对它。

### `gsap_callback_dom_measurement`

**警告。** 时间线回调触及 DOM 测量（`getBoundingClientRect`、`getTotalLength`、`getComputedStyle`……）。回调在每次 seek 上重火，冷渲染 worker 对着与顺序通道不同的布局跑它们。

**修复：** 在注册时间线前于构建时同步完成所有测量与 DOM 设置，或从固定合成坐标推导几何。

### `gsap_cold_seek_hidden_fromto_missing_reveal`

**错误。** 手写为隐藏的元素使用 `gsap.fromTo()`，其目标 vars 省略 `opacity`/`autoAlpha`，因此冷渲染 worker 恢复隐藏状态，元素可能保持不可见。

**修复：** 在目标 vars 中加 `opacity: 1`（或 `autoAlpha: 1`），让每条 seek 路径建立可见结束态。

### `gsap_css_transform_conflict`

**错误。** 元素有 CSS `transform`（例如 `translateX(-50%)` 居中），同时 GSAP tween 动画 transform 属性——GSAP 覆盖完整 CSS transform。

**修复：** 从 CSS 去掉 transform，改在 GSAP 属性中表达；带显式起始值的 `tl.fromTo` 豁免。

### `gsap_from_opacity_noop`

**错误。** 元素有 CSS `opacity: 0`，且 `gsap.from()` 也把 opacity 设为 0，因此从 0 动画到 0，永不出现。

**修复：** 从 CSS 或内联样式去掉 `opacity: 0`，让 `gsap.from()` 拥有初始隐藏态。

### `gsap_fullscreen_overlay_starts_visible`

**错误。** 全帧 overlay 在其第一次 GSAP opacity tween 前可见，因此盖住更早的渲染帧——常表现为空白或白视频。

**修复：** 在 CSS 中把手写 overlay 设为隐藏，或在揭示 tween 前加立即的 `gsap.set(..., { opacity: 0 })`。

### `gsap_function_value_hazard`

**Error / warning.** 函数值 tween var 读取对 transform 敏感的几何、在 tween 初始化时测量布局，或访问其第一参数（那是数字，不是元素）。对 transform 敏感读取与错误成员访问为 Error，否则为 Warning。

**修复：** 在构建时计算一次并传常量；逐元素逻辑用第二参数：`(index, target) => ...`。

### `gsap_group_selector_keyframes`

**警告。** GSAP tween 用共享关键帧针对多个元素，因此在浏览器编辑器里编辑一个元素的关键帧会改全部。

**修复：** 用每个元素各自的 `tl.to()` 调用替换组选择器。

### `gsap_infinite_repeat`

**Error / warning.** GSAP tween 或时间线使用 `repeat: -1`。合成声明有限 `data-duration` 时为 Warning（seek 与导出裁到它），没有东西约束时间线时为 Error。

**修复：** 声明有限 `data-duration`，或用有限次数替换 `repeat: -1`，例如 `repeat: Math.max(0, Math.floor(totalDuration / cycleDuration) - 1)`。

### `gsap_non_transform_motion`

**错误。** GSAP tween 动画布局属性（`left`、`top`、`width`……）、文字回流属性（`fontSize`、`letterSpacing`……）或设置 `roundProps`，它们都吸附到整数设备像素，并在帧捕获下卡顿。

**修复：** 改动画 transform：定位属性变成 `x`/`y`/`scale`；回流属性需要逐字拆分或静态终值；去掉 `roundProps`。

### `gsap_relative_value_second_writer`

**错误。** 相对 tween 值（`+=...`）在另一写入者仍活跃于同一属性时开始，因此不同 seek 路径从不同基线初始化相对 tween，帧会跳。

**修复：** 对该属性使用绝对值或带显式端点的 `fromTo()`。单写入者的相对值是安全的。

### `gsap_repeat_ceil_overshoot`

**警告。** 用 `Math.ceil` 计算的重复次数可能超出合成时长，把动画延长过它。

**修复：** 在重复计算中用 `Math.floor`：`repeat: Math.max(0, Math.floor(totalDuration / cycleDuration) - 1)`。

### `gsap_repeat_floor_unclamped`

**警告。** 重复计算在合成短于一个周期时可能得到 `-1`，GSAP 把它解释为无限重复。

**修复：** 把次数钳在零：`repeat: Math.max(0, Math.floor(totalDuration / cycleDuration) - 1)`。

### `gsap_repeat_refresh_relative_value`

**错误。** `repeatRefresh: true` 与相对值组合会每迭代累加；seek 进第 N 次迭代的冷渲染 worker 从未做过更早的累加，因此结果不同。

**修复：** 去掉 `repeatRefresh: true`，或用绝对端点（`fromTo()`）替换相对值。

### `gsap_repeated_fromto_without_baseline`

**警告。** 多个 `tl.fromTo()` 针对同一元素且无稳定基线，因此最后手写的「from」值成为第一次 tween 跑之前任何 seek 的静息态。

**修复：** 除最早定位的那个外，给每个 `fromTo` 加 `immediateRender: false`。

### `gsap_timeline_not_registered`

**错误。** 创建了 GSAP 时间线却从未注册到 `window.__timelines`，因此运行时永远发现不了它，动画在预览或渲染中不播放。

**修复：** 加 `window.__timelines = window.__timelines || {};`，并在合成的 `data-composition-id` 下赋值时间线。

### `gsap_timeline_registered_before_async_build`

**错误。** 在 `document.fonts.ready` 内构建时间线之前就赋值了 `window.__timelines`，因此先注册空时间线，并可能在子合成中嵌套空时间线。

**修复：** 把 `window.__timelines[id] = tl` 赋值移到异步构建回调末尾，在 tween 加完之后。

### `gsap_timeline_return_used_as_tween`

**错误。** 代码捕获 `tl.to()`/`tl.from()`/`tl.set()` 的返回值以为是 tween，但那些方法返回时间线本身——因此之后的 `kill()` 或 overwrite 打到整条时间线。

**修复：** 把那组 tween 放进嵌套时间线（用 `tl.add(nested, 0)` 加入的 `gsap.timeline()`）并 kill 那个。

### `gsap_timeline_set_initial_hide`

**警告。** 初始隐藏态用暂停时间线内的 `tl.set(..., 0)` 设置；位置 0 处零时长 set 在播放头正好停在 0 时不渲染，因此第 0 帧显示未隐藏态。

**修复：** 在时间线外用 `gsap.set(...)`，或直接在 CSS 或属性中手写隐藏态。

### `gsap_undefined_css_variable`

**警告。** GSAP 动画未由静态 CSS 或合成变量声明定义的 `var(--...)` CSS 变量，因此计算出的颜色可能无效或透明。

**修复：** 在 CSS 中定义变量，在 `data-composition-variables` 中声明，或加 `var(--x, #fff)` 回退。

### `missing_gsap_plugin`

**错误。** Tween 使用插件特有属性如 `motionPath`，但插件未加载并注册，因此核心 GSAP 忽略该属性。

**修复：** 在动画脚本前加载插件并用 `gsap.registerPlugin(...)` 注册，或用核心 `x`/`y` tween 表达运动。

### `missing_gsap_script`

**错误。** 合成使用 GSAP 但未加载 GSAP 脚本，因此动画不会跑。

**修复：** 在动画脚本前加 GSAP `<script>` 标签。

### `overlapping_gsap_tweens`

**警告。** 两个 GSAP tween 在同一目标上对同一属性重叠，因此后一个中途覆盖前一个。

**修复：** 缩短较早的 tween、移动较晚的，或加 `overwrite: "auto"`。

### `svg_drawon_css_dasharray_conflict`

**错误。** GSAP 在 CSS 声明了多分量 `stroke-dasharray` 的元素上写 `strokeDasharray`；GSAP 按分量合并虚线列表，因此 CSS 间隙存活，draw-on 坏掉。

**修复：** 去掉 CSS `stroke-dasharray`（装饰虚线放在单独元素上），或在 GSAP 中设置完整双分量值。

### `svg_round_cap_hidden_dash`

**警告。** 圆或方角端点的路径用 dasharray = gap = `pathLength` 且 dashoffset = dash 隐藏。

Chrome 可能在那里留下零长度碎片，端点在某些曲线上把它画成点。

**修复：** 让间隙长于路径（`stroke-dasharray="100 120"`，`stroke-dashoffset="110"`）。

或在 draw tween 开始前保持元素 `visibility: hidden`。

### `svg_measure_before_path_d`

**Error / warning.** 在没有静态 `d` 属性的路径上调用 `getTotalLength()`，因此返回 0，虚线动画死掉。任何地方都没有 `d` 赋值时为 Error；`d` 仅在函数体内赋值时为 Warning。

**修复：** 在构建时同步赋值路径的 `d`（顶层，测量前），或在 HTML 中手写静态 `d` 属性。

## 媒体元素

来源：`packages/lint/src/rules/media.ts`。

### `audio_attribute_unreadable`

**错误。** `data-automation` 或 `data-fx-chain` 不是渲染能解析的那种：非 JSON、没有 `"version": 1`、没有 `lanes` / `nodes` 数组、lane 没有 `target` 或 `points`，或节点没有 `type`。本地与云端音频混音都会因此失败。

**修复：** 写成 `{"version": 1, "lanes": [...]}`（自动化）或 `{"version": 1, "nodes": [...]}`（效果链），或移除该属性。

### `audio_carve_ungrouped_sources`

**警告。** Voiceover carve 直接点名成员片段，而不是 carve 一个 `<hf-audio-group>`，因此列表在片段变化时静默腐烂。

**修复：** 把人声片段分组，并对组 carve。

### `audio_group_carve_attr`

**警告。** `<hf-audio-group>` 携带 `data-fx-carve`（或 carve 派生的链），但 carve 属于床片段，不属于总线。

**修复：** 从组上移除 `data-fx-carve`，改对床片段 carve。

### `audio_group_holds_elements`

**警告。** 元素坐在 `<hf-audio-group>` 内。最常见是组写成自闭合（`<hf-audio-group id="sfx" />`），HTML 不会在自定义元素上如此关闭，因此之后每个兄弟都落进它里面。在里面不会把任何音频路由经总线，且当组有 `data-hidden` 时那些元素在预览与渲染中被隐藏并静音。

**修复：** 在开标签后立刻用 `</hf-audio-group>` 关闭组，并给要上总线的片段 `data-audio-group`。

### `audio_group_no_members`

**错误。** 存在没有片段加入的音频组，因此其推子、效果与自动化被静默丢掉。

**修复：** 给总线面向的片段加 `data-audio-group="<id>"`，或删除总线。

### `audio_group_timing_attrs`

**警告。** `<hf-audio-group>` 携带定时属性（`data-start`、`data-duration`、`data-track-index`）。组没有自有片段窗口；成员携带定时。

**修复：** 从组上移除定时属性，并设在成员片段上。

### `audio_volume_double_automation`

**警告。** 元素同时有 volume 自动化 lane 与 GSAP 对 `volume` 的 tween；lane 赢，tween 在预览与渲染中被忽略。

**修复：** 只留一个：删掉 lane 去做 tween，或丢掉 tween 并在 lane 中塑形电平。

### `audio_volume_tween_overrides_gain`

**警告。** 元素有 `data-volume` 增益与 GSAP 对 `volume` 的 tween；tween 值是绝对的，替换增益而非缩放它。

**修复：** 保留你设定的电平。对 tween 应到达的每个电平使用绝对增益：对 `data-volume="0.3"`，在应到达该电平处用 `volume: 0.3`，在意在静音的端点保持 `volume: 0`。若 `data-volume="0"`，片段手写为静音：丢掉 volume tween 以保持静音，或有意设 `data-volume="1"` 并让 tween 携带电平。电平有疑时，在改之前用 `hyperframes audio render.mp4`（把 `render.mp4` 换成你的输出文件）测量渲染文件。

### `base64_media_prohibited`

**错误。** 存在内联 base64 音频或视频。Base64 媒体膨胀文件大小并破坏渲染。规则也抓住 MIME 参数如 `data:audio/webm;codecs=opus;base64,...` 以及跨行包裹的 base64 载荷。

**修复：** 对 `src` 使用相对路径或 HTTPS URL——永远不要把媒体嵌成 base64。

### `color_grading_invalid_json`

**错误。** `<video>` 或 `<img>` 上的 `data-color-grading` 以 `{` 或 `[` 开头但不是合法 JSON，因此调色不渲染。

**修复：** 使用合法 JSON，例如 `data-color-grading='{"preset":"skin-soft","intensity":0.6,"adjust":{"highlights":-0.08}}'`——属性用单引号，JSON 用双引号。

### `color_grading_invalid_structure`

**错误。** `data-color-grading` 解析为 JSON，但破坏调色契约——不支持的键、类型错误的值，或越界数字。运行时静默忽略未知键，因此控件可能在 HTML 里看起来已应用却永不渲染。每个问题报告一个 finding，点名出问题的路径。

**修复：** 按 [调色](./color-grading.md) 参考更正或移除 finding 点名的值。

### `color_grading_non_media`

**错误。** `data-color-grading` 设在除 `<video>`、`<img>`、`<canvas>` 或 `<hf-color-group>` 以外的元素上，例如包装器或带 CSS 背景的元素。着色器运行时只调色真实的 `<video>`、`<img>` 与 `<canvas>` 元素，以及[调色组](./color-grading.md#grade-a-whole-lane)的成员，因此该属性无效。

**修复：** 把属性移到 `<video>`、`<img>` 或 `<canvas>` 元素本身。

### `duplicate_media_discovery_risk`

**警告。** 多个匹配的媒体条目共享同一源、起点与时长，因此编译器可能发现同一媒体两次。

**修复：** 移除重复媒体节点，让发现只看到一个。

### `duplicate_media_id`

**错误。** 媒体 `id` 定义在多个元素上，因此预览与 producer 可能构建不同的媒体图。

**修复：** 给每个媒体元素唯一的 `id`。

### `imperative_media_control`

**错误。** 内联脚本命令式控制受管媒体（`play`、`pause`、`currentTime`……）。HyperFrames 必须拥有播放，才能让预览、时间线与渲染保持确定性。

**修复：** 用 `data-start`/`data-duration` 与媒体偏移如 `data-media-start` 表达定时。

### `media_crossorigin_breaks_preview`

**错误。** 元素有 `crossorigin`，强制 CORS 检查的 fetch；若宿主省略 CORS 头，浏览器编辑器预览中加载静默失败（空白媒体），而渲染仍工作。

**修复：** 除非你从已知发送 CORS 头的宿主经 canvas、WebGL 或 WebAudio 读回媒体，否则去掉 `crossorigin`。

### `media_missing_data_start`

**错误。** 媒体元素有 `src` 但没有 `data-start`，因此 HyperFrames 无法拥有其播放，预览与渲染可能分歧。

**修复：** 加 `data-start="0"`（或预期起点），若片段应在源结束前停止则加 `data-duration`。

### `media_missing_id`

**错误。** 定时媒体元素没有 `id`，因此渲染器无法发现它——音频变静或视频冻结。

**修复：** 给元素加唯一的 `id` 属性。

### `media_missing_src`

**错误。** 定时媒体元素没有 `src`（在元素或 `<source>` 子上），因此渲染器无法加载它。

**修复：** 给元素加 `src`，或加 `<source src="...">` 子元素。

### `media_preload_none`

**警告。** 元素有 `preload="none"`，阻止渲染器加载媒体（编译器会为渲染剥掉它，但预览可能行为异常）。

**修复：** 去掉 `preload="none"` 或改成 `preload="auto"`。

### `media_runtime_src_mutation`

**警告。** 内联脚本突变现有受管媒体的 `src`，与媒体发现和提取竞态。

**修复：** 手写最终静态 `src`，或把 `data-var-src` 绑定到已声明变量，好在发现前应用源。

### `media_src_kind_mismatch`

**错误。** 媒体 URL 的种类与其元素不匹配——例如静图在 `<video>` 上或视频 URL 在 `<img>` 上，因此元素什么也不渲染。

**修复：** 让元素匹配媒体：静图用 `<img>`，视频 URL 用 `<video>`，声音用 `<audio>`。

### `media_variable_src_no_fallback`

**警告。** 元素依赖 `data-var-src` 且无回退 `src`，因此没有该变量值的渲染无法加载媒体，而音频提取读取手写 `src`。

**修复：** 加一个在未提供变量时合成仍能渲染的回退 `src`。

### `nested_media_start_basis_ambiguous`

**警告。** 嵌套媒体元素的 `data-start` 有歧义：合成本地或遗留的根全局时间戳，两者读成不同帧。

**修复：** 保持 `data-start` 为合成本地，或用 `data-hf-media-start-basis="global"` 标记遗留基；否则转换成本地时间。

### `placeholder_media_url`

**错误。** 元素使用渲染时会 404 的占位媒体 URL。

**修复：** 换成真实、可达的媒体 URL。

### `self_closing_media_tag`

**错误。** 自闭合媒体标签（`<video ... />`）是非法 HTML：浏览器让标签保持打开，并把所有后续元素吞为不可见回退内容，使合成不可见。

**修复：** 写显式关闭标签：`<video ...></video>`。媒体元素绝不能自闭合。

### `speed_ramp_on_non_media`

**警告。** 变速 lane 坐在非媒体元素上；只有 `<video>` 与 `<audio>` 片段可被重定时，因此 lane 什么也不做。

**修复：** 把速率 lane 移到视频或音频片段上，或用 GSAP 时间线重定动画。

### `video_audio_double_source`

**错误。** `<audio>` 元素与 `<video>` 元素同时指向同一源；未静音视频已携带声音，因此播放回声。

**修复：** 让视频携带自有声音（推荐），或在画面与声音必须独立剪辑时静音视频并保留单独 `<audio>`。

### `video_missing_muted`

**错误。** 定时 `<video>` 既未声明 `muted` 也未声明 `data-has-audio="true"`，因此 linter 无法分辨无声素材与有声素材。

**修复：** 文件有声时加 `data-has-audio="true"`，无声时加 `muted`。

### `video_muted_with_declared_audio`

**错误。** `<video>` 声明 `data-has-audio="true"` 却也带 `muted`，因此浏览器编辑器预览静音了声明承诺的音频。

**修复：** 若视频应有声则去掉 `muted`，或丢掉 `data-has-audio` 并用 `data-volume="0"` 做静音视觉视频。

### `video_nested_in_timed_element`

**错误。** 带 `data-start` 的 `<video>` 嵌在另一定时元素内；帧提取器用视频起点而不带包装器偏移解析，而可见性用包装器窗口，因此片段显示错误帧并中途消失。

**修复：** 定时包装器或视频，绝不要两者：从包装器去掉 `data-start`，或把 `<video>` 上移为舞台的直接子级。

## 字幕

来源：`packages/lint/src/rules/captions.ts`。

### `caption_container_relative_position`

**错误。** 字幕选择器使用 `position: relative`，导致溢出并破坏字幕堆叠。

**修复：** 对所有字幕元素使用 `position: absolute`。

### `caption_exit_missing_hard_kill`

**错误。** 字幕退场动画（`opacity: 0` 的 `tl.to`）没有硬 `tl.set` kill，因此冲突的 karaoke tween 可能让字幕粘在屏上。

**修复：** 在每个退场 tween 后加 `tl.set(groupEl, { opacity: 0, visibility: "hidden" }, group.end)` 作为确定性 kill。

### `caption_fittext_scale_mismatch`

**警告。** `fitTextFontSize` 使用的 `maxWidth` 没有为缩放到 1x 以上的强调词留余量，因此有效宽度可能溢出合成。

**修复：** 减小 `maxWidth` 以为缩放因子留余量。

### `caption_overflow_clips_scaled_words`

**错误。** 字幕容器有 `overflow: hidden`，同时 GSAP 把字幕词缩放到 1x 以上，因此缩放强调词及其光晕被裁切。

**修复：** 在字幕容器上用 `overflow: visible`，并用 `fitTextFontSize` 与减小的 `maxWidth` 防止溢出。

### `caption_text_overflow_risk`

**警告。** 字幕选择器有 `white-space: nowrap` 但没有 `max-width`，因此长句被裁出屏外。

**修复：** 加 `max-width: 1600px`（横屏）或 `900px`（竖屏），保持 overflow 可见。

### `caption_textshadow_on_group_container`

**警告。** 在字幕组容器上 tween `textShadow`；子元素半透明时，光晕渲染为整组后可见矩形。

**修复：** 把 `textShadow` 应用到各个活跃词元素，并用组上的 scale 做脉冲。

### `caption_transcript_not_inline`

**错误。** 字幕合成用 `fetch()` 加载其 transcript，但浏览器编辑器字幕编辑器需要内联 `var TRANSCRIPT = [...]` 数组来检测与编辑字幕。

**修复：** 把 transcript 内联嵌成带 JSON 引号键的 `var TRANSCRIPT = [...]`。

## 字体

来源：`packages/lint/src/rules/fonts.ts`。

### `font_family_without_font_face`

**错误。** 使用了未用 `@font-face` 声明的字族，因此渲染器无法提供它，文字回退到默认字体。

**修复：** 用指向已捕获 `.woff2` 文件的 `@font-face` 声明每个字族，或把字体打包在 `capture/assets/fonts/` 下。

声明可用带引号或不带引号的字族名。若 `font-family` 是块中最后一个描述符，其末尾分号可选。`font` 简写中命名的字族（`font: 500 16px/1 "PingFang SC", sans-serif`）与 `font-family` 同等计数。

### `font_face_local_only`

**警告。** `@font-face` 只命名 `local()` 源。本地渲染画本机安装的字体；云渲染或另一台没有它的机器会回退到不同字体。

**修复：** 加指向项目内 `.woff2` 文件的 `url()` 源，或使用 Google Fonts 字族。

### `system_font_will_alias`

**警告。** 使用了系统字族且没有匹配的 `@font-face`；分布式渲染中系统字体捕获关闭，因此字体在渲染时被替换，文字可能回流。仅在 linter 以 `distributed: true` 选项运行时报告（为分布式或 Lambda 渲染 lint）；本地渲染按设计捕获系统字体，因此那里不标记。

**修复：** 用 `@font-face` 与项目本地文件打包字体，而不是依赖操作系统字体。

## 纹理

来源：`packages/lint/src/rules/textures.ts`。

### `texture_class_missing_base`

**警告。** 使用了纹理材质类却没有基础 `hf-texture-text` 类，因此纹理管线不接合。

**修复：** 在材质类旁加基础类，例如 `class="hf-texture-text hf-texture-lava"`。

### `texture_class_unknown`

**错误。** 纹理材质类未由任何本地 CSS 定义，因此文字无纹理渲染。

**修复：** 把 Texture Mask Text 组件的 `<style>` 块粘进合成，或修好类名拼写。

### `texture_drop_shadow_on_text`

**警告。** 阴影直接加在纹理文字上，阴影的是遮罩而不是字形。

**修复：** 包裹纹理文字，并把 `filter: drop-shadow(...)` 加在包装器上，而不是 `hf-texture-text` 元素。

### `texture_text_missing_mask`

**警告。** 使用了 `hf-texture-text` 却没有纹理材质类或自定义 `mask-image`，因此没有东西可揭示。

**修复：** 加材质类如 `hf-texture-lava`，或在元素上设置 `mask-image` 与 `-webkit-mask-image`。

## 幻灯片

来源：`packages/lint/src/rules/slideshow.ts`。

### `slideshow_invalid`

**错误。** 幻灯片岛包含非法 JSON 或不匹配清单 schema 的结构。

**修复：** 让 `<script type="application/hyperframes-slideshow+json">` 块成为匹配 SlideshowManifest schema 的合法 JSON。若提供，`startTime` 与 `endTime` 必须是有限 JSON 数字。带引号数字如 `"0"`、`null`，以及溢出值如 `1e400` 非法。

### `slideshow_unresolved_ref`

**错误。** 幻灯片清单引用没有匹配场景元素的 `sceneId`，或没有显式窗口的场景。

**修复：** 让每个 `sceneId` 匹配场景元素的 `data-composition-id`，或提供显式 `startTime`/`endTime`。

## Adapter：Lottie 与 Three.js

来源：`packages/lint/src/rules/adapters.ts`。

### `missing_lottie_script`

**错误。** 合成使用 Lottie 但未加载 Lottie 脚本，因此动画不会渲染。

**修复：** 在 Lottie 代码前加 `lottie-web` `<script>` 标签。

### `missing_three_script`

**错误。** 合成使用 Three.js 但未加载 Three.js 脚本，因此 3D 场景不会渲染。

**修复：** 在 Three.js 代码前加 Three.js `<script>` 标签。

## 链接片段

来源：`packages/lint/src/rules/linkedClips.ts`。

### `linked_clip_orphan`

**警告。** 片段携带 `data-link`，其伙伴片段已不存在，因此它作为单人组编辑。

**修复：** 移除 `data-link` 属性，或恢复伙伴片段。

### `linked_clips_out_of_sync`

**警告。** 共享 `data-link` 的片段定时属性不同，但链接片段作为一体编辑。

**修复：** 给每个成员相同的 `data-start`、`data-duration`、`data-media-start` 与 `data-playback-rate`，或从全部移除 `data-link` 以取消链接。

## 项目级检查

来源：`packages/lint/src/project.ts`、`packages/lint/src/hyperframeLinter.ts` 与 `packages/lint/src/hevcPreviewLint.ts` 中的项目 lint 通道。

### `multiple_root_compositions`

**错误。** 多个根级 HTML 文件携带 `data-composition-id`，因此运行时可能发现多个入口并重复音频播放。

**修复：** 只保留一个带 `data-composition-id` 的根 `index.html`；移除或重命名多余文件。

### `blank_root_with_standalone_composition`

**错误。** 默认 `index.html` 没有可渲染内容，而另一文件持有独立定时合成，因此默认命令打开空视频。

**修复：** 把合成移进 `index.html`，或用 `data-composition-src` 挂载；若单独文件是有意的，显式渲染它。

### `missing_or_empty_sub_composition`

**错误。** `data-composition-src` 指向文件夹、空文件或缺失文件，因此挂载不可用，渲染预检拒绝它。

**修复：** 把 `data-composition-src` 指到 HTML 文件（如 `<folder>/index.html`），并确保它渲染内容。

### `missing_local_asset`

**错误。** 元素引用项目中不存在的本地文件，因此渲染器静默跳过它们，视频带着缺失画面交付。

**修复：** 把文件加到项目目录，或把 `src` 更新为现有文件。常见原因是重命名了已捕获资源。

### `audio_file_without_element`

**警告。** 项目含音频文件，但任何合成中都没有 `<audio>` 元素，因此渲染视频会无声。

**修复：** 加引用该文件的 `<audio>` 元素。

### `audio_src_not_found`

**错误。** `<audio>` 元素引用项目中不存在的文件，因此渲染视频会无声。

**修复：** 把缺失文件加到项目目录，或把 `src` 更新为指向现有文件。

### `duplicate_audio_track`

**警告。** 两个有声片段在同一 `data-track-index` 上时间重叠。两者同时播放：渲染混入每个有声片段，不论其轨；`data-track-index` 只选 Studio lane，因此 Studio 在该 lane 把两者叠画。这种重叠要么是意外重复，要么是两声共享一条 lane。

**修复：** 若两者都应发声（whoosh 进 hit），给其中一个自有 `data-track-index`；混音不变。若一个是残留重复，移除它或移动使窗口不重叠。

### `texture_mask_asset_not_found`

**错误。** CSS `mask-image` 或 `-webkit-mask-image` 声明引用项目中不存在的文件，因此纹理遮罩加载失败。在合法 CSS 中，注释与其他声明内文字（如 `content` 字符串）被忽略。

**修复：** 把缺失遮罩文件加到项目，或更新 `mask-image` URL。

### `missing_stylesheet_asset`

**警告。** 链接的本地样式表中的 `url()` 未在该样式表旁解析。浏览器从样式表自身文件夹解析 `url()`，因此字体或图像 404，渲染静默回退。当文件存在于父文件夹时，修复提示会点名可用路径。

**修复：** 把 `url()` 改成相对样式表（例如从 `styles/main.css` 用 `../assets/fonts/x.ttf`），或添加文件。

### `inaccessible_media_url`

**错误。** 远程媒体 URL 未以 2xx 状态回答 `HEAD` 请求（或请求失败/超时），因此媒体无法加载。仅由 `@hyperframes/lint` 的异步 `lintMediaUrls()` 导出报告；`hyperframes lint` 与 `hyperframes check` 不跑它。

**修复：** 换成合法、可达的媒体 URL。

### `hevc_preview_codec`

**信息。** 视频文件使用 HEVC/H.265 编解码。渲染不受影响（FFmpeg 预解码），且当浏览器无法解码 HEVC 时预览自动回退到缓存的 H.264 代理。

**修复：** 无需行动。若预览播放仍失败，跑 `hyperframes doctor` 并检查媒体自动代理已启用。

### `video_media_start_at_or_past_eof`

**警告。** 视频的 `data-media-start` 位于或超过源的可播放时长，因此视频在整个槽位保持末帧。

**修复：** 若末帧保持非有意，把 `data-media-start` 裁到源时长以下。

### `video_slot_outlasts_source`

**警告。** 视频的 `data-duration` 长于源剩余可播部分（从 `data-media-start` 起，按其 `data-playback-rate`），因此视频在槽位剩余时间保持末帧。0.1 s 或更短的保持不报告，循环视频或带速率 lane 的视频也不报告。

**修复：** 把 `data-duration` 缩短到源覆盖范围，加 `loop`，或在末帧保持非有意时用更长源。

---

**原文：** [Lint rules](https://hyperframes.heygen.com/reference/lint-rules)  
**源文件：** `_raw/reference__lint-rules.md`
