# @hyperframes/studio-server

> 在你自己的服务器中挂载 Studio 项目与预览 API。

`@hyperframes/studio-server` 是 Studio 使用的后端。它服务项目与预览、应用源码变更、创建缩略图并启动渲染 job。

多数用户不需要它。运行 `npx hyperframes preview` 时 CLI 会将服务器与 Studio 连接在一起。仅当你的应用必须托管 Studio 后端时才使用本包。

```bash
npm install @hyperframes/studio-server
```

## 挂载 API

`createStudioApi()` 返回 Hono 应用。适配器是 Studio 与你的项目存储、bundler、linter 及渲染器之间的边界。

```ts
import type { Hono } from "hono";
import { createStudioApi, type StudioApiAdapter } from "@hyperframes/studio-server";

export function mountStudioApi(app: Hono, adapter: StudioApiAdapter) {
  app.route("/api", createStudioApi(adapter));
}
```

从 loopback（`localhost`、`127.0.0.1` 或 `[::1]`）提供时，Studio 发送 API 请求不带 cookie，以免在预览媒体之后排队。在其他 origin 上按常例发送，因此远程与代理设置（Codespaces、隧道、访问代理）默认保留 cookie。用同源 cookie 认证已挂载 API 的 loopback 宿主在构建时或运行时于 `window.__HF_STUDIO_ENV__` 设置 `VITE_STUDIO_API_SAME_ORIGIN_CREDENTIALS=true`；该宿主会失去连接加速。
Studio 在模块加载时读取标志一次，因此在加载 Studio 之前设置 `window.__HF_STUDIO_ENV__`；CLI 会注入它，但自行挂载 API 的宿主也必须注入。

API 无认证，因此会针对请求自身 origin（含 scheme）检查会改变状态的请求：仅当写入来自本服务器提供的 Studio 页面时才接受。Loopback 无需配置。若将 API 挂在公网主机名（自有域名、隧道、Codespaces 地址）上，在 `allowedHosts` 中命名该 origin 以使写入通过：

```ts
app.route("/api", createStudioApi(adapter, { allowedHosts: ["studio.example.com"] }));
```

`hyperframes preview` 与 Studio 开发服务器无需改代码：二者从 `HYPERFRAMES_PREVIEW_ALLOWED_HOSTS`（逗号分隔）读取额外主机并作为 `allowedHosts` 传入。被拒绝的写入返回 403，标明被拒绝的主机并提示此变量：

```bash
HYPERFRAMES_PREVIEW_ALLOWED_HOSTS=demo.tunnels.example hyperframes preview
```

`StudioApiAdapter` 提供：

- 项目列表与解析；
- composition 打包与 lint；
- 渲染输出存储与 job 启动；
- 可选缩略图、会话、注册表安装与抠图。

以你安装版本的导出接口为精确合约。随 Studio 能力增长会变化。

`bundle(projectDir, options)` 必须将 `options` 原样传给 `bundleToSingleHtml`，覆盖在你自有选项之上。预览在那里设置 `stampHfIds`，使每个元素以源文件 mint 的 id 提供服务。若宿主丢弃它，bundler 内联的 composition 可能以后续保存不会 mint 的 id 提供服务。

```ts
bundle: (dir, options) => bundleToSingleHtml(dir, { runtime: "inline", ...options }),
```

## 源文件备份

文件保存与删除在修改源文件前将先前字节保留在 `.hyperframes/backup/`。成功响应包含相对于项目目录的 `backupPath`。备份失败则操作停止。

较长的项目相对路径使用 SHA-256 备份键，使带时间戳的备份文件名符合文件系统限制。较短路径保留现有名称。服务器默认每个文件保留十个快照，含旧备份名称的快照。源路径仍须符合文件系统自身限制。

## 提供完成的渲染

Studio 从磁盘流式传输完成的渲染文件，含大于 2 GiB 的导出。适用于项目的 `/renders/file/*` 路由与各渲染 job 的 `/view` 与 `/download` 路由。挂载 API 的宿主应把响应体作为流转发，以便无需在内存中缓冲整个文件即可交付大型导出。

两条内联路由（`/renders/file/*` 与 `/render/:jobId/view`）宣告 `Accept-Ranges: bytes` 并处理单次 byte-range `GET`（`206 Partial Content` 或 `416 Range Not Satisfiable`），将开放式 range 流式传输至 EOF，使浏览器 `<video>` seek 与续传下载完整。因这些路由不发出 `ETag` 或 `Last-Modified` 验证器，携带 `If-Range` 的请求回退为完整 `200`。`/download` 始终提供完整附件，`HEAD` 请求在不打开文件流的情况下返回完整文件元数据。

## Studio 从哪里加载 GSAP

Studio 在 composition 需要时向预览添加 GSAP 脚本：你在 Studio 中编辑运动的 GSAP core 与 CustomEase，以及运动路径的 MotionPathPlugin。按此顺序选择来源：

1. 设置 `HYPERFRAMES_GSAP_BASE_URL` 时。Studio 仅使用该镜像，永不通过 jsDelivr 重试。
2. 宿主传入 `gsapLocalRoot` 时的捆绑副本。HyperFrames CLI 自带 GSAP `3.15.0` 并从 `/api/vendor/npm` 提供，因此 `npx hyperframes preview` 对这些脚本不请求 jsDelivr。捆绑副本仅一个版本：composition 加载其他 GSAP 版本（如 `gsap@3.14.2`）时，匹配插件仍从 jsDelivr 获取。
3. jsDelivr（`https://cdn.jsdelivr.net/npm`），用于无捆绑副本的宿主。

嵌入本包的宿主通过提供服务文件并命名根目录选择加入：

```ts
gsapLocalRoot: "/api/vendor/npm", // 提供 /api/vendor/npm/gsap@3.15.0/dist/gsap.min.js
```

`gsapLocalRoot` 必须是预览自身 origin 上的路径，如 `/api/vendor/npm`，无 query 或 fragment。

### 使用自有镜像

在启动预览服务器或创建 Studio API 之前设置 `HYPERFRAMES_GSAP_BASE_URL`：

```bash
HYPERFRAMES_GSAP_BASE_URL=http://127.0.0.1:8080/vendor/npm \
  npx hyperframes preview ./my-video
```

镜像是 HTTP 服务器而非文件夹：文件路径会被拒绝。在该 URL 下按此布局提供 GSAP 分发文件，使用 composition 所需版本：

```text
<mirror-root>/gsap@3.15.0/dist/gsap.min.js
<mirror-root>/gsap@3.15.0/dist/CustomEase.min.js
<mirror-root>/gsap@3.15.0/dist/MotionPathPlugin.min.js
```

在编写的 GSAP URL 中保留 `gsap@<version>`，以便服务器推断要添加的插件版本。无法推断时使用框架默认，当前为 `3.15.0`。

base 必须是无凭证、无 query、无 fragment 的绝对 URL。使用 HTTPS。仅对本机接受纯 `http://`：`localhost`、`127.0.0.0/8` 与 `::1`。去除首尾空白与尾部斜杠。无效的非空值会在 API 启动时以配置错误停止。

渲染内联脚本时，仅对完全符合上述布局的 URL 直接从镜像获取：`<mirror-root>/gsap@<version>/dist/<file>.js`，数字版本且无 query、fragment 或百分号编码。镜像上的其他脚本 URL（含其他路径）与每个 composition URL 一样经公网 HTTPS 地址检查。镜像下载在 16 MiB 停止。`PRODUCER_RESTRICT_PAGE_NETWORK` 开启时，镜像也受这些检查，因此 loopback 或私有镜像会被拒绝，有捆绑 GSAP 的宿主则使用其副本。在受限渲染服务上使用公网 HTTPS 镜像。

服务器在启动时读取此设置一次。更改后重启。托管 CLI 预览运行 `npx hyperframes preview ./my-video --stop` 后再用新设置启动。缓存的预览 HTML 以 GSAP 来源为键，因此重启后不同镜像生效，无需删除预览缓存。

渲染读取同一设置。composition 指向不存在的本地 `gsap/dist/` 脚本时，渲染编译器从镜像而非 jsDelivr 加载该文件并内联，与其他远程脚本相同。无效值使该渲染以相同配置错误失败。渲染不使用 CLI 捆绑副本。

此设置仅改变 HyperFrames 添加的 GSAP 脚本。composition 自有的脚本、字体、图像与媒体 URL 保持作者编写，含指向 jsDelivr 的 GSAP `<script>`；离线项目也需本地提供。Studio 向 composition 文件写入 GSAP 时（例如向尚无动画的文件添加第一个动画），写入 jsDelivr URL，使文件仍可在 Studio 外渲染。若所选镜像不可用或缺少请求文件，Studio 不会通过 jsDelivr 重试该依赖。

## 其他入口点

| Import                                                   | 用途                                    |
| -------------------------------------------------------- | --------------------------------------- |
| `@hyperframes/studio-server/source-mutation`             | 对 composition 源码应用受控变更         |
| `@hyperframes/studio-server/screenshot-clip`             | 计算元素截图几何                        |
| `@hyperframes/studio-server/safe-path`                   | 解析项目内路径并遍历文件，无需服务器    |
| `@hyperframes/studio-server/hf-ids`                      | 为项目 HTML 打上稳定元素 id，无需服务器 |
| `@hyperframes/studio-server/history`                     | 打开项目撤销历史，无需服务器            |
| `@hyperframes/studio-server/manual-edits-render-script`  | 渲染期间重新应用 Studio 手动编辑        |
| `@hyperframes/studio-server/studio-motion-render-script` | 渲染期间重新应用 Studio 运动编辑        |
| `@hyperframes/studio-server/draft-markers`               | 处理草稿手势标记                        |
| `@hyperframes/studio-server/finite-mutation`             | 防止源码变更出现非有限值                |
| `@hyperframes/studio-server/media-proxy-preview`         | 在预览中支持代理媒体                    |

`@hyperframes/core/studio-api` 仍为已弃用的兼容重导出。新集成应从 `@hyperframes/studio-server` 导入。

## 相关主题

- [@hyperframes/studio](./studio.md) — 嵌入较低层 Studio 界面组件。
- [Studio 指南](../studio/index.md) — 使用 HyperFrames 附带的完整编辑器。
- [@hyperframes/parsers](./parsers.md)
- [Changelog](../changelog.md)

---

**原文：** [@hyperframes/studio-server](https://hyperframes.heygen.com/packages/studio-server)
**源文件：** `_raw/packages__studio-server.md`
