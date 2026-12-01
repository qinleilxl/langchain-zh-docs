---
title: "Agent Chat UI"
titleZh: "Agent Chat UI"
source: "https://docs.langchain.com/oss/python/langgraph/ui"
status: translated
---

> **文档索引**
> 完整文档索引：[llms.txt](https://docs.langchain.com/llms.txt)。
> 开始阅读前，可用该索引查找全部页面。

# Agent Chat UI

[Agent Chat UI](https://github.com/langchain-ai/agent-chat-ui) 是一个 Next.js 应用，提供与任意 LangChain 智能体交互的对话界面。它支持实时聊天、工具调用可视化，以及时间旅行调试、状态分叉等进阶功能。使用 [`create_agent`](https://reference.langchain.com/python/langchain/agents/factory/create_agent) 创建的智能体可以直接搭配 Agent Chat UI。无论在本地运行，还是在 [LangSmith](https://docs.langchain.com/langsmith/observability.md) 等环境中部署，只需少量配置，就能为智能体提供交互界面。

Agent Chat UI 是开源的，可以按应用需求修改。

[Agent Chat UI 视频演示](https://www.youtube.com/embed/lInrwVnZ83o?si=Uw66mPtCERJm0EjU)

> [!TIP]
>
> Agent Chat UI 支持生成式界面。详情见[用 LangGraph 实现生成式用户界面](https://docs.langchain.com/langsmith/generative-ui-react.md)。

### 快速入门 {#quick-start}

最快的方法是使用托管版本：

1. **打开 [Agent Chat UI](https://agentchat.vercel.app)**。
2. **连接智能体**：输入部署 URL 或本地服务器地址。
3. **开始聊天**：界面会自动识别并展示工具调用和中断。

### 本地开发 {#local-development}

如果要自定义界面或在本地开发，可以在本机运行 Agent Chat UI：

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

Agent Chat UI 既可以连接[本地智能体](https://docs.langchain.com/oss/python/langgraph/studio.md#set-up-local-agent-server)，也可以连接[已部署的智能体](https://docs.langchain.com/oss/python/langgraph/deploy.md)。

启动 Agent Chat UI 后，配置以下信息以连接智能体：

1. **Graph ID（图 ID）**：输入图的名称。可以在 `langgraph.json` 文件的 `graphs` 字段下找到它。
2. **Deployment URL（部署 URL）**：填写 Agent Server 的地址。例如，本地开发使用 `http://localhost:2024`；已部署的智能体使用部署后的 URL。
3. **LangSmith API key（可选）**：填写 LangSmith API 密钥。使用本地 Agent Server 时不需要。

配置完成后，Agent Chat UI 会自动获取并显示这个智能体中已中断的线程。

> [!TIP]
>
> Agent Chat UI 默认支持展示工具调用和工具结果消息。如需自定义显示哪些消息，请参阅[隐藏聊天中的消息](https://github.com/langchain-ai/agent-chat-ui?tab=readme-ov-file#hiding-messages-in-the-chat)。

***

[通过 MCP 接入本文档](https://docs.langchain.com/use-these-docs.md)，让你选用的智能体实时查找答案。

[在 GitHub 上编辑此页](https://github.com/langchain-ai/docs/edit/main/src/oss/langgraph/ui.mdx)，或[提交问题](https://github.com/langchain-ai/docs/issues/new/choose).
