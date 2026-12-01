---
title: "Build checklist for the Graph API"
titleZh: "图 API 构建检查清单"
source: "https://docs.langchain.com/oss/python/langgraph/use-graph-api"
descriptionZh: "使用图 API 构建时，逐项确定状态、控制流、Send、Command 和节点选项。"
status: translated
---

> **文档索引**
> 完整文档索引：[llms.txt](https://docs.langchain.com/llms.txt)。
> 开始阅读前，可用该索引查找全部页面。

# 图 API 构建检查清单

> 使用图 API 构建时，逐项确定状态、控制流、Send、Command 和节点选项。

本指南按顺序介绍构建图时需要做的决定。安装与端到端智能体示例见 [LangGraph 快速入门](https://docs.langchain.com/oss/python/langgraph/quickstart.md)。设计过程见[用图 API 思考工作流](https://docs.langchain.com/oss/python/langgraph/thinking-in-graph-api.md)。核心概念见[图 API 概览](https://docs.langchain.com/oss/python/langgraph/graph-api.md)。

## 构建你的图 {#build-your-graph}

按下面的顺序做决定。每一步都提供简短示例，并链接到完整操作指南。

**1. 定义共享状态**

决定哪些数据由节点共享，以及如何合并更新。

* 选择状态结构：`TypedDict`、数据类，或 TypeScript 的 `StateSchema`。
* 如果多个节点会写入同一个键，就为该键添加[归约器](https://docs.langchain.com/oss/python/langgraph/graph-api.md#reducers)，例如用归约器追加消息。
* 如果图要向调用方隐藏内部通道，请使用私有结构或输入/输出结构。

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import operator
from typing import Annotated

from typing_extensions import TypedDict


class State(TypedDict):
    foo: int
    bar: Annotated[list[str], operator.add]
```

在这个例子中，`foo` 会被覆盖，`bar` 则通过 `operator.add` 追加数据。

关于结构、归约器、消息和私有状态，参阅[定义和更新状态](https://docs.langchain.com/oss/python/langgraph/graph-api-state.md)。

**2. 选择控制流**

决定工作如何在节点之间推进。

* **顺序**：按固定顺序执行步骤。
* **分支**：条件边根据当前状态选择下一节点。
* **并行**：扇出到多个节点，再扇入汇总，通常会用到归约器。
* **循环**：重复执行直到满足终止条件，或用[递归次数上限](https://docs.langchain.com/oss/python/langgraph/graph-api.md#recursion-limit)限制运行次数。

下面的流程先判断数字是否为偶数，再把结果格式化成消息：

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from typing_extensions import TypedDict

from langgraph.graph import END, START, StateGraph


class State(TypedDict):
    number: int
    is_even: bool
    message: str


def check_even(state: State):
    return {"is_even": state["number"] % 2 == 0}


def format_message(state: State):
    return {
        "message": (
            "The number is even." if state["is_even"] else "The number is odd."
        )
    }


workflow = StateGraph(State)
workflow.add_node("check_even", check_even)
workflow.add_node("format_message", format_message)
workflow.add_edge(START, "check_even")
workflow.add_edge("check_even", "format_message")
workflow.add_edge("format_message", END)
graph = workflow.compile()

graph.invoke({"number": 7})
```

关于分支、并行路径和循环，参阅[构建顺序、分支和循环](https://docs.langchain.com/oss/python/langgraph/graph-api-control-flow.md)。

**3. 判断是否需要 Send 或 Command**

大多数图只需要节点、边和条件边。除非遇到以下情况，否则把路由逻辑放在边上。相关模式和示例见[使用 Send 和 Command](https://docs.langchain.com/oss/python/langgraph/graph-api-send-command.md)。

当默认模式不足以表达你需要的控制流时，可以使用：

* [`Send`](https://reference.langchain.com/python/langgraph/types/Send)：需要按项执行同一个节点，每项都有自己的输入，且项数只有运行时才知道，例如 MapReduce 或编排器-工作节点模式。
* [`Command`](https://reference.langchain.com/python/langgraph/types/Command)：一个步骤需要同时更新状态和选择下一节点、从[中断](https://docs.langchain.com/oss/python/langgraph/interrupts.md)中恢复，或从工具更新状态。

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from typing import Literal

from langgraph.types import Command, Send


# Send: fan out one worker per item
def continue_to_jokes(state: OverallState):
    return [Send("generate_joke", {"subject": s}) for s in state["subjects"]]


# Command: update state and route in one return
def my_node(state: State) -> Command[Literal["my_other_node"]]:
    return Command(
        update={"foo": "bar"},
        goto="my_other_node",
    )
```

**4. 按需配置节点**

如果需要控制可靠性或成本，可以增加运行时选项：

* 为不稳定或耗时的步骤设置重试和超时。
* 配置错误处理器和图级节点默认值。
* 缓存反复执行、开销较大的工作。
* 用运行时上下文或配置来传入不属于状态的依赖。

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from langgraph.types import RetryPolicy

builder.add_node(
    "node_name",
    node_function,
    retry_policy=RetryPolicy(),
)
```

参阅[配置节点](https://docs.langchain.com/oss/python/langgraph/graph-api-nodes.md)。

**5. 将图可视化**

渲染 Mermaid 图或 PNG 图片，以检查拓扑结构和调试路由。

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
print(graph.get_graph().draw_mermaid())
```

参阅[将图可视化](https://docs.langchain.com/oss/python/langgraph/graph-api-visualize.md)。

## 后续步骤 {#next-steps}

* [用图 API 思考工作流](https://docs.langchain.com/oss/python/langgraph/thinking-in-graph-api.md)：以电子邮件智能体为例讲解设计过程。
* [图 API 概览](https://docs.langchain.com/oss/python/langgraph/graph-api.md)：介绍状态、节点、边、`Send` 和 `Command` 的概念。
* [定义和更新状态](https://docs.langchain.com/oss/python/langgraph/graph-api-state.md)
* [构建顺序、分支和循环](https://docs.langchain.com/oss/python/langgraph/graph-api-control-flow.md)
* [使用 Send 和 Command](https://docs.langchain.com/oss/python/langgraph/graph-api-send-command.md)
* [配置节点](https://docs.langchain.com/oss/python/langgraph/graph-api-nodes.md)
* [将图可视化](https://docs.langchain.com/oss/python/langgraph/graph-api-visualize.md)
* [LangGraph 快速入门](https://docs.langchain.com/oss/python/langgraph/quickstart.md)：端到端计算器智能体。

***

[通过 MCP 接入本文档](https://docs.langchain.com/use-these-docs.md)，让你选用的智能体实时查找答案。

[在 GitHub 上编辑此页](https://github.com/langchain-ai/docs/edit/main/src/oss/langgraph/use-graph-api.mdx)，或[提交问题](https://github.com/langchain-ai/docs/issues/new/choose).
