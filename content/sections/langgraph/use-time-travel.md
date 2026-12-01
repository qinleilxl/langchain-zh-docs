---
title: "Use time-travel"
titleZh: "使用时间旅行"
source: "https://docs.langchain.com/oss/python/langgraph/use-time-travel"
descriptionZh: "重放过去的执行，或从过去的状态创建分支，探索 LangGraph 中的不同路径。"
status: translated
---

> **文档索引**
> 完整文档索引：[llms.txt](https://docs.langchain.com/llms.txt)。
> 开始阅读前，可用该索引查找全部页面。

# 使用时间旅行

> 重放过去的执行，或从过去的状态创建分支，探索 LangGraph 中的不同路径。

## 概览 {#overview}

LangGraph 通过[检查点](https://docs.langchain.com/oss/python/langgraph/checkpointers.md#checkpoints)实现时间旅行：

* **[重放](#replay)**：从以前的检查点重新运行。
* **[分叉](#fork)**：从以前的检查点创建分支，修改状态以探索其他路径。

两者都从以前的检查点恢复执行。检查点之前的节点不会重新运行，因为结果已保存。检查点之后的节点会重新执行，包括大语言模型调用、API 请求和[中断](https://docs.langchain.com/oss/python/langgraph/interrupts.md)，结果可能和原来不同。

## 重放 {#replay}

用以前的检查点配置调用图，即可从该点重放。

> [!WARNING]
>
> 重放会重新运行节点，并不只是读取缓存。大语言模型调用、API 请求和[中断](https://docs.langchain.com/oss/python/langgraph/interrupts.md)会再次触发，可能返回不同结果。从最后一个检查点重放时，不存在 `next` 节点，因此不会执行任何操作。

![重放](https://mintcdn.com/langchain-5e9cc07a/dL5Sn6Cmy9pwtY0V/oss/images/re_play.png?fit=max\&auto=format\&n=dL5Sn6Cmy9pwtY0V\&q=85\&s=d7b34b85c106e55d181ae1f4afb50251)

用 [`get_state_history`](https://reference.langchain.com/python/langgraph/graphs/#langgraph.graph.state.CompiledStateGraph.get_state_history) 找到重放起点的检查点，再用该检查点的配置调用 [`invoke`](https://reference.langchain.com/python/langgraph/graphs/#langgraph.graph.state.CompiledStateGraph.invoke)：

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from langgraph.graph import StateGraph, START
from langgraph.checkpoint.memory import InMemorySaver
from typing_extensions import TypedDict, NotRequired
from langchain_core.utils.uuid import uuid7

class State(TypedDict):
    topic: NotRequired[str]
    joke: NotRequired[str]


def generate_topic(state: State):
    return {"topic": "socks in the dryer"}


def write_joke(state: State):
    return {"joke": f"Why do {state['topic']} disappear? They elope!"}


checkpointer = InMemorySaver()
graph = (
    StateGraph(State)
    .add_node("generate_topic", generate_topic)
    .add_node("write_joke", write_joke)
    .add_edge(START, "generate_topic")
    .add_edge("generate_topic", "write_joke")
    .compile(checkpointer=checkpointer)
)

# Step 1: Run the graph
config = {"configurable": {"thread_id": str(uuid7())}}
result = graph.invoke({}, config)

# Step 2: Find a checkpoint to replay from
history = list(graph.get_state_history(config))
# History is in reverse chronological order
for state in history:
    print(f"next={state.next}, checkpoint_id={state.config['configurable']['checkpoint_id']}")

# Step 3: Replay from a specific checkpoint
# Find the checkpoint before write_joke
before_joke = next(s for s in history if s.next == ("write_joke",))
replay_result = graph.invoke(None, before_joke.config)
# write_joke re-executes (runs again), generate_topic does not
```

## 分叉 {#fork}

分叉是在过去的检查点上修改状态并创建新分支。对以前的检查点调用 [`update_state`](https://reference.langchain.com/python/langgraph/graphs/#langgraph.graph.state.CompiledStateGraph.update_state) 创建分支，再以 `None` 调用 [`invoke`](https://reference.langchain.com/python/langgraph/graphs/#langgraph.graph.state.CompiledStateGraph.invoke) 继续执行。

![分叉](https://mintcdn.com/langchain-5e9cc07a/-_xGPoyjhyiDWTPJ/oss/images/checkpoints_full_story.jpg?fit=max\&auto=format\&n=-_xGPoyjhyiDWTPJ\&q=85\&s=a52016b2c44b57bd395d6e1eac47aa36)

> [!WARNING]
>
> `update_state` **不会回滚**线程。它会在指定位置创建一个分支检查点。原有执行历史保持不变。

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
# Find checkpoint before write_joke
history = list(graph.get_state_history(config))
before_joke = next(s for s in history if s.next == ("write_joke",))

# Fork: update state to change the topic
fork_config = graph.update_state(
    before_joke.config,
    values={"topic": "chickens"},
)

# Resume from the fork — write_joke re-executes with the new topic
fork_result = graph.invoke(None, fork_config)
print(fork_result["joke"])  # A joke about chickens, not socks
```

### 从指定节点开始 {#from-a-specific-node}

调用 [`update_state`](https://reference.langchain.com/python/langgraph/graphs/#langgraph.graph.state.CompiledStateGraph.update_state) 时，会用指定节点的写入逻辑（包括[归约器](https://docs.langchain.com/oss/python/langgraph/graph-api.md#reducers)）应用新值。检查点把更新归到这个节点，执行会从它的后继节点恢复。

默认情况下，LangGraph 会根据检查点的版本历史推断 `as_node`。从指定检查点分叉时，这个推断几乎总是正确的。

以下情况请显式指定 `as_node`：

* **并行分支**：多个节点在同一步更新状态，LangGraph 无法确定哪一个最后写入，因此会抛出 `InvalidUpdateError`。
* **没有执行历史**：正在为新线程设置状态，这种情况在[测试](https://docs.langchain.com/oss/python/langgraph/test.md)中较常见。
* **跳过节点**：将 `as_node` 设为比较靠后的节点，让图把该节点视为已经运行。

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
# graph: generate_topic -> write_joke

# Treat this update as if generate_topic produced it.
# Execution resumes at write_joke (the successor of generate_topic).
fork_config = graph.update_state(
    before_joke.config,
    values={"topic": "chickens"},
    as_node="generate_topic",
)
```

## 中断 {#interrupts}

如果图使用 [`interrupt`](https://reference.langchain.com/python/langgraph/types/interrupt) 实现[人工介入](https://docs.langchain.com/oss/python/langgraph/interrupts.md)工作流，那么时间旅行一定会重新触发中断。包含中断的节点会重新执行，`interrupt()` 会暂停，等待新的 `Command(resume=...)`。

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from langgraph.types import interrupt, Command

class State(TypedDict):
    value: list[str]

def ask_human(state: State):
    answer = interrupt("What is your name?")
    return {"value": [f"Hello, {answer}!"]}

def final_step(state: State):
    return {"value": ["Done"]}

graph = (
    StateGraph(State)
    .add_node("ask_human", ask_human)
    .add_node("final_step", final_step)
    .add_edge(START, "ask_human")
    .add_edge("ask_human", "final_step")
    .compile(checkpointer=InMemorySaver())
)

config = {"configurable": {"thread_id": "1"}}

# First run: hits interrupt
graph.invoke({"value": []}, config)
# Resume with answer
graph.invoke(Command(resume="Alice"), config)

# Replay from before ask_human
history = list(graph.get_state_history(config))
before_ask = [s for s in history if s.next == ("ask_human",)][-1]

replay_result = graph.invoke(None, before_ask.config)
# Pauses at interrupt — waiting for new Command(resume=...)

# Fork from before ask_human
fork_config = graph.update_state(before_ask.config, {"value": ["forked"]})
fork_result = graph.invoke(None, fork_config)
# Pauses at interrupt — waiting for new Command(resume=...)

# Resume the forked interrupt with a different answer
graph.invoke(Command(resume="Bob"), fork_config)
# Result: {"value": ["forked", "Hello, Bob!", "Done"]}
```

### 多个中断 {#multiple-interrupts}

如果图要在多处收集输入，例如多步骤表单，可以从两个中断之间的位置分叉，修改较后的答案，无需重新询问较早的问题。

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
def ask_name(state):
    name = interrupt("What is your name?")
    return {"value": [f"name:{name}"]}

def ask_age(state):
    age = interrupt("How old are you?")
    return {"value": [f"age:{age}"]}

# Graph: ask_name -> ask_age -> final
# After completing both interrupts:

# Fork from BETWEEN the two interrupts (after ask_name, before ask_age)
history = list(graph.get_state_history(config))
between = [s for s in history if s.next == ("ask_age",)][-1]

fork_config = graph.update_state(between.config, {"value": ["modified"]})
result = graph.invoke(None, fork_config)
# ask_name result preserved ("name:Alice")
# ask_age pauses at interrupt — waiting for new answer
```

## 子图 {#subgraphs}

能从[子图](https://docs.langchain.com/oss/python/langgraph/use-subgraphs.md)的哪个位置进行时间旅行，取决于子图是否拥有自己的检查点保存器。这决定了可用于时间旅行的检查点粒度。

> [tab] 继承检查点保存器（默认）
>
> 默认情况下，子图会继承父图的检查点保存器。父图将整个子图视为**一个超级步**，所以整个子图的执行在父图层面只有一个检查点。从子图之前执行时间旅行，会从头重新运行整个子图。
>
> 无法回到默认子图内部两个节点*之间*的位置，只能从父图层面的检查点开始。
>
> ```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> # Subgraph without its own checkpointer (default)
> subgraph = (
>     StateGraph(State)
>     .add_node("step_a", step_a)       # Has interrupt()
>     .add_node("step_b", step_b)       # Has interrupt()
>     .add_edge(START, "step_a")
>     .add_edge("step_a", "step_b")
>     .compile()  # No checkpointer — inherits from parent
> )
>
> graph = (
>     StateGraph(State)
>     .add_node("subgraph_node", subgraph)
>     .add_edge(START, "subgraph_node")
>     .compile(checkpointer=InMemorySaver())
> )
>
> config = {"configurable": {"thread_id": "1"}}
>
> # Complete both interrupts
> graph.invoke({"value": []}, config)            # Hits step_a interrupt
> graph.invoke(Command(resume="Alice"), config)  # Hits step_b interrupt
> graph.invoke(Command(resume="30"), config)     # Completes
>
> # Time travel from before the subgraph
> history = list(graph.get_state_history(config))
> before_sub = [s for s in history if s.next == ("subgraph_node",)][-1]
>
> fork_config = graph.update_state(before_sub.config, {"value": ["forked"]})
> result = graph.invoke(None, fork_config)
> # The entire subgraph re-executes from scratch
> # You cannot time travel to a point between step_a and step_b
> ```

> [tab] 子图自己的检查点保存器
>
> 为子图设置 `checkpointer=True`，让它拥有独立的检查点历史。这样每一步都会在子图**内部**创建检查点，可以从子图内部的指定位置进行时间旅行，例如两个中断之间。
>
> 调用 [`get_state`](https://reference.langchain.com/python/langgraph/graphs/#langgraph.graph.state.CompiledStateGraph.get_state) 并传入 `subgraphs=True`，即可访问子图自己的检查点配置，再从那里分叉：
>
> ```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> # Subgraph with its own checkpointer
> subgraph = (
>     StateGraph(State)
>     .add_node("step_a", step_a)       # Has interrupt()
>     .add_node("step_b", step_b)       # Has interrupt()
>     .add_edge(START, "step_a")
>     .add_edge("step_a", "step_b")
>     .compile(checkpointer=True)  # Own checkpoint history
> )
>
> graph = (
>     StateGraph(State)
>     .add_node("subgraph_node", subgraph)
>     .add_edge(START, "subgraph_node")
>     .compile(checkpointer=InMemorySaver())
> )
>
> config = {"configurable": {"thread_id": "1"}}
>
> # Run until step_a interrupt
> graph.invoke({"value": []}, config)
>
> # Resume step_a -> hits step_b interrupt
> graph.invoke(Command(resume="Alice"), config)
>
> # Get the subgraph's own checkpoint (between step_a and step_b)
> parent_state = graph.get_state(config, subgraphs=True)
> sub_config = parent_state.tasks[0].state.config
>
> # Fork from the subgraph checkpoint
> fork_config = graph.update_state(sub_config, {"value": ["forked"]})
> result = graph.invoke(None, fork_config)
> # step_b re-executes, step_a's result is preserved
> ```

关于配置子图检查点保存器，参阅[子图持久化](https://docs.langchain.com/oss/python/langgraph/use-subgraphs.md#subgraph-persistence)。

***

[通过 MCP 接入本文档](https://docs.langchain.com/use-these-docs.md)，让你选用的智能体实时查找答案。

[在 GitHub 上编辑此页](https://github.com/langchain-ai/docs/edit/main/src/oss/langgraph/use-time-travel.mdx)，或[提交问题](https://github.com/langchain-ai/docs/issues/new/choose).
