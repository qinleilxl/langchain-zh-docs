---
title: "Graph API overview"
titleZh: "图 API 概览"
source: "https://docs.langchain.com/oss/python/langgraph/graph-api"
descriptionZh: "了解 LangGraph 如何用共享状态、节点和边组成的图来描述智能体工作流。"
status: translated
---

> **文档索引**
> 完整文档索引：[llms.txt](https://docs.langchain.com/llms.txt)。
> 开始阅读前，可用该索引查找全部页面。

# 图 API 概览

> 了解 LangGraph 如何用共享状态、节点和边组成的图来描述智能体工作流。

图 API 使用[状态](#state)、[节点](#nodes)和[边](#edges)来描述智能体工作流。[`Send`](#send) 和 [`Command`](#command) 用于控制图的执行方式：`Send` 动态调用节点以扇出工作；`Command` 在更新状态的同时路由到下一节点，也可用于从中断中恢复。需要显式的共享状态和可视化的控制流时，请使用图 API。

构建图时该如何逐步做决定，参阅[图 API 构建检查清单](https://docs.langchain.com/oss/python/langgraph/use-graph-api.md)。完整设计过程见[用图 API 思考工作流](https://docs.langchain.com/oss/python/langgraph/thinking-in-graph-api.md)。

## 图 {#graphs}

LangGraph 用三部分组成的图来描述智能体工作流：

1. [状态（`State`）](#state)：共享的应用状态快照，通常用带类型的结构定义。
2. [节点（`Nodes`）](#nodes)：读取状态、执行操作并返回更新的函数。
3. [边（`Edges`）](#edges)：固定或有条件的跳转，决定下一步运行哪个节点。

组合节点和边，可以构建顺序、分支和循环。节点与边都是普通函数，可以调用大语言模型，也可以运行其他代码。

简单来说，节点执行工作，边决定接下来执行什么。

### 超级步 {#super-steps}

LangGraph 仿照 Google 的 [Pregel](https://research.google/pubs/pregel-a-system-for-large-scale-graph-processing/) 系统，通过[消息传递](https://en.wikipedia.org/wiki/Message_passing)运行图。执行过程由一个个独立的**超级步**组成：

* 并行执行的节点共享同一个超级步。
* 顺序执行的节点分别占用不同的超级步。
* 节点从入边收到输入时被激活。
* 超级步结束后，没有待处理消息的节点变为非活动状态。
* 所有节点都不再活动，且没有正在传递的消息时，运行结束。

### StateGraph {#stategraph}

[`StateGraph`](https://reference.langchain.com/python/langgraph/graph/state/StateGraph) 是主要的图构建器。创建它时传入你的状态结构。

### 编译图 {#compiling-your-graph}

先定义[状态](#state)，再添加[节点](#nodes)和[边](#edges)，最后编译图。编译会检查图的结构，例如是否存在孤立节点。也可以在编译时配置[检查点保存器](https://docs.langchain.com/oss/python/langgraph/persistence.md)、断点等运行时选项。

调用图或流式运行图之前，必须先编译。下面是最小的端到端示例：

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from typing_extensions import TypedDict

from langgraph.graph import END, START, StateGraph


class State(TypedDict):
    text: str


def node_a(state: State):
    return {"text": state["text"] + "a"}


graph = (
    StateGraph(State)
    .add_node("node_a", node_a)
    .add_edge(START, "node_a")
    .add_edge("node_a", END)
    .compile()
)

graph.invoke({"text": ""})
# {'text': 'a'}
```

## 状态 {#state}

状态是节点读写的共享数据。LangGraph 把这些数据保存在**通道**中，也就是状态结构中有名称的槽位，对应于状态对象的键。每个通道保存一个值，并定义如何合并更新。大多数通道以最后一次写入为准。有[归约器](#reducers)的通道则会合并值，例如把更新追加到列表。

状态有两部分：

* [结构](#schema)，声明图中的通道。
* 可选的[归约器](#reducers)，控制更新如何合并到各个通道。

节点返回的是部分更新。LangGraph 通过各通道的归约器应用这些更新。

可使用 [`TypedDict`](https://docs.python.org/3/library/typing.html#typing.TypedDict) 定义状态；需要默认值时，可使用 [`dataclass`](https://docs.python.org/3/library/dataclasses.html)；需要校验时，可使用 Pydantic 的 [`BaseModel`](https://docs.langchain.com/oss/python/langgraph/graph-api-state#use-pydantic-models-for-graph-state)。性能优先时，建议使用 `TypedDict` 或 `dataclass`。

> [!NOTE]
>
> [`create_agent`](https://docs.langchain.com/oss/python/langchain/agents) 的状态结构必须是 `TypedDict`，不支持 Pydantic 模型。

### 状态结构 {#schema}

默认情况下，图的输入和输出结构与完整状态一致。如果部分键只供内部使用，可以缩小输入或输出的范围。参阅[定义输入与输出结构](https://docs.langchain.com/oss/python/langgraph/graph-api-state.md#define-input-and-output-schemas)。

#### 使用多个状态结构 {#multiple-schemas}

大多数图只用一个共享状态结构。以下两种情况可以定义多个结构：

* 内部节点之间共享私有通道，但该通道不属于图的输入或输出。
* 显式定义输入和输出结构，只公开完整内部状态的一部分。

节点可以写入图状态中的任意通道，包括其输入结构没有声明的通道。如果另有私有结构的定义，节点也可以引入私有通道。输入和输出结构限制 `invoke` 接受和返回的内容，但默认不会对[流式输出](https://docs.langchain.com/oss/python/langgraph/streaming.md)隐藏通道。参阅[私有通道与流式输出](https://docs.langchain.com/oss/python/langgraph/graph-api-state.md#private-channels-and-streaming)。

示例见[定义输入与输出结构](https://docs.langchain.com/oss/python/langgraph/graph-api-state.md#define-input-and-output-schemas)和[在节点间传递私有状态](https://docs.langchain.com/oss/python/langgraph/graph-api-state.md#pass-private-state-between-nodes)。

### 归约器 {#reducers}

归约器控制节点返回的更新如何合并到状态中。每个键都有自己的归约器。如果没有指定归约器，更新就会覆盖原值。

#### 归约器参数 {#reducer-arguments}

归约器是一个二元函数：

* **左值**：该键在当前状态中的值。
* **右值**：节点为该键返回的更新。

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
new_value = reducer(left=current_state[key], right=node_update[key])
```

定义归约器后，用 `Annotated` 把它附到某个状态键上：

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from typing import Annotated

from typing_extensions import TypedDict


def append_strings(left: list[str], right: list[str]) -> list[str]:
    """Combine the existing state value (left) with a node update (right)."""
    return left + right


class State(TypedDict):
    tags: Annotated[list[str], append_strings]
```

传入左值和右值调用归约器，就能看到合并结果：

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
append_strings(left=["draft"], right=["review"])  # returns ["draft", "review"]
```

#### 默认归约器 {#default-reducer}

默认归约器用右值替换左值。节点只返回部分更新，不返回完整状态。

例如，初始状态为 `{"foo": 1, "bar": ["hi"]}`。更新 `{"foo": 2}` 后得到 `{"foo": 2, "bar": ["hi"]}`。之后再应用 `{"bar": ["bye"]}`，会得到 `{"foo": 2, "bar": ["bye"]}`。

#### 自定义归约器 {#custom-reducers}

用自定义归约器合并值，例如把新值追加到列表。

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import operator
from typing import Annotated

from typing_extensions import TypedDict


class State(TypedDict):
    foo: int
    bar: Annotated[list[str], operator.add]
```

这里 `foo` 会被覆盖，`bar` 则通过 `operator.add` 追加数据。对 `{"foo": 1, "bar": ["hi"]}` 应用更新 `{"bar": ["bye"]}` 后，会得到 `{"foo": 1, "bar": ["hi", "bye"]}`。

#### Overwrite {#overwrite}

若要绕过合并归约器，直接替换某个值（包括清空它），请用 [`Overwrite`](https://reference.langchain.com/python/langgraph/types/)。参阅[用 Overwrite 绕过归约器](https://docs.langchain.com/oss/python/langgraph/graph-api-state.md#bypass-reducers-with-overwrite)。

#### 重置带归约器的字段 {#resetting-a-reducer-field}

使用合并归约器时，返回空值会保留原有数据。对于每次尝试之间必须清空的错误缓冲区或重试计数器，这是需要注意的。参阅[重置带归约器的字段](https://docs.langchain.com/oss/python/langgraph/graph-api-state.md#resetting-a-reducer-field)和[用 Overwrite 绕过归约器](https://docs.langchain.com/oss/python/langgraph/graph-api-state.md#bypass-reducers-with-overwrite)。

### 在图状态中使用消息 {#working-with-messages-in-graph-state}

#### 为什么使用消息？ {#why-use-messages}

聊天模型接收消息列表作为输入。LangChain 的[聊天模型接口](https://docs.langchain.com/oss/python/langchain/models.md)接受 [`HumanMessage`](https://reference.langchain.com/python/langchain-core/messages/human/HumanMessage)、[`AIMessage`](https://reference.langchain.com/python/langchain-core/messages/ai/AIMessage) 等消息对象。参阅[消息概念指南](https://docs.langchain.com/oss/python/langchain/messages.md)。

#### 在图中使用消息 {#using-messages-in-your-graph}

在状态中以消息列表保存对话历史，并用归约器追加新消息或按 ID 更新已有消息。

在 `messages` 键上使用 [`add_messages`](https://reference.langchain.com/python/langgraph/graph/message/add_messages)。单独使用 `operator.add` 只能追加，因此人工介入编辑时，不能就地更新已有消息。

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from typing import Annotated

from langchain.messages import AnyMessage
from langgraph.graph.message import add_messages
from typing_extensions import TypedDict


class GraphState(TypedDict):
    messages: Annotated[list[AnyMessage], add_messages]
```

#### 序列化 {#serialization}

消息归约器也会把常见的传输格式反序列化为 LangChain 消息对象。

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
# Supported
{"messages": [HumanMessage(content="message")]}

# Also supported
{"messages": [{"type": "human", "content": "message"}]}
```

用点号访问属性，例如 `state["messages"][-1].content`。参阅 [LangChain 序列化](https://docs.langchain.com/oss/python/langchain/messages.md#serialization)。

#### MessagesState {#messagesstate}

`MessagesState` 是预构建的状态类型，仅包含一个使用 [`add_messages`](https://reference.langchain.com/python/langgraph/graph/message/add_messages) 的 `messages` 键。通过继承它来添加其他字段：

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from langgraph.graph import MessagesState


class State(MessagesState):
    documents: list[str]
```

## 节点 {#nodes}

节点是同步或异步函数，用来实现图中的一个步骤。

节点可以接收：

1. `state`：图的[状态](#state)。
2. `config`：包含 `thread_id`、`tags` 等值的 [`RunnableConfig`](https://reference.langchain.com/python/langchain-core/runnables/config/RunnableConfig)。
3. `runtime`：包含[运行时上下文](#runtime-context)、`store`、`stream_writer`、`execution_info` 和相关辅助接口的 `Runtime` 对象。

使用 [`add_node`](https://reference.langchain.com/python/langgraph/graph/state/StateGraph/add_node) 添加节点：

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from dataclasses import dataclass

from langgraph.graph import StateGraph
from langgraph.runtime import Runtime
from typing_extensions import TypedDict


class State(TypedDict):
    input: str
    results: str


@dataclass
class Context:
    user_id: str


builder = StateGraph(State)


def plain_node(state: State):
    return state


def node_with_runtime(state: State, runtime: Runtime[Context]):
    return {"results": f"Hello, {state['input']}!"}


builder.add_node("plain_node", plain_node)
builder.add_node("node_with_runtime", node_with_runtime)
```

在底层，LangGraph 把这些函数封装成 [`RunnableLambda`](https://reference.langchain.com/python/langchain-core/runnables/base/RunnableLambda)，从而支持批处理、异步操作和[追踪](https://docs.langchain.com/langsmith/observability.md)。

如果没有显式指定节点名称，LangGraph 会使用函数名。

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
builder.add_node(my_node)
# Reference the node as "my_node" in edges
```

### 重新执行与幂等性 {#re-execution-and-idempotency}

配置了[检查点保存器](https://docs.langchain.com/oss/python/langgraph/persistence.md)后，LangGraph 在[超级步](#super-steps)边界保存检查点，而不会在节点函数执行到一半时保存。[中断](https://docs.langchain.com/oss/python/langgraph/interrupts.md)或[重试](https://docs.langchain.com/oss/python/langgraph/fault-tolerance.md#retries)后，受影响的节点会从函数开头重新运行。暂停之前的副作用也会再次发生。

设计节点逻辑时，应确保重新执行是安全的。优先使用幂等键、插入或更新操作，或者先读后写的检查。关于重试时如何保留幂等键和处理外部副作用，参阅[重试边界与幂等性](https://docs.langchain.com/oss/python/langgraph/fault-tolerance.md#retry-boundaries-and-idempotency)。关于 `interrupt()` 前后的副作用，见[`interrupt` 之前的副作用必须是幂等的](https://docs.langchain.com/oss/python/langgraph/interrupts#side-effects-called-before-interrupt-must-be-idempotent)。

增删节点和边，不一定会影响现有线程的恢复。恢复运行时使用保存的状态和当前编译的图。

如果节点调用[任务](https://docs.langchain.com/oss/python/langgraph/functional-api.md#task)或 [`interrupt`](https://reference.langchain.com/python/langgraph/types/interrupt)，恢复时会采用更严格的[确定性](https://docs.langchain.com/oss/python/langgraph/functional-api.md#determinism)规则。已完成任务的结果会从检查点保存器恢复。更改恢复点之前的任务或中断顺序，可能导致缓存值错配。参阅[幂等性](https://docs.langchain.com/oss/python/langgraph/functional-api.md#idempotency)。

### 选择工作单元 {#choose-the-unit-of-work}

[节点](#nodes)是检查点和重试的边界，也是图可以切换运行路径的位置。解析、检索或固定工具链等确定性操作不一定需要独立节点，除非你需要这个边界。

先判断这一步是在决定接下来做什么，还是在执行已决定的工作，再按所需的恢复方式选择相应的组件：

| 基础组件 | 是否有自己的检查点 | 恢复或重试时 | 适用情况 |
| - | - | - | - |
| 节点内的普通函数 | 否。在节点的[超级步](#super-steps)内运行。 | 每当节点重新运行，函数也会重新运行。 | 此步骤之后不需要切换路径，而且可以接受它随节点一起重跑。 |
| [任务](https://docs.langchain.com/oss/python/langgraph/functional-api.md#task) | 不新增图级检查点。结果与正在运行的入口点或父级检查点一起保存。 | 外层入口点或节点从头重放；已完成任务直接返回保存的结果。 | 该步骤有副作用或开销较大，恢复时不能再次执行。 |
| [子图](https://docs.langchain.com/oss/python/langgraph/use-subgraphs.md) | 有状态模式下有。节点在父线程的命名空间下保存检查点。若不需要子图检查点，请用 `checkpointer=False` 编译。 | 有状态模式会在子图内部从中断或失败的节点恢复。 | 该单元有自己的路由或状态结构，或者会被多个父图复用。 |
| 图节点 | 有。节点所在的[超级步](#super-steps)结束后会保存检查点。 | 从这个节点恢复，不重跑之前的节点。 | 步骤结束后可能走不同路径，或需要设置中断、恢复或[时间旅行](https://docs.langchain.com/oss/python/langgraph/use-time-travel.md)的边界。 |

有关重试时处理副作用的方法，参阅[重试边界与幂等性](https://docs.langchain.com/oss/python/langgraph/fault-tolerance.md#retry-boundaries-and-idempotency)。任务重试和超时参阅[容错](https://docs.langchain.com/oss/python/langgraph/fault-tolerance.md)。

### 在节点中使用任务 {#using-tasks-in-nodes}

如果同一个节点执行多项需要分别保存结果的操作，可以将每项操作封装为[任务](https://docs.langchain.com/oss/python/langgraph/functional-api.md#task)，不用拆成多个节点。有了检查点保存器，已完成任务的结果会被保存，线程恢复时即可跳过节点内已完成的工作。相关用法和示例见[任务](https://docs.langchain.com/oss/python/langgraph/functional-api.md#task)和[常见问题](https://docs.langchain.com/oss/python/langgraph/functional-api.md#common-pitfalls)。

### `START` 节点 {#start-node}

[`START`](https://reference.langchain.com/python/langgraph/constants/START) 是把用户输入交给图的虚拟入口。通过它标记首先运行哪些节点。

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from langgraph.graph import START

graph.add_edge(START, "node_a")
```

### `END` 节点 {#end-node}

`END` 标记一条路径的终点。在路径应当停止时使用它。

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from langgraph.graph import END

graph.add_edge("node_a", END)
```

### 节点缓存 {#node-caching}

LangGraph 可以按输入缓存节点和任务的结果。编译图时传入缓存，并为相应节点设置 [`CachePolicy`](https://reference.langchain.com/python/langgraph/types/CachePolicy)。

关于各项选项、端到端示例和图级默认设置，见[添加节点缓存](https://docs.langchain.com/oss/python/langgraph/graph-api-nodes.md#add-node-caching)。

## 边 {#edges}

边决定下一步把控制权交到哪里：

* **普通边**：始终从一个节点转到指定的下一节点。
* **条件边**：调用函数决定一个或多个后续节点。
* **入口点**：用户提供输入后的第一个节点（`START` → 节点）。
* **条件入口点**：根据函数结果从 `START` 路由。

一个节点可以有多条出边。多个目标节点会在下一个超级步并行运行。

> [!WARNING]
>
> 对同一个节点，只使用静态边或动态路由（[条件边](#conditional-edges) / [`Command`](https://reference.langchain.com/python/langgraph/types/Command)）之一。混用可能导致两条路径都执行。

### 普通边 {#normal-edges}

如果总是从节点 A 前往节点 B，使用 [`add_edge`](https://reference.langchain.com/python/langgraph/pregel/_draw/add_edge)：

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
graph.add_edge("node_a", "node_b")
```

### 条件边 {#conditional-edges}

如果要根据条件路由到一个或多个节点，或者结束运行，请用 [`add_conditional_edges`](https://reference.langchain.com/python/langgraph/graph/state/StateGraph/add_conditional_edges)。传入源节点，以及该节点运行后要调用的路由函数：

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
graph.add_conditional_edges("node_a", routing_function)
# Or with an explicit map:
graph.add_conditional_edges(
    "node_a",
    routing_function,
    {"path_a": "node_b", "path_b": "node_c"},
)
```

路由函数接收当前图状态。默认情况下，它返回下一节点的名称，或多个节点名称组成的列表。这些节点会在下一个超级步并行运行。你也可以传入字典，将函数输出映射到节点名称。

路由函数可以返回节点名、`END`、节点名列表（扇出），或用于 MapReduce 的 [`Send`](https://reference.langchain.com/python/langgraph/types/Send) 对象。参阅[构建顺序、分支和循环](https://docs.langchain.com/oss/python/langgraph/graph-api-control-flow.md)。

> [!TIP]
>
> 如果想在一个函数里完成状态更新和路由，请使用 [`Command`](https://reference.langchain.com/python/langgraph/types/Command)，不用条件边。

### 入口点 {#entry-point}

入口点是图启动时运行的第一个或第一组节点。添加一条从虚拟 [`START`](https://reference.langchain.com/python/langgraph/constants/START) 节点通往第一个待运行节点的边：

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
graph.add_edge(START, "node_a")
```

### 条件入口点 {#conditional-entry-point}

条件入口点让你根据自定义逻辑选择从哪个节点开始。从 [`START`](https://reference.langchain.com/python/langgraph/constants/START) 调用 [`add_conditional_edges`](https://reference.langchain.com/python/langgraph/graph/state/StateGraph/add_conditional_edges)：

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
graph.add_conditional_edges(START, routing_function)
```

也可以传入可选的字典，把路由函数的输出映射到下一节点的名称。

## `Send` {#send}

如果需要为每个数据项运行同一个节点一次、各次运行有自己的输入，且项数只有运行时才知道，可以使用 [`Send`](https://reference.langchain.com/python/langgraph/types/Send)。这种形式常叫 MapReduce 或编排器-工作节点模式：一个节点生成列表，工作节点并行处理每个数据项，后续节点再读取汇总结果。

普通边无法做到这一点。它能选择下一步运行哪些节点，但选中的各节点都会收到共享图状态，且图的拓扑在构建时已经确定。

从条件边返回一个或多个 `Send` 对象。每个 `Send` 指定目标节点，并传入一个自定义参数作为该次调用的输入。LangGraph 会并行运行这些调用。多个工作节点写入共享状态键时，用[归约器](#reducers)合并更新，例如拼接列表。

`Send` 的第一个参数是目标节点名称，第二个参数是该次调用的状态或部分状态。

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from langgraph.types import Send


def continue_to_jokes(state: OverallState):
    return [Send("generate_joke", {"subject": s}) for s in state["subjects"]]


graph.add_conditional_edges("node_a", continue_to_jokes)
```

完整的 MapReduce 示例见[用 Send 实现 MapReduce](https://docs.langchain.com/oss/python/langgraph/graph-api-send-command.md#use-send-for-map-reduce)。

## `Command` {#command}

如果同一步既要更新状态，又要决定接下来运行什么，请用 [`Command`](https://reference.langchain.com/python/langgraph/types/Command)。这两件事通常是分开的：节点返回状态更新，[边](#edges)或[条件边](#conditional-edges)决定下一节点。如果下一步去哪里取决于当前函数刚执行的工作，可以在节点里返回 `Command`。

`Command` 还支持普通返回值和边无法处理的两种情况：从[中断](https://docs.langchain.com/oss/python/langgraph/interrupts.md)恢复，以及从[工具](#return-from-tools)内部更新状态或路由。

只需要路由时，优先使用条件边。需要同时更新状态和路由，或遇到上面的中断、工具场景时，再使用 `Command`。

`Command` 接受以下参数：

* **`update`**：状态更新，类似普通节点的返回值。
* **`goto`**：下一节点或下一组节点，类似条件边。
* **`graph`**：从[子图](https://docs.langchain.com/oss/python/langgraph/use-subgraphs.md)向父图导航时指定目标图。
* **`resume`**：从[中断](https://docs.langchain.com/oss/python/langgraph/interrupts.md)恢复时传入的值。

`Command` 可在三处使用：

* **[从节点返回](#return-from-nodes)**：使用 `update`、`goto` 和 `graph`。
* **[作为 `invoke` 或 `stream` 的输入](#input-to-invoke-or-stream)**：中断后使用 `resume`。
* **[从工具返回](#return-from-tools)**：在工具内更新状态或发起路由。

### 从节点返回 {#return-from-nodes}

#### `update` 和 `goto` {#update-and-goto}

返回 [`Command`](https://reference.langchain.com/python/langgraph/types/Command)，在一步内更新状态并路由：

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
def my_node(state: CommandState) -> Command[Literal["my_other_node"]]:
    return Command(
        update={"foo": "bar"},
        goto="my_other_node",
    )
```

用可达节点标注返回类型，例如 `Command[Literal["my_other_node"]]`。这样 LangGraph 就知道要渲染哪些边。

同时需要更新状态和路由时，使用 [`Command`](https://reference.langchain.com/python/langgraph/types/Command)。只需要路由时，优先使用[条件边](#conditional-edges)。

> [!WARNING]
>
> `Command` 添加动态边。来自同一节点的静态边仍然会执行，不要在同一节点同时使用 `Command` 路由和 `add_edge`。

参阅[用 Command 同时控制路由并更新状态](https://docs.langchain.com/oss/python/langgraph/graph-api-send-command.md#combine-control-flow-and-state-updates-with-command)。

#### `graph` {#graph}

从[子图](https://docs.langchain.com/oss/python/langgraph/use-subgraphs.md)中的节点使用 `Command.PARENT`，可以路由到父图中的节点：

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
def my_node(state: CommandState) -> Command[Literal["other_subgraph"]]:
    return Command(
        update={"foo": "bar"},
        goto="other_subgraph",  # where `other_subgraph` is a node in the parent graph
        graph=Command.PARENT,
    )
```

如果更新的父图状态键也用于子图，请在父图中为该键定义[归约器](#reducers)。参阅[路由到父图中的节点](https://docs.langchain.com/oss/python/langgraph/graph-api-send-command.md#navigate-to-a-node-in-a-parent-graph)。

### 作为 `invoke` 或 `stream` 的输入 {#input-to-invoke-or-stream}

> [!WARNING]
>
> 只有 `Command(resume=...)` 适合作为 `invoke()` 或 `stream()` 的输入，且可以在恢复时附带 `update=...`。不要仅传 `Command(update=...)` 来继续对话。作为输入使用时，任何 `Command` 都从最新检查点恢复，而不是从 `START` 运行，因此已经结束的线程可能看起来卡住了。要开启新一轮，请传入普通字典：
>
> ```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> # Wrong: resumes from the latest checkpoint
> graph.invoke(Command(update={  # [!code --]
>     "messages": [{"role": "user", "content": "follow up"}]  # [!code --]
> }), config)  # [!code --]
>
> # Correct: plain dict restarts from START
> graph.invoke({  # [!code ++]
>     "messages": [{"role": "user", "content": "follow up"}]  # [!code ++]
> }, config)  # [!code ++]
> ```

#### `resume` {#resume}

在[中断](https://docs.langchain.com/oss/python/langgraph/interrupts.md)后使用 `Command(resume=...)`。传入的值会成为暂停的 `interrupt()` 调用的返回值：

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
graph.invoke(Command(resume="yes"), config)
```

完整用法见[中断](https://docs.langchain.com/oss/python/langgraph/interrupts.md)。

### 从工具返回 {#return-from-tools}

让工具返回 [`Command`](https://reference.langchain.com/python/langgraph/types/Command)，即可在工具执行完后更新状态并路由。工具的 `goto` 会添加动态边，而调用该工具的节点上的静态边仍会运行，因此不要混用。

参阅[在工具内使用](https://docs.langchain.com/oss/python/langgraph/graph-api-send-command.md#use-inside-tools)。

## 图的迁移 {#graph-migrations}

即使[检查点保存器](https://docs.langchain.com/oss/python/langgraph/persistence.md)已经保存了线程状态，仍可以更改图的节点、边和状态结构。哪些改动安全，取决于线程是已经结束，还是仍在暂停中。

**拓扑（节点和边）**

* 已结束、未中断的线程：可以自由增加、移除或重命名节点和边。
* 中断的线程：可以修改边并添加节点，但不要重命名或删除线程接下来要进入的节点。恢复时，LangGraph 会按名称查找该节点；找不到就会导致运行失败。

**状态结构**

* 添加或删除键同时兼容旧版和新版。
* 重命名键会导致现有线程丢失为该键保存的值。
* 对已有键做不兼容的类型修改，可能破坏旧线程状态。例如，缩窄字段类型，或将旧检查点中不存在的字段改成必填。

对于仍与原有状态结构兼容的逻辑变更，例如替换工具集，参阅[业务兼容性](https://docs.langchain.com/oss/python/langgraph/backward-compatibility.md#business-compatibility)。

## 运行时上下文 {#runtime-context}

运行时上下文可以把依赖传给节点，而不用把它们放进图状态，例如模型名称或数据库句柄。

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from dataclasses import dataclass

from langgraph.graph import END, START, StateGraph
from langgraph.runtime import Runtime
from typing_extensions import TypedDict


class State(TypedDict):
    input: str
    output: str


@dataclass
class ContextSchema:
    llm_provider: str = "openai"


def get_llm(provider: str) -> str:
    return provider


def node_a(state: State, runtime: Runtime[ContextSchema]):
    llm = get_llm(runtime.context.llm_provider)
    return {"output": llm}


graph = (
    StateGraph(State, context_schema=ContextSchema)
    .add_node("node_a", node_a)
    .add_edge(START, "node_a")
    .add_edge("node_a", END)
    .compile()
)
graph.invoke({"input": "hi"}, context={"llm_provider": "anthropic"})
```

参阅[添加运行时配置](https://docs.langchain.com/oss/python/langgraph/graph-api-nodes.md#add-runtime-configuration)。

### 递归次数上限 {#recursion-limit}

递归次数上限限制一次运行可以执行多少个[超级步](#super-steps)。超出上限时，LangGraph 会抛出 `GraphRecursionError`。

从 1.1.4 版开始，默认上限是 10,007 个超级步。1.0.6 至 1.1.3 版的默认值是 10,000 步。可通过环境变量 `LANGGRAPH_DEFAULT_RECURSION_LIMIT` 覆盖默认值，也可以将 `recursion_limit` 作为顶层配置键传入，不要放在 `configurable` 下。

捕获错误、读取 `langgraph_step` 以及使用 Python 的 `RemainingSteps` 等示例，见[设置递归次数上限](https://docs.langchain.com/oss/python/langgraph/graph-api-control-flow.md#impose-a-recursion-limit)和[访问并处理递归计数器](https://docs.langchain.com/oss/python/langgraph/graph-api-control-flow.md#access-and-handle-the-recursion-counter)。

## 了解更多 {#learn-more}

* [用图 API 思考工作流](https://docs.langchain.com/oss/python/langgraph/thinking-in-graph-api.md)
* [LangGraph 快速入门](https://docs.langchain.com/oss/python/langgraph/quickstart.md)
* [图 API 构建检查清单](https://docs.langchain.com/oss/python/langgraph/use-graph-api.md)
* [定义和更新状态](https://docs.langchain.com/oss/python/langgraph/graph-api-state.md)
* [构建顺序、分支和循环](https://docs.langchain.com/oss/python/langgraph/graph-api-control-flow.md)
* [使用 Send 和 Command](https://docs.langchain.com/oss/python/langgraph/graph-api-send-command.md)
* [配置节点](https://docs.langchain.com/oss/python/langgraph/graph-api-nodes.md)
* [将图可视化](https://docs.langchain.com/oss/python/langgraph/graph-api-visualize.md)

***

[通过 MCP 接入本文档](https://docs.langchain.com/use-these-docs.md)，让你选用的智能体实时查找答案。

[在 GitHub 上编辑此页](https://github.com/langchain-ai/docs/edit/main/src/oss/langgraph/graph-api.mdx)，或[提交问题](https://github.com/langchain-ai/docs/issues/new/choose).
