---
title: "LangChain overview"
titleZh: "LangChain 概览"
source: https://docs.langchain.com/oss/python/langchain/overview
status: translated
---

> **文档索引**
> 完整文档索引：[llms.txt](https://docs.langchain.com/llms.txt)。
> 开始阅读前，可用该索引查找所有可用页面。

# LangChain 概览

> LangChain 提供 `create_agent`，一个精简而高度可配置的智能体运行框架（agent harness）。你可以把模型、工具、提示词和中间件组合成符合实际需求的智能体。

**智能体（Agent）= 模型（Model）+ 运行框架（Harness）。** LangChain 提供精简而高度可配置的 `create_agent`。运行框架涵盖模型循环外围的一切，包括提示词、工具，以及任何能调整行为的中间件。你可以从这些基本组件入手，按用例组合所需能力。支持 [OpenAI、Anthropic、Google 等供应商](https://docs.langchain.com/oss/python/integrations/providers/overview.md)。

> [!TIP]
>
> **如何选择 LangChain、LangGraph 和 Deep Agents**
>
> 如果想运行生产环境中的智能体，又不想管理基础设施，可以从 [Managed Deep Agents](https://docs.langchain.com/langsmith/python/managed-deep-agents-overview.md) 入手。它自带上下文压缩、虚拟文件系统和子智能体等能力。如果希望使用相同的 Deep Agents 运行框架，同时保持最大灵活性，可以用 [Deep Agents SDK](https://docs.langchain.com/oss/python/deepagents/overview.md#self-host-with-the-sdk) 自行托管智能体，或运行自定义 [Agent Server](https://docs.langchain.com/langsmith/agent-server.md)。Deep Agents 基于 [LangChain 智能体](https://docs.langchain.com/oss/python/langchain/agents.md)构建；你也可以直接使用 LangChain 智能体。
>
> 如果需要高度可配置的运行框架，便于根据用例和数据调整，请使用 [LangChain](https://docs.langchain.com/oss/python/langchain/agents.md) 的 `create_agent`。
>
> 如果有更复杂的需求，需要混合确定性工作流和由智能体决策的工作流，请使用底层编排框架 [LangGraph](https://docs.langchain.com/oss/python/langgraph/overview.md)。
>
> 使用 [LangSmith](https://docs.langchain.com/langsmith/observability.md) 追踪、调试和评估使用上述任一框架构建的智能体。请参阅[追踪快速入门](https://docs.langchain.com/langsmith/trace-with-langchain.md)完成设置。也建议设置 [LangSmith Engine](https://docs.langchain.com/langsmith/engine.md)，让它监控追踪记录、发现问题并提出修复建议。

## 创建智能体 {#create-an-agent}

下例演示如何使用自定义工具创建简单的 LangChain 智能体：

```python OpenAI theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
# pip install -qU langchain "langchain[openai]"
from langchain.agents import create_agent

def get_weather(city: str) -> str:
    """Get weather for a given city."""
    return f"It's always sunny in {city}!"

agent = create_agent(
    model="openai:gpt-6.1-sol",
    tools=[get_weather],
    system_prompt="You are a helpful assistant",
)

result = agent.invoke(
    {"messages": [{"role": "user", "content": "What's the weather in San Francisco?"}]}
)
print(result["messages"][-1].content_blocks)
```

```python Google Gemini theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
# pip install -qU langchain "langchain[google-genai]"
from langchain.agents import create_agent

def get_weather(city: str) -> str:
    """Get weather for a given city."""
    return f"It's always sunny in {city}!"

agent = create_agent(
    model="google_genai:gemini-2.5-flash-lite",
    tools=[get_weather],
    system_prompt="You are a helpful assistant",
)

result = agent.invoke(
    {"messages": [{"role": "user", "content": "What's the weather in San Francisco?"}]}
)
print(result["messages"][-1].content_blocks)
```

```python Claude (Anthropic) theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
# pip install -qU langchain "langchain[anthropic]"
from langchain.agents import create_agent

def get_weather(city: str) -> str:
    """Get weather for a given city."""
    return f"It's always sunny in {city}!"

agent = create_agent(
    model="claude-sonnet-4-6",
    tools=[get_weather],
    system_prompt="You are a helpful assistant",
)

result = agent.invoke(
    {"messages": [{"role": "user", "content": "What's the weather in San Francisco?"}]}
)
print(result["messages"][-1].content_blocks)
```

```python OpenRouter theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
# pip install -qU langchain langchain-openrouter
from langchain.agents import create_agent

def get_weather(city: str) -> str:
    """Get weather for a given city."""
    return f"It's always sunny in {city}!"

agent = create_agent(
    model="openrouter:anthropic/claude-sonnet-4-6",
    tools=[get_weather],
    system_prompt="You are a helpful assistant",
)

result = agent.invoke(
    {"messages": [{"role": "user", "content": "What's the weather in San Francisco?"}]}
)
print(result["messages"][-1].content_blocks)
```

```python Fireworks theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
# pip install -qU langchain langchain-fireworks
from langchain.agents import create_agent

def get_weather(city: str) -> str:
    """Get weather for a given city."""
    return f"It's always sunny in {city}!"

agent = create_agent(
    model="fireworks:accounts/fireworks/models/qwen3p5-397b-a17b",
    tools=[get_weather],
    system_prompt="You are a helpful assistant",
)

result = agent.invoke(
    {"messages": [{"role": "user", "content": "What's the weather in San Francisco?"}]}
)
print(result["messages"][-1].content_blocks)
```

```python Baseten theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
# pip install -qU langchain langchain-baseten
from langchain.agents import create_agent

def get_weather(city: str) -> str:
    """Get weather for a given city."""
    return f"It's always sunny in {city}!"

agent = create_agent(
    model="baseten:zai-org/GLM-5.2",
    tools=[get_weather],
    system_prompt="You are a helpful assistant",
)

result = agent.invoke(
    {"messages": [{"role": "user", "content": "What's the weather in San Francisco?"}]}
)
print(result["messages"][-1].content_blocks)
```

```python Ollama theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
# pip install -qU langchain langchain-ollama
from langchain.agents import create_agent

def get_weather(city: str) -> str:
    """Get weather for a given city."""
    return f"It's always sunny in {city}!"

agent = create_agent(
    model="ollama:devstral-2",
    tools=[get_weather],
    system_prompt="You are a helpful assistant",
)

result = agent.invoke(
    {"messages": [{"role": "user", "content": "What's the weather in San Francisco?"}]}
)
print(result["messages"][-1].content_blocks)
```

```python Azure theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
# pip install -qU langchain "langchain[openai]"
import os
from langchain.agents import create_agent
from langchain.chat_models import init_chat_model

def get_weather(city: str) -> str:
    """Get weather for a given city."""
    return f"It's always sunny in {city}!"

model = init_chat_model(
    "azure_openai:gpt-6.1-sol",
    azure_deployment=os.environ["AZURE_OPENAI_DEPLOYMENT_NAME"],
)
agent = create_agent(
    model=model,
    tools=[get_weather],
    system_prompt="You are a helpful assistant",
)

result = agent.invoke(
    {"messages": [{"role": "user", "content": "What's the weather in San Francisco?"}]}
)
print(result["messages"][-1].content_blocks)
```

```python AWS Bedrock theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
# pip install -qU langchain langchain-aws
from langchain.agents import create_agent

def get_weather(city: str) -> str:
    """Get weather for a given city."""
    return f"It's always sunny in {city}!"

# US cross-region inference profile; use global.anthropic.claude-sonnet-4-6 for worldwide routing.
agent = create_agent(
    model="bedrock_converse:us.anthropic.claude-sonnet-4-6",
    tools=[get_weather],
    system_prompt="You are a helpful assistant",
)

result = agent.invoke(
    {"messages": [{"role": "user", "content": "What's the weather in San Francisco?"}]}
)
print(result["messages"][-1].content_blocks)
```

```python HuggingFace theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
# pip install -qU langchain "langchain[huggingface]"
from langchain.agents import create_agent

def get_weather(city: str) -> str:
    """Get weather for a given city."""
    return f"It's always sunny in {city}!"

agent = create_agent(
    model="huggingface:microsoft/Phi-3-mini-4k-instruct",
    tools=[get_weather],
    system_prompt="You are a helpful assistant",
)

result = agent.invoke(
    {"messages": [{"role": "user", "content": "What's the weather in San Francisco?"}]}
)
print(result["messages"][-1].content_blocks)
```

参阅[安装说明](https://docs.langchain.com/oss/python/langchain/install.md)和[快速入门指南](https://docs.langchain.com/oss/python/langchain/quickstart.md)，开始用 LangChain 构建自己的智能体和应用。

> [!TIP]
>
> 使用 [LangSmith](https://docs.langchain.com/langsmith/observability.md) 追踪请求、调试智能体行为和评估输出。设置 `LANGSMITH_TRACING=true` 和你的 API 密钥即可开始。

## 核心优势 {#core-benefits}

> [标准模型接口](https://docs.langchain.com/oss/python/langchain/models.md)
>
> 对来自不同供应商的聊天模型、嵌入（embedding）等使用统一接口。需求变化时，只需修改少量代码即可切换模型，让应用更容易迁移。

> [高度可配置的运行框架](https://docs.langchain.com/oss/python/langchain/agents.md)
>
> 从精简的 `create_agent` 入手，通过中间件逐步添加能力。按用例选择所需功能，例如安全护栏、重试、路由和自定义工具策略。

> [基于 LangGraph 构建](https://docs.langchain.com/oss/python/langgraph/overview.md)
>
> LangChain 智能体构建于 LangGraph 之上，可以利用 LangGraph 的持久执行（durable execution）、人工介入（human-in-the-loop）和状态持久化等能力。

> [使用 LangSmith 调试](https://docs.langchain.com/langsmith/observability.md)
>
> 在同一处查看追踪记录、工具调用、状态转换和延迟。借助执行数据发现故障模式、评估质量，并改进智能体行为。

***

通过 MCP 将[这些文档连接](https://docs.langchain.com/use-these-docs.md)到你使用的智能体，实时获得答案。

[在 GitHub 编辑原文](https://github.com/langchain-ai/docs/edit/main/src/oss/langchain/overview.mdx)或[提交问题](https://github.com/langchain-ai/docs/issues/new/choose)。
