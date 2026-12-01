---
source: https://reference.langchain.com/python/langgraph/types/Send
title: Send
kind: class
descriptionZh: 将指定输入发送给图中的目标节点。
qualifiedName: langgraph.types.Send
version: 1.2.22
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/langgraph/langgraph/types.py#L748
status: translated
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/langgraph/LICENSE
---

要发往图中指定节点的消息或数据包。

在 `StateGraph` 的条件边中使用 `Send`，可以在下一步用自定义状态动态调用某个节点。

发送给节点的状态可以不同于主图的状态，因此可以更灵活地组织动态工作流。

例如，在“映射—归约”（map-reduce）工作流中，图可以并行调用同一节点多次，每次传入不同状态，最后将结果汇总回主图的状态。

## 签名 {#signature}

```python
Send(
    self,
    /,
    node: str,
    arg: Any,
    *,
    timeout: float | timedelta | TimeoutPolicy | None = None,
)
```

## 说明 {#description}

**示例**

```python
from typing import Annotated
from langgraph.types import Send
from langgraph.graph import END, START
from langgraph.graph import StateGraph
import operator

class OverallState(TypedDict):
    subjects: list[str]
    jokes: Annotated[list[str], operator.add]

def continue_to_jokes(state: OverallState):
    return [Send("generate_joke", {"subject": s}) for s in state["subjects"]]

builder = StateGraph(OverallState)
builder.add_node("generate_joke", lambda state: {"jokes": [f"Joke about {state['subject']}"]})
builder.add_conditional_edges(START, continue_to_jokes)
builder.add_edge("generate_joke", END)
graph = builder.compile()

# Invoking with two subjects results in a generated joke for each
graph.invoke({"subjects": ["cats", "dogs"]})
# {'subjects': ['cats', 'dogs'], 'jokes': ['Joke about cats', 'Joke about dogs']}
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
|------|------|----------|-------------|
| `node` | `str` | 是 | 要接收消息的目标节点名。 |
| `arg` | `Any` | 是 | 要发送给目标节点的状态或消息。 |
| `timeout` | `float \| timedelta \| TimeoutPolicy \| None` | 否 | 此次派发任务的可选超时策略。数值或 `timedelta` 会被视为严格的 `run_timeout`（默认值：`None`）。 |

## 构造函数 {#constructors}

```python
__init__(
    self,
    /,
    node: str,
    arg: Any,
    *,
    timeout: float | timedelta | TimeoutPolicy | None = None,
) -> None
```

| 名称 | 类型 |
|------|------|
| `node` | `str` |
| `arg` | `Any` |
| `timeout` | `float \| timedelta \| TimeoutPolicy \| None` |


## 属性 {#properties}

- `node`
- `arg`
- `timeout`
