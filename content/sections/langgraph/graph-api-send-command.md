---
title: "Use Send and Command"
titleZh: "使用 Send 和 Command"
source: "https://docs.langchain.com/oss/python/langgraph/graph-api-send-command"
descriptionZh: "在 LangGraph 中，用 Send 构建 MapReduce 工作流，用 Command 把状态更新与路由合在同一步。"
status: translated
---

> **文档索引**
> 完整文档索引：[llms.txt](https://docs.langchain.com/llms.txt)。
> 开始阅读前，可用该索引查找全部页面。

# 使用 Send 和 Command

> 在 LangGraph 中，用 Send 构建 MapReduce 工作流，用 Command 把状态更新与路由合在同一步。

当数据项数量只有运行时才知道时，[`Send`](https://reference.langchain.com/python/langgraph/types/Send) 可以为每个数据项用自定义的输入运行同一个节点，也就是 MapReduce 模式。[`Command`](https://reference.langchain.com/python/langgraph/types/Command) 可以在一次返回中同时更新状态和选择下一节点。关于普通顺序、分支和循环，参阅[控制流](https://docs.langchain.com/oss/python/langgraph/graph-api-control-flow.md)。相关概念见图 API 概览中的 [Send](https://docs.langchain.com/oss/python/langgraph/graph-api.md#send) 和 [Command](https://docs.langchain.com/oss/python/langgraph/graph-api.md#command)。

## 用 Send 实现 MapReduce {#use-send-for-map-reduce}

从[条件边](https://docs.langchain.com/oss/python/langgraph/graph-api.md#conditional-edges)返回一个或多个 `Send` 对象。每个 `Send` 指定一个目标节点，并传入当次调用的输入。LangGraph 会并行执行这些调用。如果多个工作节点写入同一个状态键，请用[归约器](https://docs.langchain.com/oss/python/langgraph/graph-api.md#reducers)合并更新，例如拼接列表。

下面的工作节点不会收到完整的图状态。`Send` 把 `{ "subject": ... }` 作为当次调用的输入，因此工作节点的状态结构中有 `subject`，尽管图的整体状态结构并没有这个字段。

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import operator
from typing_extensions import Annotated, TypedDict

from langgraph.graph import END, START, StateGraph
from langgraph.types import Send


class OverallState(TypedDict):
    topic: str
    subjects: list[str]
    jokes: Annotated[list[str], operator.add]
    best_selected_joke: str


class JokeState(TypedDict):
    subject: str


def generate_topics(state: OverallState):
    return {"subjects": ["lions", "elephants", "penguins"]}


def generate_joke(state: JokeState):
    joke_map = {
        "lions": "Why don't lions like fast food? Because they can't catch it!",
        "elephants": "Why don't elephants use computers? They're afraid of the mouse!",
        "penguins": "Why don't penguins like talking to strangers at parties? Because they find it hard to break the ice.",
    }
    return {"jokes": [joke_map[state["subject"]]]}


def continue_to_jokes(state: OverallState):
    return [Send("generate_joke", {"subject": s}) for s in state["subjects"]]


def best_joke(state: OverallState):
    return {"best_selected_joke": "penguins"}


builder = StateGraph(OverallState)
builder.add_node("generate_topics", generate_topics)
builder.add_node("generate_joke", generate_joke)
builder.add_node("best_joke", best_joke)
builder.add_edge(START, "generate_topics")
builder.add_conditional_edges("generate_topics", continue_to_jokes, ["generate_joke"])
builder.add_edge("generate_joke", "best_joke")
builder.add_edge("best_joke", END)
graph = builder.compile()
```

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from IPython.display import Image, display

display(Image(graph.get_graph().draw_mermaid_png()))
```

```mermaid theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
%%{init:{'theme':'base','themeVariables':{'lineColor':'#40668D','primaryColor':'#E5F4FF','primaryTextColor':'#030710','primaryBorderColor':'#006DDD'}}}%%
flowchart LR
    startNode([START]) --> topics[generate_topics]
    topics -.-> joke1[generate_joke]
    topics -.-> joke2[generate_joke]
    topics -.-> joke3[generate_joke]
    joke1 --> best[best_joke]
    joke2 --> best
    joke3 --> best
    best --> endNode([END])

    classDef process fill:#E5F4FF,stroke:#006DDD,stroke-width:2px,color:#030710
    classDef terminal fill:#F2FAFF,stroke:#40668D,stroke-width:2px,color:#030710
    class topics,joke1,joke2,joke3,best process
    class startNode,endNode terminal
```

虚线边表示 `Send` 扇出：每个主题对应一次 `generate_joke` 调用。

流式输出节点的更新。这个示例没有聊天模型，因此没有可迭代的消息词元：

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
for chunk in graph.stream({"topic": "animals"}, stream_mode="updates"):
    print(chunk)
```

```
{'generate_topics': {'subjects': ['lions', 'elephants', 'penguins']}}
{'generate_joke': {'jokes': ["Why don't lions like fast food? Because they can't catch it!"]}}
{'generate_joke': {'jokes': ["Why don't elephants use computers? They're afraid of the mouse!"]}}
{'generate_joke': {'jokes': ["Why don't penguins like talking to strangers at parties? Because they find it hard to break the ice."]}}
{'best_joke': {'best_selected_joke': 'penguins'}}
```

## 用 Command 同时控制路由并更新状态 {#combine-control-flow-and-state-updates-with-command}

某个节点需要在同一步更新状态并决定接下来执行什么时，让它返回 [Command](https://reference.langchain.com/python/langgraph/types/Command)。如果只需要路由，优先使用[条件边](https://docs.langchain.com/oss/python/langgraph/graph-api.md#conditional-edges)。

下面是 `Command` 返回值的形式，完整示例见下文：

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
def my_node(state: State) -> Command[Literal["my_other_node"]]:
    return Command(
        # state update
        update={"foo": "bar"},
        # control flow
        goto="my_other_node",
    )
```

这个端到端示例使用三个节点：先运行 A，再运行 B 或 C。节点 A 用 `Command` 更新状态并选择下一节点，所以 A、B、C 之间没有条件边。

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import random
from typing_extensions import Literal, TypedDict

from langgraph.graph import START, StateGraph
from langgraph.types import Command


class State(TypedDict):
    foo: str


def node_a(state: State) -> Command[Literal["node_b", "node_c"]]:
    print("Called A")
    value = random.choice(["b", "c"])
    goto = "node_b" if value == "b" else "node_c"

    return Command(
        update={"foo": value},
        goto=goto,
    )


def node_b(state: State):
    print("Called B")
    return {"foo": state["foo"] + "b"}


def node_c(state: State):
    print("Called C")
    return {"foo": state["foo"] + "c"}
```

构建 [`StateGraph`](https://reference.langchain.com/python/langgraph/graph/state/StateGraph)。控制流在 `node_a` 内定义，所以 A、B、C 之间不需要[条件边](https://docs.langchain.com/oss/python/langgraph/graph-api.md#conditional-edges)。

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
builder = StateGraph(State)
builder.add_edge(START, "node_a")
builder.add_node(node_a)
builder.add_node(node_b)
builder.add_node(node_c)
# No edges between nodes A, B, and C

graph = builder.compile()
```

> [!WARNING]
>
> 用带有可能目的节点的 [`Command`](https://reference.langchain.com/python/langgraph/types/Command) 标注返回类型，例如 `Command[Literal["node_b", "node_c"]]`。渲染图时需要此声明，它告诉 LangGraph，`node_a` 可以路由到 `node_b` 或 `node_c`。

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from IPython.display import Image, display

display(Image(graph.get_graph().draw_mermaid_png()))
```

```mermaid theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
%%{init:{'theme':'base','themeVariables':{'lineColor':'#40668D','primaryColor':'#E5F4FF','primaryTextColor':'#030710','primaryBorderColor':'#006DDD'}}}%%
flowchart LR
    startNode([START]) --> a[node_a]
    a -.-> b[node_b]
    a -.-> c[node_c]
    b --> endNode([END])
    c --> endNode

    classDef process fill:#E5F4FF,stroke:#006DDD,stroke-width:2px,color:#030710
    classDef terminal fill:#F2FAFF,stroke:#40668D,stroke-width:2px,color:#030710
    class a,b,c process
    class startNode,endNode terminal
```

从 `node_a` 出发的虚线边表示由 `Command` 决定的路由。重复调用时，会按节点 A 的随机选择走不同的路径，例如 A → B 或 A → C。

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
graph.invoke({"foo": ""})
```

```
Called A
Called C
```

### 路由到父图中的节点 {#navigate-to-a-node-in-a-parent-graph}

在[子图](https://docs.langchain.com/oss/python/langgraph/use-subgraphs.md)的节点中，用 `graph=Command.PARENT` 可以路由到父图中的节点：

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
def my_node(state: State) -> Command[Literal["other_subgraph"]]:
    return Command(
        update={"foo": "bar"},
        goto="other_subgraph",  # node in the parent graph
        graph=Command.PARENT,
    )
```

下面的示例把节点 A 变成一个只含单个节点的子图，并将其加入仍包含 B 和 C 的父图。

> [!WARNING]
>
> **使用 `Command.PARENT` 更新状态**
> 如果子图节点更新的键同时存在于父图和子图的[状态结构](https://docs.langchain.com/oss/python/langgraph/graph-api.md#schema)中，请在父图上为该键定义[归约器](https://docs.langchain.com/oss/python/langgraph/graph-api.md#reducers)。见下例。

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import operator
import random
from typing_extensions import Annotated, TypedDict

from langgraph.graph import START, StateGraph
from langgraph.types import Command


class State(TypedDict):
    foo: Annotated[str, operator.add]  # [!code highlight]


def node_a(state: State) -> Command:
    print("Called A")
    value = random.choice(["a", "b"])
    goto = "node_b" if value == "a" else "node_c"

    return Command(
        update={"foo": value},
        goto=goto,
        # Closest parent graph relative to this subgraph
        graph=Command.PARENT,  # [!code highlight]
    )


subgraph = StateGraph(State).add_node(node_a).add_edge(START, "node_a").compile()


def node_b(state: State):
    print("Called B")
    # Reducer appends; do not manually concatenate onto state["foo"]
    return {"foo": "b"}  # [!code highlight]


def node_c(state: State):
    print("Called C")
    return {"foo": "c"}  # [!code highlight]


builder = StateGraph(State)
builder.add_edge(START, "subgraph")
builder.add_node("subgraph", subgraph)
builder.add_node(node_b)
builder.add_node(node_c)

graph = builder.compile()
```

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
graph.invoke({"foo": ""})
```

```
Called A
Called C
```

### 在工具内使用 {#use-inside-tools}

让工具返回 `Command(update=...)`，即可在当前轮次写入图状态，例如保存客户查询结果。下面的片段假定有一个 `get_user_info` / `getUserInfo` 函数，以及名为 `messages` 的消息历史状态键。请在你的应用中补齐导入和辅助函数。

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from langchain.messages import ToolMessage
from langchain.tools import tool, ToolRuntime
from langgraph.types import Command


@tool
def lookup_user_info(runtime: ToolRuntime):
    """Look up user information to better assist with questions."""
    user = runtime.server_info.user if runtime.server_info else None
    user_info = get_user_info(user.identity if user is not None else None)  # [!code highlight]
    return Command(
        update={
            "user_info": user_info,
            "messages": [
                ToolMessage(
                    "Successfully looked up user information",
                    tool_call_id=runtime.tool_call_id,
                )
            ],
        }
    )
```

> [!WARNING]
>
> 从工具返回 [`Command`](https://reference.langchain.com/python/langgraph/types/Command) 时，请在 `Command.update` 中包含 `messages` 或实际保存消息历史的状态键，并确保该列表中有一个 `ToolMessage`。大语言模型服务商要求，含有工具调用的 AI 消息后面必须跟着工具结果消息。

对于返回 [`Command`](https://reference.langchain.com/python/langgraph/types/Command) 的工具，优先使用预构建的 [`ToolNode`](https://reference.langchain.com/python/langgraph/agents/#langgraph.prebuilt.tool_node.ToolNode)，它会把这些对象传入图状态。自定义工具调用节点需要自行把工具返回的 [`Command`](https://reference.langchain.com/python/langgraph/types/Command) 传入图状态。

## 从中断中恢复 {#resume-after-an-interrupt}

只有在从[中断](https://docs.langchain.com/oss/python/langgraph/interrupts.md)恢复时，才把 `Command` 作为 `invoke` 或 `stream` 的输入：使用 `resume=...`，也可视需要在恢复时传入 `update`。不要仅传 `Command(update=...)` 来继续对话，因为输入任何 `Command` 都会从最新检查点恢复，而不会从 `START` 开始。要开启新一轮，请传入普通的状态更新。

完整的反例见[作为 invoke 或 stream 的输入](https://docs.langchain.com/oss/python/langgraph/graph-api.md#input-to-invoke-or-stream)。关于中断的用法，参阅[中断](https://docs.langchain.com/oss/python/langgraph/interrupts.md)。

## 另请参阅 {#see-also}

* 图 API 概览中的 [Send](https://docs.langchain.com/oss/python/langgraph/graph-api.md#send) 和 [Command](https://docs.langchain.com/oss/python/langgraph/graph-api.md#command)
* [中断](https://docs.langchain.com/oss/python/langgraph/interrupts.md)
* [控制流](https://docs.langchain.com/oss/python/langgraph/graph-api-control-flow.md)
* [使用子图](https://docs.langchain.com/oss/python/langgraph/use-subgraphs.md)
* [配置节点](https://docs.langchain.com/oss/python/langgraph/graph-api-nodes.md)

***

[通过 MCP 接入本文档](https://docs.langchain.com/use-these-docs.md)，让你选用的智能体实时查找答案。

[在 GitHub 上编辑此页](https://github.com/langchain-ai/docs/edit/main/src/oss/langgraph/graph-api-send-command.mdx)，或[提交问题](https://github.com/langchain-ai/docs/issues/new/choose).
