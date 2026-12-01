---
title: "LangSmith Studio"
titleZh: "LangSmith Studio"
source: https://docs.langchain.com/oss/javascript/langchain/studio
status: translated
---

> **文档索引**
> 完整文档索引：[llms.txt](https://docs.langchain.com/llms.txt)。
> 开始阅读前，可用该索引查找所有可用页面。

# LangSmith Studio

在本地用 LangChain 开发智能体时，能直观看到智能体内部的运行过程、实时与它交互，并在问题出现时排查，会很有帮助。**LangSmith Studio** 是免费的可视化界面，可用于在本地开发和测试 LangChain 智能体。

Studio 连接到本地运行的智能体，并展示它执行的每一步：发送给模型的提示词、工具调用及其结果，以及最终输出。你可以测试不同的输入、检查中间状态、迭代智能体的行为，无需编写额外代码或部署应用。

本页介绍如何将 Studio 与本地的 LangChain 智能体连接起来。

## 前置条件 {#prerequisites}

开始前，请准备好以下内容：

* **LangSmith 账号**：在 [smith.langchain.com](https://smith.langchain.com?utm_source=docs\&utm_medium=cta\&utm_campaign=langsmith-signup\&utm_content=snippets-oss-studio-js) 免费注册或登录。
* **LangSmith API 密钥**：参见[创建 API 密钥](https://docs.langchain.com/langsmith/create-account-api-key.md)。
* 如果不希望将[追踪](https://docs.langchain.com/langsmith/observability-concepts.md#traces)数据发送给 LangSmith，请在智能体的 `.env` 文件中设置 `LANGSMITH_TRACING=false`。禁用追踪后，数据不会离开本地服务器。

## 设置本地智能体服务器 {#set-up-local-agent-server}

### 1. 安装 LangGraph CLI {#1-install-the-langgraph-cli}

[LangGraph CLI](https://docs.langchain.com/langsmith/cli.md) 提供本地开发服务器（也称为[智能体服务器（Agent Server）](https://docs.langchain.com/langsmith/agent-server.md)），用于将智能体连接到 Studio。

```shell theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
npx @langchain/langgraph-cli
```

### 2. 准备智能体 {#2-prepare-your-agent}

如果你已有 LangChain 智能体，可以直接使用。本示例使用一个简单的邮件智能体：

```typescript title="agent.ts" theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import { createAgent } from "langchain";

function sendEmail(to: string, subject: string, body: string): string {
  const email = {
    to,
    subject,
    body,
  };
  // ... email sending logic

  return `Email sent to ${to}`;
}

const agent = createAgent({
  model: "gpt-6.1-sol",
  tools: [sendEmail],
  systemPrompt: "You are an email assistant. Always use the send_email tool.",
});
```

### 3. 配置环境变量 {#3-environment-variables}

> [!NOTE]
>
> 在[基于智能体的工作区](https://docs.langchain.com/langsmith/agent-registry.md)中，首次发送追踪记录前请先[创建智能体](https://docs.langchain.com/langsmith/create-an-agent.md)。通过[智能体寻址](https://docs.langchain.com/langsmith/log-traces-to-agent.md)选定智能体标识符和环境。如果集成要求提供 `project_name`，请使用所选环境的 [`tracer_session_name`](https://docs.langchain.com/langsmith/create-an-agent#use-an-environment-project) 作为兼容值。

Studio 需要 LangSmith API 密钥才能连接本地智能体。在项目根目录创建 `.env` 文件，并填入你从 [LangSmith](https://smith.langchain.com/settings) 获取的 API 密钥。

> [!WARNING]
>
> 不要将 `.env` 文件提交到 Git 等版本控制系统。

```bash .env theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
LANGSMITH_API_KEY=lsv2...
LANGSMITH_AGENT_ID="<your-agent-id>"
LANGSMITH_AGENT_ENVIRONMENT="local"
```

### 4. 创建 LangGraph 配置文件 {#4-create-a-langgraph-config-file}

LangGraph CLI 通过配置文件定位你的智能体并管理依赖项。在应用目录中创建 `langgraph.json` 文件：

```json title="langgraph.json" theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
{
  "dependencies": ["."],
  "graphs": {
    "agent": "./src/agent.ts:agent"
  },
  "env": ".env"
}
```

[`createAgent`](https://reference.langchain.com/javascript/langchain/index/createAgent) 函数会自动返回编译后的 LangGraph 图，这也正是配置文件中 `graphs` 字段所需要的。

> [!NOTE]
>
> 关于配置文件中各 JSON 字段的详细说明，请参阅 [LangGraph 配置文件参考](https://docs.langchain.com/langsmith/cli.md#configuration-file)。

此时，项目目录结构应如下所示：

```bash theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
my-app/
├── src
│   └── agent.ts
├── .env
└── langgraph.json
```

### 5. 安装依赖 {#5-install-dependencies}

```shell theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
yarn install
```

### 6. 在 Studio 中查看智能体 {#6-view-your-agent-in-studio}

启动开发服务器，将智能体连接到 Studio：

```shell theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
npx @langchain/langgraph-cli dev
```

> [!WARNING]
>
> Safari 会阻止 Studio 连接 `localhost`。可以在上面的命令中加上 `--tunnel`，通过安全隧道访问 Studio。

服务器启动后，可通过 `http://127.0.0.1:2024` 调用智能体的 API，也可通过 `https://smith.langchain.com/studio/?baseUrl=http://127.0.0.1:2024` 在 Studio 界面访问：

![Studio 界面中的智能体视图](https://mintcdn.com/langchain-5e9cc07a/TCDks4pdsHdxWmuJ/oss/images/studio_create-agent.png?fit=max\&auto=format\&n=TCDks4pdsHdxWmuJ\&q=85\&s=ebd259e9fa24af7d011dfcc568f74be2)

将 Studio 连接到本地智能体后，就可以快速迭代智能体行为。用一组输入试跑，再检查完整执行轨迹，其中包括提示词、工具参数、返回值，以及 token 用量和延迟指标。如果出错，Studio 会记录异常和发生时的状态，方便定位问题。

开发服务器支持热重载。改动代码中的提示词或工具签名后，Studio 会立即更新。你可以从会话线程中的任意步骤重新运行，直接测试改动，无需从头开始。这套工作流程既适用于只有一个工具的简单智能体，也适用于有多个节点的复杂图。

有关使用 Studio 的更多信息，请参阅 [LangSmith 文档](https://docs.langchain.com/langsmith/observability.md)中的以下指南：

* [运行智能体](https://docs.langchain.com/langsmith/use-studio.md#run-application)
* [管理助手](https://docs.langchain.com/langsmith/use-studio.md#manage-assistants)
* [管理线程](https://docs.langchain.com/langsmith/use-studio.md#manage-threads)
* [迭代提示词](https://docs.langchain.com/langsmith/observability-studio.md)
* [调试 LangSmith 追踪记录](https://docs.langchain.com/langsmith/observability-studio.md#debug-langsmith-traces)
* [将节点添加到数据集](https://docs.langchain.com/langsmith/observability-studio.md#add-node-to-dataset)

## 视频指南 {#video-guide}

[观看 Studio 视频指南](https://www.youtube.com/embed/Mi1gSlHwZLM?si=zA47TNuTC5aH0ahd)

> [!TIP]
>
> 有关如何部署智能体，请参阅[部署](https://docs.langchain.com/oss/javascript/langchain/deploy.md)。

***

通过 MCP 将[这套文档接入](https://docs.langchain.com/use-these-docs.md)你使用的智能体，即可随时查询。

你也可以在 GitHub 上[编辑此页](https://github.com/langchain-ai/docs/edit/main/src/oss/langchain/studio.mdx)或[提交问题](https://github.com/langchain-ai/docs/issues/new/choose)。
