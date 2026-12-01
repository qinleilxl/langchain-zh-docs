---
title: Agent Chat UI
titleZh: 智能体聊天界面
source: https://docs.langchain.com/oss/python/langchain/ui
status: translated
---

> **文档索引**
> 在 [LangChain 文档索引](https://docs.langchain.com/llms.txt)中查看上游文档的完整目录。

# 智能体聊天界面

[Agent Chat UI](https://github.com/langchain-ai/agent-chat-ui) 是一个 Next.js 应用，为任何 LangChain 智能体提供对话界面。它支持实时聊天、可视化工具调用，还提供时间回溯调试（time-travel debugging）和状态分支（state forking）等功能。Agent Chat UI 可直接连接通过 [`create_agent`](https://reference.langchain.com/python/langchain/agents/factory/create_agent) 创建的智能体。无论智能体运行在本地，还是已经部署在 [LangSmith](https://docs.langchain.com/langsmith/observability.md) 等环境中，只需少量配置就能开始交互。

Agent Chat UI 是开源的，可以按应用需求定制。

[Agent Chat UI 演示](https://www.youtube.com/embed/lInrwVnZ83o?si=Uw66mPtCERJm0EjU)

> [!TIP]
>
> Agent Chat UI 支持生成式界面（generative UI）。详见[用 LangGraph 实现生成式用户界面](https://docs.langchain.com/langsmith/generative-ui-react.md)。

### 快速开始 {#quick-start}

最快的上手方式是使用托管版本：

1. **打开 [Agent Chat UI](https://agentchat.vercel.app)。**
2. **连接智能体。** 输入已部署的应用地址，或本地服务器地址。
3. **开始聊天。** 界面会自动识别并显示工具调用和中断（interrupt）。

### 本地开发 {#local-development}

如果需要定制或在本地开发，可以在电脑上运行 Agent Chat UI：

```bash Use npx theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
# Create a new Agent Chat UI project
npx create-agent-chat-app --project-name my-chat-ui
cd my-chat-ui

# Install dependencies and start
pnpm install
pnpm dev
```

```bash Clone repository theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
# Clone the repository
git clone https://github.com/langchain-ai/agent-chat-ui.git
cd agent-chat-ui

# Install dependencies and start
pnpm install
pnpm dev
```

### 连接智能体 {#connect-to-your-agent}

Agent Chat UI 既可以连接[本地智能体](https://docs.langchain.com/oss/python/langchain/studio.md)，也可以连接[已部署的智能体](https://docs.langchain.com/oss/python/langchain/deploy.md)。

启动 Agent Chat UI 后，填写以下信息以连接你的智能体：

1. **Graph ID（图 ID）**：输入图的名称，可在 `langgraph.json` 的 `graphs` 字段中找到。
2. **Deployment URL（部署地址）**：输入智能体服务器（Agent Server）的端点。本地开发通常用 `http://localhost:2024`，也可以填已部署服务器的地址。
3. **LangSmith API key（LangSmith API 密钥，可选）**：输入 LangSmith API 密钥。如果连接的是本地智能体服务器，可以不填。

配置完成后，Agent Chat UI 会自动读取并显示智能体中已中断的会话线程（thread）。

> [!TIP]
>
> Agent Chat UI 可以直接展示工具调用和工具结果消息。要自定义界面显示哪些消息，请参阅[在聊天中隐藏消息](https://github.com/langchain-ai/agent-chat-ui?tab=readme-ov-file#hiding-messages-in-the-chat)。

***

通过 MCP 将[这套文档接入](https://docs.langchain.com/use-these-docs.md)你使用的智能体，即可随时查询。

你也可以在 GitHub 上[编辑此页](https://github.com/langchain-ai/docs/edit/main/src/oss/langchain/ui.mdx)或[提交问题](https://github.com/langchain-ai/docs/issues/new/choose)。
