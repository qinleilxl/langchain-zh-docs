---
title: "LangSmith Studio"
titleZh: "LangSmith Studio"
source: "https://docs.langchain.com/oss/python/langgraph/studio"
status: translated
---

> **文档索引**
> 完整文档索引：[llms.txt](https://docs.langchain.com/llms.txt)。
> 开始阅读前，可用该索引查找全部页面。

# LangSmith Studio

在本地用 LangChain 构建智能体时，你可能想查看智能体的内部执行过程、实时与它交互，或在遇到问题时调试。**LangSmith Studio** 提供免费的可视化界面，方便在本机开发和测试 LangChain 智能体。

Studio 连接本地运行的智能体，向你展示每一步，包括发送给模型的提示词、工具调用及其结果，以及最终输出。不需要额外编写代码或进行部署，就可以用不同输入测试智能体、查看中间状态，并逐步调整它的行为。

本页介绍如何让 Studio 连接本地 LangChain 智能体。

## 开始前的准备 {#prerequisites}

开始之前，请准备：

* **LangSmith 账号**：在 [smith.langchain.com](https://smith.langchain.com?utm_source=docs\&utm_medium=cta\&utm_campaign=langsmith-signup\&utm_content=oss-langgraph-studio) 免费注册或登录。
* **LangSmith API 密钥**：按照[创建 API 密钥](https://docs.langchain.com/langsmith/create-account-api-key.md)指南获取。
* 如果不希望将数据的[追踪记录](https://docs.langchain.com/langsmith/observability-concepts.md#traces)发送到 LangSmith，请在智能体的 `.env` 文件中设置 `LANGSMITH_TRACING=false`。关闭追踪后，数据不会离开本地服务器。

## 配置本地 Agent Server {#set-up-local-agent-server}

### 1. 安装 LangGraph CLI {#1-install-the-langgraph-cli}

[LangGraph CLI](https://docs.langchain.com/langsmith/cli.md) 提供本地开发服务器，也就是 [Agent Server](https://docs.langchain.com/langsmith/agent-server.md)，用于把智能体连接到 Studio。

```shell theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
# Python >= 3.11 is required.
pip install --upgrade "langgraph-cli[inmem]"
```

### 2. 准备智能体 {#2-prepare-your-agent}

如果你已有 LangChain 智能体，可以直接使用。本例使用一个简单的电子邮件智能体：

```python title="agent.py" theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from langchain.agents import create_agent

def send_email(to: str, subject: str, body: str):
    """Send an email"""
    email = {
        "to": to,
        "subject": subject,
        "body": body
    }
    # ... email sending logic

    return f"Email sent to {to}"

agent = create_agent(
    "gpt-6.1-sol",
    tools=[send_email],
    system_prompt="You are an email assistant. Always use the send_email tool.",
)
```

### 3. 设置环境变量 {#3-environment-variables}

> [!NOTE]
>
> 在[基于智能体的工作区](https://docs.langchain.com/langsmith/agent-registry.md)中，先[创建一个智能体](https://docs.langchain.com/langsmith/create-an-agent.md)，再发送追踪记录。使用[智能体寻址](https://docs.langchain.com/langsmith/log-traces-to-agent.md)选择智能体标识和环境。如果集成要求 `project_name`，可以将所选环境的 [`tracer_session_name`](https://docs.langchain.com/langsmith/create-an-agent#use-an-environment-project) 作为兼容值。

Studio 需要 LangSmith API 密钥才能连接本地智能体。在项目根目录创建 `.env` 文件，填入从 [LangSmith](https://smith.langchain.com/settings) 获取的 API 密钥。

> [!WARNING]
>
> 确保不要将 `.env` 文件提交到 Git 等版本控制系统中。

```bash .env theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
LANGSMITH_API_KEY=lsv2...
LANGSMITH_AGENT_ID="<your-agent-id>"
LANGSMITH_AGENT_ENVIRONMENT="local"
```

### 4. 创建 LangGraph 配置文件 {#4-create-a-langgraph-config-file}

LangGraph CLI 通过配置文件定位智能体并管理依赖。在应用目录中创建 `langgraph.json` 文件：

```json title="langgraph.json" theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
{
  "dependencies": ["."],
  "graphs": {
    "agent": "./src/agent.py:agent"
  },
  "env": ".env"
}
```

[`create_agent`](https://reference.langchain.com/python/langchain/agents/factory/create_agent) 函数会自动返回已编译的 LangGraph 图，符合配置文件中 `graphs` 字段的要求。

> [!NOTE]
>
> 配置文件中 JSON 对象各字段的详细说明见 [LangGraph 配置文件参考](https://docs.langchain.com/langsmith/cli.md#configuration-file)。

此时，项目目录结构如下：

```bash theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
my-app/
├── src
│   └── agent.py
├── .env
└── langgraph.json
```

### 5. 安装依赖 {#5-install-dependencies}

在项目根目录中安装依赖：

```shell pip theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
pip install langchain langchain-openai
```

```shell uv theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
uv add langchain langchain-openai
```

### 6. 在 Studio 中查看智能体 {#6-view-your-agent-in-studio}

启动开发服务器，将智能体连接到 Studio：

```shell theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
langgraph dev
```

> [!WARNING]
>
> Safari 会阻止 Studio 连接 `localhost`。可给上面的命令加上 `--tunnel`，通过安全隧道访问 Studio。需要在 Studio 界面中点击 **Connect to a local server**，手动将隧道 URL 加入允许的来源列表。步骤详见[故障排查指南](https://docs.langchain.com/langsmith/troubleshooting-studio.md#safari-connection-issues)。

服务器启动后，既可以通过 API 地址 `http://127.0.0.1:2024` 访问智能体，也可以打开 Studio 界面 `https://smith.langchain.com/studio/?baseUrl=http://127.0.0.1:2024`：

![Studio 界面中的智能体](https://mintcdn.com/langchain-5e9cc07a/TCDks4pdsHdxWmuJ/oss/images/studio_create-agent.png?fit=max\&auto=format\&n=TCDks4pdsHdxWmuJ\&q=85\&s=ebd259e9fa24af7d011dfcc568f74be2)

Studio 连接本地智能体后，你可以快速调整智能体行为。用测试输入运行一次，在 [LangSmith](https://docs.langchain.com/langsmith/observability-studio.md) 中查看完整的执行追踪，包括提示词、工具参数、返回值、词元用量和延迟指标。出错时，Studio 会记录异常及当时的相关状态，帮助你了解发生了什么。

开发服务器支持热重载。在代码中修改提示词或工具签名，Studio 会立即反映这些更改。你可以从任意步骤重新运行对话线程来验证改动，不必从头开始。无论是只有一个工具的简单智能体，还是复杂的多节点图，都可以用这套流程。

关于 Studio 的更多用法，参阅 [LangSmith 文档](https://docs.langchain.com/langsmith/observability.md)中的以下指南：

* [运行智能体](https://docs.langchain.com/langsmith/use-studio.md#run-application)
* [管理助手](https://docs.langchain.com/langsmith/use-studio.md#manage-assistants)
* [管理线程](https://docs.langchain.com/langsmith/use-studio.md#manage-threads)
* [迭代提示词](https://docs.langchain.com/langsmith/observability-studio.md)
* [调试 LangSmith 追踪记录](https://docs.langchain.com/langsmith/observability-studio.md#debug-langsmith-traces)
* [将节点加入数据集](https://docs.langchain.com/langsmith/observability-studio.md#add-node-to-dataset)

## 视频指南 {#video-guide}

[观看 Studio 演示](https://www.youtube.com/embed/Mi1gSlHwZLM?si=zA47TNuTC5aH0ahd)

***

[通过 MCP 接入本文档](https://docs.langchain.com/use-these-docs.md)，让你选用的智能体实时查找答案。

[在 GitHub 上编辑此页](https://github.com/langchain-ai/docs/edit/main/src/oss/langgraph/studio.mdx)，或[提交问题](https://github.com/langchain-ai/docs/issues/new/choose).
