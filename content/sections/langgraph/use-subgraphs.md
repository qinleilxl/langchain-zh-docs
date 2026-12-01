---
title: "Subgraphs"
titleZh: "子图"
source: "https://docs.langchain.com/oss/python/langgraph/use-subgraphs"
status: translated
---

> **文档索引**
> 完整文档索引：[llms.txt](https://docs.langchain.com/llms.txt)。
> 开始阅读前，可用该索引查找全部页面。

# 子图

本指南介绍如何使用子图。子图是一张[图](https://docs.langchain.com/oss/python/langgraph/graph-api.md#graphs)，在另一张图中作为[节点](https://docs.langchain.com/oss/python/langgraph/graph-api.md#nodes)使用。

子图适用于：

* 构建[多智能体系统](https://docs.langchain.com/oss/python/langchain/multi-agent.md)。
* 在多张图之间复用一组节点。
* 分工开发：如果多个团队要分别负责图的不同部分，可以把每部分定义为子图。只要遵守子图接口（输入和输出结构），构建父图时就不需要了解子图的实现细节。

## 环境配置 {#setup}

```bash pip theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
pip install -U langgraph
```

```bash uv theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
uv add langgraph
```

> [!TIP]
>
> **为 LangGraph 开发配置 LangSmith**
> 注册 [LangSmith](https://smith.langchain.com?utm_source=docs\&utm_medium=cta\&utm_campaign=langsmith-signup\&utm_content=oss-langgraph-use-subgraphs)，可以快速发现 LangGraph 项目中的问题并改善性能。LangSmith 让你通过追踪数据调试、测试和监控用 LangGraph 构建的大语言模型应用。参阅 [LangSmith 入门](https://docs.langchain.com/langsmith/observability.md)。

## 定义子图的通信方式 {#define-subgraph-communication}

添加子图时，需要规定父图与子图如何通信：

| 模式 | 适用情况 | 状态结构如何处理 |
| - | - | - |
| [在节点内部调用子图](#call-a-subgraph-inside-a-node) | 父图与子图采用**不同的状态结构**，没有共享键；或需要在二者之间转换状态。 | 编写封装函数，把父图状态映射为子图输入，再把子图输出映射回父图状态。 |
| [将子图作为节点添加](#add-a-subgraph-as-a-node) | 父图与子图**共享状态键**，即子图与父图读写相同通道。 | 把已编译的子图直接传给 `add_node`，无需编写封装函数。 |

### 在节点内部调用子图 {#call-a-subgraph-inside-a-node}

如果父图和子图采用**不同的状态结构**，没有共享键，可以在节点函数内调用子图。一个常见场景是希望[多智能体](https://docs.langchain.com/oss/python/langchain/multi-agent.md)系统中的每个智能体都有私有的消息历史。

节点函数先将父图状态转换为子图状态，再调用子图，最后将结果转换回父图状态并返回。

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from typing_extensions import TypedDict
from langgraph.graph.state import StateGraph, START

class SubgraphState(TypedDict):
    bar: str

# Subgraph

def subgraph_node_1(state: SubgraphState):
    return {"bar": "hi! " + state["bar"]}

subgraph_builder = StateGraph(SubgraphState)
subgraph_builder.add_node(subgraph_node_1)
subgraph_builder.add_edge(START, "subgraph_node_1")
subgraph = subgraph_builder.compile()

# Parent graph

class State(TypedDict):
    foo: str

def call_subgraph(state: State):
    # Transform the state to the subgraph state
    subgraph_output = subgraph.invoke({"bar": state["foo"]})  # [!code highlight]
    # Transform response back to the parent state
    return {"foo": subgraph_output["bar"]}

builder = StateGraph(State)
builder.add_node("node_1", call_subgraph)
builder.add_edge(START, "node_1")
graph = builder.compile()
```

> [accordion] 完整示例：不同的状态结构
>
> ```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from typing_extensions import TypedDict
> from langgraph.graph.state import StateGraph, START
> from langgraph.stream import UpdatesTransformer
>
> # Define subgraph
> class SubgraphState(TypedDict):
>     # note that none of these keys are shared with the parent graph state
>     bar: str
>     baz: str
>
> def subgraph_node_1(state: SubgraphState):
>     return {"baz": "baz"}
>
> def subgraph_node_2(state: SubgraphState):
>     return {"bar": state["bar"] + state["baz"]}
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
> def node_2(state: ParentState):
>     # Transform the state to the subgraph state
>     response = subgraph.invoke({"bar": state["foo"]})
>     # Transform response back to the parent state
>     return {"foo": response["bar"]}
>
>
> builder = StateGraph(ParentState)
> builder.add_node("node_1", node_1)
> builder.add_node("node_2", node_2)
> builder.add_edge(START, "node_1")
> builder.add_edge("node_1", "node_2")
> graph = builder.compile()
>
> stream = graph.stream_events({"foo": "foo"}, version="v3", transformers=[UpdatesTransformer])
> for event in stream:
>     if event["method"] == "updates":
>         print(event["params"]["namespace"], event["params"]["data"])
> ```
>
> ```
> [] {'node_1': {'foo': 'hi! foo'}}
> ['node_2:577b710b-64ae-31fb-9455-6a4d4cc2b0b9'] {'subgraph_node_1': {'baz': 'baz'}}
> ['node_2:577b710b-64ae-31fb-9455-6a4d4cc2b0b9'] {'subgraph_node_2': {'bar': 'hi! foobaz'}}
> [] {'node_2': {'foo': 'hi! foobaz'}}
> ```

> [accordion] 完整示例：不同的状态结构（两级子图）
>
> 本例展示两级子图：父图 → 子图 → 孙子图。
>
> ```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> # Grandchild graph
> from typing_extensions import TypedDict
> from langgraph.graph.state import StateGraph, START, END
> from langgraph.stream import UpdatesTransformer
>
> class GrandChildState(TypedDict):
>     my_grandchild_key: str
>
> def grandchild_1(state: GrandChildState) -> GrandChildState:
>     # NOTE: child or parent keys will not be accessible here
>     return {"my_grandchild_key": state["my_grandchild_key"] + ", how are you"}
>
>
> grandchild = StateGraph(GrandChildState)
> grandchild.add_node("grandchild_1", grandchild_1)
>
> grandchild.add_edge(START, "grandchild_1")
> grandchild.add_edge("grandchild_1", END)
>
> grandchild_graph = grandchild.compile()
>
> # Child graph
> class ChildState(TypedDict):
>     my_child_key: str
>
> def call_grandchild_graph(state: ChildState) -> ChildState:
>     # NOTE: parent or grandchild keys won't be accessible here
>     grandchild_graph_input = {"my_grandchild_key": state["my_child_key"]}
>     grandchild_graph_output = grandchild_graph.invoke(grandchild_graph_input)
>     return {"my_child_key": grandchild_graph_output["my_grandchild_key"] + " today?"}
>
> child = StateGraph(ChildState)
> # We're passing a function here instead of just compiled graph (`grandchild_graph`)
> child.add_node("child_1", call_grandchild_graph)
> child.add_edge(START, "child_1")
> child.add_edge("child_1", END)
> child_graph = child.compile()
>
> # Parent graph
> class ParentState(TypedDict):
>     my_key: str
>
> def parent_1(state: ParentState) -> ParentState:
>     # NOTE: child or grandchild keys won't be accessible here
>     return {"my_key": "hi " + state["my_key"]}
>
> def parent_2(state: ParentState) -> ParentState:
>     return {"my_key": state["my_key"] + " bye!"}
>
> def call_child_graph(state: ParentState) -> ParentState:
>     child_graph_input = {"my_child_key": state["my_key"]}
>     child_graph_output = child_graph.invoke(child_graph_input)
>     return {"my_key": child_graph_output["my_child_key"]}
>
> parent = StateGraph(ParentState)
> parent.add_node("parent_1", parent_1)
> # We're passing a function here instead of just a compiled graph (`child_graph`)
> parent.add_node("child", call_child_graph)
> parent.add_node("parent_2", parent_2)
>
> parent.add_edge(START, "parent_1")
> parent.add_edge("parent_1", "child")
> parent.add_edge("child", "parent_2")
> parent.add_edge("parent_2", END)
>
> parent_graph = parent.compile()
>
> stream = parent_graph.stream_events({"my_key": "Bob"}, version="v3", transformers=[UpdatesTransformer])
> for event in stream:
>     if event["method"] == "updates":
>         print(event["params"]["namespace"], event["params"]["data"])
> ```
>
> ```
> [] {'parent_1': {'my_key': 'hi Bob'}}
> ['child:2e26e9ce-602f-862c-aa66-1ea5a4655e3b', 'child_1:781bb3b1-3971-84ce-810b-acf819a03f9c'] {'grandchild_1': {'my_grandchild_key': 'hi Bob, how are you'}}
> ['child:2e26e9ce-602f-862c-aa66-1ea5a4655e3b'] {'child_1': {'my_child_key': 'hi Bob, how are you today?'}}
> [] {'child': {'my_key': 'hi Bob, how are you today?'}}
> [] {'parent_2': {'my_key': 'hi Bob, how are you today? bye!'}}
> ```

### 将子图作为节点添加 {#add-a-subgraph-as-a-node}

父图与子图**共享状态键**时，可以把编译后的子图直接传给 `add_node`，无需封装函数。子图会自动读写父图的状态通道。例如，[多智能体](https://docs.langchain.com/oss/python/langchain/multi-agent.md)系统中的智能体通常通过共享的 [messages](https://docs.langchain.com/oss/python/langgraph/graph-api.md#why-use-messages) 键通信。

![SQL 智能体图](https://mintcdn.com/langchain-5e9cc07a/ybiAaBfoBvFquMDz/oss/images/subgraph.png?fit=max\&auto=format\&n=ybiAaBfoBvFquMDz\&q=85\&s=c280df5c968cd4237b0b5d03823d8946)

如果子图和父图共享状态键，可以按以下步骤将子图加入父图：

1. 定义子图工作流（下例中为 `subgraph_builder`）并编译。
2. 定义父图工作流时，将已编译的子图传给 [`add_node`](https://reference.langchain.com/python/langgraph/graph/state/StateGraph/add_node) 方法。

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from typing_extensions import TypedDict
from langgraph.graph.state import StateGraph, START

class State(TypedDict):
    foo: str

# Subgraph

def subgraph_node_1(state: State):
    return {"foo": "hi! " + state["foo"]}

subgraph_builder = StateGraph(State)
subgraph_builder.add_node(subgraph_node_1)
subgraph_builder.add_edge(START, "subgraph_node_1")
subgraph = subgraph_builder.compile()

# Parent graph

builder = StateGraph(State)
builder.add_node("node_1", subgraph)  # [!code highlight]
builder.add_edge(START, "node_1")
graph = builder.compile()
```

> [accordion] 完整示例：共享的状态结构
>
> ```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from typing_extensions import TypedDict
> from langgraph.graph.state import StateGraph, START
> from langgraph.stream import UpdatesTransformer
>
> # Define subgraph
> class SubgraphState(TypedDict):
>     foo: str  # shared with parent graph state
>     bar: str  # private to SubgraphState
>
> def subgraph_node_1(state: SubgraphState):
>     return {"bar": "bar"}
>
> def subgraph_node_2(state: SubgraphState):
>     # note that this node is using a state key ('bar') that is only available in the subgraph
>     # and is sending update on the shared state key ('foo')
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
> stream = graph.stream_events({"foo": "foo"}, version="v3", transformers=[UpdatesTransformer])
> for event in stream:
>     if event["method"] == "updates" and not event["params"]["namespace"]:
>         print(event["params"]["data"])
> ```
>
> ```
> {'node_1': {'foo': 'hi! foo'}}
> {'node_2': {'foo': 'hi! foobar'}}
> ```

## 子图持久化 {#subgraph-persistence}

使用子图时，需要决定两次调用之间如何处理它的内部数据。以把任务交给专门子智能体的客服机器人为例：“账单专家”子智能体应该记住客户以前的问题，还是每次调用都从空状态开始？

`.compile()` 的 `checkpointer` 参数控制子图的持久化方式：

| 模式 | `checkpointer=` | 行为 |
| - | - | - |
| [按次调用](#per-invocation-default) | `None`（默认） | 每次调用从空状态开始，并继承父图的检查点保存器，在单次调用内支持[中断](https://docs.langchain.com/oss/python/langgraph/interrupts.md)和[持久执行](https://docs.langchain.com/oss/python/langgraph/persistence.md)。 |
| [按线程](#per-thread) | `True` | 状态会在同一线程的多次调用中累积。每次调用从上次结束的位置接续。 |
| [无状态](#stateless) | `False` | 完全不保存检查点，像普通函数一样运行。不支持中断或持久执行。 |

大多数应用适合按次调用，包括让子智能体处理独立请求的[多智能体](https://docs.langchain.com/oss/python/langchain/multi-agent.md)系统。子智能体需要多轮对话记忆时，请选按线程模式。例如，调研助手可能需要在多次交流中逐步积累上下文。

> [!NOTE]
>
> 父图必须使用检查点保存器编译，子图的持久化功能才能生效，例如中断、查看状态和按线程记忆。参阅[持久化](https://docs.langchain.com/oss/python/langgraph/persistence.md)。

> [!NOTE]
>
> 下面的示例使用 LangChain 的 [`create_agent`](https://reference.langchain.com/python/langchain/agents/factory/create_agent)，这是构建智能体的一种常用方式。`create_agent` 底层创建的是 [LangGraph 图](https://docs.langchain.com/oss/python/langgraph/graph-api.md)，所以上述子图持久化概念都可直接使用。直接使用 LangGraph 的 `StateGraph` 时，相同的模式和配置也适用，详见[图 API](https://docs.langchain.com/oss/python/langgraph/graph-api.md)。

### 有状态 {#stateful}

有状态子图继承父图的检查点保存器，支持[中断](https://docs.langchain.com/oss/python/langgraph/interrupts.md)、[持久化](https://docs.langchain.com/oss/python/langgraph/persistence.md)和状态查看。两种有状态模式的区别在于状态保留多久。

#### 按次调用（默认） {#per-invocation-default}

> [!TIP]
>
> 大多数应用推荐此模式，包括将子智能体作为工具调用的[多智能体](https://docs.langchain.com/oss/python/langchain/multi-agent.md)系统。它支持[中断](https://docs.langchain.com/oss/python/langgraph/interrupts.md)、[持久化](https://docs.langchain.com/oss/python/langgraph/persistence.md)和并行调用，同时让各次调用互相隔离。

如果每次子图调用相互独立，而且子智能体无需记住以前调用中的信息，请选按次调用持久化。这是最常见的模式，在[多智能体](https://docs.langchain.com/oss/python/langchain/multi-agent.md)系统中尤为常见，例如子智能体负责“查找这位客户的订单”或“总结这份文档”等一次性请求。

省略 `checkpointer`，或设为 `None`。每次调用从空状态开始；在单次调用内，子图继承父图的检查点保存器，可以通过 `interrupt()` 暂停和恢复。

下面将两个子智能体（水果专家和蔬菜专家）封装成工具，交给外层智能体使用：

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from langchain.agents import create_agent
from langchain.tools import tool
from langgraph.checkpoint.memory import MemorySaver
from langgraph.types import Command, interrupt

@tool
def fruit_info(fruit_name: str) -> str:
    """Look up fruit info."""
    return f"Info about {fruit_name}"

@tool
def veggie_info(veggie_name: str) -> str:
    """Look up veggie info."""
    return f"Info about {veggie_name}"

# Subagents - no checkpointer setting (inherits parent)
fruit_agent = create_agent(
    model="gpt-5.4-mini",
    tools=[fruit_info],
    system_prompt="You are a fruit expert. Use the fruit_info tool. Respond in one sentence.",
)

veggie_agent = create_agent(
    model="gpt-5.4-mini",
    tools=[veggie_info],
    system_prompt="You are a veggie expert. Use the veggie_info tool. Respond in one sentence.",
)

# Wrap subagents as tools for the outer agent
@tool
def ask_fruit_expert(question: str) -> str:
    """Ask the fruit expert. Use for ALL fruit questions."""
    response = fruit_agent.invoke(
        {"messages": [{"role": "user", "content": question}]},
    )
    return response["messages"][-1].content

@tool
def ask_veggie_expert(question: str) -> str:
    """Ask the veggie expert. Use for ALL veggie questions."""
    response = veggie_agent.invoke(
        {"messages": [{"role": "user", "content": question}]},
    )
    return response["messages"][-1].content

# Outer agent with checkpointer
agent = create_agent(
    model="gpt-5.4-mini",
    tools=[ask_fruit_expert, ask_veggie_expert],
    system_prompt=(
        "You have two experts: ask_fruit_expert and ask_veggie_expert. "
        "ALWAYS delegate questions to the appropriate expert."
    ),
    checkpointer=MemorySaver(),
)
```

> [tab] 中断
>
> 每次调用都能用 `interrupt()` 暂停和恢复。把 `interrupt()` 加到工具函数中，可以先等待用户批准，再继续：
>
> ```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> @tool
> def fruit_info(fruit_name: str) -> str:
>     """Look up fruit info."""
>     interrupt("continue?")  # [!code highlight]
>     return f"Info about {fruit_name}"
> ```
>
> ```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from langgraph.types import Command
>
> config = {"configurable": {"thread_id": "1"}}
>
> # Stream events - the subagent's tool calls interrupt()
> stream = agent.stream_events(
>     {"messages": [{"role": "user", "content": "Tell me about apples"}]},
>     config=config,
>     version="v3",
> )
> output = stream.output  # drive the stream to completion
> # stream.interrupts contains pending interrupts (and stream.interrupted is True)
>
> # Resume - approve the interrupt
> resumed = agent.stream_events(Command(resume=True), config=config, version="v3")
> final = resumed.output
> ```
>
> > [card] [查看示例追踪记录](https://smith.langchain.com/public/17bf6cab-dbeb-4977-8c29-bb855291903e/r)
> >
> > 打开本示例在 LangSmith 上的公开运行记录。

> [tab] 多轮对话
>
> 每次调用的子智能体状态都是全新的，不保留之前调用的信息：
>
> ```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> config = {"configurable": {"thread_id": "1"}}
>
> # First call
> response = agent.invoke(
>     {"messages": [{"role": "user", "content": "Tell me about apples"}]},
>     config=config,
> )
> # Subagent message count: 4
>
> # Second call - subagent starts fresh, no memory of apples
> response = agent.invoke(
>     {"messages": [{"role": "user", "content": "Now tell me about bananas"}]},
>     config=config,
> )
> # Subagent message count: 4 (still fresh!)
> ```

> [tab] 多次调用子图
>
> 多次调用同一个子图不会冲突，因为每次调用都有自己的检查点命名空间：
>
> ```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> config = {"configurable": {"thread_id": "1"}}
>
> # LLM calls ask_fruit_expert for both apples and bananas
> response = agent.invoke(
>     {"messages": [{"role": "user", "content": "Tell me about apples and bananas"}]},
>     config=config,
> )
> # Subagent message count: 4 (apples - fresh)
> # Subagent message count: 4 (bananas - fresh)
> ```

#### 按线程 {#per-thread}

子智能体需要记住先前的交互时，使用按线程持久化。例如，调研助手需要在多次交流中积累上下文，编程助手需要记录自己已经修改的文件。子智能体的对话历史和数据会在同一线程的多次调用之间累积。每次调用都从上次结束的位置接续。

使用 `checkpointer=True` 编译，即可开启这种行为。

> [!WARNING]
>
> 按线程持久化的子图不支持并行工具调用。如果大语言模型能把按线程持久化的子智能体当作工具使用，它可能并行调用工具多次，例如同时询问水果专家苹果和香蕉的问题。两次调用写入同一个命名空间，会导致检查点冲突。
>
> 下例使用 LangChain 的 `ToolCallLimitMiddleware` 避免这种冲突。如果直接用 LangGraph 的 `StateGraph` 构建，需要自行阻止并行工具调用。例如，可以禁用模型的并行工具调用功能，或添加逻辑以避免并行调用同一张子图。

下面使用通过 `checkpointer=True` 编译的水果专家子智能体：

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from langchain.agents import create_agent
from langchain.agents.middleware import ToolCallLimitMiddleware
from langchain.tools import tool
from langgraph.checkpoint.memory import MemorySaver
from langgraph.types import Command, interrupt

@tool
def fruit_info(fruit_name: str) -> str:
    """Look up fruit info."""
    return f"Info about {fruit_name}"

# Subagent with checkpointer=True for persistent state
fruit_agent = create_agent(
    model="gpt-5.4-mini",
    tools=[fruit_info],
    system_prompt="You are a fruit expert. Use the fruit_info tool. Respond in one sentence.",
    checkpointer=True,  # [!code highlight]
)

# Wrap subagent as a tool for the outer agent
@tool
def ask_fruit_expert(question: str) -> str:
    """Ask the fruit expert. Use for ALL fruit questions."""
    response = fruit_agent.invoke(
        {"messages": [{"role": "user", "content": question}]},
    )
    return response["messages"][-1].content

# Outer agent with checkpointer
# Use ToolCallLimitMiddleware to prevent parallel calls to per-thread subagents,
# which would cause checkpoint conflicts.
agent = create_agent(
    model="gpt-5.4-mini",
    tools=[ask_fruit_expert],
    system_prompt="You have a fruit expert. ALWAYS delegate fruit questions to ask_fruit_expert.",
    middleware=[  # [!code highlight]
        ToolCallLimitMiddleware(tool_name="ask_fruit_expert", run_limit=1),  # [!code highlight]
    ],  # [!code highlight]
    checkpointer=MemorySaver(),
)
```

> [tab] 中断
>
> 按线程持久化的子智能体与按次调用模式一样，也支持 `interrupt()`。把 `interrupt()` 加到工具函数中，以等待用户批准：
>
> ```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> @tool
> def fruit_info(fruit_name: str) -> str:
>     """Look up fruit info."""
>     interrupt("continue?")  # [!code highlight]
>     return f"Info about {fruit_name}"
> ```
>
> ```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from langgraph.types import Command
>
> config = {"configurable": {"thread_id": "1"}}
>
> # Stream events - the subagent's tool calls interrupt()
> stream = agent.stream_events(
>     {"messages": [{"role": "user", "content": "Tell me about apples"}]},
>     config=config,
>     version="v3",
> )
> output = stream.output  # drive the stream to completion
> # stream.interrupts contains pending interrupts (and stream.interrupted is True)
>
> # Resume - approve the interrupt
> resumed = agent.stream_events(Command(resume=True), config=config, version="v3")
> final = resumed.output
> ```
>
> > [card] [查看示例追踪记录](https://smith.langchain.com/public/17bf6cab-dbeb-4977-8c29-bb855291903e/r)
> >
> > 打开本示例在 LangSmith 上的公开运行记录。

> [tab] 多轮对话
>
> 状态会跨调用累积，子智能体会记住过去的对话：
>
> ```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> config = {"configurable": {"thread_id": "1"}}
>
> # First call
> response = agent.invoke(
>     {"messages": [{"role": "user", "content": "Tell me about apples"}]},
>     config=config,
> )
> # Subagent message count: 4
>
> # Second call - subagent REMEMBERS apples conversation
> response = agent.invoke(
>     {"messages": [{"role": "user", "content": "Now tell me about bananas"}]},
>     config=config,
> )
> # Subagent message count: 8 (accumulated!)
> ```

> [tab] 多次调用子图
>
> 当你有多个**不同**的按线程持久化子图，例如水果专家和蔬菜专家时，每个子图都需要自己的存储空间，以免检查点互相覆盖。这叫作**命名空间隔离**。
>
> 如果[在节点内部调用子图](#call-a-subgraph-inside-a-node)，LangGraph 会按调用顺序为它们分配命名空间，例如第一次和第二次调用。更改调用顺序可能导致子图加载了错误的状态。为避免这种情况，可以将每个子智能体封装在自己的 `StateGraph` 中，并给它一个唯一的节点名。这样每个子图都有稳定且唯一的命名空间：
>
> ```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from langgraph.graph import MessagesState, StateGraph
>
> def create_sub_agent(model, *, name, **kwargs):
>     """Wrap an agent with a unique node name for namespace isolation."""
>     agent = create_agent(model=model, name=name, **kwargs)
>     return (
>         StateGraph(MessagesState)
>         .add_node(name, agent)  # unique name → stable namespace  # [!code highlight]
>         .add_edge("__start__", name)
>         .compile()
>     )
>
> fruit_agent = create_sub_agent(
>     "gpt-5.4-mini", name="fruit_agent",
>     tools=[fruit_info], system_prompt="...", checkpointer=True,
> )
> veggie_agent = create_sub_agent(
>     "gpt-5.4-mini", name="veggie_agent",
>     tools=[veggie_info], system_prompt="...", checkpointer=True,
> )
>
> config = {"configurable": {"thread_id": "1"}}
>
> # First call - LLM calls both fruit and veggie experts
> response = agent.invoke(
>     {"messages": [{"role": "user", "content": "Tell me about cherries and broccoli"}]},
>     config=config,
> )
> # Fruit subagent message count: 4
> # Veggie subagent message count: 4
>
> # Second call - both agents accumulate independently
> response = agent.invoke(
>     {"messages": [{"role": "user", "content": "Now tell me about oranges and carrots"}]},
>     config=config,
> )
> # Fruit subagent message count: 8 (remembers cherries!)
> # Veggie subagent message count: 8 (remembers broccoli!)
> ```
>
> [作为节点添加的子图](#add-a-subgraph-as-a-node)会自动按名称分配命名空间，因此不需要这样的封装。

### 无状态 {#stateless}

如果希望像调用普通函数那样运行子智能体，不承担保存检查点的开销，请用无状态模式。子图不能暂停或恢复，也不具备[持久执行](https://docs.langchain.com/oss/python/langgraph/persistence.md)能力。编译时设为 `checkpointer=False`。

> [!WARNING]
>
> 没有检查点就不能持久执行。如果进程在运行途中崩溃，子图无法恢复，只能从头运行。

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
subgraph_builder = StateGraph(...)
subgraph = subgraph_builder.compile(checkpointer=False)  # [!code highlight]
```

### 检查点保存器参考 {#checkpointer-reference}

通过 `.compile()` 的 `checkpointer` 参数控制子图持久化：

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
subgraph = builder.compile(checkpointer=False)  # or True / None
```

| 功能 | 按次调用（默认） | 按线程 | 无状态 |
| - | - | - | - |
| `checkpointer=` | `None` | `True` | `False` |
| 中断（人工介入） | ✅ | ✅ | ❌ |
| 多轮记忆 | ❌ | ✅ | ❌ |
| 多次调用（不同子图） | ✅ | ⚠️（在同一节点中调用多个按线程持久化的子图，可能造成命名空间冲突；有解决办法。） | ✅ |
| 多次调用（同一子图） | ✅ | ❌ | ✅ |
| 查看状态 | ⚠️（按次调用时只能在当前调用处于中断状态时查看。每次调用都从空状态开始，因此结束后没有累积状态可查。） | ✅ | ❌ |

* **中断（人工介入）**：子图可以使用 [interrupt()](https://docs.langchain.com/oss/python/langgraph/interrupts.md) 暂停执行，等待用户输入，并从暂停位置恢复。
* **多轮记忆**：子图在同一[线程](https://docs.langchain.com/oss/python/langgraph/checkpointers.md#threads)的多次调用之间保留状态。每次调用接续上一次，而不是从头开始。
* **多次调用（不同子图）**：同一节点可以调用多个不同的子图实例，不发生检查点命名空间冲突。
* **多次调用（同一子图）**：可以在一个节点内多次调用同一个子图实例。在有状态持久化下，这些调用会写入同一检查点命名空间并发生冲突；请改用按次调用持久化。
* **查看状态**：使用 `get_state(config, subgraphs=True)` 获取子图状态，用于调试和监控。

## 查看子图状态 {#view-subgraph-state}

开启[持久化](https://docs.langchain.com/oss/python/langgraph/persistence.md)后，可用 subgraphs 选项查看子图状态。使用[无状态](#stateless)配置（`checkpointer=False`）时不会保存子图检查点，因此无法查看子图状态。

> [!NOTE]
>
> 查看子图状态要求 LangGraph 能够**静态发现**子图，也就是子图已[作为节点添加](#add-a-subgraph-as-a-node)或[在节点内部调用](#call-a-subgraph-inside-a-node)。通过[工具](https://docs.langchain.com/oss/python/langchain/tools.md)函数或其他间接方式调用，例如[子智能体](https://docs.langchain.com/oss/python/langchain/multi-agent/subagents.md)模式，则无法查看。不过，无论嵌套方式如何，中断仍会传播到顶层图。

> [tab] 按次调用
>
> 只返回**当前调用**的子图状态。每次调用都从空状态开始。
>
> ```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from langgraph.graph import START, StateGraph
> from langgraph.checkpoint.memory import MemorySaver
> from langgraph.types import interrupt, Command
> from typing_extensions import TypedDict
>
> class State(TypedDict):
>     foo: str
>
> # Subgraph
> def subgraph_node_1(state: State):
>     value = interrupt("Provide value:")
>     return {"foo": state["foo"] + value}
>
> subgraph_builder = StateGraph(State)
> subgraph_builder.add_node(subgraph_node_1)
> subgraph_builder.add_edge(START, "subgraph_node_1")
> subgraph = subgraph_builder.compile()  # inherits parent checkpointer
>
> # Parent graph
> builder = StateGraph(State)
> builder.add_node("node_1", subgraph)
> builder.add_edge(START, "node_1")
>
> checkpointer = MemorySaver()
> graph = builder.compile(checkpointer=checkpointer)
>
> config = {"configurable": {"thread_id": "1"}}
>
> graph.invoke({"foo": ""}, config)
>
> # View subgraph state for the current invocation
> subgraph_state = graph.get_state(config, subgraphs=True).tasks[0].state  # [!code highlight]
>
> # Resume the subgraph
> graph.invoke(Command(resume="bar"), config)
> ```

> [tab] 按线程
>
> 返回同一线程所有调用**累积**的子图状态。
>
> ```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from langgraph.graph import START, StateGraph, MessagesState
> from langgraph.checkpoint.memory import MemorySaver
>
> # Subgraph with its own persistent state
> subgraph_builder = StateGraph(MessagesState)
> # ... add nodes and edges
> subgraph = subgraph_builder.compile(checkpointer=True)  # [!code highlight]
>
> # Parent graph
> builder = StateGraph(MessagesState)
> builder.add_node("agent", subgraph)
> builder.add_edge(START, "agent")
>
> checkpointer = MemorySaver()
> graph = builder.compile(checkpointer=checkpointer)
>
> config = {"configurable": {"thread_id": "1"}}
>
> graph.invoke({"messages": [{"role": "user", "content": "hi"}]}, config)
> graph.invoke({"messages": [{"role": "user", "content": "what did I say?"}]}, config)
>
> # View accumulated subgraph state (includes messages from both invocations)
> subgraph_state = graph.get_state(config, subgraphs=True).tasks[0].state  # [!code highlight]
> ```

## 流式输出子图数据 {#stream-subgraph-outputs}

要观察嵌套图的执行，建议使用[事件流](https://docs.langchain.com/oss/python/langgraph/event-streaming.md)。`stream.subgraphs` 投影可以发现每次嵌套运行，并提供 `path`、`messages` 和 `values`，无需解析命名空间字符串。

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
stream = graph.stream_events({"foo": "foo"}, version="v3")  # [!code highlight]

for subgraph in stream.subgraphs:
    print(subgraph.graph_name, subgraph.path)

    for snapshot in subgraph.values:
        print(subgraph.path, snapshot)
```

如果需要原始协议事件，请直接遍历流，再按 `event["method"]` 和 `event["params"]["namespace"]` 筛选：

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from langgraph.stream import UpdatesTransformer

stream = graph.stream_events({"foo": "foo"}, version="v3", transformers=[UpdatesTransformer])
for event in stream:
    if event["method"] == "updates":
        print(event["params"]["namespace"], event["params"]["data"])
```

> [accordion] 从子图流式输出
>
> ```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from typing_extensions import TypedDict
> from langgraph.graph.state import StateGraph, START
> from langgraph.stream import UpdatesTransformer
>
> # Define subgraph
> class SubgraphState(TypedDict):
>     foo: str
>     bar: str
>
> def subgraph_node_1(state: SubgraphState):
>     return {"bar": "bar"}
>
> def subgraph_node_2(state: SubgraphState):
>     # note that this node is using a state key ('bar') that is only available in the subgraph
>     # and is sending update on the shared state key ('foo')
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
> stream = graph.stream_events({"foo": "foo"}, version="v3", transformers=[UpdatesTransformer])  # [!code highlight]
> for event in stream:
>     if event["method"] == "updates":
>         print(event["params"]["namespace"], event["params"]["data"])
> ```
>
> ```
> [] {'node_1': {'foo': 'hi! foo'}}
> ['node_2:e58e5673-a661-ebb0-70d4-e298a7fc28b7'] {'subgraph_node_1': {'bar': 'bar'}}
> ['node_2:e58e5673-a661-ebb0-70d4-e298a7fc28b7'] {'subgraph_node_2': {'foo': 'hi! foobar'}}
> [] {'node_2': {'foo': 'hi! foobar'}}
> ```

***

[通过 MCP 接入本文档](https://docs.langchain.com/use-these-docs.md)，让你选用的智能体实时查找答案。

[在 GitHub 上编辑此页](https://github.com/langchain-ai/docs/edit/main/src/oss/langgraph/use-subgraphs.mdx)，或[提交问题](https://github.com/langchain-ai/docs/issues/new/choose).
