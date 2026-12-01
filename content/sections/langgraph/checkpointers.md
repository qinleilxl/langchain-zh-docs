---
title: "Checkpointers"
titleZh: "检查点保存器"
source: "https://docs.langchain.com/oss/python/langgraph/checkpointers"
descriptionZh: "LangGraph 的检查点保存器在每一步将图状态保存为检查点，支持持久化、人工介入和容错执行。"
status: translated
---

> **文档索引**
> 完整文档索引：[llms.txt](https://docs.langchain.com/llms.txt)。
> 开始阅读前，可用该索引查找全部页面。

# 检查点保存器

> LangGraph 的检查点保存器在每一步将图状态保存为检查点，支持持久化、人工介入和容错执行。

检查点保存器在每个超级步保存一份图状态快照，并按**线程**组织这些快照。为图配置检查点保存器并编译后，就能支持人工介入工作流、时间旅行调试、容错执行和对话记忆。

![检查点示意图](https://mintcdn.com/langchain-5e9cc07a/-_xGPoyjhyiDWTPJ/oss/images/checkpoints.jpg?fit=max\&auto=format\&n=-_xGPoyjhyiDWTPJ\&q=85\&s=966566aaae853ed4d240c2d0d067467c)

> [!NOTE]
>
> **Agent Server 自动保存检查点**
> 使用 [Agent Server](https://docs.langchain.com/langsmith/agent-server.md) 时，无需手动实现或配置检查点保存器。服务器会在后台管理全部持久化基础设施。

> [!TIP]
>
> 使用 [LangSmith](https://smith.langchain.com?utm_source=docs\&utm_medium=cta\&utm_campaign=langsmith-signup\&utm_content=oss-langgraph-checkpointers) 追踪保存在检查点里的状态，调试智能体如何跨会话恢复。配置方式见[追踪快速入门](https://docs.langchain.com/langsmith/trace-with-langgraph.md)。

## 为什么使用检查点保存器 {#why-use-checkpointers}

以下功能需要检查点保存器：

* **人工介入**：检查点保存器让人可以查看、暂停并批准图的各个步骤，从而支持[人工介入工作流](https://docs.langchain.com/oss/python/langgraph/interrupts.md)。这类工作流要求操作人员可以查看某个时间点的图状态，图也要能在状态修改后恢复执行。示例见[中断](https://docs.langchain.com/oss/python/langgraph/interrupts.md)。
* **记忆**：检查点保存器为多次交互提供[记忆](https://docs.langchain.com/oss/python/concepts/memory.md)。对于对话等重复交互，后续消息可以发送到同一线程，该线程会保留先前消息的记忆。关于如何使用检查点保存器添加和管理对话记忆，参阅[添加记忆](https://docs.langchain.com/oss/python/langgraph/add-memory.md)。
* **时间旅行**：检查点保存器实现[时间旅行](https://docs.langchain.com/oss/python/langgraph/use-time-travel.md)，让你重放以往的图执行，审阅或调试特定步骤。它也能在任意检查点处分叉图状态，以探索其他执行路径。
* **容错**：保存检查点可提供容错与故障恢复。如果某个超级步中的一个或多个节点失败，就可以从最后一个成功步骤恢复图。

<a id="pending-writes"></a>

- **待提交的写入**：某个节点在[超级步](#super-steps)中途失败时，LangGraph 会保存同一超级步中其他成功节点尚待提交的检查点写入。从该超级步恢复图时，无需重新运行那些已经成功的节点。

## 核心概念 {#core-concepts}

### 线程 {#threads}

线程由唯一的线程 ID 标识。检查点保存器为每个检查点关联线程 ID。线程包含一系列[运行](https://docs.langchain.com/langsmith/runs.md)累积的状态。执行一次运行时，助手底层图的[状态](https://docs.langchain.com/oss/python/langgraph/graph-api.md#state)会保存到线程中。

调用配置了检查点保存器的图时，**必须**在配置的 `configurable` 部分指定 `thread_id`：

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
{"configurable": {"thread_id": "1"}}
```

可以获取线程的当前状态和历史状态。要持久化状态，必须在线程中执行运行之前先创建线程。LangSmith API 提供创建和管理线程及线程状态的多个端点。详情见 [API 参考](https://reference.langchain.com/python/langsmith/)。

检查点保存器用 `thread_id` 作为存取检查点的主键。缺少它，就无法保存状态，也无法在[中断](https://docs.langchain.com/oss/python/langgraph/interrupts.md)后加载保存的状态以恢复执行。

#### 选择如何继续线程 {#choose-how-to-continue-a-thread}

`thread_id` 标识已保存的状态。输入与 `checkpoint_id` 决定一次调用是开始新工作、恢复尚未完成的工作，还是重放历史。仅仅复用线程 ID，并不意味着会恢复执行。

已经配置检查点保存器并有现成线程时，请按目标选择调用方式：

| 目标 | 调用方式 | 执行过程 |
| - | - | - |
| 提交新输入 | `graph.invoke(input, config)` | 将输入应用到保存的状态，然后从入口点开始。 |
| 出错后继续 | `graph.invoke(None, config)` | 加载最新检查点，重试尚未完成的工作。不要指定 `checkpoint_id`。 |
| 回应 `interrupt()` | `graph.invoke(Command(resume=answer), config)` | 提供中断调用的返回值。被中断的节点从开头重新执行。 |
| 重放历史 | `graph.invoke(None, snapshot.config)` | 使用来自 `get_state_history()` 的快照，重新运行检查点之后的节点。 |

新输入不会清空线程。LangGraph 会用状态的[归约器](https://docs.langchain.com/oss/python/langgraph/graph-api.md#reducers)应用输入。要从空状态开始，请使用新的 `thread_id`。

最新检查点没有未完成的工作时，恢复会直接返回保存的结果，不再执行节点。可运行示例见[从中断中恢复](https://docs.langchain.com/oss/python/langgraph/interrupts.md#resuming-interrupts)和[重放历史](https://docs.langchain.com/oss/python/langgraph/use-time-travel.md#replay)。封装其他框架时，入口点的恢复规则见[函数式 API 概览](https://docs.langchain.com/oss/python/langgraph/functional-api.md#run-and-resume)。

### 检查点 {#checkpoints}

线程在某一时刻的状态称为检查点。每个[超级步](#super-steps)都会保存一份图状态快照，使用 `StateSnapshot` 对象表示。完整字段参考见 [StateSnapshot 字段](#statesnapshot-fields)。

#### 超级步 {#super-steps}

LangGraph 在每个**超级步**的边界创建检查点。一个超级步相当于图运行的一拍，计划在这一步运行的所有节点都会执行，也可能并行运行。在 `START -> A -> B -> END` 这样的顺序图中，输入、节点 A 和节点 B 分别占用一个超级步，每一步之后都会有检查点。理解超级步的边界有助于使用[时间旅行](https://docs.langchain.com/oss/python/langgraph/use-time-travel.md)，因为只能从检查点，也就是超级步边界，恢复执行。

除每个超级步的检查点外，LangGraph 也会在**节点（任务）级别**持久化写入。超级步内的节点每完成一个，其输出就写入检查点保存器的 `checkpoint_writes` 表，成为与正在生成的检查点关联的任务记录。按任务保存这些写入，使[待提交写入恢复](#pending-writes)成为可能：同一超级步的另一个节点失败时，已经成功的节点的写入仍持久存在，恢复时无需重跑成功节点。超级步完成后，再提交完整的状态快照。

LangGraph 还会持久化超级步内各节点执行的写入。这些写入以任务记录的形式保存，用于容错。同一超级步的其他节点失败后，恢复时不必重新计算已成功的节点写入。这些任务写入并非完整的 `StateSnapshot` 检查点，因此时间旅行仍从超级步边界的完整检查点恢复。

检查点会持久化，之后可用于恢复线程状态。

以下面这种方式调用一个简单的图，看看有哪些检查点被保存：

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from langgraph.graph import StateGraph, START, END
from langgraph.checkpoint.memory import InMemorySaver
from langchain_core.runnables import RunnableConfig
from typing import Annotated
from typing_extensions import TypedDict
from operator import add

class State(TypedDict):
    foo: str
    bar: Annotated[list[str], add]

def node_a(state: State):
    return {"foo": "a", "bar": ["a"]}

def node_b(state: State):
    return {"foo": "b", "bar": ["b"]}


workflow = StateGraph(State)
workflow.add_node(node_a)
workflow.add_node(node_b)
workflow.add_edge(START, "node_a")
workflow.add_edge("node_a", "node_b")
workflow.add_edge("node_b", END)

checkpointer = InMemorySaver()
graph = workflow.compile(checkpointer=checkpointer)

config: RunnableConfig = {"configurable": {"thread_id": "1"}}
graph.invoke({"foo": "", "bar":[]}, config)
```

运行图后，正好会有 4 个检查点：

* 空检查点，下一步执行 [`START`](https://reference.langchain.com/python/langgraph/constants/START)。
* 带用户输入 `{'foo': '', 'bar': []}` 的检查点，下一步执行 `node_a`。
* 带 `node_a` 输出 `{'foo': 'a', 'bar': ['a']}` 的检查点，下一步执行 `node_b`。
* 带 `node_b` 输出 `{'foo': 'b', 'bar': ['a', 'b']}` 的检查点，没有后续节点。

注意，`bar` 通道的值包含两个节点的输出，因为示例给 `bar` 通道配置了归约器。

#### 检查点命名空间 {#checkpoint-namespace}

每个检查点都有 `checkpoint_ns`（检查点命名空间）字段，标识它归属于哪张图或子图：

* **`""`**（空字符串）：检查点属于父图，也就是根图。
* **`"node_name:uuid"`**：检查点属于作为该节点调用的子图。嵌套子图的命名空间用 `|` 分隔符连接，例如 `"outer_node:uuid|inner_node:uuid"`。

在节点内可以通过配置访问检查点命名空间：

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from langchain_core.runnables import RunnableConfig

def my_node(state: State, config: RunnableConfig):
    checkpoint_ns = config["configurable"]["checkpoint_ns"]
    # "" for the parent graph, "node_name:uuid" for a subgraph
```

关于子图状态和检查点的用法，参阅[子图](https://docs.langchain.com/oss/python/langgraph/use-subgraphs.md)。

## 获取和更新状态 {#get-and-update-state}

### 获取状态 {#get-state}

访问已保存的图状态时，**必须**传入[线程标识符](#threads)。调用 `graph.get_state(config)` 可查看图的*最新*状态。它返回一个 `StateSnapshot` 对象，对应配置中所指定线程 ID 的最新检查点；如果还指定了该线程的检查点 ID，则返回对应检查点的快照。

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
# get the latest state snapshot
config = {"configurable": {"thread_id": "1"}}
graph.get_state(config)

# get a state snapshot for a specific checkpoint_id
config = {"configurable": {"thread_id": "1", "checkpoint_id": "1ef663ba-28fe-6528-8002-5a559208592c"}}
graph.get_state(config)
```

在本例中，`get_state` 的输出如下：

```
StateSnapshot(
    values={'foo': 'b', 'bar': ['a', 'b']},
    next=(),
    config={'configurable': {'thread_id': '1', 'checkpoint_ns': '', 'checkpoint_id': '1ef663ba-28fe-6528-8002-5a559208592c'}},
    metadata={'source': 'loop', 'writes': {'node_b': {'foo': 'b', 'bar': ['b']}}, 'step': 2},
    created_at='2024-08-29T19:19:38.821749+00:00',
    parent_config={'configurable': {'thread_id': '1', 'checkpoint_ns': '', 'checkpoint_id': '1ef663ba-28f9-6ec4-8001-31981c2c39f8'}},
    tasks=()
)
```

#### StateSnapshot 字段 {#statesnapshot-fields}

| 字段 | 类型 | 说明 |
| - | - | - |
| `values` | `dict` | 此检查点时各状态通道的值。 |
| `next` | `tuple[str, ...]` | 下一步要执行的节点名称。空元组 `()` 表示图已完成。 |
| `config` | `dict` | 包含 `thread_id`、`checkpoint_ns` 和 `checkpoint_id`。 |
| `metadata` | `dict` | 执行元数据，包含 `source`（`"input"`、`"loop"` 或 `"update"`）、`writes`（节点输出）和 `step`（超级步计数器）。 |
| `created_at` | `str` | 检查点创建时的 ISO 8601 时间戳。 |
| `parent_config` | `dict \| None` | 上一个检查点的配置。首个检查点为 `None`。 |
| `tasks` | `tuple[PregelTask, ...]` | 此步骤要执行的任务。每个任务有 `id`、`name`、`error`、`interrupts`，还可有 `state`（使用 `subgraphs=True` 时的子图快照）。 |

### 获取状态历史 {#get-state-history}

调用 [`graph.get_state_history(config)`](https://reference.langchain.com/python/langgraph/graphs/#langgraph.graph.state.CompiledStateGraph.get_state_history) 可获取指定线程的完整图执行历史。它会返回一组与配置中线程 ID 对应的 `StateSnapshot` 对象。列表按时间倒序排列，最新的检查点或 `StateSnapshot` 在第一位。

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
config = {"configurable": {"thread_id": "1"}}
list(graph.get_state_history(config))
```

本例中，[`get_state_history`](https://reference.langchain.com/python/langgraph/graphs/#langgraph.graph.state.CompiledStateGraph.get_state_history) 的输出如下：

```
[
    StateSnapshot(
        values={'foo': 'b', 'bar': ['a', 'b']},
        next=(),
        config={'configurable': {'thread_id': '1', 'checkpoint_ns': '', 'checkpoint_id': '1ef663ba-28fe-6528-8002-5a559208592c'}},
        metadata={'source': 'loop', 'writes': {'node_b': {'foo': 'b', 'bar': ['b']}}, 'step': 2},
        created_at='2024-08-29T19:19:38.821749+00:00',
        parent_config={'configurable': {'thread_id': '1', 'checkpoint_ns': '', 'checkpoint_id': '1ef663ba-28f9-6ec4-8001-31981c2c39f8'}},
        tasks=(),
    ),
    StateSnapshot(
        values={'foo': 'a', 'bar': ['a']},
        next=('node_b',),
        config={'configurable': {'thread_id': '1', 'checkpoint_ns': '', 'checkpoint_id': '1ef663ba-28f9-6ec4-8001-31981c2c39f8'}},
        metadata={'source': 'loop', 'writes': {'node_a': {'foo': 'a', 'bar': ['a']}}, 'step': 1},
        created_at='2024-08-29T19:19:38.819946+00:00',
        parent_config={'configurable': {'thread_id': '1', 'checkpoint_ns': '', 'checkpoint_id': '1ef663ba-28f4-6b4a-8000-ca575a13d36a'}},
        tasks=(PregelTask(id='6fb7314f-f114-5413-a1f3-d37dfe98ff44', name='node_b', error=None, interrupts=()),),
    ),
    StateSnapshot(
        values={'foo': '', 'bar': []},
        next=('node_a',),
        config={'configurable': {'thread_id': '1', 'checkpoint_ns': '', 'checkpoint_id': '1ef663ba-28f4-6b4a-8000-ca575a13d36a'}},
        metadata={'source': 'loop', 'writes': None, 'step': 0},
        created_at='2024-08-29T19:19:38.817813+00:00',
        parent_config={'configurable': {'thread_id': '1', 'checkpoint_ns': '', 'checkpoint_id': '1ef663ba-28f0-6c66-bfff-6723431e8481'}},
        tasks=(PregelTask(id='f1b14528-5ee5-579c-949b-23ef9bfbed58', name='node_a', error=None, interrupts=()),),
    ),
    StateSnapshot(
        values={'bar': []},
        next=('__start__',),
        config={'configurable': {'thread_id': '1', 'checkpoint_ns': '', 'checkpoint_id': '1ef663ba-28f0-6c66-bfff-6723431e8481'}},
        metadata={'source': 'input', 'writes': {'foo': ''}, 'step': -1},
        created_at='2024-08-29T19:19:38.816205+00:00',
        parent_config=None,
        tasks=(PregelTask(id='6d27aa2e-d72b-5504-a36f-8620e54a76dd', name='__start__', error=None, interrupts=()),),
    )
]
```

![获取状态](https://mintcdn.com/langchain-5e9cc07a/-_xGPoyjhyiDWTPJ/oss/images/get_state.jpg?fit=max\&auto=format\&n=-_xGPoyjhyiDWTPJ\&q=85\&s=38ffff52be4d8806b287836295a3c058)

#### 查找指定检查点 {#find-a-specific-checkpoint}

可以筛选状态历史，查找符合条件的检查点：

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
history = list(graph.get_state_history(config))

# Find the checkpoint before a specific node executed
before_node_b = next(s for s in history if s.next == ("node_b",))

# Find a checkpoint by step number
step_2 = next(s for s in history if s.metadata["step"] == 2)

# Find checkpoints created by update_state
forks = [s for s in history if s.metadata["source"] == "update"]

# Find the checkpoint where an interrupt occurred
interrupted = next(
    s for s in history
    if s.tasks and any(t.interrupts for t in s.tasks)
)
```

#### 列出所有线程 {#list-every-thread}

要查看检查点保存器保存了哪些线程的状态，例如构建管理界面或调试界面时，可以在列出检查点时省略 `thread_id`：

`graph.get_state_history(config)` 要求 `config` 内有 `thread_id`，因此只能返回单个线程的历史。改为在传给 `compile` 的同一个检查点保存器上调用 `.list`，并设置 `config=None`：

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
# config=None returns checkpoints across every thread
for checkpoint_tuple in checkpointer.list(None):
    print(checkpoint_tuple.config["configurable"]["thread_id"])
```

传入 `None`，不要传 `{}`。[`SqliteSaver`](https://reference.langchain.com/python/langgraph/checkpoints/#langgraph.checkpoint.sqlite.SqliteSaver) 会把任何不是 `None` 的配置当作线程筛选条件，缺少 `thread_id` 时会抛出错误。异步图请改用 `.alist(None)`。该方式适用于 [`InMemorySaver`](https://reference.langchain.com/python/langgraph/checkpoints/#langgraph.checkpoint.memory.InMemorySaver)、[`SqliteSaver`](https://reference.langchain.com/python/langgraph/checkpoints/#langgraph.checkpoint.sqlite.SqliteSaver) 和 [`PostgresSaver`](https://reference.langchain.com/python/langgraph/checkpoints/#langgraph.checkpoint.postgres.PostgresSaver)。`.list` 仍按检查点逐条返回，而不是按线程返回，因此要构建线程列表，请自行按 `thread_id` 分组。

### 重放 {#replay}

重放会从以前的检查点重新执行后续步骤。用较早的 `checkpoint_id` 调用图，就可以重新运行该检查点之后的节点。检查点之前的节点会跳过，因为它们的结果已经保存。之后的节点会重新执行，包括大语言模型调用、API 请求或[中断](https://docs.langchain.com/oss/python/langgraph/interrupts.md)，中断在重放时一定会再次触发。

关于重放先前执行的完整说明与代码示例，见[时间旅行](https://docs.langchain.com/oss/python/langgraph/use-time-travel.md)。

![重放](https://mintcdn.com/langchain-5e9cc07a/dL5Sn6Cmy9pwtY0V/oss/images/re_play.png?fit=max\&auto=format\&n=dL5Sn6Cmy9pwtY0V\&q=85\&s=d7b34b85c106e55d181ae1f4afb50251)

### 更新状态 {#update-state}

可以用 [`update_state`](https://reference.langchain.com/python/langgraph/graphs/#langgraph.graph.state.CompiledStateGraph.update_state) 编辑图状态。它会用更新后的值创建新检查点，原检查点不会变动。此次更新与节点更新的处理方式相同：若定义了[归约器](https://docs.langchain.com/oss/python/langgraph/graph-api.md#reducers)，就先由归约器处理，因此有归约器的通道可以*累积*新值，而不是覆盖旧值。

也可以选择指定 `as_node`，控制将更新视为由哪个节点产生，这会影响接下来执行的节点。详情见[时间旅行：`as_node`](https://docs.langchain.com/oss/python/langgraph/use-time-travel#from-a-specific-node)。

![更新状态并分叉](https://mintcdn.com/langchain-5e9cc07a/-_xGPoyjhyiDWTPJ/oss/images/checkpoints_full_story.jpg?fit=max\&auto=format\&n=-_xGPoyjhyiDWTPJ\&q=85\&s=a52016b2c44b57bd395d6e1eac47aa36)

## 持久性模式 {#durability-modes}

LangGraph 提供三种持久性模式，帮助你在性能与数据一致性之间取舍。调用任意图执行方法时，都可以指定持久性模式：

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
graph.stream(
    {"input": "test"},
    durability="sync"
)
```

以下模式按持久性从低到高排列：

* `"exit"`：仅在图执行退出时持久化变更，包括正常完成、出错和人工介入导致的中断。对于长时间运行的图，性能最好，但不会保存中间状态，因此遇到进程崩溃等系统故障时，无法从执行中间恢复。

* `"async"`：在执行下一步的同时异步持久化变更。兼顾性能与持久性，但进程在执行期间崩溃时，少量检查点可能来不及写入。

* `"sync"`：在开始下一步之前同步持久化变更。它确保继续执行前已经写好每个检查点，以一定性能开销换取较高持久性。

### 新线程的第一个持久化检查点 {#first-durable-checkpoint-on-a-new-thread}

对于新线程，持久性模式也决定了首个用户节点执行前会提交哪些检查点。内部的 `__start__` 超级步先执行，步骤 `0` 是在此超级步之后写入的循环检查点。

* `"exit"`：本次运行结束之前没有检查点。如果中途崩溃，将不留下线程记录。

* `"async"`：LangGraph 在第一个用户节点执行前开始写入输入检查点，但不会等待写入完成。第一个用户节点可能在任何检查点提交之前运行。

* `"sync"`：LangGraph 在第一个用户节点执行前，先提交输入检查点（步骤 `-1`）和步骤 `0` 的检查点。

> [!WARNING]
>
> 在任何模式下，若在第一个检查点完成持久化之前崩溃，就无法将这个线程与从未被调用过的线程区分开来：两种情况下 `get_tuple()` 都返回 `None`，而 `invoke(None, config)` 都会抛出 `EmptyInputError`。如果需要区分“从未接收”与“已接收但丢失”，要在检查点保存器之外记录请求接收情况，例如在调用 `invoke` 之前向自己的存储提交一行事务性发件箱记录。

## 优化检查点存储 {#optimize-checkpoint-storage}

默认情况下，LangGraph 在每个超级步的检查点中写入每个状态通道的完整值。对多轮对话等会累积大量数据的长线程，存储量可能随时间显著增长。

[`DeltaChannel`](https://reference.langchain.com/python/langgraph/channels/delta/DeltaChannel) 只存增量，而不存完整的累积值，从而大幅缩小频繁追加的通道所占的检查点空间。用法以及存储与延迟之间的取舍见 [DeltaChannel](https://docs.langchain.com/oss/python/langgraph/pregel.md#deltachannel)。

> [!WARNING]
>
> `DeltaChannel` 需要 `langgraph>=1.2`，目前处于 beta 阶段。未来版本可能修改 API。

## 检查点保存器库 {#checkpointer-libraries}

底层通过遵循 [`BaseCheckpointSaver`](https://reference.langchain.com/python/langgraph/checkpoints/#langgraph.checkpoint.base.BaseCheckpointSaver) 接口的检查点保存器对象来保存检查点。LangGraph 提供多种实现，均通过可独立安装的软件包提供。

> [!NOTE]
>
> 可用服务商见[检查点保存器集成](https://docs.langchain.com/oss/python/integrations/checkpointers/index.md)。

* `langgraph-checkpoint`：提供检查点保存器的基础接口 [`BaseCheckpointSaver`](https://reference.langchain.com/python/langgraph/checkpoints/#langgraph.checkpoint.base.BaseCheckpointSaver)，以及序列化和反序列化接口 [`SerializerProtocol`](https://reference.langchain.com/python/langgraph/checkpoints/#langgraph.checkpoint.serde.base.SerializerProtocol)。包含适合试验的内存检查点保存器 [`InMemorySaver`](https://reference.langchain.com/python/langgraph/checkpoints/#langgraph.checkpoint.memory.InMemorySaver)。LangGraph 自带 `langgraph-checkpoint`。
* `langgraph-checkpoint-sqlite`：以 SQLite 为数据库的 LangGraph 检查点保存器实现，提供 [`SqliteSaver`](https://reference.langchain.com/python/langgraph/checkpoints/#langgraph.checkpoint.sqlite.SqliteSaver) 和 [`AsyncSqliteSaver`](https://reference.langchain.com/python/langgraph/checkpoints/#langgraph.checkpoint.sqlite.aio.AsyncSqliteSaver)。适合试验与本地工作流，需要单独安装。
* `langgraph-checkpoint-postgres`：使用 Postgres 的高级检查点保存器，提供 [`PostgresSaver`](https://reference.langchain.com/python/langgraph/checkpoints/#langgraph.checkpoint.postgres.PostgresSaver) 和 [`AsyncPostgresSaver`](https://reference.langchain.com/python/langgraph/checkpoints/#langgraph.checkpoint.postgres.aio.AsyncPostgresSaver)，LangSmith 也使用它。适合生产环境，需要单独安装。
* `langgraph-checkpoint-mongodb`：使用 MongoDB 的高级检查点保存器，提供 `MongoDBSaver` 和 `AsyncMongoDBSaver`。适合生产环境，需要单独安装。
* `langchain-azure-cosmosdb`：使用 Azure Cosmos DB for NoSQL 的 LangGraph 检查点保存器实现，提供 [`CosmosDBSaverSync`](https://reference.langchain.com/python/langchain-azure-cosmosdb/) 和 [`CosmosDBSaver`](https://reference.langchain.com/python/langchain-azure-cosmosdb/)。适合在 Azure 生产环境中使用，支持同步和异步操作以及 Microsoft Entra ID 身份验证，需要单独安装。

### 检查点保存器接口 {#checkpointer-interface}

每个检查点保存器都遵循 [`BaseCheckpointSaver`](https://reference.langchain.com/python/langgraph/checkpoints/#langgraph.checkpoint.base.BaseCheckpointSaver) 接口，并实现以下方法：

* `.put`：保存检查点及其配置和元数据。
* `.put_writes`：保存关联到检查点的中间写入，也就是[待提交的写入](#pending-writes)。
* `.get_tuple`：按给定配置（`thread_id` 和 `checkpoint_id`）获取检查点元组。用于填充 `graph.get_state()` 返回的 `StateSnapshot`。
* `.list`：列出与给定配置和筛选条件匹配的检查点。用于填充 `graph.get_state_history()` 的状态历史。传入 `config=None` 可以列出所有线程的检查点。参阅[列出所有线程](#list-every-thread)。

如果以异步方式执行图，也就是通过 `.ainvoke`、`.astream` 或 `.abatch` 来运行，将使用上述方法的异步版本：`.aput`、`.aput_writes`、`.aget_tuple`、`.alist`。

> [!NOTE]
>
> 对于异步图，可使用 [`InMemorySaver`](https://reference.langchain.com/python/langgraph/checkpoints/#langgraph.checkpoint.memory.InMemorySaver)，或 SQLite 和 Postgres 的异步检查点保存器 [`AsyncSqliteSaver`](https://reference.langchain.com/python/langgraph/checkpoints/#langgraph.checkpoint.sqlite.aio.AsyncSqliteSaver) 和 [`AsyncPostgresSaver`](https://reference.langchain.com/python/langgraph/checkpoints/#langgraph.checkpoint.postgres.aio.AsyncPostgresSaver)。

### 序列化器 {#serializer}

检查点保存器在保存图状态时，需要用序列化器对象把状态中的通道值序列化。

`langgraph_checkpoint` 定义了实现序列化器的[协议](https://reference.langchain.com/python/langgraph/checkpoints/#langgraph.checkpoint.serde.base.SerializerProtocol)，并提供默认实现 [`JsonPlusSerializer`](https://reference.langchain.com/python/langgraph/checkpoints/#langgraph.checkpoint.serde.jsonplus.JsonPlusSerializer)。它支持 LangChain 与 LangGraph 的基础类型、日期时间、枚举等多种类型。

#### 使用 `pickle` 序列化 {#serialization-with-pickle}

默认序列化器 [`JsonPlusSerializer`](https://reference.langchain.com/python/langgraph/checkpoints/#langgraph.checkpoint.serde.jsonplus.JsonPlusSerializer) 底层使用 ormsgpack 和 JSON，但并非适用于所有对象。

对于 msgpack 编码器目前不支持的对象，例如 Pandas DataFrame，如果想回退到 pickle，
可以使用 [`JsonPlusSerializer`](https://reference.langchain.com/python/langgraph/checkpoints/#langgraph.checkpoint.serde.jsonplus.JsonPlusSerializer) 的 `pickle_fallback` 参数：

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from langgraph.checkpoint.memory import InMemorySaver
from langgraph.checkpoint.serde.jsonplus import JsonPlusSerializer

# ... Define the graph ...
graph.compile(
    checkpointer=InMemorySaver(serde=JsonPlusSerializer(pickle_fallback=True))
)
```

#### 加密 {#encryption}

可以让检查点保存器加密所有持久化状态。启用时，将 [`EncryptedSerializer`](https://reference.langchain.com/python/langgraph/checkpoints/#langgraph.checkpoint.serde.encrypted.EncryptedSerializer) 实例传给任意 [`BaseCheckpointSaver`](https://reference.langchain.com/python/langgraph/checkpoints/#langgraph.checkpoint.base.BaseCheckpointSaver) 实现的 `serde` 参数。创建加密序列化器最简单的方式是调用 [`from_pycryptodome_aes`](https://reference.langchain.com/python/langgraph/checkpoints/#langgraph.checkpoint.serde.encrypted.EncryptedSerializer.from_pycryptodome_aes)，它会从 `LANGGRAPH_AES_KEY` 环境变量读取 AES 密钥，也可直接接收 `key` 参数：

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import sqlite3

from langgraph.checkpoint.serde.encrypted import EncryptedSerializer
from langgraph.checkpoint.sqlite import SqliteSaver

serde = EncryptedSerializer.from_pycryptodome_aes()  # reads LANGGRAPH_AES_KEY
checkpointer = SqliteSaver(sqlite3.connect("checkpoint.db"), serde=serde)
```

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from langgraph.checkpoint.serde.encrypted import EncryptedSerializer
from langgraph.checkpoint.postgres import PostgresSaver

serde = EncryptedSerializer.from_pycryptodome_aes()
checkpointer = PostgresSaver.from_conn_string("postgresql://...", serde=serde)
checkpointer.setup()
```

在 LangSmith 上运行时，只要存在 `LANGGRAPH_AES_KEY` 就会自动启用加密，因此只需设置这一环境变量。若要使用其他加密方案，可实现 [`CipherProtocol`](https://reference.langchain.com/python/langgraph/checkpoints/#langgraph.checkpoint.serde.base.CipherProtocol)，并将其提供给 [`EncryptedSerializer`](https://reference.langchain.com/python/langgraph/checkpoints/#langgraph.checkpoint.serde.encrypted.EncryptedSerializer)。

## 构建自定义检查点保存器 {#build-a-custom-checkpointer}

> [!TIP]
>
> 实现过程中，可用[一致性测试套件](#testing-with-the-conformance-suite)验证代码。它覆盖全部五个基础方法和包括增量通道在内的扩展功能。发布前应在 CI 中运行。

本节介绍如何针对自定义存储后端从头实现 `BaseCheckpointSaver`。若已有可用的保存器，只需要加入增量通道支持，可跳到[支持增量通道](#delta-channel-support)。

### 概览 {#overview}

LangGraph 的持久化层基于两类存储抽象：

* **检查点表**：每个超级步对应一行，存放序列化的图状态（`channel_values`、`channel_versions`、`versions_seen`），并链接到父检查点。
* **写入表**：超级步内每条节点输出对应一行，存放关联到检查点的 `(task_id, channel, value)` 元组。

检查点保存器管理这两张表。`put` 写入一行检查点；`put_writes` 写入节点输出行；`get_tuple` 读取两张表的数据并组成 `CheckpointTuple`。

### 基本接口约定 {#base-contract}

继承 `BaseCheckpointSaver` 并实现以下五个方法。全部方法都是必需的，缺少任何一个都会在运行时抛出 `NotImplementedError`。

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from collections.abc import AsyncIterator, Iterator, Sequence
from typing import Any
from langchain_core.runnables import RunnableConfig
from langgraph.checkpoint.base import (
    BaseCheckpointSaver,
    ChannelVersions,
    Checkpoint,
    CheckpointMetadata,
    CheckpointTuple,
)

class MyCheckpointer(BaseCheckpointSaver):
    async def aput(
        self,
        config: RunnableConfig,
        checkpoint: Checkpoint,
        metadata: CheckpointMetadata,
        new_versions: ChannelVersions,
    ) -> RunnableConfig:
        ...

    async def aput_writes(
        self,
        config: RunnableConfig,
        writes: Sequence[tuple[str, Any]],
        task_id: str,
        task_path: str = "",
    ) -> None:
        ...

    async def aget_tuple(self, config: RunnableConfig) -> CheckpointTuple | None:
        ...

    async def alist(
        self,
        config: RunnableConfig | None,
        *,
        filter: dict[str, Any] | None = None,
        before: RunnableConfig | None = None,
        limit: int | None = None,
    ) -> AsyncIterator[CheckpointTuple]:
        ...
        yield  # make this an async generator

    async def adelete_thread(self, thread_id: str) -> None:
        ...
```

#### put / aput {#put-/-aput}

保存一行检查点数据，返回包含所保存 `checkpoint_id` 的新配置。

需要满足以下要求：

* 用 `self.serde.dumps_typed(checkpoint)` 序列化检查点。该方法可处理所有 LangGraph 原生类型，包括增量通道用到的 `_DeltaSnapshot` 数据块。
* 完整保存 `metadata`，不要删去无法识别的键。LangGraph 会在次版本中增加新元数据字段，例如增量通道的 `counters_since_delta_snapshot`，丢弃这些字段可能会让功能在无报错的情况下失效。
* 将 `config["configurable"].get("checkpoint_id")` 作为父检查点 ID 保存，以便 `get_tuple` 填充 `parent_config`。

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
async def aput(self, config, checkpoint, metadata, new_versions):
    thread_id = config["configurable"]["thread_id"]
    checkpoint_ns = config["configurable"]["checkpoint_ns"]
    checkpoint_id = checkpoint["id"]
    parent_id = config["configurable"].get("checkpoint_id")

    type_, blob = self.serde.dumps_typed(checkpoint)
    serialized_metadata = self.serde.dumps_typed(metadata)

    await self.db.execute(
        "INSERT INTO checkpoints (...) VALUES (...)",
        thread_id, checkpoint_ns, checkpoint_id, parent_id,
        type_, blob, *serialized_metadata,
    )
    return {
        "configurable": {
            "thread_id": thread_id,
            "checkpoint_ns": checkpoint_ns,
            "checkpoint_id": checkpoint_id,
        }
    }
```

#### put\_writes / aput\_writes {#put_writes-/-aput_writes}

存储当前超级步内单个任务的节点输出行，通过 `(thread_id, checkpoint_ns, checkpoint_id)` 将这些行关联到检查点。

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
async def aput_writes(self, config, writes, task_id, task_path=""):
    thread_id = config["configurable"]["thread_id"]
    checkpoint_ns = config["configurable"]["checkpoint_ns"]
    checkpoint_id = config["configurable"]["checkpoint_id"]

    rows = []
    for idx, (channel, value) in enumerate(writes):
        type_, blob = self.serde.dumps_typed(value)
        final_idx = WRITES_IDX_MAP.get(channel, idx)
        rows.append((thread_id, checkpoint_ns, checkpoint_id,
                      task_id, task_path, final_idx, channel, type_, blob))

    await self.db.executemany("INSERT INTO writes (...) VALUES (...)", rows)
```

从 `langgraph.checkpoint.base` 导入 `WRITES_IDX_MAP`。它把 `__error__`、`__interrupt__` 等特殊通道映射到预留的负数索引，避免与普通写入索引冲突。

#### get\_tuple / aget\_tuple {#get_tuple-/-aget_tuple}

读取检查点。配置可能包含：

* **不包含 `checkpoint_id`**：返回该线程和命名空间的最新检查点。
* **包含特定 `checkpoint_id`**：返回与之对应的那一个检查点。

**两种查找方式都必须正确。** 按指定 ID 查找不仅用于时间旅行，还用于每次调用图时重建增量通道状态。参阅[支持增量通道](#delta-channel-support)。如果按 ID 查找不正确，增量通道状态可能会在无报错的情况下损坏。

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
async def aget_tuple(self, config):
    thread_id = config["configurable"]["thread_id"]
    checkpoint_ns = config["configurable"].get("checkpoint_ns", "")
    checkpoint_id = config["configurable"].get("checkpoint_id")

    if checkpoint_id:
        row = await self.db.fetchone(
            "SELECT * FROM checkpoints "
            "WHERE thread_id=? AND checkpoint_ns=? AND checkpoint_id=?",
            thread_id, checkpoint_ns, checkpoint_id,
        )
    else:
        row = await self.db.fetchone(
            "SELECT * FROM checkpoints "
            "WHERE thread_id=? AND checkpoint_ns=? "
            "ORDER BY checkpoint_id DESC LIMIT 1",
            thread_id, checkpoint_ns,
        )

    if row is None:
        return None

    writes = await self.db.fetchall(
        "SELECT task_id, channel, type, value FROM writes "
        "WHERE thread_id=? AND checkpoint_ns=? AND checkpoint_id=? "
        "ORDER BY task_id, idx",
        thread_id, checkpoint_ns, row["checkpoint_id"],
    )
    pending_writes = [
        (w["task_id"], w["channel"], self.serde.loads_typed((w["type"], w["value"])))
        for w in writes
    ]

    checkpoint = self.serde.loads_typed((row["type"], row["blob"]))
    metadata = self.serde.loads_typed((row["metadata_type"], row["metadata"]))

    parent_config = None
    if row["parent_checkpoint_id"]:
        parent_config = {
            "configurable": {
                "thread_id": thread_id,
                "checkpoint_ns": checkpoint_ns,
                "checkpoint_id": row["parent_checkpoint_id"],
            }
        }

    return CheckpointTuple(
        config={
            "configurable": {
                "thread_id": thread_id,
                "checkpoint_ns": checkpoint_ns,
                "checkpoint_id": row["checkpoint_id"],
            }
        },
        checkpoint=checkpoint,
        metadata=metadata,
        parent_config=parent_config,
        pending_writes=pending_writes,
    )
```

> [!WARNING]
>
> **行键和索引的设计会影响按 ID 查找。** 如果存储使用按时间排序的行键（例如逆序时间戳），且键中不包含 `checkpoint_id`，便无法按 ID 直接读取。请把 `checkpoint_id` 编入行键，或构建二级索引。每次查询时扫描并按值过滤虽然可行，但无法扩展到较大的数据量。

#### list / alist {#list-/-alist}

返回某一线程中的检查点，最新的排在最前。遵守 `before` 和 `limit`：前者只返回该配置的 `checkpoint_id` 之前的检查点，后者限制数量。

#### delete\_thread / adelete\_thread {#delete_thread-/-adelete_thread}

删除线程的全部检查点和写入记录，两张表的相关行都必须删除。

### 设计行键和索引 {#row-key-/-index-design}

检查点的存储和索引方式直接影响正确性与性能。

**建议的 SQL 表结构：**

```sql theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
CREATE TABLE checkpoints (
    thread_id          TEXT NOT NULL,
    checkpoint_ns      TEXT NOT NULL DEFAULT '',
    checkpoint_id      TEXT NOT NULL,   -- ULID, lexicographically sortable newest-last
    parent_checkpoint_id TEXT,
    type               TEXT,
    checkpoint         BYTEA,
    metadata           JSONB,
    PRIMARY KEY (thread_id, checkpoint_ns, checkpoint_id)
);

CREATE TABLE writes (
    thread_id     TEXT NOT NULL,
    checkpoint_ns TEXT NOT NULL DEFAULT '',
    checkpoint_id TEXT NOT NULL,
    task_id       TEXT NOT NULL,
    task_path     TEXT NOT NULL DEFAULT '',
    idx           INTEGER NOT NULL,
    channel       TEXT NOT NULL,
    type          TEXT,
    value         BYTEA,
    PRIMARY KEY (thread_id, checkpoint_ns, checkpoint_id, task_id, task_path, idx)
);
```

`checkpoint_id` 是 ULID，可以按字典顺序排序，值越大表示越新。“取最新一条”用 `ORDER BY checkpoint_id DESC LIMIT 1`；“按 ID 获取”是在主键上执行等值查询。

**非 SQL 存储**也适用同一原则。无论使用何种键方案，通过 `(thread_id, checkpoint_ns, checkpoint_id)` 直接查找的复杂度必须达到或接近 O(1)。避免只能通过扫描某个线程全部行才能按 ID 找到检查点的设计。

### 序列化 {#serialization}

检查点、写入和元数据始终用 `self.serde` 序列化。它继承自 `BaseCheckpointSaver`，默认为 `JsonPlusSerializer`。不要直接用 `pickle` 序列化元数据。虽然能工作，但 `JsonPlusSerializer` 的结果可读性更好，也能更好地处理版本变化。

`JsonPlusSerializer` 会自动处理所有 LangGraph 原生类型：

* `_DeltaSnapshot`：增量通道使用的哨兵数据块（msgpack 扩展码 7）。
* Pydantic v2 模型、数据类、numpy 数组、日期时间、枚举等。

如果编写自定义序列化器，请确保它可以将 `langgraph.checkpoint.serde.types` 中的 `_DeltaSnapshot` 序列化并完整还原。

### 扩展功能 {#extended-capabilities}

以下方法不是必需的，但可以启用更多 Agent Server 功能。如果存储后端可以高效提供这些功能，建议实现。

| 方法 | 可启用的功能 |
| - | - |
| `adelete_for_runs` | 多任务处理的回滚策略 |
| `acopy_thread` | 高效分叉线程 |
| `aprune` | 清理线程历史 |
| `aget_delta_channel_history` | 高效重建增量通道状态（见下文） |

Agent Server 启动时会自动检测检查点保存器实现了哪些功能，并启用对应能力。

### 支持增量通道 {#delta-channel-support}

> [!NOTE]
>
> **DeltaChannel 目前处于 beta 阶段。** 在设计稳定前，API 和磁盘上的表示方式都可能变化。

`DeltaChannel` 是一种归约通道，检查点数据块不保存完整通道值，只存放一个哨兵值 `MISSING`。重建状态时，把祖先检查点的写入交给归约器重放。对于 `messages` 等随时间累积的通道，每步检查点数据块的体积由 O(N) 降为 O(1)。

#### 运行时需要什么 {#what-the-runtime-needs}

加载的检查点中如果有增量通道没有出现在 `channel_values` 中，LangGraph 就会调用 `saver.get_delta_channel_history(config=config, channels=[...])`。对于每个通道，该调用会返回：

* **`writes`**：祖先链中从最近快照以来写入该通道的全部数据，从最早一条开始排列。
* 可选的 **`seed`**：找到的最近一个包含 `_DeltaSnapshot` 的祖先所存储的数据块。如果遍历回根部也没找到快照，该项不存在。

运行时接着调用 `channel.from_checkpoint(seed)` 和 `channel.replay_writes(writes)`，重建当前值。

#### 默认实现 {#default-implementation}

`BaseCheckpointSaver` 提供默认的 `get_delta_channel_history`，可与任何正确实现的 `get_tuple` 配合使用：

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
# Simplified from BaseCheckpointSaver
def get_delta_channel_history(self, *, config, channels):
    target = self.get_tuple(config)          # load the head checkpoint
    cursor = target.parent_config            # walk from its parent
    collected = {ch: [] for ch in channels}
    seed = {}
    remaining = set(channels)

    while cursor and remaining:
        tup = self.get_tuple(cursor)         # ← requires correct by-id lookup
        if tup is None:
            break
        for write in reversed(tup.pending_writes or []):
            if write[1] in remaining:
                collected[write[1]].append(write)
        for ch in list(remaining):
            if ch in tup.checkpoint["channel_values"]:
                seed[ch] = tup.checkpoint["channel_values"][ch]
                remaining.discard(ch)
        cursor = tup.parent_config

    return {
        ch: {"writes": list(reversed(collected[ch])), **({"seed": seed[ch]} if ch in seed else {})}
        for ch in channels
    }
```

**关键依赖：** 调用 `get_tuple(cursor)` 时始终带有特定 `checkpoint_id`，也就是父检查点的 ID。如果该查询返回 `None`，遍历会立即结束，每个增量通道重建结果都是空值，且不会报错。这就是为什么 `get_tuple` 按 ID 查找的分支必须正确。

#### 为提高性能而重写 {#performance-override}

默认遍历会为每个祖先检查点调用一次 `get_tuple`。对于查询能力较强的后端，可以重写 `get_delta_channel_history` 及其异步版本，以两次查询分别取回祖先链和写入记录：

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
async def aget_delta_channel_history(self, *, config, channels):
    if not channels:
        return {}

    thread_id = config["configurable"]["thread_id"]
    checkpoint_ns = config["configurable"].get("checkpoint_ns", "")
    checkpoint_id = config["configurable"]["checkpoint_id"]

    # Stage 1: stream ancestors newest-first until every channel has a seed
    ancestors = await self.db.fetchall(
        "SELECT checkpoint_id, parent_checkpoint_id, type, checkpoint "
        "FROM checkpoints "
        "WHERE thread_id=? AND checkpoint_ns=? AND checkpoint_id < ? "
        "ORDER BY checkpoint_id DESC",
        thread_id, checkpoint_ns, checkpoint_id,
    )

    chain_by_ch: dict[str, list[str]] = {ch: [] for ch in channels}
    seed_by_ch: dict[str, Any] = {}
    remaining = set(channels)
    cur_id = config["configurable"]["checkpoint_id"]

    for row in ancestors:
        if not remaining:
            break
        parent_id = row["parent_checkpoint_id"]
        ckpt = self.serde.loads_typed((row["type"], row["checkpoint"]))
        cv = ckpt.get("channel_values") or {}
        for ch in list(remaining):
            chain_by_ch[ch].append(row["checkpoint_id"])
            if ch in cv:
                seed_by_ch[ch] = cv[ch]
                remaining.discard(ch)
        cur_id = parent_id

    # Stage 2: fetch writes for each channel's ancestor chain in one query
    result: dict[str, DeltaChannelHistory] = {}
    for ch in channels:
        chain = chain_by_ch[ch]
        if not chain:
            entry: DeltaChannelHistory = {"writes": []}
            if ch in seed_by_ch:
                entry["seed"] = seed_by_ch[ch]
            result[ch] = entry
            continue

        write_rows = await self.db.fetchall(
            f"SELECT checkpoint_id, task_id, idx, type, value FROM writes "
            f"WHERE thread_id=? AND checkpoint_ns=? AND channel=? "
            f"AND checkpoint_id IN ({','.join('?' * len(chain))})"
            f"ORDER BY checkpoint_id, task_id, idx",
            thread_id, checkpoint_ns, ch, *chain,
        )
        writes_by_cid: dict[str, list[PendingWrite]] = {}
        for row in write_rows:
            cid = row["checkpoint_id"]
            value = self.serde.loads_typed((row["type"], row["value"]))
            writes_by_cid.setdefault(cid, []).append((row["task_id"], ch, value))

        # chain is newest-first; iterate oldest-first to get correct replay order
        collected: list[PendingWrite] = []
        for cid in reversed(chain):
            collected.extend(writes_by_cid.get(cid, []))

        entry = {"writes": collected}
        if ch in seed_by_ch:
            entry["seed"] = seed_by_ch[ch]
        result[ch] = entry

    return result
```

#### 清理使用增量通道的检查点 {#pruning-with-delta-channels}

`DeltaChannel` 的状态不会完整地包含在单个检查点内，而是依赖从最近的 `_DeltaSnapshot` 开始的祖先写入链。如果实现 `prune` 或 `delete_for_runs`，不得删除仍保留的检查点的增量通道所依赖的写入行。

安全的处理方式：

1. **先遍历，再清理。** 对每个要保留的检查点，沿其祖先链向上遍历到最近的 `_DeltaSnapshot`，将沿途所有写入行标为不可删除。
2. **先强制生成快照，再清理。** 在要保留的检查点中重写 `channel_values[ch] = _DeltaSnapshot(reconstructed_value)`，然后即可删除祖先。
3. **不清理含增量通道的线程。** 如果暂时无需清理，这是最安全的短期做法。

#### 复制含增量通道的线程 {#copy-thread-with-delta-channels}

实现 `copy_thread` 时，复制完整的祖先链，而不只是最新检查点。对每个增量通道，目标线程的写入行都至少要能追溯到一个 `_DeltaSnapshot`，否则复制后这些通道会重建为空。

### 运行一致性测试套件 {#testing-with-the-conformance-suite}

`langgraph-checkpoint-conformance` 会根据完整的接口约定验证你的实现，包括增量通道的历史：

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
pip install langgraph-checkpoint-conformance
```

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import asyncio
from langgraph.checkpoint.conformance import checkpointer_test, validate

@checkpointer_test(name="MyCheckpointer")
async def my_checkpointer():
    async with MyCheckpointer.create() as saver:
        yield saver

async def main():
    report = await validate(my_checkpointer)
    report.print_report()
    # Fails the process if any base capability is missing or broken
    if not report.passed_all_base():
        raise RuntimeError("Checkpointer failed conformance suite")

asyncio.run(main())
```

测试套件会自动检测检查点保存器实现了哪些扩展功能，包括 `aget_delta_channel_history`，并分别运行相关测试。发布前请在 CI 中运行它。

***

[通过 MCP 接入本文档](https://docs.langchain.com/use-these-docs.md)，让你选用的智能体实时查找答案。

[在 GitHub 上编辑此页](https://github.com/langchain-ai/docs/edit/main/src/oss/langgraph/checkpointers.mdx)，或[提交问题](https://github.com/langchain-ai/docs/issues/new/choose).
