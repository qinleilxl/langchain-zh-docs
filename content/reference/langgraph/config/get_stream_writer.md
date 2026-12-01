---
source: https://reference.langchain.com/python/langgraph/config/get_stream_writer
title: get_stream_writer
kind: function
descriptionZh: 在节点或入口任务中获取当前运行的流写入器。
qualifiedName: langgraph.config.get_stream_writer
version: 1.2.22
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/langgraph/langgraph/config.py#L126
status: translated
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/langgraph/LICENSE
---

在图节点或入口任务运行时，获取 LangGraph 的 [`StreamWriter`](https://reference.langchain.com/python/langgraph/types/StreamWriter)。

可以从任一 [`StateGraph`](https://reference.langchain.com/python/langgraph/graph/state/StateGraph) 节点，或函数式 API 的 [`task`](https://reference.langchain.com/python/langgraph/func/task) 中调用。

**注意：Python 3.11 以下版本的异步运行**

如果你使用 Python 3.11 以下版本来异步运行 LangGraph，`get_stream_writer()` 将无法工作，因为它依赖 [`contextvar`](https://docs.python.org/3/library/contextvars.html) 传递上下文；这种传递从 [Python 3.11](https://docs.python.org/3/library/asyncio-task.html#asyncio.create_task) 起才可用。

## 签名 {#signature}

```python
get_stream_writer() -> StreamWriter
```

## 说明 {#description}

**与 StateGraph 一起使用：**

```python
from typing_extensions import TypedDict
from langgraph.graph import StateGraph, START
from langgraph.config import get_stream_writer

class State(TypedDict):
    foo: int

def my_node(state: State):
    my_stream_writer = get_stream_writer()
    my_stream_writer({"custom_data": "Hello!"})
    return {"foo": state["foo"] + 1}

graph = (
    StateGraph(State)
    .add_node(my_node)
    .add_edge(START, "my_node")
    .compile(store=store)
)

for chunk in graph.stream({"foo": 1}, stream_mode="custom"):
    print(chunk)
```

```pycon
{"custom_data": "Hello!"}
```

**与函数式 API 一起使用：**

```python
from langgraph.func import entrypoint, task
from langgraph.config import get_stream_writer

@task
def my_task(value: int):
    my_stream_writer = get_stream_writer()
    my_stream_writer({"custom_data": "Hello!"})
    return value + 1

@entrypoint(store=store)
def workflow(value: int):
    return my_task(value).result()

for chunk in workflow.stream(1, stream_mode="custom"):
    print(chunk)
```

```pycon
{"custom_data": "Hello!"}
```
