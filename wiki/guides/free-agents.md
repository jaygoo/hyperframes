# 用免费 agent 制作视频

> HyperFrames 本身免费；唯一成本是 agent。可在 Studio 应用中使用 OpenCode 的免费模型，或在自己的电脑上运行模型，并查看开源模型的得分。

HyperFrames 不收费。你付费的是写视频的 AI agent，而它也可以是免费的。

## 同一提示词：付费模型与开源模型

在 HeyGen 的 [Code2Video 基准测试](https://www.heygen.com/research/introducing-code2video-benchmark) 中，模型根据 168 份简报用 HyperFrames skills 写视频并相互排名。开源权重模型（Qwen 3.8 Max、DeepSeek V4.1 Flash、Kimi K3、GLM 5.3）都落在距第一名 50 Elo 分以内。同一提示词分别交给付费模型与开源模型：

**Claude Fable 5**

<video aria-label="Product intro by Claude Fable 5" src="https://static.heygen.ai/hyperframes-oss/docs/images/guides/free-agents/claude-fable-5.mp4" poster="https://static.heygen.ai/hyperframes-oss/docs/images/guides/free-agents/claude-fable-5.jpg" playsInline preload="metadata" />

**DeepSeek V4 Flash**

<video aria-label="Product intro by DeepSeek V4 Flash" src="https://static.heygen.ai/hyperframes-oss/docs/images/guides/free-agents/deepseek-v4-flash.mp4" poster="https://static.heygen.ai/hyperframes-oss/docs/images/guides/free-agents/deepseek-v4-flash.jpg" playsInline preload="metadata" />

顶尖模型在难点上仍然更好：时序、构图、收尾。对初稿、社媒帖子或学习工具而言，开源模型往往够用。

## 在 Studio 应用中：OpenCode

[连接 agent](../studio-app/connect-your-agent.md) 并选择 **OpenCode**。应用会安装它，并运行无需登录的免费模型。它需要 **Full access**，应用会在首次使用时提示开启。

## 在自己的电脑上

OpenCode 也可以使用本机运行的模型，因此数据不会离开你的机器，也不会产生账单。在 [Ollama](https://ollama.com) 运行时，OpenCode 会自行发现其模型；请选择支持工具的模型。见 [OpenCode 的模型文档](https://opencode.ai/v2/docs/models)。

本地模型比托管模型更慢、更弱，因此请从短视频开始。

## 还有哪些是免费的

渲染、预览、Kokoro 音色、设备端抠像以及捆绑音效都在你的电脑上免费运行；你自己的 agent 做转写时也不收费。Studio 应用配合免费 HeyGen 账号即可免费使用；[HyperFrames Studio 套餐与定价](https://hyperframes.studio/pricing) 说明 Pro 增加了什么。HeyGen 的音色、数字人与生成片段消耗 HeyGen 积分；视频里其余部分都是代码。见 [免费或 HeyGen 品质](./voice-and-audio.md#free-or-heygen-quality)。

## 相关主题

- [连接你的 agent](../studio-app/connect-your-agent.md)
- [在 Claude Code 中使用 HyperFrames](./with-claude-code.md)
- [Kaggle 上的 Code2Video 基准测试](https://www.kaggle.com/benchmarks/heygen/code2video)
- [HyperFrames FAQ](../faq.md)
- [制作你的第一个视频](../quickstart.md)
- [用 AI 制作产品发布视频](./product-launch-video.md)

---

**原文：** [Make videos with a free agent](https://hyperframes.heygen.com/guides/free-agents)  
**源文件：** `_raw/guides__free-agents.md`
