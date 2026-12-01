---
title: "Define and update state"
titleZh: "定义和更新状态"
source: "https://docs.langchain.com/oss/python/langgraph/graph-api-state"
descriptionZh: "在 LangGraph 图 API 中定义状态结构、归约器、消息和私有状态。"
status: translated
---

> **文档索引**
> 完整文档索引：[llms.txt](https://docs.langchain.com/llms.txt)。
> 开始阅读前，可用该索引查找全部页面。

# 定义和更新状态

> 在 LangGraph 图 API 中定义状态结构、归约器、消息和私有状态。

[状态](https://docs.langchain.com/oss/python/langgraph/graph-api.md#state)是节点读写的共享数据结构。[归约器](https://docs.langchain.com/oss/python/langgraph/graph-api.md#reducers)控制每次更新如何合并到当前值。本页介绍：

1. 如何用状态定义图的[数据结构](https://docs.langchain.com/oss/python/langgraph/graph-api.md#schema)。
2. 如何用归约器控制状态更新的处理方式。

## 定义状态 {#define-state}

LangGraph 中的[状态](https://docs.langchain.com/oss/python/langgraph/graph-api.md#state)可以使用 `TypedDict`、`Pydantic` 模型或数据类。下面的示例用 `TypedDict`，这是大多数图的首选。如果要在运行时校验输入，参阅[用 Pydantic 模型定义图状态](#use-pydantic-models-for-graph-state)。

默认情况下，图的输入和输出共用一个由状态决定的数据结构。如需分别定义，参阅[定义输入与输出结构](#define-input-and-output-schemas)。

先从一个 [messages](https://docs.langchain.com/oss/python/langgraph/graph-api.md#working-with-messages-in-graph-state) 字段入手。这种结构适用于许多大语言模型应用。详情见[在图状态中使用消息](https://docs.langchain.com/oss/python/langgraph/graph-api.md#working-with-messages-in-graph-state)。

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from langchain.messages import AnyMessage
from typing_extensions import TypedDict


class State(TypedDict):
    messages: list[AnyMessage]
    extra_field: int
```

此状态记录一组[消息](https://docs.langchain.com/oss/python/langchain/messages.md)对象，以及一个额外的整数字段。此时还没有归约器，所以更新 `messages` 的节点必须返回完整列表。

## 更新状态 {#update-state}

构建只包含一个[节点](https://docs.langchain.com/oss/python/langgraph/graph-api.md#nodes)的图。节点是读取图状态并返回更新的 Python 函数。第一个参数始终是状态：

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from langchain.messages import AIMessage


def node(state: State):
    messages = state["messages"]
    new_message = AIMessage("Hello!")
    return {"messages": messages + [new_message], "extra_field": 10}
```

此节点通过在返回值中拼接列表来追加消息，因为此时还没有归约器。它还会设置 `extra_field`。

> [!WARNING]
>
> 节点应直接返回对状态的更新，不要就地修改状态。

使用该节点定义一张简单的图。用 [`StateGraph`](https://docs.langchain.com/oss/python/langgraph/graph-api#stategraph) 创建处理该状态的图，再用 [`add_node`](https://docs.langchain.com/oss/python/langgraph/graph-api#nodes) 加入节点：

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from langgraph.graph import StateGraph

builder = StateGraph(State)
builder.add_node(node)
builder.set_entry_point("node")
graph = builder.compile()
```

LangGraph 提供内置工具将图可视化。详情见[将图可视化](https://docs.langchain.com/oss/python/langgraph/graph-api-visualize.md)。

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from IPython.display import Image, display

display(Image(graph.get_graph().draw_mermaid_png()))
```

```mermaid theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
%%{init:{'theme':'base','themeVariables':{'lineColor':'#40668D','primaryColor':'#E5F4FF','primaryTextColor':'#030710','primaryBorderColor':'#006DDD'}}}%%
flowchart LR
    startNode([START]) --> n[node]

    classDef process fill:#E5F4FF,stroke:#006DDD,stroke-width:2px,color:#030710
    classDef terminal fill:#F2FAFF,stroke:#40668D,stroke-width:2px,color:#030710
    class n process
    class startNode terminal
```

此图只运行一个节点。调用它：

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from langchain.messages import HumanMessage

result = graph.invoke({"messages": [HumanMessage("Hi")]})
result
```

```
{'messages': [HumanMessage(content='Hi'), AIMessage(content='Hello!')], 'extra_field': 10}
```

请注意：

* 调用从更新状态中的一个键开始。
* 调用结果包含完整的状态。

用易读格式打印并查看[消息](https://docs.langchain.com/oss/python/langchain/messages.md)内容：

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
for message in result["messages"]:
    message.pretty_print()
```

```
================================ Human Message ================================

Hi
================================== Ai Message ==================================

Hello!
```

## 用归约器处理状态更新 {#process-state-updates-with-reducers}

状态中的每个键都可以有自己的[归约器](https://docs.langchain.com/oss/python/langgraph/graph-api.md#reducers)函数，控制如何应用节点的更新。如果没有指定归约器，更新就会替换该键的原值。

使用 `TypedDict` 作为状态结构时，可给字段添加归约函数注解，以此定义归约器。

在前面的示例中，节点返回拼接后的完整列表来更新 `"messages"`。下面添加一个归约器，让新值自动追加：

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from typing_extensions import Annotated


def add(left, right):
    """Can also import `add` from the `operator` built-in."""
    return left + right


class State(TypedDict):
    messages: Annotated[list[AnyMessage], add]  # [!code highlight]
    extra_field: int
```

这样，节点只需返回新消息：

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
def node(state: State):
    new_message = AIMessage("Hello!")
    return {"messages": [new_message], "extra_field": 10}  # [!code highlight]
```

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from langgraph.graph import START

graph = StateGraph(State).add_node(node).add_edge(START, "node").compile()

result = graph.invoke({"messages": [HumanMessage("Hi")]})

for message in result["messages"]:
    message.pretty_print()
```

```
================================ Human Message ================================

Hi
================================== Ai Message ==================================

Hello!
```

### MessagesState {#messagesstate}

实际使用中，消息列表不仅需要简单的拼接，还需要：

* 按 ID 更新状态中的某条现有消息。
* 接受简写的[消息格式](https://docs.langchain.com/oss/python/langgraph/graph-api.md#serialization)，例如 `{"role": "user", "content": "..."}`。

LangGraph 内置的 [`add_messages`](https://reference.langchain.com/python/langgraph/graph/message/add_messages) 归约器可以处理这些情况：

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from langgraph.graph.message import add_messages


class State(TypedDict):
    messages: Annotated[list[AnyMessage], add_messages]  # [!code highlight]
    extra_field: int


def node(state: State):
    new_message = AIMessage("Hello!")
    return {"messages": [new_message], "extra_field": 10}


graph = StateGraph(State).add_node(node).set_entry_point("node").compile()
```

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
input_message = {"role": "user", "content": "Hi"}  # [!code highlight]

result = graph.invoke({"messages": [input_message]})

for message in result["messages"]:
    message.pretty_print()
```

```
================================ Human Message ================================

Hi
================================== Ai Message ==================================

Hello!
```

这种结构适合使用[聊天模型](https://docs.langchain.com/oss/python/langchain/models.md)的应用。为了方便，可以直接继承预构建的 `MessagesState`：

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from langgraph.graph import MessagesState


class State(MessagesState):
    extra_field: int
```

## 重置带归约器的字段 {#resetting-a-reducer-field}

使用合并归约器时，一个常见误解是返回空值就能清空字段。归约器会把右参数合并到左参数中，因此空的更新也会走合并流程，之前累积的值仍会保留。

对于必须在两次重试之间清空的错误缓冲区或重试计数器，这一点很重要：

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from operator import add
from typing import Annotated

from typing_extensions import TypedDict


class State(TypedDict):
    errors: Annotated[list[str], add]


# node A returns {"errors": ["bad sql"]}
# node B returns {"errors": []}
# state["errors"] is still ["bad sql"]; the empty list is merged in, not cleared
```

如果想保留合并归约器，同时又要清空字段，请用 [`Overwrite`](https://reference.langchain.com/python/langgraph/types/) 包裹更新值：

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from operator import add
from typing import Annotated

from langgraph.types import Overwrite
from typing_extensions import TypedDict


class State(TypedDict):
    errors: Annotated[list[str], add]


def clear_errors(state: State):
    # Bypass the merging reducer and clear the field
    return {"errors": Overwrite([])}
```

详情见[用 Overwrite 绕过归约器](#bypass-reducers-with-overwrite)。

## 用 `Overwrite` 绕过归约器 {#bypass-reducers-with-overwrite}

有时需要绕过归约器，直接覆盖状态值。节点返回由 `Overwrite` 封装的值时，LangGraph 会跳过归约器，把通道直接设为该值。

如果需要重置或替换累积状态，而不是将新值与已有值合并，可以使用这种方法。

LangGraph 为此提供了 [`Overwrite`](https://reference.langchain.com/python/langgraph/types/) 类型。

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import operator

from langgraph.graph import END, START, StateGraph
from langgraph.types import Overwrite
from typing_extensions import Annotated, TypedDict


class State(TypedDict):
    messages: Annotated[list, operator.add]


def add_message(state: State):
    return {"messages": ["first message"]}


def replace_messages(state: State):
    # Bypass the reducer and replace the entire messages list
    return {"messages": Overwrite(["replacement message"])}


builder = StateGraph(State)
builder.add_node("add_message", add_message)
builder.add_node("replace_messages", replace_messages)
builder.add_edge(START, "add_message")
builder.add_edge("add_message", "replace_messages")
builder.add_edge("replace_messages", END)

graph = builder.compile()

result = graph.invoke({"messages": ["initial"]})
print(result["messages"])
```

```
['replacement message']
```

也可以使用 JSON 格式，指定特殊键 `"__overwrite__"`：

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
def replace_messages(state: State):
    return {"messages": {"__overwrite__": ["replacement message"]}}
```

> [!WARNING]
>
> 多个节点并行执行时，同一个超级步内只能有一个节点对同一状态键使用 `Overwrite`。如果多个节点尝试在同一超级步覆盖同一个键，就会抛出 `InvalidUpdateError`。`Overwrite` 也会丢弃其他节点在该超级步写入同一键的普通更新，该键最终只保留 `Overwrite` 指定的值。

## 定义输入与输出结构 {#define-input-and-output-schemas}

默认情况下，`StateGraph` 只使用一种数据结构，所有节点都按该结构通信。你也可以分别定义输入与输出结构。

分别定义输入和输出结构后，节点之间仍通过内部数据结构通信。输入结构校验提供的输入，输出结构筛选内部数据，让 `invoke` 只返回输出结构中声明的字段。

分别定义输入和输出结构：

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from langgraph.graph import END, START, StateGraph
from typing_extensions import TypedDict


# Define the schema for the input
class InputState(TypedDict):
    question: str


# Define the schema for the output
class OutputState(TypedDict):
    answer: str


# Define the overall schema, combining both input and output
class OverallState(InputState, OutputState):
    pass


# Define the node that processes the input and generates an answer
def answer_node(state: InputState):
    # Example answer and an extra key
    return {"answer": "bye", "question": state["question"]}


# Build the graph with input and output schemas specified
builder = StateGraph(OverallState, input_schema=InputState, output_schema=OutputState)
builder.add_node(answer_node)  # Add the answer node
builder.add_edge(START, "answer_node")  # Define the starting edge
builder.add_edge("answer_node", END)  # Define the ending edge
graph = builder.compile()  # Compile the graph

# Invoke the graph with an input and print the result
print(graph.invoke({"question": "hi"}))
```

```
{'answer': 'bye'}
```

可以看到，`invoke` 的输出只包含输出结构中的字段。

## 在节点间传递私有状态 {#pass-private-state-between-nodes}

节点有时需要中间数据，但不希望这些数据出现在图的主要输入或输出结构中。可以将这些数据留在私有状态中，让有需要的节点读取。

下方的顺序图由三个节点组成。前两个步骤之间传递私有数据，第三步只能看到公开的整体状态。

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from langgraph.graph import END, START, StateGraph
from typing_extensions import TypedDict


# The overall state of the graph (this is the public state shared across nodes)
class OverallState(TypedDict):
    a: str


# Output from node_1 contains private data that is not part of the overall state
class Node1Output(TypedDict):
    private_data: str


# The private data is only shared between node_1 and node_2
def node_1(state: OverallState) -> Node1Output:
    output = {"private_data": "set by node_1"}
    print(f"Entered node `node_1`:\n\tInput: {state}.\n\tReturned: {output}")
    return output


# Node 2 input only requests the private data available after node_1
class Node2Input(TypedDict):
    private_data: str


def node_2(state: Node2Input) -> OverallState:
    output = {"a": "set by node_2"}
    print(f"Entered node `node_2`:\n\tInput: {state}.\n\tReturned: {output}")
    return output


# Node 3 only has access to the overall state (no access to private data from node_1)
def node_3(state: OverallState) -> OverallState:
    output = {"a": "set by node_3"}
    print(f"Entered node `node_3`:\n\tInput: {state}.\n\tReturned: {output}")
    return output


# Connect nodes in a sequence
# node_2 accepts private data from node_1, whereas
# node_3 does not see the private data.
builder = StateGraph(OverallState).add_sequence([node_1, node_2, node_3])
builder.add_edge(START, "node_1")
graph = builder.compile()

# Invoke the graph with the initial state
response = graph.invoke(
    {
        "a": "set at start",
    }
)

print()
print(f"Output of graph invocation: {response}")
```

```
Entered node `node_1`:
    Input: {'a': 'set at start'}.
    Returned: {'private_data': 'set by node_1'}
Entered node `node_2`:
    Input: {'private_data': 'set by node_1'}.
    Returned: {'a': 'set by node_2'}
Entered node `node_3`:
    Input: {'a': 'set by node_2'}.
    Returned: {'a': 'set by node_3'}

Output of graph invocation: {'a': 'set by node_3'}
```

## 私有通道与流式输出 {#private-channels-and-streaming}

输入、输出和私有结构限制各节点能读取的内容，以及 `invoke` 的返回内容。不过，它们**不会**对[流式输出](https://docs.langchain.com/oss/python/langgraph/streaming.md)隐藏通道。

值流默认输出**所有**状态通道，包括私有通道。这既适用于[事件流](https://docs.langchain.com/oss/python/langgraph/event-streaming.md)的值投影（对 `stream_events` / `streamEvents` 使用 `version="v3"` 时的 `stream.values`），也适用于使用 `stream_mode="values"` / `streamMode: "values"` 的 `graph.stream`。值流使用完整状态，不使用输出结构。因此，私有通道可能不出现在 `invoke` 的结果中，却会出现在值流中。

本例分别定义输入、输出、整体和私有结构。`invoke` 只返回输出结构所指定的字段：

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from typing import TypedDict

from langgraph.graph import END, START, StateGraph


class InputState(TypedDict):
    user_input: str


class OutputState(TypedDict):
    graph_output: str


class OverallState(TypedDict):
    foo: str
    user_input: str
    graph_output: str


class PrivateState(TypedDict):
    bar: str


def node_1(state: InputState) -> OverallState:
    # Write to OverallState
    return {"foo": state["user_input"] + " name"}


def node_2(state: OverallState) -> PrivateState:
    # Read from OverallState, write to PrivateState
    return {"bar": state["foo"] + " is"}


def node_3(state: PrivateState) -> OutputState:
    # Read from PrivateState, write to OutputState
    return {"graph_output": state["bar"] + " Lance"}


builder = StateGraph(OverallState, input_schema=InputState, output_schema=OutputState)
builder.add_node("node_1", node_1)
builder.add_node("node_2", node_2)
builder.add_node("node_3", node_3)
builder.add_edge(START, "node_1")
builder.add_edge("node_1", "node_2")
builder.add_edge("node_2", "node_3")
builder.add_edge("node_3", END)

graph = builder.compile()
graph.invoke({"user_input": "My"})
# {'graph_output': 'My name is Lance'}
```

> [card] [查看示例追踪记录](https://smith.langchain.com/public/370fbbfd-be69-4403-8123-716a0c2c9be6/r)
>
> 打开本示例在 LangSmith 上的公开运行记录。

通过值投影进行流式输出时，仍会包含私有通道 `bar`：

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
stream = graph.stream_events({"user_input": "My"}, version="v3")
for snapshot in stream.values:
    print(snapshot)
# {'user_input': 'My'}
# {'foo': 'My name', 'user_input': 'My'}
# {'foo': 'My name', 'user_input': 'My', 'bar': 'My name is'}        # <-- private channel
# {'foo': 'My name', 'user_input': 'My', 'graph_output': 'My name is Lance', 'bar': 'My name is'}
```

> [card] [查看示例追踪记录](https://smith.langchain.com/public/7d0325bb-3a2a-425f-a551-a636b297d0fb/r)
>
> 打开本示例在 LangSmith 上的公开运行记录。

要将流式输出限定在指定通道，例如只保留输出结构中的字段，请把 `output_keys` 传给 `graph.stream`：

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
for snapshot in graph.stream(
    {"user_input": "My"},
    stream_mode="values",
    output_keys=["graph_output"],  # [!code highlight]
):
    print(snapshot)
# {'graph_output': 'My name is Lance'}
```

如果只需要每一步中由节点写入的通道，无需完整的累积状态，改用 `stream_mode="updates"`。参阅[流式输出](https://docs.langchain.com/oss/python/langgraph/streaming.md)。

## 用 Pydantic 模型定义图状态 {#use-pydantic-models-for-graph-state}

[StateGraph](https://reference.langchain.com/python/langgraph/graph/state/StateGraph) 接受一个 [`state_schema`](https://reference.langchain.com/python/langchain/middleware/#langchain.agents.middleware.AgentMiddleware.state_schema) 参数，指定节点可以访问和更新的状态结构。

本页多数示例使用 Python 自带的 `TypedDict` 或 [`dataclass`](https://docs.python.org/3/library/dataclasses.html) 作为 `state_schema`。[`state_schema`](https://reference.langchain.com/python/langchain/middleware/#langchain.agents.middleware.AgentMiddleware.state_schema) 可以是任意[类型](https://docs.python.org/3/library/stdtypes.html#type-objects)。

如果需要在运行时校验**输入**，请使用 [Pydantic BaseModel](https://docs.pydantic.dev/latest/api/base_model/) 作为 [`state_schema`](https://reference.langchain.com/python/langchain/middleware/#langchain.agents.middleware.AgentMiddleware.state_schema)。

> [!NOTE]
>
> **已知限制**
>
> * 图的输出**不是** Pydantic 模型的实例。
> * 运行时校验只发生在图中第一个节点的输入处，不会校验后续节点或输出。
> * Pydantic 的校验错误堆栈不会显示错误来自哪个节点。
> * Pydantic 的递归校验可能较慢。如果应用对性能敏感，优先使用 `dataclass`。

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from langgraph.graph import END, START, StateGraph
from pydantic import BaseModel


# The overall state of the graph (this is the public state shared across nodes)
class OverallState(BaseModel):
    a: str


def node(state: OverallState):
    return {"a": "goodbye"}


# Build the state graph
builder = StateGraph(OverallState)
builder.add_node(node)  # node_1 is the first node
builder.add_edge(START, "node")  # Start the graph with node_1
builder.add_edge("node", END)  # End the graph after node_1
graph = builder.compile()

# Test the graph with a valid input
graph.invoke({"a": "hello"})
```

使用**无效**输入调用图：

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
try:
    graph.invoke({"a": 123})  # Should be a string
except Exception as e:
    print("An exception was raised because `a` is an integer rather than a string.")
    print(e)
```

```
An exception was raised because `a` is an integer rather than a string.
1 validation error for OverallState
a
  Input should be a valid string [type=string_type, input_value=123, input_type=int]
    For further information visit https://errors.pydantic.dev/2.9/v/string_type
```

下面介绍以 Pydantic 模型定义状态时的其他特性：

> [accordion] 序列化行为
>
> 把 Pydantic 模型用作状态结构时，在下列情况下尤其要注意序列化：
>
> * 把 Pydantic 对象作为输入传入。
> * 接收图的输出。
> * 使用嵌套的 Pydantic 模型。
>
> 下面的示例展示这些行为：
>
> ```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from langgraph.graph import END, START, StateGraph
> from pydantic import BaseModel
>
>
> class NestedModel(BaseModel):
>     value: str
>
>
> class ComplexState(BaseModel):
>     text: str
>     count: int
>     nested: NestedModel
>
>
> def process_node(state: ComplexState):
>     # Node receives a validated Pydantic object
>     print(f"Input state type: {type(state)}")
>     print(f"Nested type: {type(state.nested)}")
>     # Return a dictionary update
>     return {"text": state.text + " processed", "count": state.count + 1}
>
>
> # Build the graph
> builder = StateGraph(ComplexState)
> builder.add_node("process", process_node)
> builder.add_edge(START, "process")
> builder.add_edge("process", END)
> graph = builder.compile()
>
> # Create a Pydantic instance for input
> input_state = ComplexState(text="hello", count=0, nested=NestedModel(value="test"))
> print(f"Input object type: {type(input_state)}")
>
> # Invoke graph with a Pydantic instance
> result = graph.invoke(input_state)
> print(f"Output type: {type(result)}")
> print(f"Output content: {result}")
>
> # Convert back to Pydantic model if needed
> output_model = ComplexState(**result)
> print(f"Converted back to Pydantic: {type(output_model)}")
> ```

> [accordion] 运行时类型转换
>
> Pydantic 会在运行时自动转换某些数据类型。这有时很有用，但若未考虑这一行为，也可能产生意外的值。
>
> ```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from langgraph.graph import END, START, StateGraph
> from pydantic import BaseModel
>
>
> class CoercionExample(BaseModel):
>     # Pydantic will coerce string numbers to integers
>     number: int
>     # Pydantic will parse string booleans to bool
>     flag: bool
>
>
> def inspect_node(state: CoercionExample):
>     print(f"number: {state.number} (type: {type(state.number)})")
>     print(f"flag: {state.flag} (type: {type(state.flag)})")
>     return {}
>
>
> builder = StateGraph(CoercionExample)
> builder.add_node("inspect", inspect_node)
> builder.add_edge(START, "inspect")
> builder.add_edge("inspect", END)
> graph = builder.compile()
>
> # Demonstrate coercion with string inputs that will be converted
> result = graph.invoke({"number": "42", "flag": "true"})
>
> # This would fail with a validation error
> try:
>     graph.invoke({"number": "not-a-number", "flag": "true"})
> except Exception as e:
>     print(f"\nExpected validation error: {e}")
> ```

> [accordion] 使用消息模型
>
> 在状态结构中使用 LangChain 消息类型时，需要考虑序列化。当消息对象通过网络传输时，请使用 `AnyMessage`，而不是 `BaseMessage`，以便正确进行序列化和反序列化。
>
> ```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from typing import List
>
> from langchain.messages import AIMessage, AnyMessage, HumanMessage
> from langgraph.graph import END, START, StateGraph
> from pydantic import BaseModel
>
>
> class ChatState(BaseModel):
>     messages: List[AnyMessage]
>     context: str
>
>
> def add_message(state: ChatState):
>     return {"messages": state.messages + [AIMessage(content="Hello there!")]}
>
>
> builder = StateGraph(ChatState)
> builder.add_node("add_message", add_message)
> builder.add_edge(START, "add_message")
> builder.add_edge("add_message", END)
> graph = builder.compile()
>
> # Create input with a message
> initial_state = ChatState(
>     messages=[HumanMessage(content="Hi")], context="Customer support chat"
> )
>
> result = graph.invoke(initial_state)
> print(f"Output: {result}")
>
> # Convert back to Pydantic model to see message types
> output_model = ChatState(**result)
> for i, msg in enumerate(output_model.messages):
>     print(f"Message {i}: {type(msg).__name__} - {msg.content}")
> ```

## 另请参阅 {#see-also}

* [图 API 概览](https://docs.langchain.com/oss/python/langgraph/graph-api.md#state)
* [在图状态中使用消息](https://docs.langchain.com/oss/python/langgraph/graph-api.md#working-with-messages-in-graph-state)
* [事件流](https://docs.langchain.com/oss/python/langgraph/event-streaming.md)
* [流式输出](https://docs.langchain.com/oss/python/langgraph/streaming.md)
* [图 API 构建检查清单](https://docs.langchain.com/oss/python/langgraph/use-graph-api.md)

***

[通过 MCP 接入本文档](https://docs.langchain.com/use-these-docs.md)，让你选用的智能体实时查找答案。

[在 GitHub 上编辑此页](https://github.com/langchain-ai/docs/edit/main/src/oss/langgraph/graph-api-state.mdx)，或[提交问题](https://github.com/langchain-ai/docs/issues/new/choose).
