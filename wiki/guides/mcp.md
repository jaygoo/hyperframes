# 通过 AI 聊天创建

> 使用托管的 HyperFrames MCP 连接器创建与渲染，无需安装本地 CLI。

HyperFrames MCP 是面向受支持 AI 聊天产品的托管连接器。它让聊天通过你的 HeyGen 账号调用 HyperFrames 创建与渲染工具，而无需安装本地 CLI。

> **说明：**
>
> 此路径处于 beta。可用性、界面措辞、功能、积分与套餐要求可能变化。

<video aria-label="Making and revising a video inside an AI chat, then rendering it" src="https://static.heygen.ai/hyperframes-oss/docs/images/showcase/mcp-flow-demo-v2.mp4" poster="https://static.heygen.ai/hyperframes-oss/docs/images/showcase/mcp-flow-demo-v2.jpg" playsInline preload="metadata" />

流程示意（画面上亦有标注）：描述视频，用自然语言修改，MP4 返回。本地不安装任何东西。

## 选择托管或本地

在这些情况下用托管连接器：

- 无需本地 HyperFrames 设置；
- 对话式创建流程；
- 云端渲染；

在这些情况下用[本地 Quickstart](../quickstart.md)：

- 完整项目文件；
- 本地渲染；
- 在浏览器编辑器与源码中直接编辑；
- 自定义自动化或部署；
- 精确调试与校验。

## 连接 HyperFrames

生产 MCP 地址为：

```text
https://mcp.heygen.com/mcp/hyperframes/
```

你需要 HeyGen 账号以及对 HyperFrames 连接器的访问权限。

各宿主控制自定义连接器出现的位置，以及哪些套餐或工作区角色可以添加。下面步骤作方向参考；界面不同时请跟随链接中的宿主文档。

<details>
<summary>Claude</summary>

HeyGen 的 HyperFrames 列在 Claude 的[连接器目录](https://claude.com/connectors/hyperframes-heygen)中。

1. 打开 **Customize → Connectors** 并选择 **Discover**。
2. 搜索 **HyperFrames**，并在 HyperFrames by HeyGen 上选择 **Connect**。
3. 完成 HeyGen 登录。

若某次聊天未使用它，请检查该聊天中 **+ → Connectors** 下 HyperFrames 是否已打开。

若要按地址添加，在 **Customize → Connectors** 中选择 **+ Add → Add custom connector**，并输入上面的 MCP 地址。

套餐与工作区要求见 [Anthropic 当前的连接器说明](https://support.claude.com/en/articles/11175166-get-started-with-custom-connectors-using-remote-mcp)。

</details>

<details>
<summary>ChatGPT</summary>

自定义 MCP 服务器适用于 ChatGPT Business、Enterprise 与 Edu，在 ChatGPT 网页上。在 Business 上，只有工作区管理员与所有者可以添加。

1. 打开 **Plugins**。
2. 选择 **+** 按钮，然后 **Add custom MCP server**。
3. 输入名称，并把上面的 MCP 地址作为服务器 URL。
4. 设置身份验证，接受风险提示，并选择 **Create as a plugin**。
5. 完成 HeyGen 授权。

添加后，见如何[在 ChatGPT 中制作与修改视频](https://hyperframes.studio/tools/chatgpt-video-editor)。
见 [OpenAI 当前说明](https://help.openai.com/en/articles/12584461)。

</details>

<details>
<summary>Grok</summary>

1. 打开 [grok.com/connectors](https://grok.com/connectors)。
2. 选择 **New Connector → Custom**。
3. 输入上面的 MCP 地址。
4. 完成 HeyGen 授权。

工作区要求见 [xAI 当前的连接器说明](https://docs.x.ai/grok/connectors)。

</details>

宿主产品会独立更改连接器界面。若菜单或按钮缺失，先确认该宿主当前套餐与工作区权限，再把它当成 HyperFrames 故障。

## 创建第一个 composition

像对剪辑师一样描述视频，并点名 HyperFrames，让聊天应用使用连接器而不是自写视频代码：

```text
Use HyperFrames to make a 15-second vertical product intro for a meditation app.
Audience: people who have trouble falling asleep.
Style: quiet, spacious, and warm.
Show the breathing timer and end with “Rest starts here.”
```

连接器通过该聊天暴露的工具提出并构建 composition。跟随返回的工具结果，而不要指望特定预览控件：宿主呈现 MCP 输出的方式不同。

找灵感见 [可在 Claude、ChatGPT 或 Grok 中制作的视频](https://hyperframes.studio/tools/mcp-server-for-video)：故事、图表、地图与动态文字。

## 用对话修改

在同一对话中继续：

```text
Reveal the product two seconds earlier.
Keep the current colors.
Make the captions smaller and slow down the final transition.
```

点名可见问题与期望结果。避免每次修改都重开完整简报。

## 取得 MP4

每次运行结束时都会自行渲染 MP4，因此没有单独的导出步骤。索要下载链接：

```text
Send me the MP4 download link.
```

托管连接器按默认设置渲染 MP4。若要选择帧率、4K，或 WebM / MOV 文件（用于透明叠加层或另一编辑器），请用[本地 skills](../quickstart.md) 制作并在电脑上渲染。

连接器在托管基础设施上渲染。请保留工具返回的任何 composition 或渲染标识符，以便后续引用同一份工作。

OAuth 把服务器连到你当前的 HeyGen 账号。套餐、限额与计费可能独立于 HyperFrames 变化，因此在开始重复或长时间渲染前，请在账号中确认。

## 当前限制

- 渲染在 HeyGen 基础设施上运行。需要本地渲染或自托管时请用本地路径。
- 确切工具列表与结果呈现取决于已部署的服务器与聊天宿主。
- 托管输出不会给你与本地路径相同的本地项目文件夹、浏览器编辑器界面或调试访问。
- 精确的源码与像素级编辑属于本地项目与浏览器编辑器。

## 故障排查

若授权循环：

1. 确认生产 MCP 地址；
2. 断开并重新连接 HyperFrames；
3. 确认宿主套餐与工作区允许该连接器；
4. 确认弹窗与 HeyGen 登录窗口未被拦截。

若创建或渲染动作卡住：

1. 保留最后一次工具结果及其返回的任何标识符；
2. 若宿主会话已过期，从新聊天重试；
3. 报告提示词、期望结果、实际结果、宿主与标识符。

故障属于 HyperFrames 时使用[分享反馈](../help.md#share-feedback)。连接器根本无法安装或调用时，使用宿主产品的支持。

> **警告：**
>
> 只连接本页所示的生产 HyperFrames 服务器。与任何外部连接器一样，请审查权限，不要发送目的地不应接收的密钥或私密材料。

## 相关主题

- [制作可本地编辑的第一个视频](../quickstart.md)
- [三种开始方式](../quickstart.md)
- [分享连接器反馈](../help.md#share-feedback)
- [让 agent 驱动 Studio](./webmcp.md)
- [HyperFrames FAQ](../faq.md)

---

**原文：** [Create through an AI chat](https://hyperframes.heygen.com/guides/mcp)  
**源文件：** `_raw/guides__mcp.md`
