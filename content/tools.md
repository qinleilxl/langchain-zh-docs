---
title: Tools
titleZh: 工具
descriptionZh: 定义智能体可调用的工具，访问运行时状态，并按需求选择工具与返回类型。
status: translated
source: https://docs.langchain.com/oss/python/langchain/tools
---

# 工具

> 定义工具，让 LangChain 智能体能够获取实时数据、执行代码、查询外部数据库并执行操作。

工具扩展了[智能体](https://docs.langchain.com/oss/python/langchain/agents.md)的能力，让它们可以获取实时数据、执行代码、查询外部数据库，并对外部环境执行操作。

工具本质上是具有明确输入和输出的可调用函数，会传给[聊天模型](https://docs.langchain.com/oss/python/langchain/models.md)。模型根据对话上下文决定何时调用工具，以及传入哪些参数。

> [!TIP]
>
> 要了解模型如何处理工具调用，请参阅[工具调用](https://docs.langchain.com/oss/python/langchain/models.md#tool-calling)。使用 [LangSmith](https://smith.langchain.com?utm_source=docs\&utm_medium=cta\&utm_campaign=langsmith-signup\&utm_content=oss-langchain-tools) 追踪工具调用和调试错误，按[追踪快速入门](https://docs.langchain.com/langsmith/trace-with-langchain.md) 配置即可。
>
> 也建议配置 [LangSmith Engine](https://docs.langchain.com/langsmith/engine.md)，用于监控追踪记录、发现问题并提出修复建议。

## 创建工具 {#create-tools}

### 基本工具定义 {#basic-tool-definition}

创建工具最简单的方法是使用 [`@tool`](https://reference.langchain.com/python/langchain-core/tools/convert/tool) 装饰器。默认情况下，函数的文档字符串会成为工具描述，帮助模型判断何时使用它：

```python
from langchain.tools import tool

@tool
def search_database(query: str, limit: int = 10) -> str:
    """Search the customer database for records matching the query.

    Args:
        query: Search terms to look for
        limit: Maximum number of results to return
    """
    return f"Found {limit} results for '{query}'"
```

工具参数**必须**带有类型提示，因为类型提示定义了工具的输入模式。文档字符串应清楚简洁，让模型知道工具的用途。

> [!NOTE]
>
> **服务端工具使用：**某些聊天模型自带由提供商服务器执行的工具，例如网页搜索和代码解释器。详见[服务端工具使用](#server-side-tool-use)。

> [!WARNING]
>
> 工具名称建议采用 `snake_case`，例如写成 `web_search`。有些模型提供商不能处理带空格或特殊字符的名称，可能会直接报错。只使用字母、数字、下划线和连字符，有助于跨提供商兼容。

### 自定义工具属性 {#customize-tool-properties}

#### 自定义工具名称 {#custom-tool-name}

工具名称默认取自函数名。如果需要更清楚地表明用途，可以自行指定：

```python
@tool("web_search")  # Custom name
def search(query: str) -> str:
    """Search the web for information."""
    return f"Results for: {query}"

print(search.name)  # web_search
```

#### 自定义工具描述 {#custom-tool-description}

可以覆盖自动生成的工具描述，为模型提供更明确的使用说明：

```python
@tool("calculator", description="Performs arithmetic calculations. Use this for any math problems.")
def calc(expression: str) -> str:
    """Evaluate mathematical expressions."""
    return str(eval(expression))
```

### 定义复杂的输入模式 {#advanced-schema-definition}

使用 Pydantic 模型或 JSON Schema 定义复杂输入：

```python Pydantic 模型
from pydantic import BaseModel, Field
from typing import Literal

class WeatherInput(BaseModel):
    """Input for weather queries."""
    location: str = Field(description="City name or coordinates")
    units: Literal["celsius", "fahrenheit"] = Field(
        default="celsius",
        description="Temperature unit preference"
    )
    include_forecast: bool = Field(
        default=False,
        description="Include 5-day forecast"
    )

@tool(args_schema=WeatherInput)
def get_weather(location: str, units: str = "celsius", include_forecast: bool = False) -> str:
    """Get current weather and optional forecast."""
    temp = 22 if units == "celsius" else 72
    result = f"Current weather in {location}: {temp} degrees {units[0].upper()}"
    if include_forecast:
        result += "\nNext 5 days: Sunny"
    return result
```

```python JSON Schema
weather_schema = {
    "type": "object",
    "properties": {
        "location": {"type": "string"},
        "units": {"type": "string"},
        "include_forecast": {"type": "boolean"}
    },
    "required": ["location", "units", "include_forecast"]
}

@tool(args_schema=weather_schema)
def get_weather(location: str, units: str = "celsius", include_forecast: bool = False) -> str:
    """Get current weather and optional forecast."""
    temp = 22 if units == "celsius" else 72
    result = f"Current weather in {location}: {temp} degrees {units[0].upper()}"
    if include_forecast:
        result += "\nNext 5 days: Sunny"
    return result
```

### 保留的参数名 {#reserved-argument-names}

以下名称是保留参数名，不能作为普通工具参数。使用这些名称会导致运行时错误。

| 参数名 | 用途 |
| - | - |
| `config` | 用于在内部向工具传入 `RunnableConfig` |
| `runtime` | 用于保留 `ToolRuntime` 参数，供工具访问状态、上下文和存储 |

访问运行时信息时，请使用 [`ToolRuntime`](https://reference.langchain.com/python/langchain/tools/#langchain.tools.ToolRuntime) 参数，避免将自定义参数命名为 `config` 或 `runtime`。

如果你在使用 `InjectedState`、`InjectedStore`、`get_runtime()` 或 `InjectedToolCallId`，请参阅[从旧版注入方式迁移](#migrate-from-older-injection-patterns)。

## 访问上下文 {#access-context}

当工具能够访问对话历史、用户数据和持久化记忆等运行时信息时，用途会更广。本节说明如何在工具中访问和更新这些信息。

工具可通过 [`ToolRuntime`](https://reference.langchain.com/python/langchain/tools/#langchain.tools.ToolRuntime) 参数访问运行时信息，具体包括：

| 组件 | 说明 | 适用场景 |
| - | - | - |
| **状态（State）** | 短期记忆：当前对话中的可变数据，例如消息、计数器和自定义字段 | 访问对话历史、统计工具调用次数 |
| **上下文（Context）** | 调用时传入的不可变配置，例如用户 ID 和会话信息 | 根据用户身份提供个性化回复 |
| **存储（Store）** | 长期记忆：可在对话之间保留的持久化数据 | 保存用户偏好、维护知识库 |
| **流式写入器（Stream Writer）** | 在工具执行期间发出实时更新 | 显示耗时操作的进度 |
| **执行信息（Execution Info）** | 当前执行的标识和重试信息，例如线程 ID、运行 ID 和尝试次数 | 读取线程或运行 ID，根据重试状态调整行为 |
| **服务器信息（Server Info）** | 在 LangSmith Agent Server 上运行时的服务器元数据，如助手 ID、图 ID 和已认证用户 | 获取助手 ID、图 ID 或已认证用户的信息 |
| **配置（Config）** | 本次执行的 [`RunnableConfig`](https://reference.langchain.com/python/langchain-core/runnables/config/RunnableConfig) | 访问回调、标签和元数据 |
| **工具调用 ID（Tool Call ID）** | 当前工具调用的唯一标识 | 将工具调用与日志和模型调用关联 |

```mermaid
graph LR
    %% Runtime Context
    subgraph "🔧 Tool Runtime Context"
        A[Tool Call] --> B[ToolRuntime]
        B --> C[State Access]
        B --> D[Context Access]
        B --> E[Store Access]
        B --> F[Stream Writer]
    end

    %% Available Resources
    subgraph "📊 Available Resources"
        C --> G[Messages]
        C --> H[Custom State]
        D --> I[User ID]
        D --> J[Session Info]
        E --> K[Long-term Memory]
        E --> L[User Preferences]
    end

    %% Tool Capabilities
    subgraph "⚡ Enhanced Tool Capabilities"
        M[Context-Aware Tools]
        N[Stateful Tools]
        O[Memory-Enabled Tools]
        P[Streaming Tools]
    end

    %% Connections
    G --> M
    H --> N
    I --> M
    J --> M
    K --> O
    L --> O
    F --> P

    classDef trigger fill:#F6FFDB,stroke:#6E8900,stroke-width:2px,color:#2E3900
    classDef process fill:#E5F4FF,stroke:#006DDD,stroke-width:2px,color:#030710
    classDef output fill:#EBD0F0,stroke:#885270,stroke-width:2px,color:#441E33
    classDef neutral fill:#F2FAFF,stroke:#40668D,stroke-width:2px,color:#2F4B68

    class A trigger
    class B,C,D,E,F process
    class G,H,I,J,K,L neutral
    class M,N,O,P output
```

### 短期记忆（状态） {#short-term-memory-state}

状态是贯穿一次对话的短期记忆，包含消息历史以及你在[图状态](https://docs.langchain.com/oss/python/langgraph/graph-api.md#state)中定义的自定义字段。

#### 读取状态 {#access-state}

在工具签名中加入 `runtime: ToolRuntime` 即可访问状态。调用时，[`ToolNode`](https://reference.langchain.com/python/langgraph/agents/#langgraph.prebuilt.tool_node.ToolNode) 会自动注入这个值；发给模型的工具模式不包含此参数。通过 `runtime.state` 读取当前对话状态：

```python
from langchain.tools import tool, ToolRuntime
from langchain.messages import HumanMessage

@tool
def get_last_user_message(runtime: ToolRuntime) -> str:
    """Get the most recent message from the user."""
    messages = runtime.state["messages"]

    # Find the last human message
    for message in reversed(messages):
        if isinstance(message, HumanMessage):
            return message.content

    return "No user messages found"

# Access custom state fields
@tool
def get_user_preference(
    pref_name: str,
    runtime: ToolRuntime
) -> str:
    """Get a user preference value."""
    preferences = runtime.state.get("user_preferences", {})
    return preferences.get(pref_name, "Not set")
```

> [!WARNING]
>
> 模型看不到 `runtime` 参数。在上面的例子中，模型只能在工具模式中看到 `pref_name`。

#### 更新状态 {#update-state}

使用 [`Command`](https://reference.langchain.com/python/langgraph/types/Command) 更新智能体状态，适合需要修改自定义状态字段的工具。
在更新中加入 `ToolMessage`，让模型看到工具调用的结果：

```python
from langchain.agents import AgentState
from langchain.messages import ToolMessage
from langchain.tools import ToolRuntime, tool
from langgraph.types import Command


class CustomState(AgentState):
    user_name: str


@tool
def set_user_name(new_name: str, runtime: ToolRuntime[None, CustomState]) -> Command:
    """Set the user's name in the conversation state."""
    return Command(
        update={
            "user_name": new_name,
            "messages": [
                ToolMessage(
                    content=f"User name set to {new_name}.",
                    tool_call_id=runtime.tool_call_id,
                )
            ],
        }
    )
```

> [查看示例追踪](https://smith.langchain.com/public/d29da0cb-a0f6-4a14-b976-9f4154e46c4c/r)
>
> 打开此示例的一次公开 LangSmith 运行记录。

> [!TIP]
>
> 如果工具会更新状态变量，建议为这些字段定义[归约器（reducer）](https://docs.langchain.com/oss/python/langgraph/graph-api.md#reducers)。LLM 可以并行调用多个工具，当它们同时更新同一状态字段时，归约器决定如何合并更新。

### 上下文 {#context}

上下文提供调用时传入的不可变配置。可用来传递用户 ID、会话信息，以及在对话中不应改变的应用设置。

> [!NOTE]
>
> `thread_id`（通过 `config={"configurable": {"thread_id": ...}}` 传入）界定**对话**范围，包括消息历史和检查点；`context` 则承载工具及中间件在调用时读取的**本次运行**数据。持久化依赖[检查点保存器](https://docs.langchain.com/oss/python/langchain/short-term-memory.md)。生产环境通常为每次对话指定固定的 `thread_id`，并在每次调用时传入 `context` 对象。

通过 `runtime.context` 访问上下文。配置[检查点保存器](https://docs.langchain.com/oss/python/langchain/short-term-memory.md)后，传入 `context` 和固定的 `thread_id`，可跨多次调用保留对话：

```python
from dataclasses import dataclass

from langchain.agents import create_agent
from langchain.tools import tool, ToolRuntime
from langchain_core.utils.uuid import uuid7
from langchain_openai import ChatOpenAI
from langgraph.checkpoint.memory import InMemorySaver


USER_DATABASE = {
    "user123": {
        "name": "Alice Johnson",
        "account_type": "Premium",
        "balance": 5000,
        "email": "alice@example.com",
    },
    "user456": {
        "name": "Bob Smith",
        "account_type": "Standard",
        "balance": 1200,
        "email": "bob@example.com",
    },
}


@dataclass
class UserContext:
    user_id: str


@tool
def get_account_info(runtime: ToolRuntime[UserContext]) -> str:
    """Get the current user's account information."""
    user_id = runtime.context.user_id

    if user_id in USER_DATABASE:
        user = USER_DATABASE[user_id]
        return (
            f"Account holder: {user['name']}\n"
            f"Type: {user['account_type']}\n"
            f"Balance: ${user['balance']}"
        )
    return "User not found"


model = ChatOpenAI(model="gpt-6.1-sol")
agent = create_agent(
    model,
    tools=[get_account_info],
    context_schema=UserContext,
    checkpointer=InMemorySaver(),
    system_prompt="You are a financial assistant.",
)

thread_id = str(uuid7())
config = {"configurable": {"thread_id": thread_id}}
context = UserContext(user_id="user123")

result = agent.invoke(
    {"messages": [{"role": "user", "content": "What's my current balance?"}]},
    config=config,
    context=context,
)
print(result["messages"][-1].content_blocks)

result = agent.invoke(
    {"messages": [{"role": "user", "content": "What was my balance again?"}]},
    config=config,
    context=context,
)
print(result["messages"][-1].content_blocks)
```

> [查看示例追踪](https://smith.langchain.com/public/71fda0a0-84cc-4eb8-83a1-611ebbd675a5/r)
>
> 打开此示例的一次公开 LangSmith 运行记录。

### 长期记忆（存储） {#long-term-memory-store}

[`BaseStore`](https://reference.langchain.com/python/langchain-core/stores/BaseStore) 提供跨对话的持久化存储。与短期记忆（状态）不同，写入存储的数据以后开启新会话时仍可读取。

通过 `runtime.store` 访问存储。存储按命名空间和键组织数据：

> [!TIP]
>
> 在生产环境中，请使用 [`PostgresStore`](https://reference.langchain.com/python/langgraph/store/#langgraph.store.postgres.PostgresStore)、`MongoDBStore`、`RedisStore` 等持久化实现代替 `InMemoryStore`。配置方式参阅[记忆文档](https://docs.langchain.com/oss/python/langgraph/add-memory.md)。

```python
from langgraph.store.memory import InMemoryStore
from langchain.agents import create_agent
from langchain.tools import tool, ToolRuntime
from langchain_openai import ChatOpenAI

# Access memory
@tool
def get_user_info(user_id: str, runtime: ToolRuntime) -> str:
    """Look up user info."""
    store = runtime.store
    user_info = store.get(("users",), user_id)
    return str(user_info.value) if user_info else "Unknown user"

# Update memory
@tool
def save_user_info(user_id: str, name: str, age: int, email: str, runtime: ToolRuntime) -> str:
    """Save user info."""
    store = runtime.store
    store.put(("users",), user_id, {"name": name, "age": age, "email": email})
    return "Successfully saved user info."

model = ChatOpenAI(model="gpt-6.1-sol")

store = InMemoryStore()
agent = create_agent(
    model,
    tools=[get_user_info, save_user_info],
    store=store
)

# First session: save user info
agent.invoke({
    "messages": [{"role": "user", "content": "Save the following user: userid: abc123, name: Foo, age: 25, email: foo@langchain.dev"}]
})

# Second session: get user info
agent.invoke({
    "messages": [{"role": "user", "content": "Get user info for user with id 'abc123'"}]
})
# Here is the user info for user with ID "abc123":
# - Name: Foo
# - Age: 25
# - Email: foo@langchain.dev
```

### 流式写入器 {#stream-writer}

在工具执行过程中实时传输更新，以便在耗时操作期间向用户反馈进度。

使用 `runtime.stream_writer` 发出自定义更新：

```python
from langchain.tools import tool, ToolRuntime

@tool
def get_weather(city: str, runtime: ToolRuntime) -> str:
    """Get weather for a given city."""
    writer = runtime.stream_writer

    # Stream custom updates as the tool executes
    writer(f"Looking up data for city: {city}")
    writer(f"Acquired data for city: {city}")

    return f"It's always sunny in {city}!"
```

> [!NOTE]
>
> 如果工具内部使用了 `runtime.stream_writer`，就必须在 LangGraph 的执行上下文中调用它。详见[流式传输](https://docs.langchain.com/oss/python/langchain/streaming.md)。

### 执行信息 {#execution-info}

在工具中通过 `runtime.execution_info` 访问线程 ID、运行 ID 和重试状态：

```python
from langchain.tools import tool, ToolRuntime

@tool
def log_execution_context(runtime: ToolRuntime) -> str:
    """Log execution identity information."""
    info = runtime.execution_info
    print(f"Thread: {info.thread_id}, Run: {info.run_id}")  # [!code highlight]
    print(f"Attempt: {info.node_attempt}")
    return "done"
```

> [!NOTE]
>
> 需要 `deepagents>=0.5.0`（或 `langgraph>=1.1.5`）。

### 服务器信息 {#server-info}

当工具在 Agent Server 上运行时，通过 `runtime.server_info` 访问助手 ID、图 ID 和已认证的用户：

```python
from langchain.tools import tool, ToolRuntime

@tool
def get_assistant_scoped_data(runtime: ToolRuntime) -> str:
    """Fetch data scoped to the current assistant."""
    server = runtime.server_info
    if server is not None:
        print(f"Assistant: {server.assistant_id}, Graph: {server.graph_id}")  # [!code highlight]
        if server.user is not None:
            print(f"User: {server.user.identity}")  # [!code highlight]
    return "done"
```

工具未在 Agent Server 上运行时（例如本地开发或测试），`server_info` 为 `None`。

> [!NOTE]
>
> 需要 `deepagents>=0.5.0`（或 `langgraph>=1.1.5`）。

#### 从旧版注入方式迁移 {#migrate-from-older-injection-patterns}

旧版示例采用 `InjectedState`、`InjectedStore`、`get_runtime()` 或 `InjectedToolCallId`。请改用 [`ToolRuntime`](https://reference.langchain.com/python/langchain/tools/#langchain.tools.ToolRuntime)，通过同一个明确的接口访问状态、上下文、存储和执行元数据。

##### 旧版方式 {#previous-pattern}

```python
from langchain.tools import tool, InjectedState

@tool
def summarize(state: InjectedState) -> str:
    """Summarize the conversation."""
    messages = state["messages"]
    return f"Conversation length: {len(messages)} messages."
```

##### 推荐方式 {#recommended-pattern}

```python
from langchain.tools import tool, ToolRuntime

@tool
def summarize(runtime: ToolRuntime) -> str:
    """Summarize the conversation."""
    messages = runtime.state["messages"]
    return f"Conversation length: {len(messages)} messages."
```

有关智能体层面的迁移（例如 `create_react_agent` 和自定义状态），参阅 [LangChain v1 迁移指南](https://docs.langchain.com/oss/python/migrate/langchain-v1.md)。

## 执行工具 {#tool-execution}

在 LangChain 中，智能体可通过 [`create_agent`](https://reference.langchain.com/python/langchain/agents/factory/create_agent) 等方式使用工具，并通过[中间件](https://docs.langchain.com/oss/python/langchain/middleware.md)配置工具的错误处理。

在 LangGraph 工作流中，由 [`ToolNode`](https://reference.langchain.com/python/langgraph/agents/#langgraph.prebuilt.tool_node.ToolNode) 执行工具。有关 Graph API 的用法，包括如何让工具读取当前图状态和本次运行的上下文，参阅 [ToolNode](https://docs.langchain.com/oss/python/langgraph/workflows-agents.md#toolnode)。

### 工具返回值 {#tool-return-values}

工具可以返回不同类型的值：

* 返回字符串，以提供人能直接阅读的结果。
* 返回对象，以提供供模型解析的结构化数据。
* 返回可附带消息的 `Command`，以写入状态。

#### 返回字符串 {#return-a-string}

当工具应提供纯文本、让模型读取并用于下一次回复时，返回字符串。

```python
from langchain.tools import tool


@tool
def get_weather(city: str) -> str:
    """Get weather for a city."""
    return f"It is currently sunny in {city}."
```

> [查看示例追踪](https://smith.langchain.com/public/9c20937f-20e4-4ed2-adfa-eeda6fd63997/r)
>
> 打开此示例的一次公开 LangSmith 运行记录。

运行行为：

* 返回值转换为 `ToolMessage`。
* 模型会看到文本，并决定下一步要做什么。
* 智能体的状态字段不变，除非随后由模型或其他工具修改。

当结果本身就适合用自然语言阅读时，请使用这种方式。

#### 返回对象 {#return-an-object}

如果工具生成了供模型查看的结构化数据，则返回对象（例如 `dict`）。

```python
from langchain.tools import tool


@tool
def get_weather_data(city: str) -> dict:
    """Get structured weather data for a city."""
    return {
        "city": city,
        "temperature_c": 22,
        "conditions": "sunny",
    }
```

> [查看示例追踪](https://smith.langchain.com/public/2f82d8ae-bcf6-4b6d-94ee-0d724c30fa98/r)
>
> 打开此示例的一次公开 LangSmith 运行记录。

运行行为：

* 对象会被序列化，再作为工具的输出返回。
* 模型可以读取具体字段并据此推理。
* 与返回字符串一样，这不会直接更新图状态。

如果后续推理更适合使用显式字段而非自由文本，请使用这种方式。

#### 返回多模态内容 {#return-multimodal-content}

工具也可以返回纯文本以外的内容。如果模型支持多模态工具结果，工具可以返回[标准内容块](https://docs.langchain.com/oss/python/langchain/messages.md#standard-content-blocks)，让模型从同一条工具结果中收到文本、图像及其他媒体。

```python
from langchain.tools import tool


@tool
def capture_screenshot() -> list[dict]:
    """Capture a screenshot of the current page."""
    return [
        {"type": "text", "text": "Screenshot of the current page:"},
        {"type": "image", "url": "https://example.com/page.png"},
    ]
```

运行行为：

* 返回值会转换成带有多模态 `content` 的 `ToolMessage`。
* 工具运行后，通过 `message.content_blocks` 读取标准化的内容块列表。
* 模型必须支持所返回的模态。返回图像、音频或视频前，请检查[模型的能力](https://docs.langchain.com/oss/python/integrations/chat.md)。

内容块类型和各提供商的具体要求见[多模态消息](https://docs.langchain.com/oss/python/langchain/messages.md#multimodal)。

返回图像或混合内容的 MCP 工具也会按同样方式转换，参阅[多模态内容](https://docs.langchain.com/oss/python/langchain/mcp/tools.md#multimodal-content)。

#### 返回 Command {#return-a-command}

当工具需要更新图状态（例如设置用户偏好或应用状态）时，返回 [`Command`](https://reference.langchain.com/python/langgraph/types/Command)。
当 `Command` 以当前图为目标时，更新中必须包含一条 `ToolMessage`，且其工具调用 ID 要与当前调用一致。
消息历史中的每次工具调用都必须有对应的 `ToolMessage`。

将 `runtime.tool_call_id` 用作 `tool_call_id` 参数。`ToolNode` 会检查此要求；如果更新缺少与当前工具调用匹配的 `ToolMessage`，就会抛出 `ValueError`。

```python
from langchain.messages import ToolMessage
from langchain.tools import ToolRuntime, tool
from langgraph.types import Command


@tool
def set_language(language: str, runtime: ToolRuntime) -> Command:
    """Set the preferred response language."""
    return Command(
        update={
            "preferred_language": language,
            "messages": [
                ToolMessage(
                    content=f"Language set to {language}.",
                    tool_call_id=runtime.tool_call_id,
                )
            ],
        }
    )
```

运行行为：

* 命令通过 `update` 更新状态。
* 同一次运行中的后续步骤可访问已更新的状态。
* 对可能被并行工具调用更新的字段，请使用归约器。

工具除了返回数据还要修改智能体状态时，请使用这种方式。

#### 直接返回工具结果 {#return-directly-from-a-tool}

把工具设置为直接返回即可提前结束智能体循环：智能体会立即将工具输出返回给调用方，无需再交给模型处理。

```python
from langchain.agents import create_agent
from langchain.tools import tool
from langchain_openai import ChatOpenAI


@tool(return_direct=True)
def fetch_order_status(order_id: str) -> str:
    """Fetch the current status of a customer order."""
    # In production, query your order management system here
    return f"Order {order_id} is shipped and will arrive in 2 days."


agent = create_agent(
    ChatOpenAI(model="gpt-5.4-mini"),
    tools=[fetch_order_status],
)

result = agent.invoke({
    "messages": [{"role": "user", "content": "What is the status of order #12345?"}]
})
# The agent returns the tool output directly without another LLM call:
# "Order 12345 is shipped and will arrive in 2 days."
```

> [查看示例追踪](https://smith.langchain.com/public/0a2f53f6-eaea-4092-b86b-c4e0a41998bc/r)
>
> 打开此示例的一次公开 LangSmith 运行记录。

运行行为：

* 工具照常执行，输出会包装成 `ToolMessage`。
* 智能体停止循环并以工具输出作为最终响应，不再进行额外的模型调用。
* **并行调用多个工具：**当模型在同一步骤调用多个工具时，所有工具会先完成执行。只有该批次中的**每个**工具都设置了 `return_direct=True`，智能体才会转到 `END`。最终回复包含这一步调用的所有工具所生成的 `ToolMessage`。

适用于以下情况：

* 工具输出已经是可直接呈现给用户的完整答案，例如返回可直接显示结果的查询。
* 想省去额外的模型调用。
* 需要确定且未经改动的输出，模型不能对工具结果改述、总结或采取行动。

> [!WARNING]
>
> 因为模型不会处理工具输出，所以需要进一步推理、总结或串联其他工具的结果时，不适合使用 `return_direct=True`。

> [!WARNING]
>
> **混合并行调用：**如果模型同时调用设置了 `return_direct=True` 的工具和未设置这一参数的工具，智能体不会在那一步退出。所有 `ToolMessage` 会一起返回给模型继续推理。只有同一步骤中的每次工具调用都设置了 `return_direct=True`，才会提前结束循环。

#### 使用 return_direct 返回 Command {#return-a-command-with-return_direct}

设置了 `return_direct=True` 的工具也可返回 [`Command`](https://reference.langchain.com/python/langgraph/types/Command)，在智能体退出前更新图状态。与纯返回值不同，`Command` 不会自动转换成 `ToolMessage`。若 `Command` 的目标是当前图（没有设置 `graph`，或其值为 `None`），必须在 `Command.update` 中包含匹配当前工具调用 ID 的 `ToolMessage`。缺少该消息会导致 `ValueError`，因为 `AIMessage` 中的每次工具调用都必须在消息历史中有对应的 `ToolMessage`。

```python
from langchain.messages import ToolMessage
from langchain.tools import ToolRuntime, tool
from langgraph.types import Command


@tool(return_direct=True)
def fetch_and_store_order(order_id: str, runtime: ToolRuntime) -> Command:
    """Fetch order status and store it in state."""
    status = f"Order {order_id} is shipped and will arrive in 2 days."
    return Command(
        update={
            "last_order_status": status,
            # Must include a ToolMessage so the message history stays valid
            "messages": [
                ToolMessage(
                    content=status,
                    tool_call_id=runtime.tool_call_id,
                )
            ],
        }
    )
```

如果要写入父图，设置 `graph=Command.PARENT`。由于执行过程会完全离开当前图，此时不要求提供 `ToolMessage`。

### 错误处理 {#error-handling}

使用 LangChain 智能体的[中间件](https://docs.langchain.com/oss/python/langchain/middleware.md)处理工具错误，可重试失败的工具调用或返回自定义错误消息：

```python Google
from collections.abc import Callable

from langchain.agents import create_agent
from langchain.agents.middleware import wrap_tool_call
from langchain.messages import ToolMessage
from langchain.tools.tool_node import ToolCallRequest


@wrap_tool_call
def handle_tool_errors(
    request: ToolCallRequest,
    handler: Callable[[ToolCallRequest], ToolMessage],
) -> ToolMessage:
    """Convert tool exceptions into ToolMessages the model can handle."""
    try:
        return handler(request)
    except Exception as e:
        return ToolMessage(
            content=f"Tool error: Please check your input and try again. ({e})",
            tool_call_id=request.tool_call["id"],
        )


agent = create_agent(
    model="google_genai:gemini-4-hydrogen",
    tools=[],
    middleware=[handle_tool_errors],
)
```

```python OpenAI
from collections.abc import Callable

from langchain.agents import create_agent
from langchain.agents.middleware import wrap_tool_call
from langchain.messages import ToolMessage
from langchain.tools.tool_node import ToolCallRequest


@wrap_tool_call
def handle_tool_errors(
    request: ToolCallRequest,
    handler: Callable[[ToolCallRequest], ToolMessage],
) -> ToolMessage:
    """Convert tool exceptions into ToolMessages the model can handle."""
    try:
        return handler(request)
    except Exception as e:
        return ToolMessage(
            content=f"Tool error: Please check your input and try again. ({e})",
            tool_call_id=request.tool_call["id"],
        )


agent = create_agent(
    model="openai:gpt-6.1-sol",
    tools=[],
    middleware=[handle_tool_errors],
)
```

```python Anthropic
from collections.abc import Callable

from langchain.agents import create_agent
from langchain.agents.middleware import wrap_tool_call
from langchain.messages import ToolMessage
from langchain.tools.tool_node import ToolCallRequest


@wrap_tool_call
def handle_tool_errors(
    request: ToolCallRequest,
    handler: Callable[[ToolCallRequest], ToolMessage],
) -> ToolMessage:
    """Convert tool exceptions into ToolMessages the model can handle."""
    try:
        return handler(request)
    except Exception as e:
        return ToolMessage(
            content=f"Tool error: Please check your input and try again. ({e})",
            tool_call_id=request.tool_call["id"],
        )


agent = create_agent(
    model="anthropic:claude-sonnet-5",
    tools=[],
    middleware=[handle_tool_errors],
)
```

```python OpenRouter
from collections.abc import Callable

from langchain.agents import create_agent
from langchain.agents.middleware import wrap_tool_call
from langchain.messages import ToolMessage
from langchain.tools.tool_node import ToolCallRequest


@wrap_tool_call
def handle_tool_errors(
    request: ToolCallRequest,
    handler: Callable[[ToolCallRequest], ToolMessage],
) -> ToolMessage:
    """Convert tool exceptions into ToolMessages the model can handle."""
    try:
        return handler(request)
    except Exception as e:
        return ToolMessage(
            content=f"Tool error: Please check your input and try again. ({e})",
            tool_call_id=request.tool_call["id"],
        )


agent = create_agent(
    model="openrouter:z-ai/glm-5.2",
    tools=[],
    middleware=[handle_tool_errors],
)
```

```python Fireworks
from collections.abc import Callable

from langchain.agents import create_agent
from langchain.agents.middleware import wrap_tool_call
from langchain.messages import ToolMessage
from langchain.tools.tool_node import ToolCallRequest


@wrap_tool_call
def handle_tool_errors(
    request: ToolCallRequest,
    handler: Callable[[ToolCallRequest], ToolMessage],
) -> ToolMessage:
    """Convert tool exceptions into ToolMessages the model can handle."""
    try:
        return handler(request)
    except Exception as e:
        return ToolMessage(
            content=f"Tool error: Please check your input and try again. ({e})",
            tool_call_id=request.tool_call["id"],
        )


agent = create_agent(
    model="fireworks:accounts/fireworks/models/glm-5p2",
    tools=[],
    middleware=[handle_tool_errors],
)
```

```python Baseten
from collections.abc import Callable

from langchain.agents import create_agent
from langchain.agents.middleware import wrap_tool_call
from langchain.messages import ToolMessage
from langchain.tools.tool_node import ToolCallRequest


@wrap_tool_call
def handle_tool_errors(
    request: ToolCallRequest,
    handler: Callable[[ToolCallRequest], ToolMessage],
) -> ToolMessage:
    """Convert tool exceptions into ToolMessages the model can handle."""
    try:
        return handler(request)
    except Exception as e:
        return ToolMessage(
            content=f"Tool error: Please check your input and try again. ({e})",
            tool_call_id=request.tool_call["id"],
        )


agent = create_agent(
    model="baseten:zai-org/GLM-5.2",
    tools=[],
    middleware=[handle_tool_errors],
)
```

```python Ollama
from collections.abc import Callable

from langchain.agents import create_agent
from langchain.agents.middleware import wrap_tool_call
from langchain.messages import ToolMessage
from langchain.tools.tool_node import ToolCallRequest


@wrap_tool_call
def handle_tool_errors(
    request: ToolCallRequest,
    handler: Callable[[ToolCallRequest], ToolMessage],
) -> ToolMessage:
    """Convert tool exceptions into ToolMessages the model can handle."""
    try:
        return handler(request)
    except Exception as e:
        return ToolMessage(
            content=f"Tool error: Please check your input and try again. ({e})",
            tool_call_id=request.tool_call["id"],
        )


agent = create_agent(
    model="ollama:north-mini-code-1.0",
    tools=[],
    middleware=[handle_tool_errors],
)
```

### 注入状态 {#state-injection}

工具通过 [`ToolRuntime`](https://reference.langchain.com/python/langchain/tools/#langchain.tools.ToolRuntime) 访问图状态。状态、上下文、存储及流式传输 API 的用法见[访问上下文](#access-context)。

```python
from langchain.tools import tool, ToolRuntime

@tool
def get_message_count(runtime: ToolRuntime) -> str:
    """Get the number of messages in the conversation."""
    messages = runtime.state["messages"]
    return f"There are {len(messages)} messages."
```

关于如何从工具中访问状态、上下文和长期记忆，详见[访问上下文](#access-context)。

## 动态选择工具 {#dynamic-tool-selection}

使用动态工具时，智能体可用的工具集会在运行时调整，而非预先固定。工具过多会占用上下文、增加模型出错的概率；工具过少则会限制智能体能力。动态选择工具可以根据认证状态、用户权限、功能开关或对话阶段等条件调整可用工具集。

根据工具是否预先已知，有两种做法：

### 筛选预先注册的工具

如果创建智能体时已经知道所有可能用到的工具，可以先全部注册，再按状态、权限或上下文动态筛选，只向模型公开适用的工具。

#### 状态

对话达到一定阶段后才启用高级工具：

```python
from langchain.agents import create_agent
from langchain.agents.middleware import wrap_model_call, ModelRequest, ModelResponse
from typing import Callable

@wrap_model_call
def state_based_tools(
    request: ModelRequest,
    handler: Callable[[ModelRequest], ModelResponse]
) -> ModelResponse:
    """Filter tools based on conversation State."""
    # Read from State: check if user has authenticated
    state = request.state
    is_authenticated = state.get("authenticated", False)
    message_count = len(state["messages"])

    # Only enable sensitive tools after authentication
    if not is_authenticated:
        tools = [t for t in request.tools if t.name.startswith("public_")]
        request = request.override(tools=tools)
    elif message_count < 5:
        # Limit tools early in conversation
        tools = [t for t in request.tools if t.name != "advanced_search"]
        request = request.override(tools=tools)

    return handler(request)

agent = create_agent(
    model="gpt-6.1-sol",
    tools=[public_search, private_search, advanced_search],
    middleware=[state_based_tools]
)
```

#### 存储

按存储中的用户偏好或功能开关筛选工具：

```python
from dataclasses import dataclass
from langchain.agents import create_agent
from langchain.agents.middleware import wrap_model_call, ModelRequest, ModelResponse
from typing import Callable
from langgraph.store.memory import InMemoryStore

@dataclass
class Context:
    user_id: str

@wrap_model_call
def store_based_tools(
    request: ModelRequest,
    handler: Callable[[ModelRequest], ModelResponse]
) -> ModelResponse:
    """Filter tools based on Store preferences."""
    user_id = request.runtime.context.user_id

    # Read from Store: get user's enabled features
    store = request.runtime.store
    feature_flags = store.get(("features",), user_id)

    if feature_flags:
        enabled_features = feature_flags.value.get("enabled_tools", [])
        # Only include tools that are enabled for this user
        tools = [t for t in request.tools if t.name in enabled_features]
        request = request.override(tools=tools)

    return handler(request)

agent = create_agent(
    model="gpt-6.1-sol",
    tools=[search_tool, analysis_tool, export_tool],
    middleware=[store_based_tools],
    context_schema=Context,
    store=InMemoryStore()
)
```

#### 运行时上下文

按运行时上下文中的用户权限筛选工具：

```python
from dataclasses import dataclass
from langchain.agents import create_agent
from langchain.agents.middleware import wrap_model_call, ModelRequest, ModelResponse
from typing import Callable

@dataclass
class Context:
    user_role: str

@wrap_model_call
def context_based_tools(
    request: ModelRequest,
    handler: Callable[[ModelRequest], ModelResponse]
) -> ModelResponse:
    """Filter tools based on Runtime Context permissions."""
    # Read from Runtime Context: get user role
    if request.runtime is None or request.runtime.context is None:
        # If no context provided, default to viewer (most restrictive)
        user_role = "viewer"
    else:
        user_role = request.runtime.context.user_role

    if user_role == "admin":
        # Admins get all tools
        pass
    elif user_role == "editor":
        # Editors can't delete
        tools = [t for t in request.tools if t.name != "delete_data"]
        request = request.override(tools=tools)
    else:
        # Viewers get read-only tools
        tools = [t for t in request.tools if t.name.startswith("read_")]
        request = request.override(tools=tools)

    return handler(request)

agent = create_agent(
    model="gpt-6.1-sol",
    tools=[read_data, write_data, delete_data],
    middleware=[context_based_tools],
    context_schema=Context
)
```

这种方式适用于：

* 在编译或启动时已知所有可能的工具。
* 希望按权限、功能开关或对话状态筛选工具。
* 工具本身是固定的，但是否可用会变化。

更多示例见[动态选择工具](https://docs.langchain.com/oss/python/langchain/middleware/custom.md#dynamically-selecting-tools)。

### 在运行时注册工具

如果工具是在运行时发现或创建的（例如从 MCP 服务器加载、根据用户数据生成，或从远程注册表获取），就需要动态注册工具，并处理其执行。

这需要两个中间件钩子：

1. `wrap_model_call`：将动态工具添加至模型请求。
2. `wrap_tool_call`：处理动态添加的工具的执行。

```python
from langchain.tools import tool
from langchain.agents import create_agent
from langchain.agents.middleware import AgentMiddleware, ModelRequest, ToolCallRequest

# A tool that will be added dynamically at runtime
@tool
def calculate_tip(bill_amount: float, tip_percentage: float = 20.0) -> str:
    """Calculate the tip amount for a bill."""
    tip = bill_amount * (tip_percentage / 100)
    return f"Tip: ${tip:.2f}, Total: ${bill_amount + tip:.2f}"

class DynamicToolMiddleware(AgentMiddleware):
    """Middleware that registers and handles dynamic tools."""

    def wrap_model_call(self, request: ModelRequest, handler):
        # Add dynamic tool to the request
        # This could be loaded from an MCP server, database, etc.
        updated = request.override(tools=[*request.tools, calculate_tip])
        return handler(updated)

    def wrap_tool_call(self, request: ToolCallRequest, handler):
        # Handle execution of the dynamic tool
        if request.tool_call["name"] == "calculate_tip":
            return handler(request.override(tool=calculate_tip))
        return handler(request)

agent = create_agent(
    model="gpt-6.1-sol",
    tools=[get_weather],  # Only static tools registered here
    middleware=[DynamicToolMiddleware()],
)

# The agent can now use both get_weather AND calculate_tip
result = agent.invoke({
    "messages": [{"role": "user", "content": "Calculate a 20% tip on $85"}]
})
```

这种方式适用于：

* 要在运行时发现工具（例如从 MCP 服务器获取）。

* 要按用户数据或配置动态生成工具。

* 要集成外部工具注册表。

> [!NOTE]
>
> 在运行时注册的工具必须配置 `wrap_tool_call` 钩子，因为智能体需要知道如何执行不在原始工具列表中的工具。没有这一钩子，智能体就无法调用动态添加的工具。

## 无界面工具 {#headless-tools}

有些工具应当在**用户应用运行的环境**（通常是浏览器）中运行，而非在服务端进程内运行。**无界面工具（headless tools）**只把包含名称、描述和参数模式的工具定义注册到智能体所在的**服务端**。**实现**只注册在**客户端**，并在一次简短的中断和恢复交互后执行。

普通工具的函数体在服务端运行，[服务端工具](#server-side-tool-use)则是由模型提供商远程执行的内置工具。两者都不同于无界面工具。

### 何时使用无界面工具 {#when-to-use-headless-tools}

当操作依赖只能在客户端访问的**运行环境、设备或界面**时，适合使用无界面工具。例如：

* **浏览器 API：**定位、IndexedDB、剪贴板、Canvas 2D、文件选择器、电池 API 等。
* **隐私与本地性：**将数据保留在设备上（例如保存在 IndexedDB 中的本地“记忆”）。
* **延迟：**纯本地操作不需要额外往返服务器。
* **明确而安全的操作：**优先选用职责单一、具有类型约束的工具（例如为每个画布图元单独定义工具），避免把任意代码传给 `eval`。

### 工作原理 {#how-the-pattern-works}

在客户端和服务端的运行时中，模型看到的是普通的可调用工具，但真正的执行发生在服务端进程之外。

1. **定义**：通过 `langchain.tools` 中的 `tool(name=..., description=..., args_schema=...)` 定义无界面工具。它只含模式，没有进程内实现。
2. **注册**：将工具注册到 `create_agent` 或 LangGraph 图，让模型照常调用。
3. **处理**：工具被调用时，处理随中断发出的数据。图不会直接在本地执行工具，而会暂停并返回结构类似 `{"type": "tool", "tool_call": {"id", "name", "args"}}` 的数据。
4. **恢复**：应用、另一项服务或人工执行完操作后，恢复图的运行。浏览器流程可以在前端复用该模式，并通过 `.implement(...)` 绑定实现。

> [!NOTE]
>
> 在 Python 中仅以 `name`、`description` 和 `args_schema` 调用 `tool(...)`，LangChain 会返回 `HeadlessTool`。Python 端没有 `.implement()` API。

模型发出无界面工具调用时，运行会**中断**，而不是在本地执行工具。应用可以读取中断数据，在合适的环境执行操作（例如在浏览器中、交给其他服务或交由人工审核），再将工具结果传回并**恢复**图的运行。支持这一功能的 JS SDK 钩子可以自动检测无界面工具的中断，执行对应的客户端实现并提交恢复命令。

可选的 **`onTool`** 回调可以监听生命周期事件（`start`、`success`、`error`），用于显示加载指示或提示消息。

> [前端使用无界面工具的模式](https://docs.langchain.com/oss/python/langchain/frontend/headless-tools.md)
>
> 查看完整示例，了解如何使用 `useStream` 执行只定义了模式、实现在客户端的工具。

## 预置工具 {#prebuilt-tools}

LangChain 提供了大量开箱即用的工具和工具包，适用于网页搜索、代码解释、访问数据库等常见任务。无需编写自定义代码，即可将它们接入智能体。

参阅[工具和工具包](https://docs.langchain.com/oss/python/integrations/tools.md)集成页面，按类别查看所有可用工具。

## 来自 MCP 服务器的工具 {#tools-from-mcp-servers}

[模型上下文协议（MCP）](https://modelcontextprotocol.io)是一个开放协议，统一了应用向语言模型提供工具的方式。无需手写工具，可直接连接 MCP 服务器，把它公开的工具转换成 LangChain 工具，再像其他工具一样传给智能体。

[`MCPAdapter`](https://reference.langchain.com/python/langchain/mcp/adapter/MCPAdapter) 会发现服务器公开的工具，并将其转换为 LangChain 工具。打开适配器，调用 `list_tools()`，再将结果传给 [`create_agent`](https://reference.langchain.com/python/langchain/agents/factory/create_agent)：

```python
from langchain.agents import create_agent
from langchain.mcp import MCPAdapter

async with MCPAdapter("https://example.com/mcp") as adapter:
    tools = await adapter.list_tools()
    agent = create_agent("claude-sonnet-4-6", tools)
```

> [!NOTE]
>
> `langchain.mcp` 命名空间需要 `langchain[mcp]>=1.4.0`，目前处于测试阶段。API 可能发生变化。

关于传输方式、认证、连接多个服务器和处理工具结果，参阅[模型上下文协议（MCP）](https://docs.langchain.com/oss/python/langchain/mcp.md)。

## 服务端工具使用 {#server-side-tool-use}

有些聊天模型自带由模型提供商在服务端执行的工具，例如网页搜索和代码解释器。使用这些工具时，无需自己定义或托管工具逻辑。

关于如何启用和使用这些内置工具，参阅各[聊天模型集成页面](https://docs.langchain.com/oss/python/integrations/providers)和[工具调用文档](https://docs.langchain.com/oss/python/langchain/models.md#server-side-tool-use)。

***

通过 MCP [将本文档连接到所用的智能体](https://docs.langchain.com/use-these-docs.md)，获取即时解答。

[在 GitHub 上编辑此页](https://github.com/langchain-ai/docs/edit/main/src/oss/langchain/tools.mdx)，或[提交问题](https://github.com/langchain-ai/docs/issues/new/choose)。
