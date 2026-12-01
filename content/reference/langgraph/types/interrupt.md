---
source: https://reference.langchain.com/python/langgraph/types/interrupt
title: interrupt
kind: function
descriptionZh: 在节点中暂停图执行，将信息传给客户端，等待通过 Command 恢复。
qualifiedName: langgraph.types.interrupt
version: 1.2.22
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/langgraph/langgraph/types.py#L913
status: translated
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/langgraph/LICENSE
---

在节点中抛出可恢复的异常，中断图的执行。

`interrupt` 可用于人在回路（human-in-the-loop）工作流：暂停图的执行，并向客户端传一个值，以说明当前情况或请求恢复执行所需的输入。

在一个节点里首次调用该函数时，它会抛出 `GraphInterrupt` 异常并停止执行。传入的 `value` 会随异常发送给运行该图的客户端。

客户端要恢复图，必须用 [`Command`](https://reference.langchain.com/python/langgraph/types/Command) 提供中断所需的值。恢复时会从节点开头继续，**重新执行**节点中的所有逻辑。

如果节点中有多次 `interrupt` 调用，LangGraph 会按调用顺序将恢复值与中断配对。这组恢复值仅属于正在执行该节点的具体任务，不会与其他任务共享。

使用 `interrupt` 必须启用检查点保存器，因为恢复执行依赖持久化的图状态。

**示例**

```python
import uuid
from typing import Optional
from typing_extensions import TypedDict

from langgraph.checkpoint.memory import InMemorySaver
from langgraph.constants import START
from langgraph.graph import StateGraph
from langgraph.types import interrupt, Command

class State(TypedDict):
    """The graph state."""

    foo: str
    human_value: Optional[str]
    """Human value will be updated using an interrupt."""

def node(state: State):
    answer = interrupt(
        # This value will be sent to the client
        # as part of the interrupt information.
        "what is your age?"
    )
    print(f"> Received an input from the interrupt: {answer}")
    return {"human_value": answer}

builder = StateGraph(State)
builder.add_node("node", node)
builder.add_edge(START, "node")

# A checkpointer must be enabled for interrupts to work!
checkpointer = InMemorySaver()
graph = builder.compile(checkpointer=checkpointer)

config = {
    "configurable": {
        "thread_id": uuid.uuid4(),
    }
}

for chunk in graph.stream({"foo": "abc"}, config):
    print(chunk)

# > {'__interrupt__': (Interrupt(value='what is your age?', id='45fda8478b2ef754419799e10992af06', response_schema=None),)}

command = Command(resume="some input from a human!!!")

for chunk in graph.stream(Command(resume="some input from a human!!!"), config):
    print(chunk)

# > Received an input from the interrupt: some input from a human!!!
# > {'node': {'human_value': 'some input from a human!!!'}}
```

## 签名 {#signature}

```python
interrupt(
    value: Any,
    *,
    response_schema: dict[str, Any] | type | None = None,
) -> Any
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
|------|------|----------|-------------|
| `value` | `Any` | 是 | 图中断时要传给客户端的值。 |
| `response_schema` | `dict[str, Any] \| type \| None` | 否 | 可选。指定恢复时预期输入的数据结构，供客户端渲染带类型的表单。可以传入 JSON Schema `dict`（直接使用，不验证恢复值），也可以传入 Pydantic 模型类、`TypedDict` 或 dataclass。后三种会转换为 JSON Schema 提供给客户端，也用于验证恢复值；`interrupt` 返回验证后的对象（默认值：`None`）。 |

## 返回值 {#returns}

`Any`

在同一节点（准确说是同一任务）后续再次执行到此处时，返回为第一次调用提供的恢复值。如果传入的 `response_schema` 支持验证，则返回经验证的值。
