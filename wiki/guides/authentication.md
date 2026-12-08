# 身份验证与 API 密钥

> 登录 HeyGen，并了解 agent 工作流如何选择语音、音乐、音效以及可选的截图描述提供商。

你可以在没有账号的情况下本地创建并渲染。当没有提供商密钥时，语音与音乐可回退到本地引擎。需要 HeyGen 语音与音乐、托管云端渲染、托管 MCP，或视频审阅链接时再登录。

## 登录

登录与创建账号是同一次 OAuth 步骤——新用户会进入注册界面。

**1. 登录**

默认流程会打开浏览器完成 OAuth，并在回环端口捕获令牌：

```bash
npx hyperframes auth login
# ✓ Signed in.
```

在 CI 或无头机器上，改为保存长期 API 密钥：

```bash
npx hyperframes auth login --api-key            # hidden-input prompt
echo "$HEYGEN_API_KEY" | npx hyperframes auth login --api-key   # from stdin
```

**2. 确认当前配置**

```bash
npx hyperframes auth status
```

会显示活动凭证的来源与已验证身份；若已登出，还会显示语音与音乐将使用哪些本地引擎。脚本中可加 `--json` 获取 `{ configured, recommended_action, offline_engines }`。

HyperFrames 使用自己的公开 OAuth 客户端，凭证保存在 `~/.hyperframes/credentials`（权限 `0600`）。若从共享的 HeyGen 登录升级而来，请重新登录。独立的 [`heygen` CLI](https://github.com/heygen-com/heygen-cli) 把登录保存在 `~/.heygen`；HyperFrames 不会迁移或删除它。已登录的 HyperFrames 会话优先于环境中的 `HEYGEN_API_KEY`。仅在未登录会话、HeyGen 拒绝刷新会话，或宿主应用通过自有网关转发调用时，才会使用环境密钥。过期会话绝不会改选已保存的 API 密钥。项目 `.env` 中的密钥仅在没有已保存会话或 API 密钥、且环境也未设置时使用；CLI 在使用该 `.env` 时会在 stderr 中写出文件名。对网关同样成立：只有环境设置的密钥才会先于已保存凭证发往网关。若已设置网关且唯一已保存凭证是会话，项目 `.env` 密钥会让命令中止并给出提示，而不是被使用。来自环境或 `auth login --api-key` 的 API 密钥会走 API 密钥计费。

`auth status` 会验证身份。对专用的 HyperFrames OAuth 登录，会报告计费产品，但此处无法提供 HyperFrames 余额：`/v3/users/me` 返回的是通用 HeyGen 账号计费字段。这些原始字段仍会出现在 JSON 中，但不会当作 HyperFrames 余额展示。宿主注入或自定义客户端 OAuth 会报告为未验证的计费产品。

> **提示：**
>
> 本地试用 HyperFrames 不需要账号。没有凭证时，语音可用 **Kokoro**，音乐可用 **MusicGen**——见 [离线使用](#离线使用)。

## HeyGen 凭证如何解析

捆绑的音频脚本用 HeyGen 凭证做托管 TTS 以及音乐 / 音效检索。解析规则为先匹配先胜出：

1. `HEYGEN_API_BASE` 与 `HEYGEN_API_KEY` — 宿主应用自有网关，由启动工作流的应用设置
2. `HEYGEN_ACCESS_TOKEN` — 宿主应用注入的 OAuth 令牌
3. `hyperframes auth login` 保存在 `~/.hyperframes/credentials` 中的会话（未过期时）
4. `HEYGEN_API_KEY` — 环境变量
5. `HYPERFRAMES_API_KEY` — 别名，与其他工具保持一致
6. 由 `hyperframes auth login --api-key` 保存在 `~/.hyperframes/credentials` 中的 API 密钥
7. 附近项目 `.env` 中的密钥，仅在没有任何已保存凭证时

附近项目 `.env` 可以提供密钥，但绝不会提供 `HEYGEN_API_BASE`。其密钥不会替换已保存的会话或 API 密钥（包括过期会话）；脚本使用时会在 stderr 中写出 `.env` 文件名。可用 `HYPERFRAMES_CONFIG_DIR` 指向其他配置目录。脚本无法刷新会话；`hyperframes` CLI 自身命令使用相同顺序，并会先刷新过期会话。见 [CLI 参考](../packages/cli.md)。当 `media-use` 调用独立的 `heygen` 可执行文件时，会提供仅含所选访问令牌的隔离临时凭证。该辅助程序不能刷新 HyperFrames 授权，也不能拾取其他 HeyGen 登录。

## agent 工作流使用的提供商

在工作流登录预检之后，每项媒体能力按各自顺序使用第一个可用提供商。语音、音乐与音效有离线回退；截图描述是可选的，没有受支持的视觉密钥时会跳过。

| 能力            | 提供商顺序                     | 密钥 — 先匹配先胜出                                            | 本地依赖                                                   |
| --------------- | ------------------------------ | -------------------------------------------------------------- | ---------------------------------------------------------- |
| **语音（TTS）** | HeyGen → ElevenLabs → Kokoro   | HeyGen 凭证（见上） · 然后 `ELEVENLABS_API_KEY`                | Kokoro：`pip install kokoro-onnx soundfile`                |
| **音乐（BGM）** | HeyGen 曲库 → Lyria → MusicGen | HeyGen 凭证（见上） · 然后 `GEMINI_API_KEY` → `GOOGLE_API_KEY` | MusicGen：`pip install transformers torch soundfile numpy` |
| **音效**        | HeyGen 库 → 捆绑库             | HeyGen 凭证（见上）                                            | 捆绑 — 无额外依赖                                          |
| **截图描述**    | OpenRouter → Gemini            | `OPENROUTER_API_KEY` → `GEMINI_API_KEY`                        | 无；[网站截取](./product-launch-video.md) 可选             |

运行 `npx hyperframes doctor` 可检查本地依赖是否已安装。媒体工作流在生成前会运行 `hyperframes auth status`，并告诉你将使用哪条路径。

若要用 Gemini 旁白，请明确让 agent 使用 Gemini TTS。共享音频工作流支持 3.8 Flash 与 Flash-Lite、3.1 Flash Preview，以及 2.5 Pro 与 Flash Preview。Gemini 仍是显式选择；配置凭证不会改变上面的自动语音提供商顺序。

任选一种身份验证方式：

- **API 密钥：** 在环境或项目 `.env` 中设置 `GEMINI_API_KEY` 或 `GOOGLE_API_KEY`。此路径不需要 Python 依赖。
- **服务账号：** 在 Python 3 环境中安装 `google-auth` 与 `requests`，然后将 `GOOGLE_APPLICATION_CREDENTIALS` 设为服务账号 JSON 文件的绝对路径。也可通过密钥管理器把 JSON 注入 `GCS_CREDS`。当配额项目与服务账号项目不同时，设置 `GOOGLE_CLOUD_PROJECT`。

凭证按该顺序解析：Gemini 密钥、Google 密钥、服务账号文件，然后是 JSON 环境变量。选择服务账号 OAuth 时请取消 API 密钥。辅助程序每次生成都会用 `generative-language.retriever` 作用域获取新令牌。密钥与令牌绝不会写入 composition 或已保存的音频元数据。

两种方式都调用 Gemini Developer Interactions API。你的项目需要访问该 API 与所请求的模型。Cloud Text-to-Speech 与 Vertex AI 有各自的模型可用性。此辅助程序接受服务账号 JSON，不接受用户 ADC 文件或元数据服务器凭证。

见 [Gemini 旁白](../prompting/media-and-audio.md#gemini-voiceover)。

> **说明：**
>
> `npx hyperframes tts` 本身是本地 Kokoro CLI。托管的 HeyGen、ElevenLabs 与 Gemini 语音由捆绑的媒体工作流辅助程序选择，而不是由该命令选择。

## 离线使用

未配置密钥对本地工作是正常状态。安装依赖与模型文件后，这些回退在本地运行：

- **语音** — Kokoro-82M（54 种音色），并用 Whisper 做词级字幕对齐。
- **音乐** — MusicGen（`facebook/musicgen-small`）。
- **音效** — 捆绑库。

本地引擎在完成设置后不会调用托管生成 API。首次使用可能会下载模型文件。HeyGen 提供托管音色与制作音乐库；需要这些服务或云端渲染时请登录。

## 分享视频供审阅

用 `npx hyperframes auth login` 登录，然后在项目目录运行 `npx hyperframes share`，并选择谁可以打开审阅。

### 已发布的既有项目

对新项目，`publish` 已弃用。若你曾在未登录时发布，请打开 claim URL 并登录以认领项目。要更新已有发布，先登录 CLI，再运行 `npx hyperframes publish --update <url-or-id>`。

## 环境变量

| 变量                                           | 用途                                                                                                                                                                                                                                                                                 |
| ---------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `HEYGEN_API_KEY`                               | HeyGen 凭证 — 语音 + 音乐/SFX 检索。当你已有任何自己的语音或音乐凭证时，收到项目 `.env` 中的密钥会被忽略。                                                                                                                                                                           |
| `HYPERFRAMES_API_KEY`                          | `HEYGEN_API_KEY` 的别名。                                                                                                                                                                                                                                                            |
| `HEYGEN_ACCESS_TOKEN`                          | 宿主应用注入的 OAuth 令牌；永不刷新或保存。                                                                                                                                                                                                                                          |
| `HEYGEN_API_BASE`                              | 宿主应用供媒体工作流使用的网关；永不从项目 `.env` 读取。                                                                                                                                                                                                                             |
| `HEYGEN_API_URL`                               | `hyperframes` CLI 命令的 API 基址（默认 `https://api.heygen.com`）。                                                                                                                                                                                                                 |
| `HYPERFRAMES_CONFIG_DIR`                       | HyperFrames 设置根目录：凭证、遥测与更新设置、项目链接（默认 `~/.hyperframes`）。                                                                                                                                                                                                    |
| `HYPERFRAMES_ENV`                              | `prod`（默认）或 `dev`；`dev` 把凭证放在根目录下单独的 `dev/`。主机与 OAuth 客户端 ID 来自 `HEYGEN_API_URL`、`HYPERFRAMES_OAUTH_*` 与 `HYPERFRAMES_PUBLISHED_PROJECTS_API_URL`。                                                                                                     |
| `HYPERFRAMES_OAUTH_CLIENT_ID`                  | 覆盖受控 OAuth 环境的公开客户端 ID。                                                                                                                                                                                                                                                 |
| `ELEVENLABS_API_KEY`                           | ElevenLabs TTS，在没有 HeyGen 凭证时使用。收到项目 `.env` 中的密钥绝不会与你自己的语音或音乐凭证并用。每当使用项目 `.env` 密钥时，会有说明写出文件名。                                                                                                                               |
| `GEMINI_API_KEY` / `GOOGLE_API_KEY`            | 显式 Gemini TTS 选择与 Lyria 音乐生成；截图描述使用 `GEMINI_API_KEY`。当你有竞争凭证时（任何 HeyGen、ElevenLabs 或 Gemini 凭证，包括已保存的 HeyGen 登录；在 CLI 中还包括 OpenRouter 或 Vertex），收到项目 `.env` 中的密钥会被忽略。每当使用项目 `.env` 密钥时，会有说明写出文件名。 |
| `GOOGLE_APPLICATION_CREDENTIALS` / `GCS_CREDS` | Gemini TTS 服务账号 JSON 文件路径 / 注入的 JSON。在两个 API 密钥都未设置时使用。                                                                                                                                                                                                     |
| `GOOGLE_CLOUD_PROJECT` / `GCLOUD_PROJECT_ID`   | Gemini OAuth 配额项目；先设者胜出，然后是服务账号项目。                                                                                                                                                                                                                              |
| `OPENROUTER_API_KEY`                           | 截图描述；在该步骤优先于 Gemini。收到项目 `.env` 中的密钥会让位于你自己的 Gemini 或 Vertex 凭证。每当使用项目 `.env` 密钥时，会有说明写出文件名。                                                                                                                                    |

## 相关主题

- [打开身份验证命令参考](../packages/cli.md#hyperframes-auth)
- [用 HyperFrames Cloud 渲染](../deploy/cloud.md)
- [三种开始方式](../quickstart.md)
- [HyperFrames FAQ](../faq.md)
- [CLI](../packages/cli.md)

---

**原文：** [Authentication & API keys](https://hyperframes.heygen.com/guides/authentication)  
**源文件：** `_raw/guides__authentication.md`
