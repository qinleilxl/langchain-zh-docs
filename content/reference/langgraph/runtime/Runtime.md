---
source: https://reference.langchain.com/python/langgraph/runtime/Runtime
title: Runtime
kind: class
descriptionZh: 图节点与中间件可访问的本次运行上下文、存储和其他实用工具。
qualifiedName: langgraph.runtime.Runtime
version: 1.2.22
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/langgraph/langgraph/runtime.py#L124
status: translated
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/langgraph/LICENSE
---

汇集本次运行的上下文和其他运行时工具的便捷类。

图节点和中间件会收到注入的 `Runtime` 对象，可用它访问 `context`、`store`、`stream_writer`、`previous` 和 `execution_info`。

**注意：读取 `config`**

`Runtime` 不包含 `config`。要读取 `RunnableConfig`，建议在节点函数中声明 `config: RunnableConfig` 以直接注入，也可以使用 `langgraph.config` 中的 `get_config()`。

**注意**
`langgraph.prebuilt` 中的 `ToolRuntime` 是一个面向工具的子类，功能与 `Runtime` 类似。二者都有 `context`、`store` 和 `stream_writer`，而 `ToolRuntime` 还提供 `config`、`state`、`tool_call_id` 等工具专用属性。

自 v0.6.0 起提供。

**示例**

```python
from typing import TypedDict
from langgraph.graph import StateGraph
from dataclasses import dataclass
from langgraph.runtime import Runtime
from langgraph.store.memory import InMemoryStore

@dataclass
class Context:  # (1)!
    user_id: str

class State(TypedDict, total=False):
    response: str

store = InMemoryStore()  # (2)!
store.put(("users",), "user_123", {"name": "Alice"})

def personalized_greeting(state: State, runtime: Runtime[Context]) -> State:
    '''Generate personalized greeting using runtime context and store.'''
    user_id = runtime.context.user_id  # (3)!
    name = "unknown_user"
    if runtime.store:
        if memory := runtime.store.get(("users",), user_id):
            name = memory.value["name"]

    response = f"Hello {name}! Nice to see you again."
    return {"response": response}

graph = (
    StateGraph(state_schema=State, context_schema=Context)
    .add_node("personalized_greeting", personalized_greeting)
    .set_entry_point("personalized_greeting")
    .set_finish_point("personalized_greeting")
    .compile(store=store)
)

result = graph.invoke({}, context=Context(user_id="user_123"))
print(result)
# > {'response': 'Hello Alice! Nice to see you again.'}
```

1. 为运行时上下文定义结构。
2. 创建存储，用于持久保存记忆和其他信息。
3. 通过运行时上下文读取 `user_id`。

## 签名 {#signature}

```python
Runtime(
    self,
    *,
    context: ContextT = None,
    store: BaseStore | None = None,
    stream_writer: StreamWriter = _no_op_stream_writer,
    heartbeat: Callable[[], None] = _no_op_heartbeat,
    previous: Any = None,
    execution_info: ExecutionInfo | None = None,
    server_info: ServerInfo | None = None,
    control: RunControl | None = None,
)
```

## 继承 {#extends}

- `Generic[ContextT]`

## 构造函数 {#constructors}

```python
__init__(
    self,
    *,
    context: ContextT = None,
    store: BaseStore | None = None,
    stream_writer: StreamWriter = _no_op_stream_writer,
    heartbeat: Callable[[], None] = _no_op_heartbeat,
    previous: Any = None,
    execution_info: ExecutionInfo | None = None,
    server_info: ServerInfo | None = None,
    control: RunControl | None = None,
) -> None
```

| 名称 | 类型 |
|------|------|
| `context` | `ContextT` |
| `store` | `BaseStore \| None` |
| `stream_writer` | `StreamWriter` |
| `heartbeat` | `Callable[[], None]` |
| `previous` | `Any` |
| `execution_info` | `ExecutionInfo \| None` |
| `server_info` | `ServerInfo \| None` |
| `control` | `RunControl \| None` |


## 属性 {#properties}

- `context`
- `store`
- `stream_writer`
- `heartbeat`
- `previous`
- `execution_info`
- `server_info`
- `control`
- `drain_requested`
- `drain_reason`

## 方法 {#methods}

- [`merge()`](https://reference.langchain.com/python/langgraph/runtime/Runtime/merge)
- [`override()`](https://reference.langchain.com/python/langgraph/runtime/Runtime/override)
- [`patch_execution_info()`](https://reference.langchain.com/python/langgraph/runtime/Runtime/patch_execution_info)
