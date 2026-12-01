---
title: LangSmith Studio
titleZh: LangSmith Studio
source: https://docs.langchain.com/oss/python/langchain/studio
status: translated
---

> **文档索引**
> 在 [LangChain 文档索引](https://docs.langchain.com/llms.txt)中查看上游文档的完整目录。

# LangSmith Studio

在本地用 LangChain 构建智能体（agent）时，直观地查看它的内部执行过程、实时与它交互，并在问题出现时调试，都很有用。**LangSmith Studio** 提供免费可视化界面，可以从本机开发和测试 LangChain 智能体。

Studio 连接本地运行的智能体，展示它走过的每一步：发给模型的提示词、工具调用及其结果，以及最终输出。不需要添加代码或进行部署，就可以测试不同的输入、查看中间状态，并反复调整智能体的行为。

本页介绍如何把 Studio 与本地 LangChain 智能体连接起来。

## 前置条件 {#prerequisites}

开始之前，请准备以下内容：

- **LangSmith 账号**：在 [smith.langchain.com](https://smith.langchain.com?utm_source=docs\&utm_medium=cta\&utm_campaign=langsmith-signup\&utm_content=snippets-oss-studio-py) 免费注册或登录。
- **LangSmith API 密钥**：参照[创建 API 密钥](https://docs.langchain.com/langsmith/create-account-api-key.md)。
- 如果不希望将[追踪记录（trace）](https://docs.langchain.com/langsmith/observability-concepts.md#traces)发送到 LangSmith，请在智能体的 `.env` 文件中设置 `LANGSMITH_TRACING=false`。禁用追踪后，数据不会离开本地服务器。

## 设置本地智能体服务器 {#set-up-local-agent-server}

### 1. 安装 LangGraph CLI {#1-install-the-langgraph-cli}

[LangGraph CLI](https://docs.langchain.com/langsmith/cli.md) 提供本地开发服务器，即[智能体服务器（Agent Server）](https://docs.langchain.com/langsmith/agent-server.md)，用于将智能体连接到 Studio。

```bash pip theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
# Python >= 3.11 is required.
pip install -U "langgraph-cli[inmem]"
```

```bash uv theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
# Python >= 3.11 is required.
uv add "langgraph-cli[inmem]"
```

### 2. 准备智能体 {#2-prepare-your-agent}

如果已经有一个 LangChain 智能体，可以直接使用。这里以一个简单的邮件智能体为例：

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

### 3. 配置环境变量 {#3-environment-variables}

> [!NOTE]
>
> 在[以智能体为单位的工作区（agent-based workspace）](https://docs.langchain.com/langsmith/agent-registry.md)中，发送追踪记录前，先[创建一个智能体](https://docs.langchain.com/langsmith/create-an-agent.md)。通过[智能体寻址（agent addressing）](https://docs.langchain.com/langsmith/log-traces-to-agent.md)指定智能体标识符和环境。如果某项集成要求设置 `project_name`，请使用所选环境的 [`tracer_session_name`](https://docs.langchain.com/langsmith/create-an-agent#use-an-environment-project) 作为兼容值。

Studio 需要 LangSmith API 密钥才能连接本地智能体。在项目根目录创建 `.env` 文件，并填入从 [LangSmith](https://smith.langchain.com/settings) 获取的密钥。

> [!WARNING]
>
> 请勿将 `.env` 文件提交到 Git 等版本控制系统。

```bash .env theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
LANGSMITH_API_KEY=lsv2...
LANGSMITH_AGENT_ID="<your-agent-id>"
LANGSMITH_AGENT_ENVIRONMENT="local"
```

### 4. 创建 LangGraph 配置文件 {#4-create-a-langgraph-config-file}

LangGraph CLI 使用配置文件定位智能体并管理依赖。在应用目录中创建 `langgraph.json` 文件：

```json title="langgraph.json" theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
{
  "dependencies": ["."],
  "graphs": {
    "agent": "./src/agent.py:agent"
  },
  "env": ".env"
}
```

[`create_agent`](https://reference.langchain.com/python/langchain/agents/factory/create_agent) 会自动返回已编译的 LangGraph 图（graph），正好符合配置中 `graphs` 字段的要求。

> [!NOTE]
>
> 配置文件 JSON 对象中各字段的详细说明，请参阅 [LangGraph 配置文件参考](https://docs.langchain.com/langsmith/cli.md#configuration-file)。

此时项目目录结构如下：

```bash theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
my-app/
├── src
│   └── agent.py
├── .env
└── langgraph.json
```

### 5. 安装依赖 {#5-install-dependencies}

从项目根目录安装依赖：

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
> Safari 会阻止 Studio 连接 `localhost`。遇到这种情况，在上述命令中加上 `--tunnel`，通过安全隧道访问 Studio。

服务器运行后，既可以通过 `http://127.0.0.1:2024` 访问 API，也可以通过 `https://smith.langchain.com/studio/?baseUrl=http://127.0.0.1:2024` 使用 Studio 界面：

![Studio 界面中的智能体视图](https://mintcdn.com/langchain-5e9cc07a/TCDks4pdsHdxWmuJ/oss/images/studio_create-agent.png?fit=max\&auto=format\&n=TCDks4pdsHdxWmuJ\&q=85\&s=ebd259e9fa24af7d011dfcc568f74be2)

Studio 与本地智能体连通后，你就能快速调整智能体的行为。可以输入测试数据，检查完整的执行追踪记录，包括提示词、工具参数、返回值、词元用量和延迟指标。出错时，Studio 会记录异常及其上下文状态，以便排查原因。

开发服务器支持热重载（hot reload）。在代码中修改提示词或工具签名后，Studio 会立即反映这些变化。也可以从对话线程（thread）的任意一步重新运行，测试改动，无需从头开始。这套流程既适用于简单的单工具智能体，也适用于复杂的多节点图。

要了解更多 Studio 的使用方法，请参阅 [LangSmith 文档](https://docs.langchain.com/langsmith/observability.md)中的以下指南：

- [运行智能体](https://docs.langchain.com/langsmith/use-studio.md#run-application)
- [管理助手](https://docs.langchain.com/langsmith/use-studio.md#manage-assistants)
- [管理线程](https://docs.langchain.com/langsmith/use-studio.md#manage-threads)
- [迭代提示词](https://docs.langchain.com/langsmith/observability-studio.md)
- [调试 LangSmith 追踪记录](https://docs.langchain.com/langsmith/observability-studio.md#debug-langsmith-traces)
- [将节点添加到数据集](https://docs.langchain.com/langsmith/observability-studio.md#add-node-to-dataset)

## 视频指南 {#video-guide}

[Studio 演示](https://www.youtube.com/embed/Mi1gSlHwZLM?si=zA47TNuTC5aH0ahd)

> [!TIP]
>
> 要了解已部署的智能体，请参阅[部署](https://docs.langchain.com/oss/python/langchain/deploy.md)。

***

通过 MCP 将[这套文档接入](https://docs.langchain.com/use-these-docs.md)你使用的智能体，即可随时查询。

你也可以在 GitHub 上[编辑此页](https://github.com/langchain-ai/docs/edit/main/src/oss/langchain/studio.mdx)或[提交问题](https://github.com/langchain-ai/docs/issues/new/choose)。
