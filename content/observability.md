---
title: LangSmith Observability
titleZh: LangSmith 可观测性
source: https://docs.langchain.com/oss/python/langchain/observability
status: translated
---

> **文档索引**
> 在 [LangChain 文档索引](https://docs.langchain.com/llms.txt)中查看上游文档的完整目录。

# LangSmith 可观测性

用 LangChain 构建和运行智能体（agent）时，你需要了解它的行为：调用了哪些[工具](https://docs.langchain.com/oss/python/langchain/tools.md)、生成了什么提示词，以及如何作出决定。用 [`create_agent`](https://reference.langchain.com/python/langchain/agents/factory/create_agent) 构建的智能体自动支持通过 [LangSmith](https://docs.langchain.com/langsmith/observability.md) 记录执行过程。LangSmith 可采集、调试、评估和监控智能体的行为。

[追踪记录（trace）](https://docs.langchain.com/langsmith/observability-concepts.md#traces)覆盖智能体执行的每一步：从最初的用户输入到最终的回答，中间的所有工具调用、模型交互和决策点都包含在内。这些数据可以帮助你定位问题、比较智能体在不同输入下的表现，并监控生产环境中的使用情况。

本指南说明如何为 LangChain 智能体启用追踪，并使用 LangSmith 分析其执行过程。

## 前置条件 {#prerequisites}

开始之前，请准备好以下内容：

- **LangSmith 账号**：在 [smith.langchain.com](https://smith.langchain.com?utm_source=docs\&utm_medium=cta\&utm_campaign=langsmith-signup\&utm_content=oss-langchain-observability) 免费注册，或登录已有账号。
- **LangSmith API 密钥**：参照[创建 API 密钥](https://docs.langchain.com/langsmith/create-account-api-key.md)。

## 启用追踪 {#enable-tracing}

> [!NOTE]
>
> 首次发送追踪记录前，先[创建一个智能体](https://docs.langchain.com/langsmith/create-an-agent.md)。通过[智能体寻址](https://docs.langchain.com/langsmith/log-traces-to-agent.md)指定智能体标识符和环境。如果某项集成要求设置 `project_name`，请使用所选环境的 [`tracer_session_name`](https://docs.langchain.com/langsmith/create-an-agent#use-an-environment-project)。

所有 LangChain 智能体都自动支持 LangSmith 追踪。设置以下环境变量即可启用：

```bash theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
export LANGSMITH_AGENT_ID="<your-agent-id>"
export LANGSMITH_AGENT_ENVIRONMENT="local"
export LANGSMITH_TRACING=true
export LANGSMITH_API_KEY=<your-api-key>
```

## 快速开始 {#quickstart}

无需添加代码就能把追踪记录发送到 LangSmith。照常运行智能体代码即可：

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from langchain.agents import create_agent


def send_email(to: str, subject: str, body: str):
    """Send an email to a recipient."""
    # ... email sending logic
    return f"Email sent to {to}"

def search_web(query: str):
    """Search the web for information."""
    # ... web search logic
    return f"Search results for: {query}"

agent = create_agent(
    model="gpt-6.1-sol",
    tools=[send_email, search_web],
    system_prompt="You are a helpful assistant that can send emails and search the web."
)

# Run the agent - all steps will be traced automatically
response = agent.invoke({
    "messages": [{"role": "user", "content": "Search for the latest AI news and email a summary to john@example.com"}]
})
```

追踪记录会出现在配置时指定的位置。

## 选择性追踪 {#trace-selectively}

借助 LangSmith 的 `tracing_context` 上下文管理器，可以只追踪特定调用或智能体的部分执行过程：

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import langsmith as ls

# This WILL be traced
with ls.tracing_context(enabled=True):
    agent.invoke({"messages": [{"role": "user", "content": "Send a test email to alice@example.com"}]})

# This will NOT be traced (if LANGSMITH_TRACING is not set)
agent.invoke({"messages": [{"role": "user", "content": "Send another email"}]})
```

## 选择智能体与环境 {#select-an-agent-and-environment}

使用 `LANGSMITH_AGENT_ID` 和 `LANGSMITH_AGENT_ENVIRONMENT` 选择已注册的智能体及其环境。如果不同请求需要不同的追踪目标，可在代码中传入智能体地址。详见[将追踪记录发送到智能体](https://docs.langchain.com/langsmith/log-traces-to-agent.md)。

如果某项集成要求设置 `project_name`，请使用所选环境的 [`tracer_session_name`](https://docs.langchain.com/langsmith/create-an-agent#use-an-environment-project)。

## 为追踪记录添加元数据 {#add-metadata-to-traces}

可以用自定义元数据和标签为追踪记录添加注解：

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
response = agent.invoke(
    {"messages": [{"role": "user", "content": "Send a welcome email"}]},
    config={
        "tags": ["production", "email-assistant", "v1.0"],
        "metadata": {
            "user_id": "user_123",
            "session_id": "session_456",
            "environment": "production"
        }
    }
)
```

`tracing_context` 也接受标签和元数据，可以更细致地控制追踪内容：

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
with ls.tracing_context(
    enabled=True,
    tags=["production", "email-assistant", "v1.0"],
    metadata={"user_id": "user_123", "session_id": "session_456", "environment": "production"}):
    response = agent.invoke(
        {"messages": [{"role": "user", "content": "Send a welcome email"}]}
    )
```

LangSmith 会将这些自定义元数据和标签附加到相应的追踪记录上。

> [!TIP]
>
> 要进一步了解如何用追踪记录调试、评估和监控智能体，请参阅 [LangSmith 文档](https://docs.langchain.com/langsmith/observability.md)。

***

通过 MCP 将[这套文档接入](https://docs.langchain.com/use-these-docs.md)你使用的智能体，即可随时查询。

你也可以在 GitHub 上[编辑此页](https://github.com/langchain-ai/docs/edit/main/src/oss/langchain/observability.mdx)或[提交问题](https://github.com/langchain-ai/docs/issues/new/choose)。
