---
title: "Configure nodes"
titleZh: "配置节点"
source: "https://docs.langchain.com/oss/python/langgraph/graph-api-nodes"
descriptionZh: "为 LangGraph 节点添加运行时配置、重试策略、超时、错误处理、默认值和缓存。"
status: translated
---

> **文档索引**
> 完整文档索引：[llms.txt](https://docs.langchain.com/llms.txt)。
> 开始阅读前，可用该索引查找全部页面。

# 配置节点

> 为 LangGraph 节点添加运行时配置、重试策略、超时、错误处理、默认值和缓存。

[节点](https://docs.langchain.com/oss/python/langgraph/graph-api.md#nodes)是图 API 中的执行步骤。本页介绍如何在添加节点时为其配置运行时参数、重试、超时、错误处理器、默认值和缓存。要了解怎样将节点连成顺序、分支或循环，参阅[控制流](https://docs.langchain.com/oss/python/langgraph/graph-api-control-flow.md)。重试、超时和错误处理的完整生命周期见[容错](https://docs.langchain.com/oss/python/langgraph/fault-tolerance.md)。

## 添加运行时配置 {#add-runtime-configuration}

可以在运行时传入需要使用的大语言模型、系统提示词等参数，无需把它们存入图状态。

要添加运行时配置：

1. 为配置声明数据结构。
2. 在节点或条件边的函数签名中添加配置参数。
3. 将配置传给图。

下面是一个简单示例：

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from langgraph.graph import END, StateGraph, START
from langgraph.runtime import Runtime
from typing_extensions import TypedDict

# 1. Specify config schema
class ContextSchema(TypedDict):
    my_runtime_value: str

# 2. Define a graph that accesses the config in a node
class State(TypedDict):
    my_state_value: int

def node(state: State, runtime: Runtime[ContextSchema]):  # [!code highlight]
    if runtime.context["my_runtime_value"] == "a":  # [!code highlight]
        return {"my_state_value": 1}
    elif runtime.context["my_runtime_value"] == "b":  # [!code highlight]
        return {"my_state_value": 2}
    else:
        raise ValueError("Unknown values.")

builder = StateGraph(State, context_schema=ContextSchema)  # [!code highlight]
builder.add_node(node)
builder.add_edge(START, "node")
builder.add_edge("node", END)

graph = builder.compile()

# 3. Pass in configuration at runtime:
print(graph.invoke({}, context={"my_runtime_value": "a"}))  # [!code highlight]
print(graph.invoke({}, context={"my_runtime_value": "b"}))  # [!code highlight]
```

```
{'my_state_value': 1}
{'my_state_value': 2}
```

> [accordion] 扩展示例：在运行时指定大语言模型
>
> 调用时选择 OpenAI 或 Anthropic。示例会连接真实的模型服务商，需要 API 密钥。
>
> ```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from dataclasses import dataclass
>
> from langchain.chat_models import init_chat_model
> from langgraph.graph import MessagesState, END, StateGraph, START
> from langgraph.runtime import Runtime
>
> @dataclass
> class ContextSchema:
>     model_provider: str = "anthropic"
>
> MODELS = {
>     "anthropic": init_chat_model("claude-haiku-4-5-20251001"),
>     "openai": init_chat_model("gpt-5.4-mini"),
> }
>
> def call_model(state: MessagesState, runtime: Runtime[ContextSchema]):
>     model = MODELS[runtime.context.model_provider]
>     response = model.invoke(state["messages"])
>     return {"messages": [response]}
>
> builder = StateGraph(MessagesState, context_schema=ContextSchema)
> builder.add_node("model", call_model)
> builder.add_edge(START, "model")
> builder.add_edge("model", END)
>
> graph = builder.compile()
>
> # Usage
> input_message = {"role": "user", "content": "hi"}
> # With no configuration, uses default (Anthropic)
> response_1 = graph.invoke({"messages": [input_message]}, context=ContextSchema())["messages"][-1]
> # Or, can set OpenAI
> response_2 = graph.invoke({"messages": [input_message]}, context={"model_provider": "openai"})["messages"][-1]
>
> print(response_1.response_metadata["model_name"])
> print(response_2.response_metadata["model_name"])
> ```
>
> ```
> claude-haiku-4-5-20251001
> gpt-5.4-mini
> ```

> [accordion] 扩展示例：在运行时指定模型和系统消息
>
> 在调用时配置模型服务商和系统消息。示例会连接真实服务商，需要 API 密钥。
>
> ```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from dataclasses import dataclass
> from langchain.chat_models import init_chat_model
> from langchain.messages import SystemMessage
> from langgraph.graph import END, MessagesState, StateGraph, START
> from langgraph.runtime import Runtime
>
> @dataclass
> class ContextSchema:
>     model_provider: str = "anthropic"
>     system_message: str | None = None
>
> MODELS = {
>     "anthropic": init_chat_model("claude-haiku-4-5-20251001"),
>     "openai": init_chat_model("gpt-5.4-mini"),
> }
>
> def call_model(state: MessagesState, runtime: Runtime[ContextSchema]):
>     model = MODELS[runtime.context.model_provider]
>     messages = state["messages"]
>     if (system_message := runtime.context.system_message):
>         messages = [SystemMessage(system_message)] + messages
>     response = model.invoke(messages)
>     return {"messages": [response]}
>
> builder = StateGraph(MessagesState, context_schema=ContextSchema)
> builder.add_node("model", call_model)
> builder.add_edge(START, "model")
> builder.add_edge("model", END)
>
> graph = builder.compile()
>
> # Usage
> input_message = {"role": "user", "content": "hi"}
> response = graph.invoke({"messages": [input_message]}, context={"model_provider": "openai", "system_message": "Respond in Italian."})
> for message in response["messages"]:
>     message.pretty_print()
> ```
>
> ```
> ================================ Human Message ================================
>
> hi
> ================================== Ai Message ==================================
>
> Ciao! Come posso aiutarti oggi?
> ```

## 添加重试策略 {#add-retry-policies}

如果节点调用的 API、数据库或大语言模型可能暂时失败，可以为节点设置重试策略。

将 `retry_policy` 传给 [`add_node`](https://reference.langchain.com/python/langgraph/graph/state/StateGraph/add_node)，其值是一个 `RetryPolicy` 命名元组。本例使用默认配置：

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from langgraph.types import RetryPolicy

builder.add_node(
    "node_name",
    node_function,
    retry_policy=RetryPolicy(),
)
```

默认情况下，`retry_on` 使用 `default_retry_on`。遇到以下异常以外的异常时，它会重试：

* `ValueError`
* `TypeError`
* `ArithmeticError`
* `ImportError`
* `LookupError`
* `NameError`
* `SyntaxError`
* `RuntimeError`
* `ReferenceError`
* `StopIteration`
* `StopAsyncIteration`
* `OSError`

对于 `requests` 和 `httpx` 等常见 HTTP 库的异常，只有收到 5xx 状态码才会重试。完整的默认设置与参数见[容错](https://docs.langchain.com/oss/python/langgraph/fault-tolerance.md#retries)。

> [accordion] 扩展示例：自定义重试策略
>
> 这些代码片段演示如何设置不同的重试策略，不会创建数据库表，也不会调用图。
>
> 给模型节点和 SQL 节点分别传入不同的重试策略：
>
> ```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> import sqlite3
> from langchain.chat_models import init_chat_model
> from langgraph.graph import END, MessagesState, StateGraph, START
> from langgraph.types import RetryPolicy
> from langchain.messages import AIMessage
>
> con = sqlite3.connect(":memory:")
> model = init_chat_model("claude-haiku-4-5-20251001")
>
> def query_database(state: MessagesState):
>     cursor = con.cursor()
>     cursor.execute("SELECT * FROM Artist LIMIT 10;")
>     query_result = str(cursor.fetchall())
>     return {"messages": [AIMessage(content=query_result)]}
>
> def call_model(state: MessagesState):
>     response = model.invoke(state["messages"])
>     return {"messages": [response]}
>
> # Define a new graph
> builder = StateGraph(MessagesState)
> builder.add_node(
>     "query_database",
>     query_database,
>     retry_policy=RetryPolicy(retry_on=sqlite3.OperationalError),
> )
> builder.add_node("model", call_model, retry_policy=RetryPolicy(max_attempts=5))
> builder.add_edge(START, "model")
> builder.add_edge("model", "query_database")
> builder.add_edge("query_database", END)
> graph = builder.compile()
> ```

## 设置节点超时 {#set-node-timeouts}

> [!NOTE]
>
> 需要 `langgraph>=1.2`。

向 [`add_node`](https://reference.langchain.com/python/langgraph/graph/state/StateGraph/add_node) 传入 `timeout`，限制异步节点单次尝试的执行时间。可以使用表示秒数的数字、`datetime.timedelta`，或使用 [`TimeoutPolicy`](https://reference.langchain.com/python/langgraph/types/TimeoutPolicy) 分别限制运行和空闲时间：

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import asyncio
from typing_extensions import TypedDict

from langgraph.errors import NodeTimeoutError
from langgraph.graph import END, START, StateGraph


class State(TypedDict):
    value: str


async def call_model(state: State) -> State:
    await asyncio.sleep(2)
    return {"value": "done"}


builder = StateGraph(State)
builder.add_node("model", call_model, timeout=1.0)
# Or: timeout=TimeoutPolicy(run_timeout=120, idle_timeout=30)
builder.add_edge(START, "model")
builder.add_edge("model", END)
graph = builder.compile()


async def main():
    try:
        await graph.ainvoke({"value": "start"})
    except NodeTimeoutError:
        print("Node timed out")


asyncio.run(main())
```

节点超时只适用于**异步**节点。给同步节点设置 `timeout` 会导致编译失败，因为无法在进程内安全取消同步 Python 代码的执行。如果要分别限制运行和空闲时间，请传入 [`TimeoutPolicy`](https://reference.langchain.com/python/langgraph/types/TimeoutPolicy)。

节点超时时，LangGraph 会抛出 [`NodeTimeoutError`](https://reference.langchain.com/python/langgraph/errors/NodeTimeoutError)。它**不**继承内置的 `TimeoutError`，后者是 `OSError` 的子类。所以设置了 `retry_policy` 时，默认重试策略会将该错误视为可重试。超时限制独立应用于每次尝试，计时器在每次重试时重置。超时的尝试不会提交缓冲区中的写入。

关于完整的超时生命周期、刷新空闲计时器的来源，以及 `runtime.heartbeat()`，参阅[容错](https://docs.langchain.com/oss/python/langgraph/fault-tolerance.md#timeouts)。

## 处理节点错误 {#handle-node-errors}

> [!NOTE]
>
> 需要 `langgraph>=1.2`。

向 [`add_node`](https://reference.langchain.com/python/langgraph/graph/state/StateGraph/add_node) 传入 `error_handler`，在节点失败且用尽所有重试机会后运行指定函数。错误处理器接收当前状态和带类型的 [`NodeError`](https://reference.langchain.com/python/langgraph/errors/NodeError)，也可以用 [`Command`](https://reference.langchain.com/python/langgraph/types/Command) 路由到恢复分支：

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from langgraph.errors import NodeError
from langgraph.types import Command, RetryPolicy

def payment_error_handler(state: State, error: NodeError) -> Command:
    return Command(
        update={"status": f"compensated: {error.error}"},
        goto="finalize",
    )

builder.add_node(
    "charge_payment",
    charge_payment,
    retry_policy=RetryPolicy(max_attempts=3, retry_on=ConnectionError),
    error_handler=payment_error_handler,
)
```

完整可运行示例、补偿模式和 `Command` 路由见[容错](https://docs.langchain.com/oss/python/langgraph/fault-tolerance.md#error-handling)。

## 设置图级节点默认值 {#set-graph-wide-node-defaults}

> [!NOTE]
>
> 需要 `langgraph>=1.2`。

用 [`set_node_defaults`](https://reference.langchain.com/python/langgraph/graph/state/StateGraph/set_node_defaults) 一次性为整张图的节点设置 `retry_policy`、`timeout`、`cache_policy` 或 `error_handler`，不必在每次调用 [`add_node`](https://reference.langchain.com/python/langgraph/graph/state/StateGraph/add_node) 时重复设置。单个节点的设置优先级更高；默认值在 [`StateGraph.compile`](https://reference.langchain.com/python/langgraph/graph/state/StateGraph/compile) 时应用：

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from langgraph.types import RetryPolicy, TimeoutPolicy

graph = (
    StateGraph(State)
    .set_node_defaults(
        retry_policy=RetryPolicy(max_attempts=3),
        timeout=TimeoutPolicy(run_timeout=30),
        error_handler=fallback_handler,
    )
    .add_node("a", node_a)
    .add_node("b", node_b, retry_policy=RetryPolicy(max_attempts=5))  # overrides default
    .add_edge(START, "a")
    .compile()
)
```

`retry_policy` 和 `timeout` 的默认值适用于所有节点，包括错误处理器节点。`cache_policy` 和 `error_handler` 的默认值只适用于普通节点，因为处理器不会捕获自身的错误，缓存处理器的结果也不安全。子图不会继承这些默认值。

完整的优先级规则和适用范围表见[容错](https://docs.langchain.com/oss/python/langgraph/fault-tolerance.md#graph-defaults)。

## 在节点中访问执行信息 {#access-execution-info-inside-a-node}

通过 `runtime.execution_info` 可获取执行标识和重试信息。它提供线程、运行和检查点标识及重试状态，无需直接读取 `config`。

| 属性 | 类型 | 说明 |
| - | - | - |
| `thread_id` | `str \| None` | 当前执行的线程 ID。未配置检查点保存器时为 `None`。 |
| `run_id` | `str \| None` | 当前执行的运行 ID。配置未提供时为 `None`。 |
| `checkpoint_id` | `str` | 当前执行的检查点 ID。 |
| `checkpoint_ns` | `str` | 当前执行的检查点命名空间。 |
| `task_id` | `str` | 当前执行的任务 ID。 |
| `node_attempt` | `int` | 当前执行的尝试序号，从 1 开始。首次尝试为 `1`，第一次重试为 `2`，依此类推。 |
| `node_first_attempt_time` | `float \| None` | 第一次尝试启动时的 Unix 时间戳，单位为秒。所有重试都保留该值。 |

#### 访问线程和运行 ID {#access-thread-and-run-ids}

在节点内用 `execution_info` 访问线程 ID、运行 ID 及其他标识字段：

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from langgraph.graph import StateGraph, START, END
from langgraph.runtime import Runtime
from typing_extensions import TypedDict

class State(TypedDict):
    result: str

def my_node(state: State, runtime: Runtime):
    info = runtime.execution_info
    if info is None:
        return {"result": "done"}
    print(f"Thread: {info.thread_id}, Run: {info.run_id}")  # [!code highlight]
    return {"result": "done"}

builder = StateGraph(State)
builder.add_node("my_node", my_node)
builder.add_edge(START, "my_node")
builder.add_edge("my_node", END)
graph = builder.compile()
```

#### 根据重试状态调整行为 {#adjust-behavior-based-on-retry-state}

给节点设置了重试策略时，可以用 `execution_info` 检查当前尝试序号，在第一次尝试失败后切换到备用方案：

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from langgraph.graph import StateGraph, START, END
from langgraph.runtime import Runtime
from langgraph.types import RetryPolicy
from typing_extensions import TypedDict

class State(TypedDict):
    result: str

def my_node(state: State, runtime: Runtime):
    info = runtime.execution_info
    if info is not None and info.node_attempt > 1:  # [!code highlight]
        # use a fallback on retries
        return {"result": call_fallback_api()}
    return {"result": call_primary_api()}

builder = StateGraph(State)
builder.add_node("my_node", my_node, retry_policy=RetryPolicy(max_attempts=3))
builder.add_edge(START, "my_node")
builder.add_edge("my_node", END)
graph = builder.compile()
```

节点任务准备完成后会设置 `execution_info`。即使没有配置重试策略，`node_attempt` 也默认为 `1`，并在节点开始执行时设置 `node_first_attempt_time`。

## 在节点中访问服务器信息 {#access-server-info-inside-a-node}

当图在 LangSmith Agent Server 上运行时，可以用 `runtime.server_info` 访问服务器专属的元数据，包括助手 ID、图 ID 和通过身份验证的用户，无需直接读取配置中的元数据或可配置键。

| 属性 | 类型 | 说明 |
| - | - | - |
| `assistant_id` | `str` | 当前部署的助手 ID。 |
| `graph_id` | `str` | 当前部署的图 ID。 |
| `user` | `BaseUser \| None` | 配置了[自定义身份验证](https://docs.langchain.com/langsmith/custom-auth.md)时，返回通过身份验证的用户。 |

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from langgraph.graph import StateGraph, START, END
from langgraph.runtime import Runtime
from typing_extensions import TypedDict

class State(TypedDict):
    result: str

def my_node(state: State, runtime: Runtime):
    server = runtime.server_info
    if server is not None:
        print(f"Assistant: {server.assistant_id}, Graph: {server.graph_id}")  # [!code highlight]
        if server.user is not None:
            print(f"User: {server.user.identity}")
    return {"result": "done"}

builder = StateGraph(State)
builder.add_node("my_node", my_node)
builder.add_edge(START, "my_node")
builder.add_edge("my_node", END)
graph = builder.compile()
```

图未在 Agent Server 上运行时，例如在本地开发或测试期间，`server_info` 为 `None`。

> [!NOTE]
>
> 需要 `langgraph>=1.1.5`。

## 在节点中查看是否请求了平滑停止 {#access-drain-state-inside-a-node}

请求[平滑关闭](https://docs.langchain.com/oss/python/langgraph/fault-tolerance.md#graceful-shutdown)后，`runtime.drain_requested` 为 `True`。在节点内读取该值，可在下一个超级步边界之前跳过开销较大的工作：

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from langgraph.runtime import Runtime

def my_node(state: State, runtime: Runtime) -> State:
    if runtime.drain_requested:  # [!code highlight]
        return {"status": "skipped", "reason": runtime.drain_reason}
    return {"status": do_work()}
```

| 属性 | 类型 | 说明 |
| - | - | - |
| `drain_requested` | `bool` | 如果已为本次运行调用 `RunControl.request_drain()`，则为 `True`。 |
| `drain_reason` | `str \| None` | 传给 `request_drain()` 的原因字符串。未请求平滑停止时为 `None`。 |

> [!NOTE]
>
> 需要 `langgraph>=1.2`。完整的 `RunControl` API 见[平滑关闭](https://docs.langchain.com/oss/python/langgraph/fault-tolerance.md#graceful-shutdown)。

## 添加节点缓存 {#add-node-caching}

如果某个步骤开销较大，又希望对相同输入复用结果，可以使用节点缓存。

要启用缓存：

1. 编译图时传入缓存，例如 `InMemoryCache`。Python 还支持 `SqliteCache`。
2. 给节点设置 [`CachePolicy`](https://reference.langchain.com/python/langgraph/types/CachePolicy)。

[`CachePolicy`](https://reference.langchain.com/python/langgraph/types/CachePolicy) 的选项：

* **`key_func`**：根据节点输入生成缓存键的函数。默认通过 pickle 序列化输入并计算哈希。
* **`ttl`**：缓存条目的有效期，单位为秒。省略此值时，条目不会过期。

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import time

from typing_extensions import TypedDict

from langgraph.cache.memory import InMemoryCache
from langgraph.graph import END, START, StateGraph
from langgraph.types import CachePolicy


class State(TypedDict):
    x: int
    result: int


def expensive_node(state: State) -> dict[str, int]:
    # Expensive computation
    time.sleep(2)
    return {"result": state["x"] * 2}


builder = StateGraph(State)
builder.add_node("expensive_node", expensive_node, cache_policy=CachePolicy(ttl=3))
builder.add_edge(START, "expensive_node")
builder.add_edge("expensive_node", END)

graph = builder.compile(cache=InMemoryCache())

print(graph.invoke({"x": 5}, stream_mode="updates"))  # [!code highlight]
# [{'expensive_node': {'result': 10}}]
print(graph.invoke({"x": 5}, stream_mode="updates"))  # [!code highlight]
# [{'expensive_node': {'result': 10}, '__metadata__': {'cached': True}}]
```

由于执行了模拟的耗时操作，第一次运行约用两秒。第二次运行直接返回缓存结果。

也可以用 [`set_node_defaults`](https://reference.langchain.com/python/langgraph/graph/state/StateGraph/set_node_defaults) 一次性为整张图设置 `cache_policy` 和其他节点选项。参阅[设置图级节点默认值](#set-graph-wide-node-defaults)。

## 另请参阅 {#see-also}

* [图 API](https://docs.langchain.com/oss/python/langgraph/graph-api.md#nodes)
* [控制流](https://docs.langchain.com/oss/python/langgraph/graph-api-control-flow.md)
* [容错](https://docs.langchain.com/oss/python/langgraph/fault-tolerance.md)
* [定义和更新状态](https://docs.langchain.com/oss/python/langgraph/graph-api-state.md)

***

[通过 MCP 接入本文档](https://docs.langchain.com/use-these-docs.md)，让你选用的智能体实时查找答案。

[在 GitHub 上编辑此页](https://github.com/langchain-ai/docs/edit/main/src/oss/langgraph/graph-api-nodes.mdx)，或[提交问题](https://github.com/langchain-ai/docs/issues/new/choose).
