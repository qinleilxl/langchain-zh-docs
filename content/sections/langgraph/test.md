---
title: "Test"
titleZh: "测试"
source: "https://docs.langchain.com/oss/python/langgraph/test"
status: translated
---

> **文档索引**
> 完整文档索引：[llms.txt](https://docs.langchain.com/llms.txt)。
> 开始阅读前，可用该索引查找全部页面。

# 测试

完成 LangGraph 智能体原型后，可以为它添加测试。本指南介绍编写单元测试时可用的几种模式。

本指南面向使用自定义图结构的 LangGraph 项目。如果刚入门，可以先阅读 LangChain 的[测试](https://docs.langchain.com/oss/python/langchain/test.md)指南，其中使用了内置的 [`create_agent`](https://reference.langchain.com/python/langchain/agents/factory/create_agent)。

## 开始前的准备 {#prerequisites}

首先确认已安装 [`pytest`](https://docs.pytest.org/)：

```bash theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
$ pip install -U pytest
```

## 开始使用 {#getting-started}

许多 LangGraph 智能体依赖于状态，因此可以在每个需要用到图的测试之前新建一张图，再在该测试中使用新的检查点保存器实例编译它。

下面以依次经过 `node1` 和 `node2` 的简单线性图为例。每个节点都会更新同一个状态键 `my_key`：

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import pytest

from typing_extensions import TypedDict
from langgraph.graph import StateGraph, START, END
from langgraph.checkpoint.memory import MemorySaver

def create_graph() -> StateGraph:
    class MyState(TypedDict):
        my_key: str

    graph = StateGraph(MyState)
    graph.add_node("node1", lambda state: {"my_key": "hello from node1"})
    graph.add_node("node2", lambda state: {"my_key": "hello from node2"})
    graph.add_edge(START, "node1")
    graph.add_edge("node1", "node2")
    graph.add_edge("node2", END)
    return graph

def test_basic_agent_execution() -> None:
    checkpointer = MemorySaver()
    graph = create_graph()
    compiled_graph = graph.compile(checkpointer=checkpointer)
    result = compiled_graph.invoke(
        {"my_key": "initial_value"},
        config={"configurable": {"thread_id": "1"}}
    )
    assert result["my_key"] == "hello from node2"
```

## 分别测试节点和边 {#testing-individual-nodes-and-edges}

已编译的 LangGraph 智能体通过 `graph.nodes` 提供对各节点的引用。你可以用它逐个测试智能体中的节点。请注意，这种方式会绕过图在编译时配置的检查点保存器：

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import pytest

from typing_extensions import TypedDict
from langgraph.graph import StateGraph, START, END
from langgraph.checkpoint.memory import MemorySaver

def create_graph() -> StateGraph:
    class MyState(TypedDict):
        my_key: str

    graph = StateGraph(MyState)
    graph.add_node("node1", lambda state: {"my_key": "hello from node1"})
    graph.add_node("node2", lambda state: {"my_key": "hello from node2"})
    graph.add_edge(START, "node1")
    graph.add_edge("node1", "node2")
    graph.add_edge("node2", END)
    return graph

def test_individual_node_execution() -> None:
    # Will be ignored in this example
    checkpointer = MemorySaver()
    graph = create_graph()
    compiled_graph = graph.compile(checkpointer=checkpointer)
    # Only invoke node 1
    result = compiled_graph.nodes["node1"].invoke(
        {"my_key": "initial_value"},
    )
    assert result["my_key"] == "hello from node1"
```

## 测试部分执行路径 {#partial-execution}

如果智能体使用的图较大，可能希望只测试其中一段执行路径，而不是端到端测试整个流程。如果这几段在逻辑上适合独立出来，可以[把它们重构为子图](https://docs.langchain.com/oss/python/langgraph/use-subgraphs.md)，然后照常单独调用。

如果不想更改智能体图的整体结构，可以利用 LangGraph 的持久化机制模拟这样的状态：智能体恰好暂停在待测片段之前，运行该片段之后再次暂停。步骤如下：

1. 用检查点保存器编译智能体。测试时，内存检查点保存器 [`InMemorySaver`](https://reference.langchain.com/python/langgraph/checkpoints/#langgraph.checkpoint.memory.InMemorySaver) 就足够了。
2. 调用智能体的 [`update_state`](https://docs.langchain.com/oss/python/langgraph/use-time-travel) 方法，将 [`as_node`](https://docs.langchain.com/oss/python/langgraph/use-time-travel#from-a-specific-node) 设为测试起点之前那个节点的名称。
3. 调用智能体，使用更新状态时相同的 `thread_id`，并将 `interrupt_after` 设为希望执行完就停止的节点名称。

下面的示例只执行线性图中的第二和第三个节点：

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import pytest

from typing_extensions import TypedDict
from langgraph.graph import StateGraph, START, END
from langgraph.checkpoint.memory import MemorySaver

def create_graph() -> StateGraph:
    class MyState(TypedDict):
        my_key: str

    graph = StateGraph(MyState)
    graph.add_node("node1", lambda state: {"my_key": "hello from node1"})
    graph.add_node("node2", lambda state: {"my_key": "hello from node2"})
    graph.add_node("node3", lambda state: {"my_key": "hello from node3"})
    graph.add_node("node4", lambda state: {"my_key": "hello from node4"})
    graph.add_edge(START, "node1")
    graph.add_edge("node1", "node2")
    graph.add_edge("node2", "node3")
    graph.add_edge("node3", "node4")
    graph.add_edge("node4", END)
    return graph

def test_partial_execution_from_node2_to_node3() -> None:
    checkpointer = MemorySaver()
    graph = create_graph()
    compiled_graph = graph.compile(checkpointer=checkpointer)
    compiled_graph.update_state(
        config={
          "configurable": {
            "thread_id": "1"
          }
        },
        # The state passed into node 2 - simulating the state at
        # the end of node 1
        values={"my_key": "initial_value"},
        # Update saved state as if it came from node 1
        # Execution will resume at node 2
        as_node="node1",
    )
    result = compiled_graph.invoke(
        # Resume execution by passing None
        None,
        config={"configurable": {"thread_id": "1"}},
        # Stop after node 3 so that node 4 doesn't run
        interrupt_after="node3",
    )
    assert result["my_key"] == "hello from node3"
```

***

[通过 MCP 接入本文档](https://docs.langchain.com/use-these-docs.md)，让你选用的智能体实时查找答案。

[在 GitHub 上编辑此页](https://github.com/langchain-ai/docs/edit/main/src/oss/langgraph/test.mdx)，或[提交问题](https://github.com/langchain-ai/docs/issues/new/choose).
