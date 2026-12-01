---
title: "Build sequences, branches, and loops"
titleZh: "构建顺序、分支和循环"
source: "https://docs.langchain.com/oss/python/langgraph/graph-api-control-flow"
descriptionZh: "用 LangGraph 图 API 组合顺序流程、并行分支、条件边和循环。"
status: translated
---

> **文档索引**
> 完整文档索引：[llms.txt](https://docs.langchain.com/llms.txt)。
> 开始阅读前，可用该索引查找全部页面。

# 构建顺序、分支和循环

> 用 LangGraph 图 API 组合顺序流程、并行分支、条件边和循环。

用图 API 可以构建[顺序流程](#create-a-sequence-of-steps)、[并行分支](#create-branches)、[条件边](#conditional-branching)和[循环](#create-and-control-loops)。关于 MapReduce 扇出和从节点返回动态边，参阅[使用 Send 和 Command](https://docs.langchain.com/oss/python/langgraph/graph-api-send-command.md)。关于节点级重试、超时与缓存，参阅[配置节点](https://docs.langchain.com/oss/python/langgraph/graph-api-nodes.md)。

## 创建按顺序执行的步骤 {#create-a-sequence-of-steps}

> [!NOTE]
>
> **开始前的准备**
> 本指南假定你已了解[定义和更新状态](https://docs.langchain.com/oss/python/langgraph/graph-api-state.md)。

本节介绍如何构建顺序图。Python 还提供 `add_sequence` 简写，可以实现同样的模式。

```mermaid theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
%%{init:{'theme':'base','themeVariables':{'lineColor':'#40668D','primaryColor':'#E5F4FF','primaryTextColor':'#030710','primaryBorderColor':'#006DDD'}}}%%
flowchart LR
    startNode([START]) --> s1[step_1]
    s1 --> s2[step_2]
    s2 --> s3[step_3]

    classDef process fill:#E5F4FF,stroke:#006DDD,stroke-width:2px,color:#030710
    classDef terminal fill:#F2FAFF,stroke:#40668D,stroke-width:2px,color:#030710
    class s1,s2,s3 process
    class startNode terminal
```

在 [StateGraph](https://docs.langchain.com/oss/python/langgraph/graph-api.md#stategraph) 上通过 [`add_node`](https://reference.langchain.com/python/langgraph/graph/state/StateGraph/add_node) 和 [`add_edge`](https://reference.langchain.com/python/langgraph/pregel/_draw/add_edge) 依次添加节点：

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from langgraph.graph import START, StateGraph

builder = StateGraph(State)

# Add nodes
builder.add_node(step_1)
builder.add_node(step_2)
builder.add_node(step_3)

# Add edges
builder.add_edge(START, "step_1")
builder.add_edge("step_1", "step_2")
builder.add_edge("step_2", "step_3")
```

也可以使用内置的简写方法 `.add_sequence`：

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
builder = StateGraph(State).add_sequence([step_1, step_2, step_3])
builder.add_edge(START, "step_1")
```

> [accordion] 为什么用 LangGraph 把应用拆成一系列步骤？
>
> LangGraph 可以为图加上一层持久化机制。节点之间会保存状态检查点，因此节点的划分会决定：
>
> * 如何将状态更新[保存为检查点](https://docs.langchain.com/oss/python/langgraph/persistence.md)。
> * [人工介入](https://docs.langchain.com/oss/python/langgraph/interrupts.md)工作流如何从中断中恢复。
> * 如何通过[时间旅行](https://docs.langchain.com/oss/python/langgraph/use-time-travel.md)回到过去的执行位置并创建分支。
>
> 节点划分也会影响步骤如何[流式输出](https://docs.langchain.com/oss/python/langgraph/streaming.md)，以及如何在 [Studio](https://docs.langchain.com/langsmith/studio.md) 中查看和调试应用。

下面的端到端示例构建依次运行的三个步骤：

1. 给状态中的一个键写入值。
2. 更新同一个值。
3. 写入另一个值。

先定义[状态](https://docs.langchain.com/oss/python/langgraph/graph-api.md#state)。关于如何合并更新，参阅[用归约器处理状态更新](https://docs.langchain.com/oss/python/langgraph/graph-api-state.md#process-state-updates-with-reducers)。

本例记录两个值：

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from typing_extensions import TypedDict


class State(TypedDict):
    value_1: str
    value_2: int
```

[节点](https://docs.langchain.com/oss/python/langgraph/graph-api.md#nodes)是读取图状态并返回更新的 Python 函数。它的第一个参数始终是状态：

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
def step_1(state: State):
    return {"value_1": "a"}


def step_2(state: State):
    current_value_1 = state["value_1"]
    return {"value_1": f"{current_value_1} b"}


def step_3(state: State):
    return {"value_2": 10}
```

> [!NOTE]
>
> 每个节点的更新可以只返回被它修改的键。
>
> 默认情况下，更新会**覆盖**这些键的旧值。如果需要追加或合并，请用[归约器](https://docs.langchain.com/oss/python/langgraph/graph-api.md#reducers)。参阅[用归约器处理状态更新](https://docs.langchain.com/oss/python/langgraph/graph-api-state.md#process-state-updates-with-reducers)。

接下来，基于这个状态创建 [StateGraph](https://docs.langchain.com/oss/python/langgraph/graph-api.md#stategraph)，并把节点连起来。

通过 [`add_node`](https://docs.langchain.com/oss/python/langgraph/graph-api#nodes) 和 [`add_edge`](https://docs.langchain.com/oss/python/langgraph/graph-api#edges) 填充图并定义控制流。

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from langgraph.graph import START, StateGraph

builder = StateGraph(State)

# Add nodes
builder.add_node(step_1)
builder.add_node(step_2)
builder.add_node(step_3)

# Add edges
builder.add_edge(START, "step_1")
builder.add_edge("step_1", "step_2")
builder.add_edge("step_2", "step_3")
```

> [!TIP]
>
> **指定自定义名称**
> 将名称作为 [`add_node`](https://reference.langchain.com/python/langgraph/graph/state/StateGraph/add_node) 的第一个参数显式传入：
>
> ```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> builder.add_node("my_node", step_1)
> ```

请注意：

* [`add_edge`](https://reference.langchain.com/python/langgraph/pregel/_draw/add_edge) 接收节点名称。如果直接传函数来定义节点，默认名称是 `node.__name__`。
* 图需要一个入口点：从 [START 节点](https://docs.langchain.com/oss/python/langgraph/graph-api.md#start-node)添加一条边。
* 没有可执行的节点时，图停止运行。

然后[编译](https://docs.langchain.com/oss/python/langgraph/graph-api.md#compiling-your-graph)图。编译会执行基本的结构检查，例如查找孤立节点。如果应用需要持久化，可在此时传入[检查点保存器](https://docs.langchain.com/oss/python/langgraph/persistence.md)。

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
graph = builder.compile()
```

调用图：

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
graph.invoke({"value_1": "c"})
```

```
{'value_1': 'a b', 'value_2': 10}
```

请注意：

* 这次调用只为一个状态键传入了值。节点也能写入输入中不存在的键。
* 第一个节点覆盖传入的值。
* 第二个节点更新该值。
* 第三个节点给另一个键写入值。

> [!TIP]
>
> **内置简写**
> `langgraph>=0.2.46` 提供添加顺序节点的内置简写 `add_sequence`。可以如下编译同一张图：
>
> ```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> builder = StateGraph(State).add_sequence([step_1, step_2, step_3])  # [!code highlight]
> builder.add_edge(START, "step_1")
>
> graph = builder.compile()
>
> graph.invoke({"value_1": "c"})
> ```

## 创建分支 {#create-branches}

并行执行节点可以加快图的运行。LangGraph 使用普通边和[`conditional_edges`](https://reference.langchain.com/python/langgraph/graph/state/StateGraph/add_conditional_edges)进行扇出和扇入。下方示例构建带分支的数据流。要用 MapReduce 向动态目标扇出，参阅[使用 Send 和 Command](https://docs.langchain.com/oss/python/langgraph/graph-api-send-command.md)。

### 并行运行图节点 {#run-graph-nodes-in-parallel}

本例从 `Node A` 扇出到 `B` 和 `C`，再扇入到 `D`。状态通过[归约器](https://docs.langchain.com/oss/python/langgraph/graph-api.md#reducers)让该键的值累积，而不是互相覆盖。对于列表，这意味着把新列表接到已有列表后面。参阅[用归约器处理状态更新](https://docs.langchain.com/oss/python/langgraph/graph-api-state.md#process-state-updates-with-reducers)。

```mermaid theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
%%{init:{'theme':'base','themeVariables':{'lineColor':'#40668D','primaryColor':'#E5F4FF','primaryTextColor':'#030710','primaryBorderColor':'#006DDD'}}}%%
flowchart LR
    startNode([START]) --> a[a]
    a --> b[b]
    a --> c[c]
    b --> d[d]
    c --> d
    d --> endNode([END])

    classDef process fill:#E5F4FF,stroke:#006DDD,stroke-width:2px,color:#030710
    classDef terminal fill:#F2FAFF,stroke:#40668D,stroke-width:2px,color:#030710
    class a,b,c,d process
    class startNode,endNode terminal
```

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import operator
from typing import Annotated

from typing_extensions import TypedDict

from langgraph.graph import END, START, StateGraph


class State(TypedDict):
    # The operator.add reducer fn makes this append-only
    aggregate: Annotated[list, operator.add]


def a(state: State):
    print(f'Adding "A" to {state["aggregate"]}')
    return {"aggregate": ["A"]}


def b(state: State):
    print(f'Adding "B" to {state["aggregate"]}')
    return {"aggregate": ["B"]}


def c(state: State):
    print(f'Adding "C" to {state["aggregate"]}')
    return {"aggregate": ["C"]}


def d(state: State):
    print(f'Adding "D" to {state["aggregate"]}')
    return {"aggregate": ["D"]}


builder = StateGraph(State)
builder.add_node(a)
builder.add_node(b)
builder.add_node(c)
builder.add_node(d)
builder.add_edge(START, "a")
builder.add_edge("a", "b")
builder.add_edge("a", "c")
builder.add_edge("b", "d")
builder.add_edge("c", "d")
builder.add_edge("d", END)
graph = builder.compile()
```

有了归约器，可以看到每个节点添加的值都积累下来了。

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
graph.invoke({"aggregate": []}, {"configurable": {"thread_id": "foo"}})
```

```
Adding "A" to []
Adding "B" to ['A']
Adding "C" to ['A']
Adding "D" to ['A', 'B', 'C']
```

> [!NOTE]
>
> 在上例中，节点 `"b"` 和 `"c"` 在同一个[超级步](https://docs.langchain.com/oss/python/langgraph/graph-api.md#super-steps)并发执行。因为它们在同一步，节点 `"d"` 要等 `"b"` 和 `"c"` 都完成之后才会执行。
>
> 并行超级步中的各项更新可能不会按固定顺序排列。如果需要预先确定并保持一致的顺序，请将输出写到状态中的独立字段，并同时保存可用于排序的值。

> [accordion] 处理异常
>
> LangGraph 按[超级步](https://docs.langchain.com/oss/python/langgraph/graph-api.md#super-steps)运行节点。同一超级步中的并行分支会并发运行，但超级步具有**事务性**：只要任一分支抛出异常，该超级步的**所有**更新都不会应用到状态。
>
> 配置了[检查点保存器](https://docs.langchain.com/oss/python/langgraph/persistence.md)后，已经完成的超级步中成功节点的结果会被保存，运行恢复时无需重做。
>
> 对于不可靠的 API 调用等偶发失败的工作，可任选以下方法：
>
> 1. 在节点内部使用普通的 `try` / `except` 或等效结构。
> 2. 为节点设置 **[`RetryPolicy`](https://reference.langchain.com/python/langgraph/types/#langgraph.types.RetryPolicy)**，让 LangGraph 在遇到选定异常时重试。只有失败的分支会重试，其他成功的分支不会重跑。
>
> 这些做法可以保留并行执行，同时让你控制失败的处理方式。完整说明见[容错](https://docs.langchain.com/oss/python/langgraph/fault-tolerance.md)。

> [!TIP]
>
> **设置最大并发数**
> 调用图时，将 `max_concurrency` 作为顶层配置键传入，不要放在 `configurable` 下。参阅 [RunnableConfig](https://reference.langchain.com/python/langchain-core/runnables/config/RunnableConfig)。
>
> ```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> graph.invoke({"value_1": "c"}, {"max_concurrency": 10})
> ```

### 延后执行节点 {#defer-node-execution}

延后执行会让节点等到其他待处理任务全部完成后再运行。在不同分支的长度不同时，这个行为很重要。MapReduce 工作流经常遇到这种情况。

上面的并行示例在各路径都只有一步时完成扇出和扇入。给 `"b"` 分支添加节点 `"b_2"`，使路径长度不再相同。节点 `d` 使用 `defer` 等待较长的分支：

```mermaid theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
%%{init:{'theme':'base','themeVariables':{'lineColor':'#40668D','primaryColor':'#E5F4FF','primaryTextColor':'#030710','primaryBorderColor':'#006DDD'}}}%%
flowchart LR
    startNode([START]) --> a[a]
    a --> b[b]
    a --> c[c]
    b --> b2[b_2]
    b2 --> d[d]
    c --> d
    d --> endNode([END])

    classDef process fill:#E5F4FF,stroke:#006DDD,stroke-width:2px,color:#030710
    classDef terminal fill:#F2FAFF,stroke:#40668D,stroke-width:2px,color:#030710
    class a,b,b2,c,d process
    class startNode,endNode terminal
```

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import operator
from typing import Annotated

from typing_extensions import TypedDict

from langgraph.graph import END, START, StateGraph


class State(TypedDict):
    # The operator.add reducer fn makes this append-only
    aggregate: Annotated[list, operator.add]


def a(state: State):
    print(f'Adding "A" to {state["aggregate"]}')
    return {"aggregate": ["A"]}


def b(state: State):
    print(f'Adding "B" to {state["aggregate"]}')
    return {"aggregate": ["B"]}


def b_2(state: State):
    print(f'Adding "B_2" to {state["aggregate"]}')
    return {"aggregate": ["B_2"]}


def c(state: State):
    print(f'Adding "C" to {state["aggregate"]}')
    return {"aggregate": ["C"]}


def d(state: State):
    print(f'Adding "D" to {state["aggregate"]}')
    return {"aggregate": ["D"]}


builder = StateGraph(State)
builder.add_node(a)
builder.add_node(b)
builder.add_node(b_2)
builder.add_node(c)
builder.add_node(d, defer=True)  # [!code highlight]
builder.add_edge(START, "a")
builder.add_edge("a", "b")
builder.add_edge("a", "c")
builder.add_edge("b", "b_2")
builder.add_edge("b_2", "d")
builder.add_edge("c", "d")
builder.add_edge("d", END)
graph = builder.compile()
```

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
graph.invoke({"aggregate": []})
```

```
Adding "A" to []
Adding "B" to ['A']
Adding "C" to ['A']
Adding "B_2" to ['A', 'B', 'C']
Adding "D" to ['A', 'B', 'C', 'B_2']
```

节点 `"b"` 和 `"c"` 在同一个超级步并发运行。给节点 `d` 设置 `defer=True`，使它在所有待处理任务完成之前不运行，于是 `"d"` 会等待整个 `"b"` 分支。

如果所有分支每次都会执行，可以用起点为列表的边来等待，而不必设置 `defer=True`。`add_edge` 也接受起始节点列表。这不是多次调用 `add_edge` 的简写，两种写法的行为不同：

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
builder.add_edge(["b_2", "c"], "d")  # d runs once, after both b_2 and c complete
```

* **起始节点列表**：列表中的所有节点完成后，`d` 只运行一次。如果某个节点始终未执行，例如条件边没有选中它的分支，`d` 不会运行，也不会报错。已完成分支的更新仍留在图状态里，但 `d` 不会处理它们。
* **分别添加边**：只要某个入边分支在一个超级步完成，`d` 就在该超级步对应的后续执行中运行一次。分支长度相等时只运行一次；分支长短不一时，`d` 会运行多次。
* **分别添加边并设置 `defer=True`**：如上例所示，所有被选中的分支完成后，`d` 只运行一次，无论扇出选择的是全部分支还是其中一部分。

`defer=True` 会将节点推迟到整张图中没有任何待处理任务时，而不只等待汇入它的分支。指向该节点的 [`Send`](https://docs.langchain.com/oss/python/langgraph/graph-api-send-command) 仍会单独调用它。

### 条件分支 {#conditional-branching}

在运行时根据状态路由到不同节点。节点 `a` 更新状态，随后条件边选择 `b` 或 `c`：

```mermaid theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
%%{init:{'theme':'base','themeVariables':{'lineColor':'#40668D','primaryColor':'#E5F4FF','primaryTextColor':'#030710','primaryBorderColor':'#006DDD'}}}%%
flowchart LR
    startNode([START]) --> a[a]
    a -.-> b[b]
    a -.-> c[c]
    b --> endNode([END])
    c --> endNode

    classDef process fill:#E5F4FF,stroke:#006DDD,stroke-width:2px,color:#030710
    classDef terminal fill:#F2FAFF,stroke:#40668D,stroke-width:2px,color:#030710
    class a,b,c process
    class startNode,endNode terminal
```

虚线边表示条件路由。

如果扇出要在运行时根据状态而变化，可以用 [`add_conditional_edges`](https://reference.langchain.com/python/langgraph/graph/state/StateGraph/add_conditional_edges) 依据图状态选择一条或多条路径。下例中，节点 `a` 生成的状态更新决定下一节点。

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import operator
from typing import Annotated, Literal, Sequence

from typing_extensions import TypedDict

from langgraph.graph import END, START, StateGraph


class State(TypedDict):
    aggregate: Annotated[list, operator.add]
    # Branching key set by node a
    which: str


def a(state: State):
    print(f'Adding "A" to {state["aggregate"]}')
    return {"aggregate": ["A"], "which": "c"}  # [!code highlight]


def b(state: State):
    print(f'Adding "B" to {state["aggregate"]}')
    return {"aggregate": ["B"]}


def c(state: State):
    print(f'Adding "C" to {state["aggregate"]}')
    return {"aggregate": ["C"]}


builder = StateGraph(State)
builder.add_node(a)
builder.add_node(b)
builder.add_node(c)
builder.add_edge(START, "a")
builder.add_edge("b", END)
builder.add_edge("c", END)


def conditional_edge(state: State) -> Literal["b", "c"]:
    # Fill in arbitrary logic here that uses the state
    # to determine the next node
    return state["which"]


builder.add_conditional_edges("a", conditional_edge)  # [!code highlight]

graph = builder.compile()
```

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
result = graph.invoke({"aggregate": []})
print(result)
```

```
Adding "A" to []
Adding "C" to ['A']
{'aggregate': ['A', 'C'], 'which': 'c'}
```

> [!TIP]
>
> 条件边可以路由到多个目标节点。例如：
>
> ```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> def route_bc_or_cd(state: State) -> Sequence[str]:
>     if state["which"] == "cd":
>         return ["c", "d"]
>     return ["b", "c"]
> ```

## 创建并控制循环 {#create-and-control-loops}

循环必须有结束方式。常见做法是设置[条件边](https://docs.langchain.com/oss/python/langgraph/graph-api.md#conditional-edges)，在满足终止条件时路由到 [END](https://docs.langchain.com/oss/python/langgraph/graph-api.md#end-node)。

也可以在调用或流式运行图时设置递归次数上限。这是 LangGraph 抛出错误前允许执行的[超级步](https://docs.langchain.com/oss/python/langgraph/graph-api.md#super-steps)数量。参阅[递归次数上限概念](https://docs.langchain.com/oss/python/langgraph/graph-api.md#recursion-limit)。

下方示例使用一个简单循环图。节点 `a` 可以继续到 `b`（再返回 `a`），也可以直接退出：

```mermaid theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
%%{init:{'theme':'base','themeVariables':{'lineColor':'#40668D','primaryColor':'#E5F4FF','primaryTextColor':'#030710','primaryBorderColor':'#006DDD'}}}%%
flowchart LR
    startNode([START]) --> a[a]
    a -.-> b[b]
    a -.-> endNode([END])
    b --> a

    classDef process fill:#E5F4FF,stroke:#006DDD,stroke-width:2px,color:#030710
    classDef terminal fill:#F2FAFF,stroke:#40668D,stroke-width:2px,color:#030710
    class a,b process
    class startNode,endNode terminal
```

虚线边表示条件路由。

> [!TIP]
>
> 若要在达到上限后捕获 `GraphRecursionError`，参阅[设置递归次数上限](#impose-a-recursion-limit)。若要提前路由到结束路径，参阅[用 RemainingSteps 处理递归](#handle-recursion-with-remainingsteps)。

添加体现终止条件的条件边：

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
builder = StateGraph(State)
builder.add_node(a)
builder.add_node(b)


def route(state: State) -> Literal["b", END]:
    if termination_condition(state):
        return END
    else:
        return "b"


builder.add_edge(START, "a")
builder.add_conditional_edges("a", route)
builder.add_edge("b", "a")
graph = builder.compile()
```

要控制递归次数上限，可在配置中设置 `"recursion_limit"`。达到上限会抛出 `GraphRecursionError`，可捕获并处理：

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from langgraph.errors import GraphRecursionError

try:
    graph.invoke(inputs, {"recursion_limit": 3})
except GraphRecursionError:
    print("Recursion Error")
```

定义带简单循环的图，用条件边实现终止条件。

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import operator
from typing import Annotated, Literal

from typing_extensions import TypedDict

from langgraph.graph import END, START, StateGraph


class State(TypedDict):
    # The operator.add reducer fn makes this append-only
    aggregate: Annotated[list, operator.add]


def a(state: State):
    print(f'Node A sees {state["aggregate"]}')
    return {"aggregate": ["A"]}


def b(state: State):
    print(f'Node B sees {state["aggregate"]}')
    return {"aggregate": ["B"]}


# Define nodes
builder = StateGraph(State)
builder.add_node(a)
builder.add_node(b)


# Define edges
def route(state: State) -> Literal["b", END]:
    if len(state["aggregate"]) < 7:
        return "b"
    else:
        return END


builder.add_edge(START, "a")
builder.add_conditional_edges("a", route)
builder.add_edge("b", "a")
graph = builder.compile()
```

这个结构类似于 [ReAct 智能体](https://docs.langchain.com/oss/python/langgraph/workflows-agents.md)：节点 `"a"` 是会调用工具的模型，节点 `"b"` 代表工具。

当 `"aggregate"` 列表的长度超过设定阈值，条件边 `route` 就会结束运行。

调用图后，它会在节点 `"a"` 和 `"b"` 之间交替运行，直到满足该条件。

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
graph.invoke({"aggregate": []})
```

```
Node A sees []
Node B sees ['A']
Node A sees ['A', 'B']
Node B sees ['A', 'B', 'A']
Node A sees ['A', 'B', 'A', 'B']
Node B sees ['A', 'B', 'A', 'B', 'A']
Node A sees ['A', 'B', 'A', 'B', 'A', 'B']
```

### 设置递归次数上限 {#impose-a-recursion-limit}

如果无法保证终止条件一定满足，请设置图的[递归次数上限](https://docs.langchain.com/oss/python/langgraph/graph-api.md#recursion-limit)。LangGraph 执行指定数量的[超级步](https://docs.langchain.com/oss/python/langgraph/graph-api.md#super-steps)后会抛出 `GraphRecursionError`。捕获该异常并处理：

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from langgraph.errors import GraphRecursionError

try:
    graph.invoke({"aggregate": []}, {"recursion_limit": 4})
except GraphRecursionError:
    print("Recursion Error")
```

```
Node A sees []
Node B sees ['A']
Node A sees ['A', 'B']
Node B sees ['A', 'B', 'A']
Node A sees ['A', 'B', 'A', 'B']
Recursion Error
```

> [accordion] 扩展示例：带分支的循环
>
> 在更复杂的循环中，可以从一个步骤扇出到两个节点：
>
> ```mermaid theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> %%{init:{'theme':'base','themeVariables':{'lineColor':'#40668D','primaryColor':'#E5F4FF','primaryTextColor':'#030710','primaryBorderColor':'#006DDD'}}}%%
> flowchart LR
>     startNode([START]) --> a[a]
>     a -.-> b[b]
>     a -.-> endNode([END])
>     b --> c[c]
>     b --> d[d]
>     c --> a
>     d --> a
>
>     classDef process fill:#E5F4FF,stroke:#006DDD,stroke-width:2px,color:#030710
>     classDef terminal fill:#F2FAFF,stroke:#40668D,stroke-width:2px,color:#030710
>     class a,b,c,d process
>     class startNode,endNode terminal
> ```
>
> 从 `a` 出发的虚线边表示条件路由。
>
> ```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> import operator
> from typing import Annotated, Literal
>
> from typing_extensions import TypedDict
>
> from langgraph.graph import END, START, StateGraph
>
>
> class State(TypedDict):
>     aggregate: Annotated[list, operator.add]
>
>
> def a(state: State):
>     print(f'Node A sees {state["aggregate"]}')
>     return {"aggregate": ["A"]}
>
>
> def b(state: State):
>     print(f'Node B sees {state["aggregate"]}')
>     return {"aggregate": ["B"]}
>
>
> def c(state: State):
>     print(f'Node C sees {state["aggregate"]}')
>     return {"aggregate": ["C"]}
>
>
> def d(state: State):
>     print(f'Node D sees {state["aggregate"]}')
>     return {"aggregate": ["D"]}
>
>
> builder = StateGraph(State)
> builder.add_node(a)
> builder.add_node(b)
> builder.add_node(c)
> builder.add_node(d)
>
>
> def route(state: State) -> Literal["b", END]:
>     if len(state["aggregate"]) < 7:
>         return "b"
>     else:
>         return END
>
>
> builder.add_edge(START, "a")
> builder.add_conditional_edges("a", route)
> builder.add_edge("b", "c")
> builder.add_edge("b", "d")
> builder.add_edge(["c", "d"], "a")
> graph = builder.compile()
> ```
>
> 该图按一组[超级步](https://docs.langchain.com/oss/python/langgraph/graph-api.md#super-steps)循环：先运行 A，再运行 B，再并发运行 C 和 D，随后回到 A。列表形式的边会等 `"c"` 和 `"d"` 都完成后再回到 `"a"`。关于这种边与分别连接到同一个节点的边有何不同，参阅[延后执行节点](#defer-node-execution)。
>
> 不设置递归次数上限时，运行会完成整整两圈，然后满足终止条件：
>
> ```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> result = graph.invoke({"aggregate": []})
> ```
>
> ```
> Node A sees []
> Node B sees ['A']
> Node D sees ['A', 'B']
> Node C sees ['A', 'B']
> Node A sees ['A', 'B', 'C', 'D']
> Node B sees ['A', 'B', 'C', 'D', 'A']
> Node D sees ['A', 'B', 'C', 'D', 'A', 'B']
> Node C sees ['A', 'B', 'C', 'D', 'A', 'B']
> Node A sees ['A', 'B', 'C', 'D', 'A', 'B', 'C', 'D']
> ```
>
> 将递归次数上限设为 4 时，只会完成一圈，因为每圈需要 4 个超级步：
>
> ```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from langgraph.errors import GraphRecursionError
>
> try:
>     result = graph.invoke({"aggregate": []}, {"recursion_limit": 4})
> except GraphRecursionError:
>     print("Recursion Error")
> ```
>
> ```
> Node A sees []
> Node B sees ['A']
> Node C sees ['A', 'B']
> Node D sees ['A', 'B']
> Node A sees ['A', 'B', 'C', 'D']
> Recursion Error
> ```

### 访问并处理递归计数器 {#access-and-handle-the-recursion-counter}

节点可以从运行元数据读取当前步数，在达到上限前作出响应。

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from langchain_core.runnables import RunnableConfig


def my_node(state: dict, config: RunnableConfig) -> dict:
    current_step = config["metadata"]["langgraph_step"]
    print(f"Currently on step: {current_step}")
    return state
```

#### 用 RemainingSteps 处理递归 {#handle-recursion-with-remainingsteps}

`RemainingSteps` 是仅在 Python 中可用的托管值，表示离递归次数上限还剩多少步。用它可以在 LangGraph 抛出 `GraphRecursionError` 前路由到结束路径：

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import operator
from typing import Annotated, Literal

from typing_extensions import TypedDict

from langgraph.graph import END, START, StateGraph
from langgraph.managed.is_last_step import RemainingSteps


class State(TypedDict):
    messages: Annotated[list, operator.add]
    remaining_steps: RemainingSteps


def reasoning_node(state: State) -> dict:
    remaining = state["remaining_steps"]
    if remaining <= 2:
        return {"messages": ["Approaching limit, wrapping up..."]}
    return {"messages": ["thinking..."]}


def route_decision(state: State) -> Literal["reasoning_node", "fallback_node"]:
    if state["remaining_steps"] <= 2:
        return "fallback_node"
    return "reasoning_node"


def fallback_node(state: State) -> dict:
    return {"messages": ["Reached complexity limit, providing best effort answer"]}


builder = StateGraph(State)
builder.add_node("reasoning_node", reasoning_node)
builder.add_node("fallback_node", fallback_node)
builder.add_edge(START, "reasoning_node")
builder.add_conditional_edges("reasoning_node", route_decision)
builder.add_edge("fallback_node", END)
graph = builder.compile()

result = graph.invoke({"messages": []}, {"recursion_limit": 10})
```

可以在图内用 `RemainingSteps` 应对上限，也可以在图外捕获 `GraphRecursionError`：

| 做法 | 何时检测 | 处理方式 | 控制流 |
| - | - | - | - |
| 主动处理（`RemainingSteps`） | 达到上限前 | 通过图内的条件路由处理 | 图继续走到结束路径 |
| 被动处理（`GraphRecursionError`） | 达到上限后 | 在图外通过 `try` / `except` 处理 | 图停止执行 |

相关的元数据键还有 `langgraph_node`、`langgraph_triggers`、`langgraph_path` 和 `langgraph_checkpoint_ns`。

## 异步 {#async}

如果 [I/O 密集型工作](https://en.wikipedia.org/wiki/I/O_bound)可以并发执行，使用异步会有帮助。要将同步图改为异步图：

1. 用 `async def` 而不是 `def` 定义节点。
2. 在这些节点中用 `await` 等待异步调用。
3. 使用 `.ainvoke` 或 `.astream` 调用图。

许多 LangChain 对象实现 [Runnable](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable) 协议，为同步方法提供相应的异步版本。异步流式输出的示例见[流式输出指南](https://docs.langchain.com/oss/python/langgraph/streaming.md)。

## 另请参阅 {#see-also}

* [图 API 概览](https://docs.langchain.com/oss/python/langgraph/graph-api.md)
* [使用 Send 和 Command](https://docs.langchain.com/oss/python/langgraph/graph-api-send-command.md)
* [配置节点](https://docs.langchain.com/oss/python/langgraph/graph-api-nodes.md)
* [将图可视化](https://docs.langchain.com/oss/python/langgraph/graph-api-visualize.md)
* [流式输出](https://docs.langchain.com/oss/python/langgraph/streaming.md)

***

[通过 MCP 接入本文档](https://docs.langchain.com/use-these-docs.md)，让你选用的智能体实时查找答案。

[在 GitHub 上编辑此页](https://github.com/langchain-ai/docs/edit/main/src/oss/langgraph/graph-api-control-flow.mdx)，或[提交问题](https://github.com/langchain-ai/docs/issues/new/choose).
