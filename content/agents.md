---
title: Agents
titleZh: 智能体
source: https://docs.langchain.com/oss/python/langchain/agents
status: translated
---

> **文档索引**
> 在 [LangChain 文档索引](https://docs.langchain.com/llms.txt) 中查看完整的上游文档目录。

# Agents（智能体）

> 构建 LangChain 智能体：模型反复调用工具，直至完成任务；提示词、工具和中间件共同组成编排框架，决定智能体如何运行。

Agent（智能体）由模型驱动。模型在一个循环中调用工具，直到完成给定的任务。

![智能体的核心循环：请求进入模型；模型可以调用工具、接收观察结果并继续运行，也可以直接返回结果。](/assets/diagrams/core_agent_loop.zh.svg)

Harness（编排框架）是围绕这个循环的所有组件，包括提示词、工具，以及会影响模型行为的中间件。

> **说明**
>
> **Agent（智能体）= Model（模型）+ Harness（编排框架）**
>
> 编排框架的任务是：根据当前任务，在恰当的时机给模型提供恰当的上下文。

[`create_agent`](https://reference.langchain.com/python/langchain/agents/factory/create_agent) 提供了一个高度可配置的编排框架。最简配置如下：

**按模型提供商查看示例**

<details open>
<summary>Google</summary>

```python
from langchain.agents import create_agent

agent = create_agent(model="google_genai:gemini-4-hydrogen", tools=tools)
```

</details>

<details>
<summary>OpenAI</summary>

```python
from langchain.agents import create_agent

agent = create_agent(model="openai:gpt-6.1-sol", tools=tools)
```

</details>

<details>
<summary>Anthropic</summary>

```python
from langchain.agents import create_agent

agent = create_agent(model="anthropic:claude-sonnet-5", tools=tools)
```

</details>

<details>
<summary>OpenRouter</summary>

```python
from langchain.agents import create_agent

agent = create_agent(model="openrouter:z-ai/glm-5.2", tools=tools)
```

</details>

<details>
<summary>Fireworks</summary>

```python
from langchain.agents import create_agent

agent = create_agent(model="fireworks:accounts/fireworks/models/glm-5p2", tools=tools)
```

</details>

<details>
<summary>Baseten</summary>

```python
from langchain.agents import create_agent

agent = create_agent(model="baseten:zai-org/GLM-5.2", tools=tools)
```

</details>

<details>
<summary>Ollama</summary>

```python
from langchain.agents import create_agent

agent = create_agent(model="ollama:north-mini-code-1.0", tools=tools)
```

</details>

在此基础上，可以通过 `model=`、`tools=` 和 `system_prompt=` 直接配置基本组件。需要更高级的功能时，可用[中间件](#configure-the-harness)扩展编排框架。

> **提示**
>
> [Managed Deep Agents（托管版 Deep Agents）](https://docs.langchain.com/langsmith/python/managed-deep-agents-overview) 在 `create_agent` 的基础上，预先集成了规划、文件系统工具、子智能体和记忆等常用能力。如果希望沿用同一套 Deep Agents 编排框架并获得最大的灵活性，可以使用 [Deep Agents](https://docs.langchain.com/oss/python/deepagents/overview) 并自行托管智能体，或运行自定义的 [Agent Server（智能体服务器）](https://docs.langchain.com/langsmith/agent-server.md)。如果只需要按自己的需求配置一套更精简的编排框架，使用 `create_agent` 即可。

## Core components（核心组件） {#core-components}

![智能体的模型与编排框架：模型位于中心，周围是记忆、技能、工具、上下文、子智能体和系统提示词。](/assets/diagrams/agent_model_harness.zh.svg)

### Model（模型） {#model}

要为智能体选择模型，可以传入模型标识字符串（`"provider:model"`），也可以传入已初始化的模型实例。有关参数、模型提供商配置及动态模型选择，请参阅 [Models（模型）](https://docs.langchain.com/oss/python/langchain/models)。

**按模型提供商查看示例**

<details open>
<summary>Google</summary>

```python
from langchain.agents import create_agent

agent = create_agent(model="google_genai:gemini-4-hydrogen", tools=tools)
```

</details>

<details>
<summary>OpenAI</summary>

```python
from langchain.agents import create_agent

agent = create_agent(model="openai:gpt-6.1-sol", tools=tools)
```

</details>

<details>
<summary>Anthropic</summary>

```python
from langchain.agents import create_agent

agent = create_agent(model="anthropic:claude-sonnet-5", tools=tools)
```

</details>

<details>
<summary>OpenRouter</summary>

```python
from langchain.agents import create_agent

agent = create_agent(model="openrouter:z-ai/glm-5.2", tools=tools)
```

</details>

<details>
<summary>Fireworks</summary>

```python
from langchain.agents import create_agent

agent = create_agent(model="fireworks:accounts/fireworks/models/glm-5p2", tools=tools)
```

</details>

<details>
<summary>Baseten</summary>

```python
from langchain.agents import create_agent

agent = create_agent(model="baseten:zai-org/GLM-5.2", tools=tools)
```

</details>

<details>
<summary>Ollama</summary>

```python
from langchain.agents import create_agent

agent = create_agent(model="ollama:north-mini-code-1.0", tools=tools)
```

</details>

### Tools（工具） {#tools}

要为智能体提供工具，可以传入任意 Python 可调用对象、LangChain 工具或以字典形式定义的工具。有关工具的定义、上下文访问及动态选择，请参阅 [Tools（工具）](https://docs.langchain.com/oss/python/langchain/tools)。

**按模型提供商查看示例**

<details open>
<summary>Google</summary>

```python
from langchain.agents import create_agent
from langchain.tools import tool


@tool
def search(query: str) -> str:
    """Search for information."""
    return f"Results for: {query}"


agent = create_agent(model="google_genai:gemini-4-hydrogen", tools=[search])
```

</details>

<details>
<summary>OpenAI</summary>

```python
from langchain.agents import create_agent
from langchain.tools import tool


@tool
def search(query: str) -> str:
    """Search for information."""
    return f"Results for: {query}"


agent = create_agent(model="openai:gpt-6.1-sol", tools=[search])
```

</details>

<details>
<summary>Anthropic</summary>

```python
from langchain.agents import create_agent
from langchain.tools import tool


@tool
def search(query: str) -> str:
    """Search for information."""
    return f"Results for: {query}"


agent = create_agent(model="anthropic:claude-sonnet-5", tools=[search])
```

</details>

<details>
<summary>OpenRouter</summary>

```python
from langchain.agents import create_agent
from langchain.tools import tool


@tool
def search(query: str) -> str:
    """Search for information."""
    return f"Results for: {query}"


agent = create_agent(model="openrouter:z-ai/glm-5.2", tools=[search])
```

</details>

<details>
<summary>Fireworks</summary>

```python
from langchain.agents import create_agent
from langchain.tools import tool


@tool
def search(query: str) -> str:
    """Search for information."""
    return f"Results for: {query}"


agent = create_agent(model="fireworks:accounts/fireworks/models/glm-5p2", tools=[search])
```

</details>

<details>
<summary>Baseten</summary>

```python
from langchain.agents import create_agent
from langchain.tools import tool


@tool
def search(query: str) -> str:
    """Search for information."""
    return f"Results for: {query}"


agent = create_agent(model="baseten:zai-org/GLM-5.2", tools=[search])
```

</details>

<details>
<summary>Ollama</summary>

```python
from langchain.agents import create_agent
from langchain.tools import tool


@tool
def search(query: str) -> str:
    """Search for information."""
    return f"Results for: {query}"


agent = create_agent(model="ollama:north-mini-code-1.0", tools=[search])
```

</details>

### System prompt（系统提示词） {#system-prompt}

系统提示词决定智能体如何着手处理任务。该参数接受字符串或 `SystemMessage` 对象。如需在运行时动态构建提示词，请使用[中间件](https://docs.langchain.com/oss/python/langchain/middleware/overview)。

**按模型提供商查看示例**

<details open>
<summary>Google</summary>

```python
agent = create_agent(
    model="google_genai:gemini-4-hydrogen",
    tools=tools,
    system_prompt="You are a helpful assistant. Be concise and accurate.",
)
```

</details>

<details>
<summary>OpenAI</summary>

```python
agent = create_agent(
    model="openai:gpt-6.1-sol",
    tools=tools,
    system_prompt="You are a helpful assistant. Be concise and accurate.",
)
```

</details>

<details>
<summary>Anthropic</summary>

```python
agent = create_agent(
    model="anthropic:claude-sonnet-5",
    tools=tools,
    system_prompt="You are a helpful assistant. Be concise and accurate.",
)
```

</details>

<details>
<summary>OpenRouter</summary>

```python
agent = create_agent(
    model="openrouter:z-ai/glm-5.2",
    tools=tools,
    system_prompt="You are a helpful assistant. Be concise and accurate.",
)
```

</details>

<details>
<summary>Fireworks</summary>

```python
agent = create_agent(
    model="fireworks:accounts/fireworks/models/glm-5p2",
    tools=tools,
    system_prompt="You are a helpful assistant. Be concise and accurate.",
)
```

</details>

<details>
<summary>Baseten</summary>

```python
agent = create_agent(
    model="baseten:zai-org/GLM-5.2",
    tools=tools,
    system_prompt="You are a helpful assistant. Be concise and accurate.",
)
```

</details>

<details>
<summary>Ollama</summary>

```python
agent = create_agent(
    model="ollama:north-mini-code-1.0",
    tools=tools,
    system_prompt="You are a helpful assistant. Be concise and accurate.",
)
```

</details>

### Structured output（结构化输出） {#structured-output}

通过 `response_format=`，可让智能体按指定模式返回经过校验的结构化结果。有关可用策略及示例，请参阅 [Structured output（结构化输出）](https://docs.langchain.com/oss/python/langchain/structured-output)。

**按模型提供商查看示例**

<details open>
<summary>Google</summary>

```python
from pydantic import BaseModel
from langchain.agents import create_agent


class Answer(BaseModel):
    summary: str
    confidence: float


agent = create_agent(model="google_genai:gemini-4-hydrogen", tools=tools, response_format=Answer)
result = agent.invoke({"messages": [{"role": "user", "content": "Summarize AI trends"}]})
result["structured_response"]  # Answer(summary=..., confidence=...)
```

</details>

<details>
<summary>OpenAI</summary>

```python
from pydantic import BaseModel
from langchain.agents import create_agent


class Answer(BaseModel):
    summary: str
    confidence: float


agent = create_agent(model="openai:gpt-6.1-sol", tools=tools, response_format=Answer)
result = agent.invoke({"messages": [{"role": "user", "content": "Summarize AI trends"}]})
result["structured_response"]  # Answer(summary=..., confidence=...)
```

</details>

<details>
<summary>Anthropic</summary>

```python
from pydantic import BaseModel
from langchain.agents import create_agent


class Answer(BaseModel):
    summary: str
    confidence: float


agent = create_agent(model="anthropic:claude-sonnet-5", tools=tools, response_format=Answer)
result = agent.invoke({"messages": [{"role": "user", "content": "Summarize AI trends"}]})
result["structured_response"]  # Answer(summary=..., confidence=...)
```

</details>

<details>
<summary>OpenRouter</summary>

```python
from pydantic import BaseModel
from langchain.agents import create_agent


class Answer(BaseModel):
    summary: str
    confidence: float


agent = create_agent(model="openrouter:z-ai/glm-5.2", tools=tools, response_format=Answer)
result = agent.invoke({"messages": [{"role": "user", "content": "Summarize AI trends"}]})
result["structured_response"]  # Answer(summary=..., confidence=...)
```

</details>

<details>
<summary>Fireworks</summary>

```python
from pydantic import BaseModel
from langchain.agents import create_agent


class Answer(BaseModel):
    summary: str
    confidence: float


agent = create_agent(model="fireworks:accounts/fireworks/models/glm-5p2", tools=tools, response_format=Answer)
result = agent.invoke({"messages": [{"role": "user", "content": "Summarize AI trends"}]})
result["structured_response"]  # Answer(summary=..., confidence=...)
```

</details>

<details>
<summary>Baseten</summary>

```python
from pydantic import BaseModel
from langchain.agents import create_agent


class Answer(BaseModel):
    summary: str
    confidence: float


agent = create_agent(model="baseten:zai-org/GLM-5.2", tools=tools, response_format=Answer)
result = agent.invoke({"messages": [{"role": "user", "content": "Summarize AI trends"}]})
result["structured_response"]  # Answer(summary=..., confidence=...)
```

</details>

<details>
<summary>Ollama</summary>

```python
from pydantic import BaseModel
from langchain.agents import create_agent


class Answer(BaseModel):
    summary: str
    confidence: float


agent = create_agent(model="ollama:north-mini-code-1.0", tools=tools, response_format=Answer)
result = agent.invoke({"messages": [{"role": "user", "content": "Summarize AI trends"}]})
result["structured_response"]  # Answer(summary=..., confidence=...)
```

</details>

### Agent state（智能体状态） {#agent-state}

每个智能体都通过 [`AgentState`](https://reference.langchain.com/python/langchain/agents/middleware/types/AgentState) 管理执行上下文。它是一个带类型的字典，包含当前对话的历史记录，以及工具或中间件所需的自定义字段。

内置字段如下：

| 字段 | 类型 | 说明 |
| - | - | - |
| `messages` | `list[BaseMessage]` | 当前线程的完整对话历史。该列表采用追加方式：新消息会添加到列表中，而不是替换已有消息。 |

`AgentState` 也用于定义所有节点式中间件钩子（如 `before_model`、`after_model`）的类型签名。钩子接收当前状态，并可返回一个更新字典，由框架将这些更新合并到状态中。

如需添加自定义字段，例如 `user_id` 或计数器，可以继承 `AgentState`，再通过 `state_schema=` 将子类传给 `create_agent`：

**按模型提供商查看示例**

<details open>
<summary>Google</summary>

```python
from langchain.agents import AgentState, create_agent


class MyState(AgentState):
    user_id: str
    call_count: int


agent = create_agent(
    model="google_genai:gemini-4-hydrogen",
    tools=[],
    state_schema=MyState,  # [!code highlight]
)
```

</details>

<details>
<summary>OpenAI</summary>

```python
from langchain.agents import AgentState, create_agent


class MyState(AgentState):
    user_id: str
    call_count: int


agent = create_agent(
    model="openai:gpt-6.1-sol",
    tools=[],
    state_schema=MyState,  # [!code highlight]
)
```

</details>

<details>
<summary>Anthropic</summary>

```python
from langchain.agents import AgentState, create_agent


class MyState(AgentState):
    user_id: str
    call_count: int


agent = create_agent(
    model="anthropic:claude-sonnet-5",
    tools=[],
    state_schema=MyState,  # [!code highlight]
)
```

</details>

<details>
<summary>OpenRouter</summary>

```python
from langchain.agents import AgentState, create_agent


class MyState(AgentState):
    user_id: str
    call_count: int


agent = create_agent(
    model="openrouter:z-ai/glm-5.2",
    tools=[],
    state_schema=MyState,  # [!code highlight]
)
```

</details>

<details>
<summary>Fireworks</summary>

```python
from langchain.agents import AgentState, create_agent


class MyState(AgentState):
    user_id: str
    call_count: int


agent = create_agent(
    model="fireworks:accounts/fireworks/models/glm-5p2",
    tools=[],
    state_schema=MyState,  # [!code highlight]
)
```

</details>

<details>
<summary>Baseten</summary>

```python
from langchain.agents import AgentState, create_agent


class MyState(AgentState):
    user_id: str
    call_count: int


agent = create_agent(
    model="baseten:zai-org/GLM-5.2",
    tools=[],
    state_schema=MyState,  # [!code highlight]
)
```

</details>

<details>
<summary>Ollama</summary>

```python
from langchain.agents import AgentState, create_agent


class MyState(AgentState):
    user_id: str
    call_count: int


agent = create_agent(
    model="ollama:north-mini-code-1.0",
    tools=[],
    state_schema=MyState,  # [!code highlight]
)
```

</details>

完整说明、示例以及中间件级别的状态模式见 [Short-term memory（短期记忆）](https://docs.langchain.com/oss/python/langchain/short-term-memory#customizing-agent-memory)和 [Custom middleware（自定义中间件）](https://docs.langchain.com/oss/python/langchain/middleware/custom#state-updates)。

## Invocation（调用） {#invocation}

> **提示**
>
> 使用 [LangSmith](https://smith.langchain.com/) 可以追踪循环中的每一步、调试工具调用并评估智能体的输出。可按[追踪快速入门](https://docs.langchain.com/langsmith/trace-with-langchain)完成配置。也建议配置 [LangSmith Engine](https://docs.langchain.com/langsmith/engine)，用来监控追踪记录、发现问题并提出修复建议。

可以用一条消息调用智能体。框架在内部会将其作为更新传给智能体的 [`State`（状态）](https://docs.langchain.com/oss/python/langgraph/graph-api#state)。所有智能体的状态都包含一个[消息序列](https://docs.langchain.com/oss/python/langgraph/graph-api-state#messagesstate)。调用时，传入新消息和 `thread_id`，便可让智能体保存并恢复该对话的历史：

**按模型提供商查看示例**

<details open>
<summary>Google</summary>

```python
from langchain.agents import create_agent
from langchain_core.utils.uuid import uuid7
from langgraph.checkpoint.memory import InMemorySaver

agent = create_agent(
    model="google_genai:gemini-4-hydrogen",
    tools=[],
    checkpointer=InMemorySaver(),
)

config = {"configurable": {"thread_id": str(uuid7())}}

result = agent.invoke(
    {"messages": [{"role": "user", "content": "What's the weather in San Francisco?"}]},
    config=config,
)

# A follow-up turn on the same conversation: reuse the same thread_id to keep history
result = agent.invoke(
    {"messages": [{"role": "user", "content": "What about tomorrow?"}]},
    config=config,
)
```

</details>

<details>
<summary>OpenAI</summary>

```python
from langchain.agents import create_agent
from langchain_core.utils.uuid import uuid7
from langgraph.checkpoint.memory import InMemorySaver

agent = create_agent(
    model="openai:gpt-6.1-sol",
    tools=[],
    checkpointer=InMemorySaver(),
)

config = {"configurable": {"thread_id": str(uuid7())}}

result = agent.invoke(
    {"messages": [{"role": "user", "content": "What's the weather in San Francisco?"}]},
    config=config,
)

# A follow-up turn on the same conversation: reuse the same thread_id to keep history
result = agent.invoke(
    {"messages": [{"role": "user", "content": "What about tomorrow?"}]},
    config=config,
)
```

</details>

<details>
<summary>Anthropic</summary>

```python
from langchain.agents import create_agent
from langchain_core.utils.uuid import uuid7
from langgraph.checkpoint.memory import InMemorySaver

agent = create_agent(
    model="anthropic:claude-sonnet-5",
    tools=[],
    checkpointer=InMemorySaver(),
)

config = {"configurable": {"thread_id": str(uuid7())}}

result = agent.invoke(
    {"messages": [{"role": "user", "content": "What's the weather in San Francisco?"}]},
    config=config,
)

# A follow-up turn on the same conversation: reuse the same thread_id to keep history
result = agent.invoke(
    {"messages": [{"role": "user", "content": "What about tomorrow?"}]},
    config=config,
)
```

</details>

<details>
<summary>OpenRouter</summary>

```python
from langchain.agents import create_agent
from langchain_core.utils.uuid import uuid7
from langgraph.checkpoint.memory import InMemorySaver

agent = create_agent(
    model="openrouter:z-ai/glm-5.2",
    tools=[],
    checkpointer=InMemorySaver(),
)

config = {"configurable": {"thread_id": str(uuid7())}}

result = agent.invoke(
    {"messages": [{"role": "user", "content": "What's the weather in San Francisco?"}]},
    config=config,
)

# A follow-up turn on the same conversation: reuse the same thread_id to keep history
result = agent.invoke(
    {"messages": [{"role": "user", "content": "What about tomorrow?"}]},
    config=config,
)
```

</details>

<details>
<summary>Fireworks</summary>

```python
from langchain.agents import create_agent
from langchain_core.utils.uuid import uuid7
from langgraph.checkpoint.memory import InMemorySaver

agent = create_agent(
    model="fireworks:accounts/fireworks/models/glm-5p2",
    tools=[],
    checkpointer=InMemorySaver(),
)

config = {"configurable": {"thread_id": str(uuid7())}}

result = agent.invoke(
    {"messages": [{"role": "user", "content": "What's the weather in San Francisco?"}]},
    config=config,
)

# A follow-up turn on the same conversation: reuse the same thread_id to keep history
result = agent.invoke(
    {"messages": [{"role": "user", "content": "What about tomorrow?"}]},
    config=config,
)
```

</details>

<details>
<summary>Baseten</summary>

```python
from langchain.agents import create_agent
from langchain_core.utils.uuid import uuid7
from langgraph.checkpoint.memory import InMemorySaver

agent = create_agent(
    model="baseten:zai-org/GLM-5.2",
    tools=[],
    checkpointer=InMemorySaver(),
)

config = {"configurable": {"thread_id": str(uuid7())}}

result = agent.invoke(
    {"messages": [{"role": "user", "content": "What's the weather in San Francisco?"}]},
    config=config,
)

# A follow-up turn on the same conversation: reuse the same thread_id to keep history
result = agent.invoke(
    {"messages": [{"role": "user", "content": "What about tomorrow?"}]},
    config=config,
)
```

</details>

<details>
<summary>Ollama</summary>

```python
from langchain.agents import create_agent
from langchain_core.utils.uuid import uuid7
from langgraph.checkpoint.memory import InMemorySaver

agent = create_agent(
    model="ollama:north-mini-code-1.0",
    tools=[],
    checkpointer=InMemorySaver(),
)

config = {"configurable": {"thread_id": str(uuid7())}}

result = agent.invoke(
    {"messages": [{"role": "user", "content": "What's the weather in San Francisco?"}]},
    config=config,
)

# A follow-up turn on the same conversation: reuse the same thread_id to keep history
result = agent.invoke(
    {"messages": [{"role": "user", "content": "What about tomorrow?"}]},
    config=config,
)
```

</details>

> [查看示例追踪记录](https://smith.langchain.com/public/1835d2f3-8da5-4e27-95d7-fb2c7d726ad5/r)
>
> 在 LangSmith 中打开此示例的公开运行记录。

> **说明**
>
> 要通过 `thread_id` 持久保存对话历史，必须给智能体配置一个 [checkpointer（检查点保存器）](https://docs.langchain.com/oss/python/langchain/long-term-memory)。部署到 [LangSmith Agent Server](https://docs.langchain.com/langsmith/agent-server.md#persistence) 时，平台会自动配置一个。在本地运行时，请显式传入，例如 `create_agent(..., checkpointer=InMemorySaver())`。

如果还要向工具或中间件传递本次运行专用的配置（例如用户 ID、API 密钥或功能开关），可在传入 `config` 的同时传入 `context`。用 `context_schema` 定义这些数据的结构，再通过 `runtime.context` 读取：

**按模型提供商查看示例**

<details open>
<summary>Google</summary>

```python
from dataclasses import dataclass

from langchain.agents import create_agent
from langchain_core.utils.uuid import uuid7
from langgraph.checkpoint.memory import InMemorySaver


@dataclass
class Context:
    user_id: str


agent = create_agent(
    model="google_genai:gemini-4-hydrogen",
    tools=[],
    context_schema=Context,
    checkpointer=InMemorySaver(),
)

result = agent.invoke(
    {"messages": [{"role": "user", "content": "What's the weather in San Francisco?"}]},
    config={"configurable": {"thread_id": str(uuid7())}},
    context=Context(user_id="user-123"),
)
```

</details>

<details>
<summary>OpenAI</summary>

```python
from dataclasses import dataclass

from langchain.agents import create_agent
from langchain_core.utils.uuid import uuid7
from langgraph.checkpoint.memory import InMemorySaver


@dataclass
class Context:
    user_id: str


agent = create_agent(
    model="openai:gpt-6.1-sol",
    tools=[],
    context_schema=Context,
    checkpointer=InMemorySaver(),
)

result = agent.invoke(
    {"messages": [{"role": "user", "content": "What's the weather in San Francisco?"}]},
    config={"configurable": {"thread_id": str(uuid7())}},
    context=Context(user_id="user-123"),
)
```

</details>

<details>
<summary>Anthropic</summary>

```python
from dataclasses import dataclass

from langchain.agents import create_agent
from langchain_core.utils.uuid import uuid7
from langgraph.checkpoint.memory import InMemorySaver


@dataclass
class Context:
    user_id: str


agent = create_agent(
    model="anthropic:claude-sonnet-5",
    tools=[],
    context_schema=Context,
    checkpointer=InMemorySaver(),
)

result = agent.invoke(
    {"messages": [{"role": "user", "content": "What's the weather in San Francisco?"}]},
    config={"configurable": {"thread_id": str(uuid7())}},
    context=Context(user_id="user-123"),
)
```

</details>

<details>
<summary>OpenRouter</summary>

```python
from dataclasses import dataclass

from langchain.agents import create_agent
from langchain_core.utils.uuid import uuid7
from langgraph.checkpoint.memory import InMemorySaver


@dataclass
class Context:
    user_id: str


agent = create_agent(
    model="openrouter:z-ai/glm-5.2",
    tools=[],
    context_schema=Context,
    checkpointer=InMemorySaver(),
)

result = agent.invoke(
    {"messages": [{"role": "user", "content": "What's the weather in San Francisco?"}]},
    config={"configurable": {"thread_id": str(uuid7())}},
    context=Context(user_id="user-123"),
)
```

</details>

<details>
<summary>Fireworks</summary>

```python
from dataclasses import dataclass

from langchain.agents import create_agent
from langchain_core.utils.uuid import uuid7
from langgraph.checkpoint.memory import InMemorySaver


@dataclass
class Context:
    user_id: str


agent = create_agent(
    model="fireworks:accounts/fireworks/models/glm-5p2",
    tools=[],
    context_schema=Context,
    checkpointer=InMemorySaver(),
)

result = agent.invoke(
    {"messages": [{"role": "user", "content": "What's the weather in San Francisco?"}]},
    config={"configurable": {"thread_id": str(uuid7())}},
    context=Context(user_id="user-123"),
)
```

</details>

<details>
<summary>Baseten</summary>

```python
from dataclasses import dataclass

from langchain.agents import create_agent
from langchain_core.utils.uuid import uuid7
from langgraph.checkpoint.memory import InMemorySaver


@dataclass
class Context:
    user_id: str


agent = create_agent(
    model="baseten:zai-org/GLM-5.2",
    tools=[],
    context_schema=Context,
    checkpointer=InMemorySaver(),
)

result = agent.invoke(
    {"messages": [{"role": "user", "content": "What's the weather in San Francisco?"}]},
    config={"configurable": {"thread_id": str(uuid7())}},
    context=Context(user_id="user-123"),
)
```

</details>

<details>
<summary>Ollama</summary>

```python
from dataclasses import dataclass

from langchain.agents import create_agent
from langchain_core.utils.uuid import uuid7
from langgraph.checkpoint.memory import InMemorySaver


@dataclass
class Context:
    user_id: str


agent = create_agent(
    model="ollama:north-mini-code-1.0",
    tools=[],
    context_schema=Context,
    checkpointer=InMemorySaver(),
)

result = agent.invoke(
    {"messages": [{"role": "user", "content": "What's the weather in San Francisco?"}]},
    config={"configurable": {"thread_id": str(uuid7())}},
    context=Context(user_id="user-123"),
)
```

</details>

> [查看示例追踪记录](https://smith.langchain.com/public/79519c6b-9286-45f0-b5c6-9afaa5ef22f8/r)
>
> 在 LangSmith 中打开此示例的公开运行记录。

`thread_id` 界定**对话**的范围，例如消息历史和检查点；`context` 则承载工具和中间件在调用时要读取的**本次运行数据**。两者经常一起传入。详见[工具上下文](https://docs.langchain.com/oss/python/langchain/tools#context)和 [Runtime（运行时）](https://docs.langchain.com/oss/python/langchain/runtime)。

## Streaming（流式传输） {#streaming}

`invoke` 会在运行结束时返回最终响应。如果智能体要执行多次工具调用，用户往往需要在完成前看到进度。可以通过流式传输实时展示中间消息和工具活动。

```python
from langchain.messages import AIMessage, HumanMessage


stream = agent.stream_events(
    {"messages": [{"role": "user", "content": "Search for AI news and summarize the findings"}]},
    version="v3",
)
for snapshot in stream.values:
    # Each snapshot contains the full state at that point
    latest_message = snapshot["messages"][-1]
    if latest_message.content:
        if isinstance(latest_message, HumanMessage):
            print(f"User: {latest_message.content}")
        elif isinstance(latest_message, AIMessage):
            print(f"Agent: {latest_message.content}")
    elif latest_message.tool_calls:
        print(f"Calling tools: {[tc['name'] for tc in latest_message.tool_calls]}")
```

> [查看示例追踪记录](https://smith.langchain.com/public/25a56e3b-08d0-4fcd-934e-a16c0a99d629/r)
>
> 在 LangSmith 中打开此示例的公开运行记录。

> **提示**
>
> 有关流式传输模式、事件类型和界面设计模式，请参阅 [Streaming（流式传输）](https://docs.langchain.com/oss/python/langchain/streaming)。

## Configure the harness（配置编排框架） {#configure-the-harness}

`create_agent` 具有很强的可扩展性。Middleware（中间件）是定制的基本单元：每个中间件处理一项职责，在智能体循环中的恰当时机介入，并可与其他中间件自由组合。只需选用你的场景用得上的能力。

常见用途已有内置中间件。其他需求可以通过[自定义中间件](https://docs.langchain.com/oss/python/langchain/middleware/custom)实现。

![编排框架的能力分类：执行环境、上下文管理、委派和人工引导。](/assets/diagrams/agent_harness_capabilities.zh.svg)

随着任务变得复杂，智能体需要在几个关键方面获得支持。中间件生态提供了以下能力：

<CardGroup cols={2}>
  <Card title="Execution environment（执行环境）" icon="bolt" href="#execution-environment">
    工具、文件系统、沙箱和代码执行。
  </Card>
  <Card title="Context management（上下文管理）" icon="database" href="#context-management">
    摘要、记忆、技能和提示词缓存。
  </Card>
  <Card title="Planning and delegation（规划与委派）" icon="sitemap" href="#planning-and-delegation">
    通过待办列表和子智能体并行处理相互隔离的任务。
  </Card>
  <Card title="Fault tolerance（容错）" icon="shield" href="#fault-tolerance">
    重试、回退和调用次数限制。
  </Card>
  <Card title="Guardrails（护栏）" icon="lock" href="#guardrails">
    个人可识别信息（PII）检测和内容管控。
  </Card>
  <Card title="Steering（人工引导）" icon="user" href="#steering">
    在高影响操作执行前，由人工介入审批。
  </Card>
</CardGroup>

> **提示**
>
> `create_deep_agent` 为耗时较长的编码和研究任务预先组装了这套能力，默认包括文件系统、摘要、子智能体和提示词缓存。完整的预置编排框架见 [Deep Agents](https://docs.langchain.com/oss/python/deepagents/harness)。

### Execution environment（执行环境） {#execution-environment}

能够采取行动而不只生成文本时，智能体尤其有用。执行环境为智能体提供工作空间：可调用的工具、能跨对话轮次读写文件的文件系统，以及能运行脚本或 shell 命令的代码执行能力。

**按模型提供商查看示例**

<details open>
<summary>Google</summary>

```python
from langchain.agents import create_agent
from deepagents.backends import StateBackend
from deepagents.middleware import FilesystemMiddleware

agent = create_agent(
    model="google_genai:gemini-4-hydrogen",
    tools=[search],
    middleware=[FilesystemMiddleware(backend=StateBackend())],
)
```

</details>

<details>
<summary>OpenAI</summary>

```python
from langchain.agents import create_agent
from deepagents.backends import StateBackend
from deepagents.middleware import FilesystemMiddleware

agent = create_agent(
    model="openai:gpt-6.1-sol",
    tools=[search],
    middleware=[FilesystemMiddleware(backend=StateBackend())],
)
```

</details>

<details>
<summary>Anthropic</summary>

```python
from langchain.agents import create_agent
from deepagents.backends import StateBackend
from deepagents.middleware import FilesystemMiddleware

agent = create_agent(
    model="anthropic:claude-sonnet-5",
    tools=[search],
    middleware=[FilesystemMiddleware(backend=StateBackend())],
)
```

</details>

<details>
<summary>OpenRouter</summary>

```python
from langchain.agents import create_agent
from deepagents.backends import StateBackend
from deepagents.middleware import FilesystemMiddleware

agent = create_agent(
    model="openrouter:z-ai/glm-5.2",
    tools=[search],
    middleware=[FilesystemMiddleware(backend=StateBackend())],
)
```

</details>

<details>
<summary>Fireworks</summary>

```python
from langchain.agents import create_agent
from deepagents.backends import StateBackend
from deepagents.middleware import FilesystemMiddleware

agent = create_agent(
    model="fireworks:accounts/fireworks/models/glm-5p2",
    tools=[search],
    middleware=[FilesystemMiddleware(backend=StateBackend())],
)
```

</details>

<details>
<summary>Baseten</summary>

```python
from langchain.agents import create_agent
from deepagents.backends import StateBackend
from deepagents.middleware import FilesystemMiddleware

agent = create_agent(
    model="baseten:zai-org/GLM-5.2",
    tools=[search],
    middleware=[FilesystemMiddleware(backend=StateBackend())],
)
```

</details>

<details>
<summary>Ollama</summary>

```python
from langchain.agents import create_agent
from deepagents.backends import StateBackend
from deepagents.middleware import FilesystemMiddleware

agent = create_agent(
    model="ollama:north-mini-code-1.0",
    tools=[search],
    middleware=[FilesystemMiddleware(backend=StateBackend())],
)
```

</details>

另见 [`FilesystemMiddleware`](https://reference.langchain.com/python/deepagents/middleware/filesystem/FilesystemMiddleware)、[Sandboxes（沙箱）](https://docs.langchain.com/oss/python/deepagents/sandboxes)与 [Interpreters（解释器）](https://docs.langchain.com/oss/python/deepagents/interpreters)。

> **说明**
>
> 此示例用到了 `deepagents` 包。安装方法如下：
>
> **pip**
>
> ```bash
> pip install deepagents
> ```
>
> **uv**
>
> ```bash
> uv add deepagents
> ```

### Context management（上下文管理） {#context-management}

每次模型调用都有固定大小的上下文窗口。智能体在运行过程中积累的消息历史、工具结果和中间步骤，会逐渐占满这个窗口。Summarization（摘要）在超限前压缩历史；Memory（记忆）在启动时载入持久保存的指令，使知识在不同会话间延续；Skills（技能）按需提供特定领域知识，不必一开始就全部载入。

**按模型提供商查看示例**

<details open>
<summary>Google</summary>

```python
from deepagents.backends import StateBackend
from deepagents.middleware import FilesystemMiddleware, MemoryMiddleware, SkillsMiddleware, SummarizationMiddleware

backend = StateBackend()
model = "google_genai:gemini-4-hydrogen"

agent = create_agent(
    model=model,
    tools=[search],
    middleware=[
        FilesystemMiddleware(backend=backend),
        SummarizationMiddleware(model=model, backend=backend),
        MemoryMiddleware(backend=backend, sources=["./AGENTS.md"]),
        SkillsMiddleware(backend=backend, sources=["./skills/"]),
    ],
)
```

</details>

<details>
<summary>OpenAI</summary>

```python
from deepagents.backends import StateBackend
from deepagents.middleware import FilesystemMiddleware, MemoryMiddleware, SkillsMiddleware, SummarizationMiddleware

backend = StateBackend()
model = "openai:gpt-6.1-sol"

agent = create_agent(
    model=model,
    tools=[search],
    middleware=[
        FilesystemMiddleware(backend=backend),
        SummarizationMiddleware(model=model, backend=backend),
        MemoryMiddleware(backend=backend, sources=["./AGENTS.md"]),
        SkillsMiddleware(backend=backend, sources=["./skills/"]),
    ],
)
```

</details>

<details>
<summary>Anthropic</summary>

```python
from deepagents.backends import StateBackend
from deepagents.middleware import FilesystemMiddleware, MemoryMiddleware, SkillsMiddleware, SummarizationMiddleware

backend = StateBackend()
model = "anthropic:claude-sonnet-5"

agent = create_agent(
    model=model,
    tools=[search],
    middleware=[
        FilesystemMiddleware(backend=backend),
        SummarizationMiddleware(model=model, backend=backend),
        MemoryMiddleware(backend=backend, sources=["./AGENTS.md"]),
        SkillsMiddleware(backend=backend, sources=["./skills/"]),
    ],
)
```

</details>

<details>
<summary>OpenRouter</summary>

```python
from deepagents.backends import StateBackend
from deepagents.middleware import FilesystemMiddleware, MemoryMiddleware, SkillsMiddleware, SummarizationMiddleware

backend = StateBackend()
model = "openrouter:z-ai/glm-5.2"

agent = create_agent(
    model=model,
    tools=[search],
    middleware=[
        FilesystemMiddleware(backend=backend),
        SummarizationMiddleware(model=model, backend=backend),
        MemoryMiddleware(backend=backend, sources=["./AGENTS.md"]),
        SkillsMiddleware(backend=backend, sources=["./skills/"]),
    ],
)
```

</details>

<details>
<summary>Fireworks</summary>

```python
from deepagents.backends import StateBackend
from deepagents.middleware import FilesystemMiddleware, MemoryMiddleware, SkillsMiddleware, SummarizationMiddleware

backend = StateBackend()
model = "fireworks:accounts/fireworks/models/glm-5p2"

agent = create_agent(
    model=model,
    tools=[search],
    middleware=[
        FilesystemMiddleware(backend=backend),
        SummarizationMiddleware(model=model, backend=backend),
        MemoryMiddleware(backend=backend, sources=["./AGENTS.md"]),
        SkillsMiddleware(backend=backend, sources=["./skills/"]),
    ],
)
```

</details>

<details>
<summary>Baseten</summary>

```python
from deepagents.backends import StateBackend
from deepagents.middleware import FilesystemMiddleware, MemoryMiddleware, SkillsMiddleware, SummarizationMiddleware

backend = StateBackend()
model = "baseten:zai-org/GLM-5.2"

agent = create_agent(
    model=model,
    tools=[search],
    middleware=[
        FilesystemMiddleware(backend=backend),
        SummarizationMiddleware(model=model, backend=backend),
        MemoryMiddleware(backend=backend, sources=["./AGENTS.md"]),
        SkillsMiddleware(backend=backend, sources=["./skills/"]),
    ],
)
```

</details>

<details>
<summary>Ollama</summary>

```python
from deepagents.backends import StateBackend
from deepagents.middleware import FilesystemMiddleware, MemoryMiddleware, SkillsMiddleware, SummarizationMiddleware

backend = StateBackend()
model = "ollama:north-mini-code-1.0"

agent = create_agent(
    model=model,
    tools=[search],
    middleware=[
        FilesystemMiddleware(backend=backend),
        SummarizationMiddleware(model=model, backend=backend),
        MemoryMiddleware(backend=backend, sources=["./AGENTS.md"]),
        SkillsMiddleware(backend=backend, sources=["./skills/"]),
    ],
)
```

</details>

另见 [`SummarizationMiddleware`](https://reference.langchain.com/python/langchain/agents/middleware/summarization/SummarizationMiddleware)、[`MemoryMiddleware`](https://reference.langchain.com/python/deepagents/middleware/memory/MemoryMiddleware)、[Skills（技能）](https://docs.langchain.com/oss/python/langchain/multi-agent/skills)与 [Context engineering（上下文工程）](https://docs.langchain.com/oss/python/deepagents/context-engineering)。

> **说明**
>
> 此示例用到了 `deepagents` 包。安装方法如下：
>
> **pip**
>
> ```bash
> pip install deepagents
> ```
>
> **uv**
>
> ```bash
> uv add deepagents
> ```

### Planning and delegation（规划与委派） {#planning-and-delegation}

复杂任务往往超出单个上下文窗口所能处理的范围。委派能让主智能体把任务拆成几个部分，交给在各自独立上下文中运行的子智能体，自己专注于协调而非执行。各部分可以并行处理，主智能体也无需把每个子任务的执行细节都放进自己的上下文。

**按模型提供商查看示例**

<details open>
<summary>Google</summary>

```python
from deepagents.backends import StateBackend
from deepagents.middleware import FilesystemMiddleware
from deepagents.middleware.subagents import SubAgentMiddleware
from langchain.agents import create_agent
from langchain.agents.middleware import TodoListMiddleware
from langchain.tools import tool


@tool
def search(query: str) -> str:
    """Search for a query and return a short summary."""
    return f"Search results for: {query}"


backend = StateBackend()

agent = create_agent(
    model="google_genai:gemini-4-hydrogen",
    tools=[search],
    middleware=[
        FilesystemMiddleware(backend=backend),
        TodoListMiddleware(),
        SubAgentMiddleware(
            backend=backend,
            subagents=[
                {
                    "name": "researcher",
                    "description": "Searches and returns a structured summary.",
                    "system_prompt": "Use the search tool to research the question and summarize key points.",
                    "tools": [search],
                    "model": "anthropic:claude-sonnet-4-6",
                    "middleware": [],
                }
            ],
        ),
    ],
)
```

</details>

<details>
<summary>OpenAI</summary>

```python
from deepagents.backends import StateBackend
from deepagents.middleware import FilesystemMiddleware
from deepagents.middleware.subagents import SubAgentMiddleware
from langchain.agents import create_agent
from langchain.agents.middleware import TodoListMiddleware
from langchain.tools import tool


@tool
def search(query: str) -> str:
    """Search for a query and return a short summary."""
    return f"Search results for: {query}"


backend = StateBackend()

agent = create_agent(
    model="openai:gpt-6.1-sol",
    tools=[search],
    middleware=[
        FilesystemMiddleware(backend=backend),
        TodoListMiddleware(),
        SubAgentMiddleware(
            backend=backend,
            subagents=[
                {
                    "name": "researcher",
                    "description": "Searches and returns a structured summary.",
                    "system_prompt": "Use the search tool to research the question and summarize key points.",
                    "tools": [search],
                    "model": "anthropic:claude-sonnet-4-6",
                    "middleware": [],
                }
            ],
        ),
    ],
)
```

</details>

<details>
<summary>Anthropic</summary>

```python
from deepagents.backends import StateBackend
from deepagents.middleware import FilesystemMiddleware
from deepagents.middleware.subagents import SubAgentMiddleware
from langchain.agents import create_agent
from langchain.agents.middleware import TodoListMiddleware
from langchain.tools import tool


@tool
def search(query: str) -> str:
    """Search for a query and return a short summary."""
    return f"Search results for: {query}"


backend = StateBackend()

agent = create_agent(
    model="anthropic:claude-sonnet-5",
    tools=[search],
    middleware=[
        FilesystemMiddleware(backend=backend),
        TodoListMiddleware(),
        SubAgentMiddleware(
            backend=backend,
            subagents=[
                {
                    "name": "researcher",
                    "description": "Searches and returns a structured summary.",
                    "system_prompt": "Use the search tool to research the question and summarize key points.",
                    "tools": [search],
                    "model": "anthropic:claude-sonnet-4-6",
                    "middleware": [],
                }
            ],
        ),
    ],
)
```

</details>

<details>
<summary>OpenRouter</summary>

```python
from deepagents.backends import StateBackend
from deepagents.middleware import FilesystemMiddleware
from deepagents.middleware.subagents import SubAgentMiddleware
from langchain.agents import create_agent
from langchain.agents.middleware import TodoListMiddleware
from langchain.tools import tool


@tool
def search(query: str) -> str:
    """Search for a query and return a short summary."""
    return f"Search results for: {query}"


backend = StateBackend()

agent = create_agent(
    model="openrouter:z-ai/glm-5.2",
    tools=[search],
    middleware=[
        FilesystemMiddleware(backend=backend),
        TodoListMiddleware(),
        SubAgentMiddleware(
            backend=backend,
            subagents=[
                {
                    "name": "researcher",
                    "description": "Searches and returns a structured summary.",
                    "system_prompt": "Use the search tool to research the question and summarize key points.",
                    "tools": [search],
                    "model": "anthropic:claude-sonnet-4-6",
                    "middleware": [],
                }
            ],
        ),
    ],
)
```

</details>

<details>
<summary>Fireworks</summary>

```python
from deepagents.backends import StateBackend
from deepagents.middleware import FilesystemMiddleware
from deepagents.middleware.subagents import SubAgentMiddleware
from langchain.agents import create_agent
from langchain.agents.middleware import TodoListMiddleware
from langchain.tools import tool


@tool
def search(query: str) -> str:
    """Search for a query and return a short summary."""
    return f"Search results for: {query}"


backend = StateBackend()

agent = create_agent(
    model="fireworks:accounts/fireworks/models/glm-5p2",
    tools=[search],
    middleware=[
        FilesystemMiddleware(backend=backend),
        TodoListMiddleware(),
        SubAgentMiddleware(
            backend=backend,
            subagents=[
                {
                    "name": "researcher",
                    "description": "Searches and returns a structured summary.",
                    "system_prompt": "Use the search tool to research the question and summarize key points.",
                    "tools": [search],
                    "model": "anthropic:claude-sonnet-4-6",
                    "middleware": [],
                }
            ],
        ),
    ],
)
```

</details>

<details>
<summary>Baseten</summary>

```python
from deepagents.backends import StateBackend
from deepagents.middleware import FilesystemMiddleware
from deepagents.middleware.subagents import SubAgentMiddleware
from langchain.agents import create_agent
from langchain.agents.middleware import TodoListMiddleware
from langchain.tools import tool


@tool
def search(query: str) -> str:
    """Search for a query and return a short summary."""
    return f"Search results for: {query}"


backend = StateBackend()

agent = create_agent(
    model="baseten:zai-org/GLM-5.2",
    tools=[search],
    middleware=[
        FilesystemMiddleware(backend=backend),
        TodoListMiddleware(),
        SubAgentMiddleware(
            backend=backend,
            subagents=[
                {
                    "name": "researcher",
                    "description": "Searches and returns a structured summary.",
                    "system_prompt": "Use the search tool to research the question and summarize key points.",
                    "tools": [search],
                    "model": "anthropic:claude-sonnet-4-6",
                    "middleware": [],
                }
            ],
        ),
    ],
)
```

</details>

<details>
<summary>Ollama</summary>

```python
from deepagents.backends import StateBackend
from deepagents.middleware import FilesystemMiddleware
from deepagents.middleware.subagents import SubAgentMiddleware
from langchain.agents import create_agent
from langchain.agents.middleware import TodoListMiddleware
from langchain.tools import tool


@tool
def search(query: str) -> str:
    """Search for a query and return a short summary."""
    return f"Search results for: {query}"


backend = StateBackend()

agent = create_agent(
    model="ollama:north-mini-code-1.0",
    tools=[search],
    middleware=[
        FilesystemMiddleware(backend=backend),
        TodoListMiddleware(),
        SubAgentMiddleware(
            backend=backend,
            subagents=[
                {
                    "name": "researcher",
                    "description": "Searches and returns a structured summary.",
                    "system_prompt": "Use the search tool to research the question and summarize key points.",
                    "tools": [search],
                    "model": "anthropic:claude-sonnet-4-6",
                    "middleware": [],
                }
            ],
        ),
    ],
)
```

</details>

另见 [Subagents（子智能体）](https://docs.langchain.com/oss/python/langchain/multi-agent/subagents)。

> **说明**
>
> 此示例用到了 `deepagents` 包。安装方法如下：
>
> **pip**
>
> ```bash
> pip install deepagents
> ```
>
> **uv**
>
> ```bash
> uv add deepagents
> ```

### Name your agent（为智能体命名） {#name-your-agent}

可以为智能体指定一个标识名称。当它作为子图嵌入[多智能体系统](https://docs.langchain.com/oss/python/langchain/multi-agent)时，这个名称尤其有用。

**按模型提供商查看示例**

<details open>
<summary>Google</summary>

```python
agent = create_agent(model="google_genai:gemini-4-hydrogen", tools=tools, name="research_assistant")
```

</details>

<details>
<summary>OpenAI</summary>

```python
agent = create_agent(model="openai:gpt-6.1-sol", tools=tools, name="research_assistant")
```

</details>

<details>
<summary>Anthropic</summary>

```python
agent = create_agent(model="anthropic:claude-sonnet-5", tools=tools, name="research_assistant")
```

</details>

<details>
<summary>OpenRouter</summary>

```python
agent = create_agent(model="openrouter:z-ai/glm-5.2", tools=tools, name="research_assistant")
```

</details>

<details>
<summary>Fireworks</summary>

```python
agent = create_agent(model="fireworks:accounts/fireworks/models/glm-5p2", tools=tools, name="research_assistant")
```

</details>

<details>
<summary>Baseten</summary>

```python
agent = create_agent(model="baseten:zai-org/GLM-5.2", tools=tools, name="research_assistant")
```

</details>

<details>
<summary>Ollama</summary>

```python
agent = create_agent(model="ollama:north-mini-code-1.0", tools=tools, name="research_assistant")
```

</details>

### Fault tolerance（容错） {#fault-tolerance}

生产环境中，智能体会遇到开发阶段少见的故障，例如触发速率限制、模型调用超时及暂时性的 API 错误。容错中间件在基础设施层面处理这些问题，工具和业务逻辑便不必在每次调用外都加上 `try/except`。

**按模型提供商查看示例**

<details open>
<summary>Google</summary>

```python
from langchain.agents import create_agent
from langchain.agents.middleware import ModelRetryMiddleware, ToolRetryMiddleware
from langchain.tools import tool


@tool
def search(query: str) -> str:
    """Search for a query and return a short summary."""
    return f"Search results for: {query}"


agent = create_agent(
    model="google_genai:gemini-4-hydrogen",
    tools=[search],
    middleware=[
        ModelRetryMiddleware(max_retries=3),
        ToolRetryMiddleware(max_retries=2),
    ],
)
```

</details>

<details>
<summary>OpenAI</summary>

```python
from langchain.agents import create_agent
from langchain.agents.middleware import ModelRetryMiddleware, ToolRetryMiddleware
from langchain.tools import tool


@tool
def search(query: str) -> str:
    """Search for a query and return a short summary."""
    return f"Search results for: {query}"


agent = create_agent(
    model="openai:gpt-6.1-sol",
    tools=[search],
    middleware=[
        ModelRetryMiddleware(max_retries=3),
        ToolRetryMiddleware(max_retries=2),
    ],
)
```

</details>

<details>
<summary>Anthropic</summary>

```python
from langchain.agents import create_agent
from langchain.agents.middleware import ModelRetryMiddleware, ToolRetryMiddleware
from langchain.tools import tool


@tool
def search(query: str) -> str:
    """Search for a query and return a short summary."""
    return f"Search results for: {query}"


agent = create_agent(
    model="anthropic:claude-sonnet-5",
    tools=[search],
    middleware=[
        ModelRetryMiddleware(max_retries=3),
        ToolRetryMiddleware(max_retries=2),
    ],
)
```

</details>

<details>
<summary>OpenRouter</summary>

```python
from langchain.agents import create_agent
from langchain.agents.middleware import ModelRetryMiddleware, ToolRetryMiddleware
from langchain.tools import tool


@tool
def search(query: str) -> str:
    """Search for a query and return a short summary."""
    return f"Search results for: {query}"


agent = create_agent(
    model="openrouter:z-ai/glm-5.2",
    tools=[search],
    middleware=[
        ModelRetryMiddleware(max_retries=3),
        ToolRetryMiddleware(max_retries=2),
    ],
)
```

</details>

<details>
<summary>Fireworks</summary>

```python
from langchain.agents import create_agent
from langchain.agents.middleware import ModelRetryMiddleware, ToolRetryMiddleware
from langchain.tools import tool


@tool
def search(query: str) -> str:
    """Search for a query and return a short summary."""
    return f"Search results for: {query}"


agent = create_agent(
    model="fireworks:accounts/fireworks/models/glm-5p2",
    tools=[search],
    middleware=[
        ModelRetryMiddleware(max_retries=3),
        ToolRetryMiddleware(max_retries=2),
    ],
)
```

</details>

<details>
<summary>Baseten</summary>

```python
from langchain.agents import create_agent
from langchain.agents.middleware import ModelRetryMiddleware, ToolRetryMiddleware
from langchain.tools import tool


@tool
def search(query: str) -> str:
    """Search for a query and return a short summary."""
    return f"Search results for: {query}"


agent = create_agent(
    model="baseten:zai-org/GLM-5.2",
    tools=[search],
    middleware=[
        ModelRetryMiddleware(max_retries=3),
        ToolRetryMiddleware(max_retries=2),
    ],
)
```

</details>

<details>
<summary>Ollama</summary>

```python
from langchain.agents import create_agent
from langchain.agents.middleware import ModelRetryMiddleware, ToolRetryMiddleware
from langchain.tools import tool


@tool
def search(query: str) -> str:
    """Search for a query and return a short summary."""
    return f"Search results for: {query}"


agent = create_agent(
    model="ollama:north-mini-code-1.0",
    tools=[search],
    middleware=[
        ModelRetryMiddleware(max_retries=3),
        ToolRetryMiddleware(max_retries=2),
    ],
)
```

</details>

另见 [`ModelRetryMiddleware`](https://reference.langchain.com/python/langchain/agents/middleware/model_retry/ModelRetryMiddleware)、[`ToolRetryMiddleware`](https://reference.langchain.com/python/langchain/agents/middleware/tool_retry/ToolRetryMiddleware)与 [Prebuilt middleware（预置中间件）](https://docs.langchain.com/oss/python/langchain/middleware/built-in)。

如果没有设置其他限制，持续调用工具的智能体只会在达到递归上限时停止。`create_agent` 将这个上限设为 9,999 步。在生产环境中，可以在调用配置中传入较低的 `recursion_limit`，也可以使用 [`ModelCallLimitMiddleware`](https://reference.langchain.com/python/langchain/agents/middleware/model_call_limit/ModelCallLimitMiddleware) 限制模型调用次数。

### Guardrails（护栏） {#guardrails}

有些规则不能仅靠提示词来保证。无论模型如何行动，这些规则都必须以确定的方式执行。护栏会在数据流经智能体循环时将其拦截，并在工具结果进入模型上下文之前执行合规规则或内容政策。

**按模型提供商查看示例**

<details open>
<summary>Google</summary>

```python
from langchain.agents import create_agent
from langchain.agents.middleware import PIIMiddleware
from langchain.tools import tool


@tool
def search(query: str) -> str:
    """Search for a query and return a short summary."""
    return f"Search results for: {query}"


agent = create_agent(
    model="google_genai:gemini-4-hydrogen",
    tools=[search],
    middleware=[PIIMiddleware("email")],
)
```

</details>

<details>
<summary>OpenAI</summary>

```python
from langchain.agents import create_agent
from langchain.agents.middleware import PIIMiddleware
from langchain.tools import tool


@tool
def search(query: str) -> str:
    """Search for a query and return a short summary."""
    return f"Search results for: {query}"


agent = create_agent(
    model="openai:gpt-6.1-sol",
    tools=[search],
    middleware=[PIIMiddleware("email")],
)
```

</details>

<details>
<summary>Anthropic</summary>

```python
from langchain.agents import create_agent
from langchain.agents.middleware import PIIMiddleware
from langchain.tools import tool


@tool
def search(query: str) -> str:
    """Search for a query and return a short summary."""
    return f"Search results for: {query}"


agent = create_agent(
    model="anthropic:claude-sonnet-5",
    tools=[search],
    middleware=[PIIMiddleware("email")],
)
```

</details>

<details>
<summary>OpenRouter</summary>

```python
from langchain.agents import create_agent
from langchain.agents.middleware import PIIMiddleware
from langchain.tools import tool


@tool
def search(query: str) -> str:
    """Search for a query and return a short summary."""
    return f"Search results for: {query}"


agent = create_agent(
    model="openrouter:z-ai/glm-5.2",
    tools=[search],
    middleware=[PIIMiddleware("email")],
)
```

</details>

<details>
<summary>Fireworks</summary>

```python
from langchain.agents import create_agent
from langchain.agents.middleware import PIIMiddleware
from langchain.tools import tool


@tool
def search(query: str) -> str:
    """Search for a query and return a short summary."""
    return f"Search results for: {query}"


agent = create_agent(
    model="fireworks:accounts/fireworks/models/glm-5p2",
    tools=[search],
    middleware=[PIIMiddleware("email")],
)
```

</details>

<details>
<summary>Baseten</summary>

```python
from langchain.agents import create_agent
from langchain.agents.middleware import PIIMiddleware
from langchain.tools import tool


@tool
def search(query: str) -> str:
    """Search for a query and return a short summary."""
    return f"Search results for: {query}"


agent = create_agent(
    model="baseten:zai-org/GLM-5.2",
    tools=[search],
    middleware=[PIIMiddleware("email")],
)
```

</details>

<details>
<summary>Ollama</summary>

```python
from langchain.agents import create_agent
from langchain.agents.middleware import PIIMiddleware
from langchain.tools import tool


@tool
def search(query: str) -> str:
    """Search for a query and return a short summary."""
    return f"Search results for: {query}"


agent = create_agent(
    model="ollama:north-mini-code-1.0",
    tools=[search],
    middleware=[PIIMiddleware("email")],
)
```

</details>

另见 [`PIIMiddleware`](https://reference.langchain.com/python/langchain/agents/middleware/pii/PIIMiddleware)与 [Prebuilt middleware（预置中间件）](https://docs.langchain.com/oss/python/langchain/middleware/built-in)。

### Steering（人工引导） {#steering}

完全自主执行并不总是合适。人工引导让你把人工审核放到指定的决策点，例如破坏性写入、成本较高的 API 调用，或者需要判断的操作之前，而无需重构智能体。智能体会暂停等待，由人批准、修改或拒绝操作，随后继续执行。

**按模型提供商查看示例**

<details open>
<summary>Google</summary>

```python
from langchain.agents import create_agent
from langchain.agents.middleware import HumanInTheLoopMiddleware
from langchain.tools import tool


@tool
def search(query: str) -> str:
    """Search for a query and return a short summary."""
    return f"Search results for: {query}"


agent = create_agent(
    model="google_genai:gemini-4-hydrogen",
    tools=[search],
    middleware=[HumanInTheLoopMiddleware(interrupt_on={"write_file": True})],
)
```

</details>

<details>
<summary>OpenAI</summary>

```python
from langchain.agents import create_agent
from langchain.agents.middleware import HumanInTheLoopMiddleware
from langchain.tools import tool


@tool
def search(query: str) -> str:
    """Search for a query and return a short summary."""
    return f"Search results for: {query}"


agent = create_agent(
    model="openai:gpt-6.1-sol",
    tools=[search],
    middleware=[HumanInTheLoopMiddleware(interrupt_on={"write_file": True})],
)
```

</details>

<details>
<summary>Anthropic</summary>

```python
from langchain.agents import create_agent
from langchain.agents.middleware import HumanInTheLoopMiddleware
from langchain.tools import tool


@tool
def search(query: str) -> str:
    """Search for a query and return a short summary."""
    return f"Search results for: {query}"


agent = create_agent(
    model="anthropic:claude-sonnet-5",
    tools=[search],
    middleware=[HumanInTheLoopMiddleware(interrupt_on={"write_file": True})],
)
```

</details>

<details>
<summary>OpenRouter</summary>

```python
from langchain.agents import create_agent
from langchain.agents.middleware import HumanInTheLoopMiddleware
from langchain.tools import tool


@tool
def search(query: str) -> str:
    """Search for a query and return a short summary."""
    return f"Search results for: {query}"


agent = create_agent(
    model="openrouter:z-ai/glm-5.2",
    tools=[search],
    middleware=[HumanInTheLoopMiddleware(interrupt_on={"write_file": True})],
)
```

</details>

<details>
<summary>Fireworks</summary>

```python
from langchain.agents import create_agent
from langchain.agents.middleware import HumanInTheLoopMiddleware
from langchain.tools import tool


@tool
def search(query: str) -> str:
    """Search for a query and return a short summary."""
    return f"Search results for: {query}"


agent = create_agent(
    model="fireworks:accounts/fireworks/models/glm-5p2",
    tools=[search],
    middleware=[HumanInTheLoopMiddleware(interrupt_on={"write_file": True})],
)
```

</details>

<details>
<summary>Baseten</summary>

```python
from langchain.agents import create_agent
from langchain.agents.middleware import HumanInTheLoopMiddleware
from langchain.tools import tool


@tool
def search(query: str) -> str:
    """Search for a query and return a short summary."""
    return f"Search results for: {query}"


agent = create_agent(
    model="baseten:zai-org/GLM-5.2",
    tools=[search],
    middleware=[HumanInTheLoopMiddleware(interrupt_on={"write_file": True})],
)
```

</details>

<details>
<summary>Ollama</summary>

```python
from langchain.agents import create_agent
from langchain.agents.middleware import HumanInTheLoopMiddleware
from langchain.tools import tool


@tool
def search(query: str) -> str:
    """Search for a query and return a short summary."""
    return f"Search results for: {query}"


agent = create_agent(
    model="ollama:north-mini-code-1.0",
    tools=[search],
    middleware=[HumanInTheLoopMiddleware(interrupt_on={"write_file": True})],
)
```

</details>

另见 [`HumanInTheLoopMiddleware`](https://reference.langchain.com/python/langchain/agents/middleware/human_in_the_loop/HumanInTheLoopMiddleware)与 [Human-in-the-loop（人工介入）](https://docs.langchain.com/oss/python/langchain/human-in-the-loop)。

### Middleware resources（中间件资源） {#middleware-resources}

<CardGroup cols={3}>
  <Card title="Middleware overview（中间件概览）" icon="route" href="https://docs.langchain.com/oss/python/langchain/middleware/overview" arrow>
    了解中间件如何组合，以及钩子何时触发。
  </Card>
  <Card title="Prebuilt middleware（预置中间件）" icon="package" href="https://docs.langchain.com/oss/python/langchain/middleware/built-in" arrow>
    包含配置示例的完整参考。
  </Card>
  <Card title="Custom middleware（自定义中间件）" icon="code" href="https://docs.langchain.com/oss/python/langchain/middleware/custom" arrow>
    编写自己的钩子，用于处理业务逻辑、清除个人可识别信息等。
  </Card>
</CardGroup>

---

通过 MCP（Model Context Protocol，模型上下文协议），可以将[这些文档接入](https://docs.langchain.com/use-these-docs)你选用的智能体，从而实时获得基于文档的回答。

可以[在 GitHub 上编辑英文原文](https://github.com/langchain-ai/docs/edit/main/src/oss/langchain/agents.mdx)，或[向上游提交问题](https://github.com/langchain-ai/docs/issues/new/choose)。
