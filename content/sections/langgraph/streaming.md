---
title: "Streaming"
titleZh: "流式输出"
source: "https://docs.langchain.com/oss/python/langgraph/streaming"
status: translated
---

> **文档索引**
> 完整文档索引：[llms.txt](https://docs.langchain.com/llms.txt)。
> 开始阅读前，可用该索引查找全部页面。

# 流式输出

> [!TIP]
>
> 对于新应用，建议使用[事件流](https://docs.langchain.com/oss/python/langgraph/event-streaming.md)。它是 LangGraph v1.2 引入的类型化投影 API。事件流为每种投影（消息、值、子图、输出）分别提供迭代器，可以独立读取，不必根据 `stream_mode` 的数据块类型分支处理。

本页介绍 LangGraph 的流模式 API。它通过 `updates`、`values`、`messages`、`custom`、`checkpoints`、`tasks` 和 `debug` 等流模式公开图的执行过程。需要直接访问图运行时事件或获取某种特定模式的输出时，使用这个 API。

## 开始使用 {#get-started}

### 基本用法 {#basic-usage}

LangGraph 图通过 [`stream`](https://reference.langchain.com/python/langgraph/pregel/#langgraph.pregel.Pregel.stream)（同步）和 [`astream`](https://reference.langchain.com/python/langgraph/pregel/#langgraph.pregel.Pregel.astream)（异步）返回可迭代的流式输出。传入一种或多种[流模式](#stream-modes)，即可选择要接收的数据。

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
for chunk in graph.stream(
    {"topic": "ice cream"},
    stream_mode=["updates", "custom"],  # [!code highlight]
    version="v2",  # [!code highlight]
):
    if chunk["type"] == "updates":
        for node_name, state in chunk["data"].items():
            print(f"Node {node_name} updated: {state}")
    elif chunk["type"] == "custom":
        print(f"Status: {chunk['data']['status']}")
```

```shell title="Output" theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
Status: thinking of a joke...
Node generate_joke updated: {'joke': 'Why did the ice cream go to school? To get a sundae education!'}
```

> [accordion] 完整示例
>
> ```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from typing import TypedDict
> from langgraph.graph import StateGraph, START, END
> from langgraph.config import get_stream_writer
>
>
> class State(TypedDict):
>     topic: str
>     joke: str
>
>
> def generate_joke(state: State):
>     writer = get_stream_writer()
>     writer({"status": "thinking of a joke..."})
>     return {"joke": f"Why did the {state['topic']} go to school? To get a sundae education!"}
>
> graph = (
>     StateGraph(State)
>     .add_node(generate_joke)
>     .add_edge(START, "generate_joke")
>     .add_edge("generate_joke", END)
>     .compile()
> )
>
> for chunk in graph.stream(
>     {"topic": "ice cream"},
>     stream_mode=["updates", "custom"],
>     version="v2",
> ):
>     if chunk["type"] == "updates":
>         for node_name, state in chunk["data"].items():
>             print(f"Node {node_name} updated: {state}")
>     elif chunk["type"] == "custom":
>         print(f"Status: {chunk['data']['status']}")
> ```
>
> ```shell title="Output" theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> Status: thinking of a joke...
> Node generate_joke updated: {'joke': 'Why did the ice cream go to school? To get a sundae education!'}
> ```

> [!TIP]
>
> 使用 [LangSmith](https://smith.langchain.com?utm_source=docs\&utm_medium=cta\&utm_campaign=langsmith-signup\&utm_content=oss-langgraph-streaming) 调试流式事件、逐词元查看大语言模型输出，并监控延迟。配置方法见[追踪快速入门](https://docs.langchain.com/langsmith/trace-with-langgraph.md)。

### 流式输出格式（v2） {#stream-output-format-v2}

> [!NOTE]
>
> 需要 LangGraph 1.1 或更高版本。本页所有示例均使用 `version="v2"`。

向 `stream()` 或 `astream()` 传入 `version="v2"`，即可获得统一的输出格式。无论使用哪种流模式、同时使用多少种模式或怎样设置子图，每个数据块都是结构一致的 `StreamPart` 字典：

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
{
    "type": "values" | "updates" | "messages" | "custom" | "checkpoints" | "tasks" | "debug",
    "ns": (),           # namespace tuple, populated for subgraph events
    "data": ...,        # the actual payload (type varies by stream mode)
}
```

每种流模式对应一个 `TypedDict` 类型，包括 [`ValuesStreamPart`](https://reference.langchain.com/python/langgraph/types/ValuesStreamPart)、[`UpdatesStreamPart`](https://reference.langchain.com/python/langgraph/types/UpdatesStreamPart)、[`MessagesStreamPart`](https://reference.langchain.com/python/langgraph/types/MessagesStreamPart)、[`CustomStreamPart`](https://reference.langchain.com/python/langgraph/types/CustomStreamPart)、[`CheckpointStreamPart`](https://reference.langchain.com/python/langgraph/types/CheckpointStreamPart)、[`TasksStreamPart`](https://reference.langchain.com/python/langgraph/types/TasksStreamPart) 和 [`DebugStreamPart`](https://reference.langchain.com/python/langgraph/types/DebugStreamPart)。这些类型可从 `langgraph.types` 导入。联合类型 [`StreamPart`](https://reference.langchain.com/python/langgraph/types/StreamPart) 以 `part["type"]` 为判别字段，是一个可辨识联合，编辑器和类型检查器可以据此缩小类型范围。

在 v1（默认）中，输出格式取决于流式选项：单一模式返回原始数据，多种模式返回 `(mode, data)` 元组，子图返回 `(namespace, data)` 元组。在 v2 中，格式始终相同：

```python v2 (new) theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
for chunk in graph.stream(inputs, stream_mode="updates", version="v2"):
    print(chunk["type"])  # "updates"
    print(chunk["ns"])    # ()
    print(chunk["data"])  # {"node_name": {"key": "value"}}
```

```python v1 (current default) theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
for chunk in graph.stream(inputs, stream_mode="updates"):
    print(chunk)  # {"node_name": {"key": "value"}}
```

v2 格式也支持类型收窄。可根据 `chunk["type"]` 筛选数据块，并得到正确的载荷类型。每个分支都会将 `part["data"]` 收窄为相应模式的具体类型：

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
for part in graph.stream(
    {"topic": "ice cream"},
    stream_mode=["values", "updates", "messages", "custom"],
    version="v2",
):
    if part["type"] == "values":
        # ValuesStreamPart — full state snapshot after each step
        print(f"State: topic={part['data']['topic']}")
    elif part["type"] == "updates":
        # UpdatesStreamPart — only the changed keys from each node
        for node_name, state in part["data"].items():
            print(f"Node `{node_name}` updated: {state}")
    elif part["type"] == "messages":
        # MessagesStreamPart — (message_chunk, metadata) from LLM calls
        msg, metadata = part["data"]
        print(msg.content, end="", flush=True)
    elif part["type"] == "custom":
        # CustomStreamPart — arbitrary data from get_stream_writer()
        print(f"Progress: {part['data']['progress']}%")
```

## 流模式 {#stream-modes}

将以下一种或多种流模式组成列表，传给 [`stream`](https://reference.langchain.com/python/langgraph/graphs/#langgraph.graph.state.CompiledStateGraph.stream) 或 [`astream`](https://reference.langchain.com/python/langgraph/graphs/#langgraph.graph.state.CompiledStateGraph.astream) 方法：

| 模式 | 类型 | 说明 |
| :- | :- | :- |
| [values](#graph-state) | [`ValuesStreamPart`](https://reference.langchain.com/python/langgraph/types/ValuesStreamPart) | 每一步完成后的完整状态。 |
| [updates](#graph-state) | [`UpdatesStreamPart`](https://reference.langchain.com/python/langgraph/types/UpdatesStreamPart) | 每一步完成后的状态更新。同一步中的多项更新会分别发送。 |
| [messages](#llm-tokens) | [`MessagesStreamPart`](https://reference.langchain.com/python/langgraph/types/MessagesStreamPart) | 大语言模型调用产生的二元组，包含词元和元数据。 |
| [custom](#custom-data) | [`CustomStreamPart`](https://reference.langchain.com/python/langgraph/types/CustomStreamPart) | 节点通过 [`get_stream_writer`](https://reference.langchain.com/python/langgraph/config/get_stream_writer) 输出的自定义数据。 |
| [checkpoints](#checkpoints) | [`CheckpointStreamPart`](https://reference.langchain.com/python/langgraph/types/CheckpointStreamPart) | 检查点事件，格式与 `get_state()` 相同。需要检查点保存器。 |
| [tasks](#tasks) | [`TasksStreamPart`](https://reference.langchain.com/python/langgraph/types/TasksStreamPart) | 任务开始或结束事件，包括结果与错误。需要检查点保存器。 |
| [debug](#debug) | [`DebugStreamPart`](https://reference.langchain.com/python/langgraph/types/DebugStreamPart) | 所有可用信息，包括 `checkpoints`、`tasks` 和额外元数据。 |

### 图状态 {#graph-state}

使用 `updates` 和 `values` 流模式，可以在图执行时输出其状态。

* `updates` 输出图每一步执行后的状态**更新**。
* `values` 输出图每一步执行后的状态**完整值**。

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from typing import TypedDict
from langgraph.graph import StateGraph, START, END


class State(TypedDict):
  topic: str
  joke: str


def refine_topic(state: State):
    return {"topic": state["topic"] + " and cats"}


def generate_joke(state: State):
    return {"joke": f"This is a joke about {state['topic']}"}

graph = (
  StateGraph(State)
  .add_node(refine_topic)
  .add_node(generate_joke)
  .add_edge(START, "refine_topic")
  .add_edge("refine_topic", "generate_joke")
  .add_edge("generate_joke", END)
  .compile()
)
```

> [tab] updates
>
> 使用这个模式，只输出每一步完成后各节点返回的**状态更新**。流式结果包括节点名称和更新值。
>
> ```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> for chunk in graph.stream(
>     {"topic": "ice cream"},
>     stream_mode="updates",  # [!code highlight]
>     version="v2",  # [!code highlight]
> ):
>     if chunk["type"] == "updates":
>         for node_name, state in chunk["data"].items():
>             print(f"Node `{node_name}` updated: {state}")
> ```
>
> ```shell title="Output" theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> Node `refine_topic` updated: {'topic': 'ice cream and cats'}
> Node `generate_joke` updated: {'joke': 'This is a joke about ice cream and cats'}
> ```

> [tab] values
>
> 使用这个模式，输出每一步完成后的**完整图状态**。
>
> ```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> for chunk in graph.stream(
>     {"topic": "ice cream"},
>     stream_mode="values",  # [!code highlight]
>     version="v2",  # [!code highlight]
> ):
>     if chunk["type"] == "values":
>         print(f"topic: {chunk['data']['topic']}, joke: {chunk['data']['joke']}")
> ```
>
> ```shell title="Output" theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> topic: ice cream, joke:
> topic: ice cream and cats, joke:
> topic: ice cream and cats, joke: This is a joke about ice cream and cats
> ```

### 大语言模型词元 {#llm-tokens}

使用 `messages` 流模式，可以从图的任意部分**逐词元**输出大语言模型的结果，包括节点、工具、子图和任务。

[`messages` 模式](#stream-modes)的输出是元组 `(message_chunk, metadata)`，其中：

* `message_chunk`：大语言模型输出的词元或消息片段。
* `metadata`：包含图节点和大语言模型调用详情的字典。

> 如果某个大语言模型没有对应的 LangChain 集成，仍可以用 `custom` 模式输出其结果。详情见[搭配任意大语言模型使用](#use-with-any-llm)。

> [!WARNING]
>
> **Python \< 3.11 中的异步代码需要显式传入配置**
> 使用 Python \< 3.11 运行异步代码时，必须将 [`RunnableConfig`](https://reference.langchain.com/python/langchain-core/runnables/config/RunnableConfig) 显式传给 `ainvoke()`，才能正确进行流式输出。详情见 [Python \< 3.11 中的异步用法](#async)，也可以升级至 Python 3.11 或更高版本。

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from dataclasses import dataclass

from langchain.chat_models import init_chat_model
from langgraph.graph import StateGraph, START


@dataclass
class MyState:
    topic: str
    joke: str = ""


model = init_chat_model(model="gpt-5.4-mini")

def call_model(state: MyState):
    """Call the LLM to generate a joke about a topic"""
    # Note that message events are emitted even when the LLM is run using .invoke rather than .stream
    model_response = model.invoke(  # [!code highlight]
        [
            {"role": "user", "content": f"Generate a joke about {state.topic}"}
        ]
    )
    return {"joke": model_response.content}

graph = (
    StateGraph(MyState)
    .add_node(call_model)
    .add_edge(START, "call_model")
    .compile()
)

# The "messages" stream mode streams LLM tokens with metadata
# Use version="v2" for a unified StreamPart format
for chunk in graph.stream(
    {"topic": "ice cream"},
    stream_mode="messages",  # [!code highlight]
    version="v2",  # [!code highlight]
):
    if chunk["type"] == "messages":
        message_chunk, metadata = chunk["data"]
        if message_chunk.content:
            print(message_chunk.content, end="|", flush=True)
```

#### 按大语言模型调用筛选 {#filter-by-llm-invocation}

可以在大语言模型调用上添加 `tags`，再通过标签筛选相应调用输出的词元。

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from langchain.chat_models import init_chat_model

# model_1 is tagged with "joke"
model_1 = init_chat_model(model="gpt-5.4-mini", tags=['joke'])
# model_2 is tagged with "poem"
model_2 = init_chat_model(model="gpt-5.4-mini", tags=['poem'])

graph = ... # define a graph that uses these LLMs

# The stream_mode is set to "messages" to stream LLM tokens
# The metadata contains information about the LLM invocation, including the tags
async for chunk in graph.astream(
    {"topic": "cats"},
    stream_mode="messages",  # [!code highlight]
    version="v2",  # [!code highlight]
):
    if chunk["type"] == "messages":
        msg, metadata = chunk["data"]
        # Filter the streamed tokens by the tags field in the metadata to only include
        # the tokens from the LLM invocation with the "joke" tag
        if metadata["tags"] == ["joke"]:
            print(msg.content, end="|", flush=True)
```

> [accordion] 扩展示例：按标签筛选
>
> ```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from typing import TypedDict
>
> from langchain.chat_models import init_chat_model
> from langgraph.graph import START, StateGraph
>
> # The joke_model is tagged with "joke"
> joke_model = init_chat_model(model="gpt-5.4-mini", tags=["joke"])
> # The poem_model is tagged with "poem"
> poem_model = init_chat_model(model="gpt-5.4-mini", tags=["poem"])
>
>
> class State(TypedDict):
>       topic: str
>       joke: str
>       poem: str
>
>
> async def call_model(state, config):
>       topic = state["topic"]
>       print("Writing joke...")
>       # Note: Passing the config through explicitly is required for python < 3.11
>       # Since context var support wasn't added before then: https://docs.python.org/3/library/asyncio-task.html#creating-tasks
>       # The config is passed through explicitly to ensure the context vars are propagated correctly
>       # This is required for Python < 3.11 when using async code. Please see the async section for more details
>       joke_response = await joke_model.ainvoke(
>             [{"role": "user", "content": f"Write a joke about {topic}"}],
>             config,
>       )
>       print("\n\nWriting poem...")
>       poem_response = await poem_model.ainvoke(
>             [{"role": "user", "content": f"Write a short poem about {topic}"}],
>             config,
>       )
>       return {"joke": joke_response.content, "poem": poem_response.content}
>
>
> graph = (
>       StateGraph(State)
>       .add_node(call_model)
>       .add_edge(START, "call_model")
>       .compile()
> )
>
> # The stream_mode is set to "messages" to stream LLM tokens
> # The metadata contains information about the LLM invocation, including the tags
> async for chunk in graph.astream(
>       {"topic": "cats"},
>       stream_mode="messages",
>       version="v2",
> ):
>     if chunk["type"] == "messages":
>         msg, metadata = chunk["data"]
>         if metadata["tags"] == ["joke"]:
>             print(msg.content, end="|", flush=True)
> ```

#### 不让消息进入流 {#omit-messages-from-the-stream}

使用 `nostream` 标签，可将某次大语言模型的输出完全排除在流之外。加了 `nostream` 的调用仍会运行并产生结果，只是不在 `messages` 模式中发送这些词元。

适用情况包括：

* 需要大语言模型的结果用于内部处理，例如提取结构化数据，但不想把结果流式发送给客户端。
* 同样的内容会通过其他通道输出，例如自定义界面消息，希望避免它在 `messages` 流中重复出现。

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from typing import Any, TypedDict

from langchain_anthropic import ChatAnthropic
from langgraph.graph import START, StateGraph

stream_model = ChatAnthropic(model_name="claude-haiku-4-5-20251001")
internal_model = ChatAnthropic(model_name="claude-haiku-4-5-20251001").with_config(
    {"tags": ["nostream"]}
)


class State(TypedDict):
    topic: str
    answer: str
    notes: str


def answer(state: State) -> dict[str, Any]:
    r = stream_model.invoke(
        [{"role": "user", "content": f"Reply briefly about {state['topic']}"}]
    )
    return {"answer": r.content}


def internal_notes(state: State) -> dict[str, Any]:
    # Tokens from this model are omitted from stream_mode="messages" because of nostream
    r = internal_model.invoke(
        [{"role": "user", "content": f"Private notes on {state['topic']}"}]
    )
    return {"notes": r.content}


graph = (
    StateGraph(State)
    .add_node("write_answer", answer)
    .add_node("internal_notes", internal_notes)
    .add_edge(START, "write_answer")
    .add_edge("write_answer", "internal_notes")
    .compile()
)

initial_state: State = {"topic": "AI", "answer": "", "notes": ""}
stream = graph.stream_events(initial_state, version="v3")
```

> [card] [查看示例追踪记录](https://smith.langchain.com/public/6dbd3dce-8e53-4690-b759-32a2d216d27d/r)
>
> 打开本示例在 LangSmith 上的公开运行记录。

#### 按节点筛选 {#filter-by-node}

如需只输出指定节点的词元，请使用 `stream_mode="messages"`，并按流式元数据里的 `langgraph_node` 字段筛选：

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
# The "messages" stream mode streams LLM tokens with metadata
# Use version="v2" for a unified StreamPart format
for chunk in graph.stream(
    inputs,
    stream_mode="messages",  # [!code highlight]
    version="v2",  # [!code highlight]
):
    if chunk["type"] == "messages":
        msg, metadata = chunk["data"]
        # Filter the streamed tokens by the langgraph_node field in the metadata
        # to only include the tokens from the specified node
        if msg.content and metadata["langgraph_node"] == "some_node_name":
            ...
```

> [accordion] 扩展示例：只输出指定节点的大语言模型词元
>
> ```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from typing import TypedDict
> from langgraph.graph import START, StateGraph
> from langchain_openai import ChatOpenAI
>
> model = ChatOpenAI(model="gpt-5.4-mini")
>
>
> class State(TypedDict):
>       topic: str
>       joke: str
>       poem: str
>
>
> def write_joke(state: State):
>       topic = state["topic"]
>       joke_response = model.invoke(
>             [{"role": "user", "content": f"Write a joke about {topic}"}]
>       )
>       return {"joke": joke_response.content}
>
>
> def write_poem(state: State):
>       topic = state["topic"]
>       poem_response = model.invoke(
>             [{"role": "user", "content": f"Write a short poem about {topic}"}]
>       )
>       return {"poem": poem_response.content}
>
>
> graph = (
>       StateGraph(State)
>       .add_node(write_joke)
>       .add_node(write_poem)
>       # write both the joke and the poem concurrently
>       .add_edge(START, "write_joke")
>       .add_edge(START, "write_poem")
>       .compile()
> )
>
> # The "messages" stream mode streams LLM tokens with metadata
> # Use version="v2" for a unified StreamPart format
> for chunk in graph.stream(
>     {"topic": "cats"},
>     stream_mode="messages",  # [!code highlight]
>     version="v2",  # [!code highlight]
> ):
>     if chunk["type"] == "messages":
>         msg, metadata = chunk["data"]
>         # Filter the streamed tokens by the langgraph_node field in the metadata
>         # to only include the tokens from the write_poem node
>         if msg.content and metadata["langgraph_node"] == "write_poem":
>             print(msg.content, end="|", flush=True)
> ```

### 自定义数据 {#custom-data}

要从 LangGraph 的节点或工具内发送**自定义数据**，请按以下步骤操作：

1. 使用 [`get_stream_writer`](https://reference.langchain.com/python/langgraph/config/get_stream_writer) 获取流写入器，并发送自定义数据。
2. 调用 `.stream()` 或 `.astream()` 时设置 `stream_mode="custom"`，即可在流中接收自定义数据。可以组合多种模式，例如 `["updates", "custom"]`，但其中至少要有 `"custom"`。

> [!WARNING]
>
> **Python \< 3.11 的异步代码中无法使用 [`get_stream_writer`](https://reference.langchain.com/python/langgraph/config/get_stream_writer)**
> 在 Python \< 3.11 上运行异步代码时，[`get_stream_writer`](https://reference.langchain.com/python/langgraph/config/get_stream_writer) 无法正常使用。
> 请给节点或工具添加一个 `writer` 参数，并手动传入。
> 示例见 [Python \< 3.11 中的异步用法](#async)。

> [tab] 节点
>
> ```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from typing import TypedDict
> from langgraph.config import get_stream_writer
> from langgraph.graph import StateGraph, START
>
> class State(TypedDict):
>     query: str
>     answer: str
>
> def node(state: State):
>     # Get the stream writer to send custom data
>     writer = get_stream_writer()
>     # Emit a custom key-value pair (e.g., progress update)
>     writer({"custom_key": "Generating custom data inside node"})
>     return {"answer": "some data"}
>
> graph = (
>     StateGraph(State)
>     .add_node(node)
>     .add_edge(START, "node")
>     .compile()
> )
>
> inputs = {"query": "example"}
>
> # Set stream_mode="custom" to receive the custom data in the stream
> for chunk in graph.stream(inputs, stream_mode="custom", version="v2"):
>     if chunk["type"] == "custom":
>         print(f"Custom event: {chunk['data']['custom_key']}")
> ```

> [tab] 工具
>
> ```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from langchain.tools import tool
> from langgraph.config import get_stream_writer
>
> @tool
> def query_database(query: str) -> str:
>     """Query the database."""
>     # Access the stream writer to send custom data
>     writer = get_stream_writer()  # [!code highlight]
>     # Emit a custom key-value pair (e.g., progress update)
>     writer({"data": "Retrieved 0/100 records", "type": "progress"})  # [!code highlight]
>     # perform query
>     # Emit another custom key-value pair
>     writer({"data": "Retrieved 100/100 records", "type": "progress"})
>     return "some-answer"
>
>
> graph = ... # define a graph that uses this tool
>
> # Set stream_mode="custom" to receive the custom data in the stream
> for chunk in graph.stream(inputs, stream_mode="custom", version="v2"):
>     if chunk["type"] == "custom":
>         print(f"{chunk['data']['type']}: {chunk['data']['data']}")
> ```

### 子图输出 {#subgraph-outputs}

如果流式输出要包含[子图](https://docs.langchain.com/oss/python/langgraph/use-subgraphs.md)的结果，请在父图的 `.stream()` 方法中设置 `subgraphs=True`。这样会同时输出父图和所有子图的结果。

输出以元组 `(namespace, data)` 发送，其中 `namespace` 本身也是一个元组，表示调用子图的节点路径，例如 `("parent_node:<task_id>", "child_node:<task_id>")`。

> [tab] v2（LangGraph 1.1 或更高版本）
>
> 使用 `version="v2"` 时，子图事件也使用 `StreamPart` 格式，由 `ns` 字段标识来源：
>
> ```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> for chunk in graph.stream(
>     {"foo": "foo"},
>     subgraphs=True,  # [!code highlight]
>     stream_mode="updates",
>     version="v2", # [!code highlight]
> ):
>     print(chunk["type"])  # "updates"
>     print(chunk["ns"])    # () for root, ("node_name:<task_id>",) for subgraph
>     print(chunk["data"])  # {"node_name": {"key": "value"}}
> ```

> [tab] v1（默认）
>
> ```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> for chunk in graph.stream(
>     {"foo": "foo"},
>     # Set subgraphs=True to stream outputs from subgraphs
>     subgraphs=True,  # [!code highlight]
>     stream_mode="updates",
> ):
>     print(chunk)
> ```

> [!NOTE]
>
> 此规则适用于全部 `stream_mode`，包括 `"messages"`。[`create_agent`](https://reference.langchain.com/python/langchain/agents/factory/create_agent) 等智能体构建器返回的是**已编译的图**，因此将其作为节点添加时，它会成为子图。没有设置 `subgraphs=True` 时，父图上的 `stream_mode="messages"` 不会输出内部智能体的大语言模型词元。直接调用 `agent.stream(...)` 则会输出，所以这个区别常常在封装智能体后才显现。
>
> ```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from langchain.agents import create_agent
> from langgraph.graph import END, START, StateGraph
>
> graph = (
>     StateGraph(State)
>     .add_node("agent", create_agent(model, tools, state_schema=State))
>     .add_edge(START, "agent")
>     .add_edge("agent", END)
>     .compile()
> )
>
> for chunk in graph.stream(
>     {"messages": [{"role": "user", "content": "..."}]},
>     stream_mode="messages",
>     subgraphs=True,  # [!code highlight]
>     version="v2",
> ):
>     print(chunk["type"])  # "messages"
>     print(chunk["ns"])    # () for root, ("agent:<task_id>",) for subgraph
>     print(chunk["data"])  # (token, metadata)
> ```

> [accordion] 扩展示例：从子图获取流式输出
>
> ```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from langgraph.graph import START, StateGraph
> from typing import TypedDict
>
> # Define subgraph
> class SubgraphState(TypedDict):
>     foo: str  # note that this key is shared with the parent graph state
>     bar: str
>
> def subgraph_node_1(state: SubgraphState):
>     return {"bar": "bar"}
>
> def subgraph_node_2(state: SubgraphState):
>     return {"foo": state["foo"] + state["bar"]}
>
> subgraph_builder = StateGraph(SubgraphState)
> subgraph_builder.add_node(subgraph_node_1)
> subgraph_builder.add_node(subgraph_node_2)
> subgraph_builder.add_edge(START, "subgraph_node_1")
> subgraph_builder.add_edge("subgraph_node_1", "subgraph_node_2")
> subgraph = subgraph_builder.compile()
>
> # Define parent graph
> class ParentState(TypedDict):
>     foo: str
>
> def node_1(state: ParentState):
>     return {"foo": "hi! " + state["foo"]}
>
> builder = StateGraph(ParentState)
> builder.add_node("node_1", node_1)
> builder.add_node("node_2", subgraph)
> builder.add_edge(START, "node_1")
> builder.add_edge("node_1", "node_2")
> graph = builder.compile()
>
> for chunk in graph.stream(
>     {"foo": "foo"},
>     stream_mode="updates",
>     # Set subgraphs=True to stream outputs from subgraphs
>     subgraphs=True,  # [!code highlight]
>     version="v2",  # [!code highlight]
> ):
>     if chunk["type"] == "updates":
>         if chunk["ns"]:
>             print(f"Subgraph {chunk['ns']}: {chunk['data']}")
>         else:
>             print(f"Root: {chunk['data']}")
> ```
>
> ```
> Root: {'node_1': {'foo': 'hi! foo'}}
> Subgraph ('node_2:dfddc4ba-c3c5-6887-5012-a243b5b377c2',): {'subgraph_node_1': {'bar': 'bar'}}
> Subgraph ('node_2:dfddc4ba-c3c5-6887-5012-a243b5b377c2',): {'subgraph_node_2': {'foo': 'hi! foobar'}}
> Root: {'node_2': {'foo': 'hi! foobar'}}
> ```
>
> **请注意**，收到的不仅有节点更新，也有命名空间，用来判断输出来自哪张图或子图。

### 检查点 {#checkpoints}

使用 `checkpoints` 流模式，可以在图执行时接收检查点事件。每个事件的格式与 `get_state()` 的输出相同。此模式需要[检查点保存器](https://docs.langchain.com/oss/python/langgraph/persistence.md)。

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from langgraph.checkpoint.memory import MemorySaver

graph = (
    StateGraph(State)
    .add_node(refine_topic)
    .add_node(generate_joke)
    .add_edge(START, "refine_topic")
    .add_edge("refine_topic", "generate_joke")
    .add_edge("generate_joke", END)
    .compile(checkpointer=MemorySaver())
)

config = {"configurable": {"thread_id": "1"}}

for chunk in graph.stream(
    {"topic": "ice cream"},
    config=config,
    stream_mode="checkpoints",  # [!code highlight]
    version="v2",  # [!code highlight]
):
    if chunk["type"] == "checkpoints":
        print(chunk["data"])
```

### 任务 {#tasks}

使用 `tasks` 流模式，可以在图执行时接收任务的开始和结束事件。事件包括哪个节点在运行、任务结果和任何错误。此模式需要[检查点保存器](https://docs.langchain.com/oss/python/langgraph/persistence.md)。

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from langgraph.checkpoint.memory import MemorySaver

graph = (
    StateGraph(State)
    .add_node(refine_topic)
    .add_node(generate_joke)
    .add_edge(START, "refine_topic")
    .add_edge("refine_topic", "generate_joke")
    .add_edge("generate_joke", END)
    .compile(checkpointer=MemorySaver())
)

config = {"configurable": {"thread_id": "1"}}

for chunk in graph.stream(
    {"topic": "ice cream"},
    config=config,
    stream_mode="tasks",  # [!code highlight]
    version="v2",  # [!code highlight]
):
    if chunk["type"] == "tasks":
        print(chunk["data"])
```

### 调试 {#debug}

使用 `debug` 流模式，可以在图的执行过程中尽可能多地输出信息。输出包括节点名称和完整状态。

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
for chunk in graph.stream(
    {"topic": "ice cream"},
    stream_mode="debug",  # [!code highlight]
    version="v2",  # [!code highlight]
):
    if chunk["type"] == "debug":
        print(chunk["data"])
```

> [!NOTE]
>
> `debug` 模式把 `checkpoints` 和 `tasks` 事件与额外元数据合在一起。如果只需要一部分调试信息，可直接使用 `checkpoints` 或 `tasks`。

### 同时使用多种模式 {#multiple-modes-at-once}

向 `stream_mode` 参数传入列表，即可同时接收多种模式的流。

在 `version="v2"` 中，每个数据块都是 `StreamPart` 字典。用 `chunk["type"]` 区分模式：

```python v2 theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
for chunk in graph.stream(inputs, stream_mode=["updates", "custom"], version="v2"):
    if chunk["type"] == "updates":
        for node_name, state in chunk["data"].items():
            print(f"Node `{node_name}` updated: {state}")
    elif chunk["type"] == "custom":
        print(f"Custom event: {chunk['data']}")
```

```python v1 theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
for mode, chunk in graph.stream(inputs, stream_mode=["updates", "custom"]):
    print(chunk)
```

## 进阶用法 {#advanced}

### 搭配任意大语言模型使用 {#use-with-any-llm}

即使某个大语言模型 API **没有**实现 LangChain 的聊天模型接口，也可以用 `stream_mode="custom"` 流式输出该 **API** 的数据。

这让 LangGraph 可以接入原始的大语言模型客户端，以及有自己流式接口的外部服务，便于按需定制。

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from langgraph.config import get_stream_writer

def call_arbitrary_model(state):
    """Example node that calls an arbitrary model and streams the output"""
    # Get the stream writer to send custom data
    writer = get_stream_writer()  # [!code highlight]
    # Assume you have a streaming client that yields chunks
    # Generate LLM tokens using your custom streaming client
    for chunk in your_custom_streaming_client(state["topic"]):
        # Use the writer to send custom data to the stream
        writer({"custom_llm_chunk": chunk})  # [!code highlight]
    return {"result": "completed"}

graph = (
    StateGraph(State)
    .add_node(call_arbitrary_model)
    # Add other nodes and edges as needed
    .compile()
)
# Set stream_mode="custom" to receive the custom data in the stream
for chunk in graph.stream(
    {"topic": "cats"},
    stream_mode="custom",  # [!code highlight]
    version="v2",  # [!code highlight]
):
    if chunk["type"] == "custom":
        # The chunk data will contain the custom data streamed from the llm
        print(chunk["data"])
```

> [accordion] 扩展示例：流式输出任意聊天模型的结果
>
> ```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> import operator
> import json
>
> from typing import TypedDict
> from typing_extensions import Annotated
> from langgraph.graph import StateGraph, START
>
> from openai import AsyncOpenAI
>
> openai_client = AsyncOpenAI()
> model_name = "gpt-5.4-mini"
>
>
> async def stream_tokens(model_name: str, messages: list[dict]):
>     response = await openai_client.chat.completions.create(
>         messages=messages, model=model_name, stream=True
>     )
>     role = None
>     async for chunk in response:
>         delta = chunk.choices[0].delta
>
>         if delta.role is not None:
>             role = delta.role
>
>         if delta.content:
>             yield {"role": role, "content": delta.content}
>
>
> # this is our tool
> async def get_items(place: str) -> str:
>     """Use this tool to list items one might find in a place you're asked about."""
>     writer = get_stream_writer()
>     response = ""
>     async for msg_chunk in stream_tokens(
>         model_name,
>         [
>             {
>                 "role": "user",
>                 "content": (
>                     "Can you tell me what kind of items "
>                     f"i might find in the following place: '{place}'. "
>                     "List at least 3 such items separating them by a comma. "
>                     "And include a brief description of each item."
>                 ),
>             }
>         ],
>     ):
>         response += msg_chunk["content"]
>         writer(msg_chunk)
>
>     return response
>
>
> class State(TypedDict):
>     messages: Annotated[list[dict], operator.add]
>
>
> # this is the tool-calling graph node
> async def call_tool(state: State):
>     ai_message = state["messages"][-1]
>     tool_call = ai_message["tool_calls"][-1]
>
>     function_name = tool_call["function"]["name"]
>     if function_name != "get_items":
>         raise ValueError(f"Tool {function_name} not supported")
>
>     function_arguments = tool_call["function"]["arguments"]
>     arguments = json.loads(function_arguments)
>
>     function_response = await get_items(**arguments)
>     tool_message = {
>         "tool_call_id": tool_call["id"],
>         "role": "tool",
>         "name": function_name,
>         "content": function_response,
>     }
>     return {"messages": [tool_message]}
>
>
> graph = (
>     StateGraph(State)
>     .add_node(call_tool)
>     .add_edge(START, "call_tool")
>     .compile()
> )
> ```
>
> 用包含一次工具调用的 [`AIMessage`](https://reference.langchain.com/python/langchain-core/messages/ai/AIMessage) 来调用图：
>
> ```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> inputs = {
>     "messages": [
>         {
>             "content": None,
>             "role": "assistant",
>             "tool_calls": [
>                 {
>                     "id": "1",
>                     "function": {
>                         "arguments": '{"place":"bedroom"}',
>                         "name": "get_items",
>                     },
>                     "type": "function",
>                 }
>             ],
>         }
>     ]
> }
>
> async for chunk in graph.astream(
>     inputs,
>     stream_mode="custom",
>     version="v2",
> ):
>     if chunk["type"] == "custom":
>         print(chunk["data"]["content"], end="|", flush=True)
> ```

### 为特定聊天模型关闭流式输出 {#disable-streaming-for-specific-chat-models}

如果应用同时使用支持和不支持流式输出的模型，
可能需要为不支持的模型显式关闭流式输出。

初始化模型时设置 `streaming=False`。

> [tab] init\_chat\_model
>
> ```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from langchain.chat_models import init_chat_model
>
> model = init_chat_model(
>     "claude-sonnet-4-6",
>     # Set streaming=False to disable streaming for the chat model
>     streaming=False  # [!code highlight]
> )
> ```

> [tab] 聊天模型接口
>
> ```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from langchain_openai import ChatOpenAI
>
> # Set streaming=False to disable streaming for the chat model
> model = ChatOpenAI(model="gpt-6.1-sol", streaming=False)
> ```

> [!NOTE]
>
> 并非所有聊天模型集成都支持 `streaming` 参数。如果模型不支持，改用 `disable_streaming=True`。所有聊天模型都通过基类提供该参数。

### 迁移到 v2 {#migrate-to-v2}

本页使用的 v2 流式格式提供统一的输出结构。下面总结主要差异和迁移方式：

| 场景 | v1（默认） | v2（`version="v2"`） |
| - | - | - |
| 单一流模式 | 原始数据（字典） | 包含 `type`、`ns`、`data` 的 `StreamPart` 字典 |
| 多种流模式 | `(mode, data)` 元组 | 同样是 `StreamPart` 字典，按 `chunk["type"]` 筛选 |
| 子图流式输出 | `(namespace, data)` 元组 | 同样是 `StreamPart` 字典，检查 `chunk["ns"]` |
| 多种流模式加子图 | `(namespace, mode, data)` 三元组 | 同样的 `StreamPart` 字典 |
| `invoke()` 返回类型 | 普通状态字典 | 包含 `.value` 和 `.interrupts` 的 `GraphOutput` |
| 中断的位置（stream） | 状态字典的 `__interrupt__` 键 | `values` 流数据块中的 `interrupts` 字段 |
| 中断的位置（invoke） | 结果字典的 `__interrupt__` 键 | `GraphOutput` 的 `.interrupts` 属性 |
| Pydantic 模型或数据类输出 | 返回普通字典 | 转换为模型或数据类实例 |

#### v2 的调用返回格式 {#v2-invoke-format}

向 `invoke()` 或 `ainvoke()` 传入 `version="v2"` 时，返回含有 `.value` 和 `.interrupts` 属性的 [`GraphOutput`](https://reference.langchain.com/python/langgraph/types/GraphOutput) 对象：

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from langgraph.types import GraphOutput

result = graph.invoke(inputs, version="v2")

assert isinstance(result, GraphOutput)
result.value       # your output — dict, Pydantic model, or dataclass
result.interrupts  # tuple[Interrupt, ...], empty if none occurred
```

使用默认的 `"values"` 以外的流模式时，`invoke(..., stream_mode="updates", version="v2")` 返回的是 `list[StreamPart]`，而不是 `list[tuple]`。

> [!WARNING]
>
> 出于向后兼容，仍可像访问字典一样访问 `GraphOutput`，例如 `result["key"]`、`"key" in result`、`result["__interrupt__"]`。这套方式已**弃用**，会在未来版本中移除。请迁移到 `result.value` 和 `result.interrupts`。

这样，状态和中断元数据分开保存。v1 则把中断放在返回字典的 `__interrupt__` 下：

```python v2 (new) theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
config = {"configurable": {"thread_id": "thread-1"}}
result = graph.invoke(inputs, config=config, version="v2")

if result.interrupts:
    print(result.interrupts[0].value)
    graph.invoke(Command(resume=True), config=config, version="v2")
```

```python v1 (current default) theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
config = {"configurable": {"thread_id": "thread-1"}}
result = graph.invoke(inputs, config=config)

if "__interrupt__" in result:
    print(result["__interrupt__"][0].value)
    graph.invoke(Command(resume=True), config=config)
```

#### 将状态转换为 Pydantic 模型或数据类 {#pydantic-and-dataclass-state-coercion}

图状态为 Pydantic 模型或数据类时，v2 的 `values` 模式会自动将输出转换为正确类型：

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from pydantic import BaseModel
from typing import Annotated
import operator

class MyState(BaseModel):
    value: str
    items: Annotated[list[str], operator.add]

# With version="v2", chunk["data"] is a MyState instance
for chunk in graph.stream(
    {"value": "x", "items": []}, stream_mode="values", version="v2"
):
    print(type(chunk["data"]))  # <class 'MyState'>
```

### Python \< 3.11 中的异步用法 {#async}

在 Python \< 3.11 中，[asyncio 任务](https://docs.python.org/3/library/asyncio-task.html#asyncio.create_task)不支持 `context` 参数。
这限制了 LangGraph 自动传播上下文的能力，主要会从两个方面影响流式输出机制：

1. 调用异步大语言模型，例如 `ainvoke()` 时，**必须**显式传入 [`RunnableConfig`](https://reference.langchain.com/python/langchain-core/runnables/config/RunnableConfig)，因为回调不会自动传播。
2. 在异步节点或工具中**不能**使用 [`get_stream_writer`](https://reference.langchain.com/python/langgraph/config/get_stream_writer)，必须直接传入 `writer` 参数。

> [accordion] 扩展示例：手动传入配置的异步大语言模型调用
>
> ```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from typing import TypedDict
> from langgraph.graph import START, StateGraph
> from langchain.chat_models import init_chat_model
>
> model = init_chat_model(model="gpt-5.4-mini")
>
> class State(TypedDict):
>     topic: str
>     joke: str
>
> # Accept config as an argument in the async node function
> async def call_model(state, config):
>     topic = state["topic"]
>     print("Generating joke...")
>     # Pass config to model.ainvoke() to ensure proper context propagation
>     joke_response = await model.ainvoke(  # [!code highlight]
>         [{"role": "user", "content": f"Write a joke about {topic}"}],
>         config,
>     )
>     return {"joke": joke_response.content}
>
> graph = (
>     StateGraph(State)
>     .add_node(call_model)
>     .add_edge(START, "call_model")
>     .compile()
> )
>
> # Set stream_mode="messages" to stream LLM tokens
> async for chunk in graph.astream(
>     {"topic": "ice cream"},
>     stream_mode="messages",  # [!code highlight]
>     version="v2",  # [!code highlight]
> ):
>     if chunk["type"] == "messages":
>         message_chunk, metadata = chunk["data"]
>         if message_chunk.content:
>             print(message_chunk.content, end="|", flush=True)
> ```

> [accordion] 扩展示例：使用流写入器进行异步自定义流式输出
>
> ```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from typing import TypedDict
> from langgraph.types import StreamWriter
>
> class State(TypedDict):
>       topic: str
>       joke: str
>
> # Add writer as an argument in the function signature of the async node or tool
> # LangGraph will automatically pass the stream writer to the function
> async def generate_joke(state: State, writer: StreamWriter):  # [!code highlight]
>       writer({"custom_key": "Streaming custom data while generating a joke"})
>       return {"joke": f"This is a joke about {state['topic']}"}
>
> graph = (
>       StateGraph(State)
>       .add_node(generate_joke)
>       .add_edge(START, "generate_joke")
>       .compile()
> )
>
> # Set stream_mode="custom" to receive the custom data in the stream  # [!code highlight]
> async for chunk in graph.astream(
>       {"topic": "ice cream"},
>       stream_mode="custom",
>       version="v2",
> ):
>       if chunk["type"] == "custom":
>           print(chunk["data"])
> ```

***

[通过 MCP 接入本文档](https://docs.langchain.com/use-these-docs.md)，让你选用的智能体实时查找答案。

[在 GitHub 上编辑此页](https://github.com/langchain-ai/docs/edit/main/src/oss/langgraph/streaming.mdx)，或[提交问题](https://github.com/langchain-ai/docs/issues/new/choose).
