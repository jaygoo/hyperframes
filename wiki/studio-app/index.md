# 安装 Studio 应用

> 下载适用于 Mac、Windows 或 Linux 的 HyperFrames Studio 应用，首次打开，并用 HeyGen 账户登录。

适用于 Mac、Windows 与 Linux 的 HyperFrames Studio 应用，是用 HyperFrames 制作视频最容易的方式。你描述视频，电脑上的 agent 构建它，你通过输入、指向画面、绘制或评论来修改。
你不需要写代码。绿色小向导 Framey 会一路指向下一步。

- **免费。** 用免费 HeyGen 账户登录。[HyperFrames Studio 套餐与定价](https://hyperframes.studio/pricing) 列出 Free 包含什么以及 Pro 增加什么。
- **Mac：** Apple Silicon 或 Intel。**Linux：** 64 位 Intel 与 AMD，提供 .deb 或 AppImage。
- **Windows：** 64 位 Intel 与 AMD，提供安装程序（.exe）。Arm 上的 Windows 通过内置仿真运行同一下载。

![The HyperFrames Studio app's Home screen: the Make something box and the Remix from inspiration feed](https://mintcdn.com/hyperframes/NPYo6ccLFQ7ztD9h/public/images/studio-app/home.jpg?fit=max&auto=format&n=NPYo6ccLFQ7ztD9h&q=85&s=6c94e122fea75f4e504f69110efb4912)

Home：**Make something** 框及其 Make、Reference 与 Script 标签，旁边是 Remix from inspiration。

## 下载与安装

在下方选择你的系统。每个构建，包括更小的仅 Apple Silicon 与仅 Intel 的 Mac 文件，也在 [HyperFrames Studio 应用下载页](https://hyperframes.studio/studio)。

> [tab] Mac
>
> **1. 下载**
>
> [下载 Mac 版应用](https://hyperframes.studio/studio/download?os=mac&src=docs-install)。一个文件适用于 Apple Silicon 与 Intel Mac。
>
> **2. 安装**
>
> 打开下载的磁盘映像并双击 **Install HyperFrames**。安装程序把应用复制到 Applications，并显示 **Checking it is really from HeyGen**，可能需要一两分钟。当显示 **HyperFrames is in Applications** 时，选择 **Open HyperFrames**。
>
> 若 Mac 的 Applications 文件夹对你的账户锁定，安装程序会把应用放到主文件夹内的 Applications 中。若显示 **The download looks damaged**，选择 **Download again**。若显示检查 **took too long**，则未安装任何东西：选择 **Try again**。

> [tab] Windows
>
> **1. 下载**
>
> [下载 Windows 版应用](https://hyperframes.studio/studio/download?os=windows&src=docs-install)。你会得到 `Install-HyperFrames.exe`。
>
> **2. 安装并打开**
>
> 双击 `Install-HyperFrames.exe`。它为你的 Windows 用户安装应用，加入开始菜单并打开。此后应用会自行更新。

> [tab] Linux
>
> **1. 下载**
>
> [下载 Linux 版应用](https://hyperframes.studio/studio/download?os=deb&src=docs-install)。
> 你会得到适用于 Debian、Ubuntu 及其衍生系统上 64 位 Intel 与 AMD 电脑的 `HyperFrames-amd64.deb`。
>
> **2. 安装并打开**
>
> 在终端中，进入下载所在文件夹：
>
> ```bash
> sudo apt install ./HyperFrames-amd64*.deb
> ```
>
> 然后从应用菜单打开 **HyperFrames**。
>
> 更喜欢一个便携文件，或不在 Debian 系系统上？改为 [下载 AppImage](https://hyperframes.studio/studio/download?os=linux&src=docs-install)，然后在下载文件夹中：
>
> ```bash
> chmod +x HyperFrames-x86_64*.AppImage
> ./HyperFrames-x86_64*.AppImage
> ```
>
> AppImage 就是整个应用。放在任意位置，下次用同样方式打开。

## 首次启动

1. 简短调查询问你想做什么、用哪个 agent。每项回答都可选，**Skip all** 也算作回答。你的选择决定 **Build your video** 打开到哪里。你点名的 agent 若已设置，会启动第一次聊天。
2. Home 打开并显示 **Create your first video** 卡片。见 [制作第一条视频](./first-video.md)。

通知也会说明应用记录哪些使用数据。选择 **Got it** 关闭。

## 用 HeyGen 登录

首次启动时，调查后你第一次点击某物时，应用会要求登录。

1. 选择 **Continue with HeyGen**。浏览器打开 hyperframes.dev。
2. 在 10 分钟内在那里登录。浏览器会把你送回应用，显示 **You're in!**，并继续你点击的内容。

若登录超时，再次选择 **Continue with HeyGen**。若选 **Not now**，下次点击时应用会再问。
你可随时在 **Settings** > **Account** 登录或退出。

## 更新

<video aria-label="Settings, Updates: Check for updates" poster="/public/images/studio-app/spots/settings-updates-v2.jpg" playsInline preload="none" />

应用自行更新。新版本就绪时，右下角出现圆形按钮；点击后，一旦没有任务在运行，应用会重启并重新打开你当时打开的项目。要手动检查，用 **Settings** > **Updates** > **Check for updates**。若更新卡住，再点按钮并选 **Try again**，或 **Download it instead**。

## 工作保存在哪里

- **Projects**：主文件夹中隐藏的 `.hyperframes-studio` 文件夹，或你导入它们的文件夹。每一个都是普通 HyperFrames 项目，因此也可在 [浏览器编辑器](../studio/index.md) 与 [命令行](../developers/cli.md) 中打开。
- **导出的视频**：Downloads 文件夹。
- **设置与登录**：Mac 上为 `~/Library/Application Support/HyperFrames`，Windows 上为 `%APPDATA%\HyperFrames`，Linux 上为 `~/.config/HyperFrames`。

## 相关主题

- [连接你的 agent](./connect-your-agent.md)
- [制作第一条视频](./first-video.md)
- [故障排除](../help.md#in-the-studio-app)
- [@hyperframes/studio：浏览器编辑器的 React 组件](../packages/studio.md)
- [制作第一条视频](../quickstart.md)
- [HyperFrames FAQ](../faq.md)

---

**原文：** [Install the Studio app](https://hyperframes.heygen.com/studio-app/index)  
**源文件：** `_raw/studio-app__index.md`
