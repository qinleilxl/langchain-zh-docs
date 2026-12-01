---
title: "Yeager.ai integrations"
titleZh: "Yeager.ai 集成"
source: "https://docs.langchain.com/oss/python/integrations/providers/yeagerai"
status: "translated"
descriptionZh: "使用 LangChain Python 接入 Yeager.ai。"
---

# Yeager.ai 集成

本页介绍如何用 [Yeager.ai](https://yeager.ai) 生成 LangChain 工具和智能体。

## Yeager.ai 是什么？ {#what-is-yeagerai}
Yeager.ai 是一个旨在简化 AI 智能体和工具创建过程的生态系统。

它包含 yAgents，一个无需编写代码的 LangChain 智能体构建工具，让用户轻松构建、测试和部署 AI 解决方案。借助 LangChain 框架，yAgents 可与多种语言模型和资源集成，适合开发者、研究人员和 AI 爱好者在不同场景中使用。

## yAgents {#yagents}
yAgents 是一款低代码生成式智能体，可帮助你轻松构建 LangChain 工具、制作原型和部署。

### 如何使用？ {#how-to-use}
```bash pip
pip install yeagerai-agent
yeagerai-agent
```

```bash uv
uv add yeagerai-agent
yeagerai-agent
```
访问 [本地界面](http://127.0.0.1:7860)。

以上命令会安装所需依赖，并在你的系统上配置 yAgents。首次运行后，yAgents 会创建 .env 文件，可以在其中填入 OpenAI API 密钥，也可直接在 Gradio 界面的 “Settings”（设置）选项卡中填写。

`OPENAI_API_KEY=<your_openai_api_key_here>`

推荐使用 GPT-4。如果能将问题拆分得足够细，也可以使用 GPT-3。

### 使用 yAgents 创建并运行工具 {#creating-and-executing-tools-with-yagents}
yAgents 可简化 AI 工具的创建和运行。流程如下：
1. 创建工具：向 yAgents 提供自然语言提示，清晰描述工具的用途和功能。例如：
   `create a tool that returns the n-th prime number`（创建一个返回第 n 个质数的工具）

2. 将工具加载到工具包：向 yAgents 发送指令，请它加载工具。例如：
   `load the tool that you just created it into your toolkit`（把刚创建的工具加载到你的工具包）

3. 运行工具：向 yAgents 发送指令，提供工具名称和必需的参数，即可运行工具或智能体。例如：
   `generate the 50th prime number`（求第 50 个质数）

你可以[观看演示视频](https://www.youtube.com/watch?v=KA5hCM3RaWE)，了解实际操作。

熟悉 yAgents 后，你可以创建更复杂的工具和智能体，将工作自动化，提高效率。

有关详情，请参阅 [yAgents 的 GitHub 仓库](https://github.com/yeagerai/yeagerai-agent)或[文档](https://yeagerai.gitbook.io/docs/general/welcome-to-yeager.ai)。
