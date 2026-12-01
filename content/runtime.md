---
title: Runtime
titleZh: 运行时
source: https://docs.langchain.com/oss/python/langchain/runtime
status: translated
---

> **文档索引**
> 在 [LangChain 文档索引](https://docs.langchain.com/llms.txt) 中查看完整的上游文档目录。

# Runtime（运行时）

## Overview（概览） {#overview}

LangChain 的 [`create_agent`](https://reference.langchain.com/python/langchain/agents/factory/create_agent) 底层运行在 LangGraph 的运行时之上。

LangGraph 提供 [`Runtime`](https://reference.langchain.com/python/langgraph/runtime/Runtime) 对象，其中包含以下信息：

1. **Context（上下文）**：本次智能体调用所需的静态信息，例如用户 ID、数据库连接或其他依赖项。
2. **Store（存储）**：一个 [`BaseStore`](https://reference.langchain.com/python/langchain-core/stores/BaseStore) 实例，用于保存[长期记忆](https://docs.langchain.com/oss/python/langchain/long-term-memory)。
3. **Stream writer（流写入器）**：通过 `"custom"` 流模式发送信息的对象。
4. **Execution info（执行信息）**：当前执行的标识与重试信息，包括线程 ID、运行 ID 和尝试次数。
5. **Server info（服务器信息）**：在 LangSmith Agent Server 上运行时才有的元数据，例如助手 ID、图 ID 和经过身份验证的用户。

> **提示**
>
> 运行时上下文可为工具和中间件提供 **Dependency injection（依赖注入）**。无需把值写死在代码里，也不必依赖全局状态；调用智能体时，可以直接注入数据库连接、用户 ID、配置等运行时依赖。这样工具更易于测试和复用，也更灵活。

可以在[工具](#inside-tools)和[中间件](#inside-middleware)中访问运行时信息。

## Access（访问运行时信息） {#access}

使用 [`create_agent`](https://reference.langchain.com/python/langchain/agents/factory/create_agent) 创建智能体时，可以指定 `context_schema`，为智能体 [`Runtime`](https://reference.langchain.com/python/langgraph/runtime/Runtime) 中的 `context` 定义数据结构。

调用智能体时，用 `context` 参数传入本次运行所需的配置：

```python
from dataclasses import dataclass

from langchain.agents import create_agent


@dataclass
class Context:
    user_name: str

agent = create_agent(
    model="gpt-5-nano",
    tools=[...],
    context_schema=Context  # [!code highlight]
)

agent.invoke(
    {"messages": [{"role": "user", "content": "What's my name?"}]},
    context=Context(user_name="John Smith")  # [!code highlight]
)
```

### Inside tools（在工具中访问） {#inside-tools}

在工具内，可以利用运行时信息：

- 访问上下文。
- 读取或写入长期记忆。
- 向[自定义流](https://docs.langchain.com/oss/python/langchain/streaming#custom-updates)写入信息，例如工具进度或其他更新。

在工具中声明 `ToolRuntime` 参数，即可访问 [`Runtime`](https://reference.langchain.com/python/langgraph/runtime/Runtime) 对象。

```python
from dataclasses import dataclass
from langchain.tools import tool, ToolRuntime  # [!code highlight]

@dataclass
class Context:
    user_id: str

@tool
def fetch_user_email_preferences(runtime: ToolRuntime[Context]) -> str:  # [!code highlight]
    """Fetch the user's email preferences from the store."""
    user_id = runtime.context.user_id  # [!code highlight]

    preferences: str = "The user prefers you to write a brief and polite email."
    if runtime.store:  # [!code highlight]
        if memory := runtime.store.get(("users",), user_id):  # [!code highlight]
            preferences = memory.value["preferences"]

    return preferences
```

### Execution info and server info inside tools（工具中的执行信息和服务器信息） {#execution-info-and-server-info-inside-tools}

通过 `runtime.execution_info` 读取线程 ID、运行 ID 等执行标识。在 Agent Server 上运行时，还可通过 `runtime.server_info` 读取助手 ID、已验证用户等服务器特有的元数据：

```python
from langchain.tools import tool, ToolRuntime

@tool
def context_aware_tool(runtime: ToolRuntime) -> str:
    """A tool that uses execution and server info."""
    # Access thread and run IDs
    info = runtime.execution_info
    print(f"Thread: {info.thread_id}, Run: {info.run_id}")  # [!code highlight]

    # Access server info (only available on Agent Server)
    server = runtime.server_info
    if server is not None:
        print(f"Assistant: {server.assistant_id}")  # [!code highlight]
        if server.user is not None:
            print(f"User: {server.user.identity}")  # [!code highlight]

    return "done"
```

没有运行在 Agent Server 上时，例如在本地开发时，`server_info` 为 `None`。

> **说明**
>
> 使用 `runtime.execution_info` 和 `runtime.server_info` 需要 `deepagents>=0.5.0`（或 `langgraph>=1.1.5`）。

### Inside middleware（在中间件中访问） {#inside-middleware}

在中间件中访问运行时信息，可以根据用户上下文动态生成提示词、修改消息，或控制智能体的行为。

用 `Runtime` 参数访问 [`Runtime`](https://reference.langchain.com/python/langgraph/runtime/Runtime) 对象，可在[节点式钩子](https://docs.langchain.com/oss/python/langchain/middleware/custom#node-style-hooks)中使用这种方式；在[包装式钩子](https://docs.langchain.com/oss/python/langchain/middleware/custom#wrap-style-hooks)中，则通过 [`ModelRequest`](https://reference.langchain.com/python/langchain/agents/middleware/types/ModelRequest) 参数访问该对象。

```python
from dataclasses import dataclass

from langchain.messages import AnyMessage
from langchain.agents import create_agent, AgentState
from langchain.agents.middleware import dynamic_prompt, ModelRequest, before_model, after_model
from langgraph.runtime import Runtime


@dataclass
class Context:
    user_name: str

# Dynamic prompts
@dynamic_prompt
def dynamic_system_prompt(request: ModelRequest) -> str:
    user_name = request.runtime.context.user_name  # [!code highlight]
    system_prompt = f"You are a helpful assistant. Address the user as {user_name}."
    return system_prompt

# Before model hook
@before_model
def log_before_model(state: AgentState, runtime: Runtime[Context]) -> dict | None:  # [!code highlight]
    print(f"Processing request for user: {runtime.context.user_name}")  # [!code highlight]
    return None

# After model hook
@after_model
def log_after_model(state: AgentState, runtime: Runtime[Context]) -> dict | None:  # [!code highlight]
    print(f"Completed request for user: {runtime.context.user_name}")  # [!code highlight]
    return None

agent = create_agent(
    model="gpt-5-nano",
    tools=[...],
    middleware=[dynamic_system_prompt, log_before_model, log_after_model],  # [!code highlight]
    context_schema=Context
)

agent.invoke(
    {"messages": [{"role": "user", "content": "What's my name?"}]},
    context=Context(user_name="John Smith")
)
```

### Execution info and server info inside middleware（中间件中的执行信息和服务器信息） {#execution-info-and-server-info-inside-middleware}

中间件钩子也可以访问 `runtime.execution_info` 和 `runtime.server_info`：

```python
from langchain.agents import AgentState
from langchain.agents.middleware import before_model
from langgraph.runtime import Runtime


@before_model
def auth_gate(state: AgentState, runtime: Runtime) -> dict | None:
    """Block unauthenticated users when running on Agent Server."""
    server = runtime.server_info
    if server is not None and server.user is None:  # [!code highlight]
        raise ValueError("Authentication required")
    print(f"Thread: {runtime.execution_info.thread_id}")  # [!code highlight]
    return None
```

> **说明**
>
> 需要 `deepagents>=0.5.0`（或 `langgraph>=1.1.5`）。

---

通过 MCP（Model Context Protocol，模型上下文协议），可以将[这些文档接入](https://docs.langchain.com/use-these-docs)你选用的智能体，从而实时获得基于文档的回答。

[在 GitHub 上编辑英文原文](https://github.com/langchain-ai/docs/edit/main/src/oss/langchain/runtime.mdx)，或[向上游提交问题](https://github.com/langchain-ai/docs/issues/new/choose)。
