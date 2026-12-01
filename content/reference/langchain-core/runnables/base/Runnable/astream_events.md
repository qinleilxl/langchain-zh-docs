---
source: https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/astream_events
title: astream_events
kind: method
descriptionZh: 异步生成 Runnable 的实时执行事件。
qualifiedName: langchain_core.runnables.base.Runnable.astream_events
version: 1.8.0
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/runnables/base.py#L1432
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

返回一个事件迭代器，用于实时跟踪 `Runnable` 的执行进度。事件也可能来自中间步骤。

## 事件结构 {#event-schema}

`StreamEvent` 是一个字典，包含以下字段：

- `event`：事件名称，格式为 `on_[runnable_type]_(start|stream|end)`。
- `name`：生成事件的 `Runnable` 名称。
- `run_id`：本次运行的随机标识符。父步骤调用子步骤时，子步骤获得自己的唯一标识符。
- `parent_ids`：从根步骤到直接父步骤的标识符；根步骤为空列表。此字段在 v2 中有值，v1 返回空列表。
- `tags`、`metadata`：生成该事件的 `Runnable` 的标签与元数据。
- `data`：事件携带的数据，具体取决于事件类型。

以下是 v2 标准事件示例，省略了元数据。

| event                  | name                 | chunk                               | input                                             | output                                              |
| ---------------------- | -------------------- | ----------------------------------- | ------------------------------------------------- | --------------------------------------------------- |
| `on_chat_model_start`  | `'[model name]'`     |                                     | `{"messages": [[SystemMessage, HumanMessage]]}`   |                                                     |
| `on_chat_model_stream` | `'[model name]'`     | `AIMessageChunk(content="hello")`   |                                                   |                                                     |
| `on_chat_model_end`    | `'[model name]'`     |                                     | `{"messages": [[SystemMessage, HumanMessage]]}`   | `AIMessageChunk(content="hello world")`             |
| `on_llm_start`         | `'[model name]'`     |                                     | `{'input': 'hello'}`                              |                                                     |
| `on_llm_stream`        | `'[model name]'`     | `'Hello' `                          |                                                   |                                                     |
| `on_llm_end`           | `'[model name]'`     |                                     | `'Hello human!'`                                  |                                                     |
| `on_chain_start`       | `'format_docs'`      |                                     |                                                   |                                                     |
| `on_chain_stream`      | `'format_docs'`      | `'hello world!, goodbye world!'`    |                                                   |                                                     |
| `on_chain_end`         | `'format_docs'`      |                                     | `[Document(...)]`                                 | `'hello world!, goodbye world!'`                    |
| `on_tool_start`        | `'some_tool'`        |                                     | `{"x": 1, "y": "2"}`                              |                                                     |
| `on_tool_end`          | `'some_tool'`        |                                     |                                                   | `{"x": 1, "y": "2"}`                                |
| `on_retriever_start`   | `'[retriever name]'` |                                     | `{"query": "hello"}`                              |                                                     |
| `on_retriever_end`     | `'[retriever name]'` |                                     | `{"query": "hello"}`                              | `[Document(...), ..]`                               |
| `on_prompt_start`      | `'[template_name]'`  |                                     | `{"question": "hello"}`                           |                                                     |
| `on_prompt_end`        | `'[template_name]'`  |                                     | `{"question": "hello"}`                           | `ChatPromptValue(messages: [SystemMessage, ...])`   |

除标准事件外，还可以分发自定义事件（v1 不返回自定义事件）。自定义事件的 `name` 由用户指定，`data` 可以是任意值，推荐能序列化为 JSON。

**标准事件示例中的定义**

```python
def format_docs(docs: list[Document]) -> str:
    '''Format the docs.'''
    return ", ".join([doc.page_content for doc in docs])

format_docs = RunnableLambda(format_docs)
```

```python
@tool
def some_tool(x: int, y: str) -> dict:
    '''Some_tool.'''
    return {"x": x, "y": y}
```

```python
template = ChatPromptTemplate.from_messages(
    [
        ("system", "You are Cat Agent 007"),
        ("human", "{question}"),
    ]
).with_config({"run_name": "my_template", "tags": ["my_template"]})
```

**分发自定义事件**

```python
from langchain_core.runnables import RunnableLambda

async def reverse(s: str) -> str:
    return s[::-1]

chain = RunnableLambda(func=reverse)

events = [
    event async for event in chain.astream_events("hello", version="v2")
]

# Will produce the following events
# (run_id, and parent_ids has been omitted for brevity):
[
    {
        "data": {"input": "hello"},
        "event": "on_chain_start",
        "metadata": {},
        "name": "reverse",
        "tags": [],
    },
    {
        "data": {"chunk": "olleh"},
        "event": "on_chain_stream",
        "metadata": {},
        "name": "reverse",
        "tags": [],
    },
    {
        "data": {"output": "olleh"},
        "event": "on_chain_end",
        "metadata": {},
        "name": "reverse",
        "tags": [],
    },
]
```

```python
from langchain_core.callbacks.manager import (
    adispatch_custom_event,
)
from langchain_core.runnables import RunnableLambda, RunnableConfig
import asyncio

async def slow_thing(some_input: str, config: RunnableConfig) -> str:
    """Do something that takes a long time."""
    await asyncio.sleep(1) # Placeholder for some slow operation
    await adispatch_custom_event(
        "progress_event",
        {"message": "Finished step 1 of 3"},
        config=config
    )
    await asyncio.sleep(1) # Placeholder for some slow operation
    await adispatch_custom_event(
        "progress_event",
        {"message": "Finished step 2 of 3"},
        config=config
    )
    await asyncio.sleep(1) # Placeholder for some slow operation
    return "Done"

slow_thing = RunnableLambda(slow_thing)

async for event in slow_thing.astream_events("some_input", version="v2"):
    print(event)
```

## 签名 {#signature}

```python
astream_events(
    self,
    input: Any,
    config: RunnableConfig | None = None,
    *,
    version: Literal['v1', 'v2', 'v3'] = 'v2',
    include_names: Sequence[str] | None = None,
    include_types: Sequence[str] | None = None,
    include_tags: Sequence[str] | None = None,
    exclude_names: Sequence[str] | None = None,
    exclude_types: Sequence[str] | None = None,
    exclude_tags: Sequence[str] | None = None,
    **kwargs: Any,
) -> AsyncIterator[StreamEvent] | Awaitable[Any]
```

## 参数 {#parameters}

| 参数 | 类型 | 必需 | 说明 |
| --- | --- | --- | --- |
| `input` | `Any` | 是 | 传给 `Runnable` 的输入。 |
| `config` | `RunnableConfig \| None` | 否 | 用于运行 `Runnable` 的配置。 默认： `None`。 |
| `version` | `Literal['v1', 'v2', 'v3']` | 否 | 使用的模式版本：`'v1'`、`'v2'` 或 `'v3'`。通常使用默认的 `'v2'`，它产生 `StreamEvent` 字典并支持自定义事件。`'v3'` 采用以内容块为中心、带类型的流式协议；仅实现了该协议的子类支持，如 `BaseChatModel` 和 `langgraph.CompiledGraph`。其他类会抛出 `NotImplementedError`。v3 为测试版，返回形态请见子类文档。v1 仅为向后兼容保留；自定义事件只出现在 v2 和 v3 中。 默认： `'v2'`。 |
| `include_names` | `Sequence[str] \| None` | 否 | 仅包含名称匹配的 `Runnable` 事件。 默认： `None`。 |
| `include_types` | `Sequence[str] \| None` | 否 | 仅包含类型匹配的 `Runnable` 事件。 默认： `None`。 |
| `include_tags` | `Sequence[str] \| None` | 否 | 仅包含标签匹配的 `Runnable` 事件。 默认： `None`。 |
| `exclude_names` | `Sequence[str] \| None` | 否 | 排除名称匹配的 `Runnable` 事件。 默认： `None`。 |
| `exclude_types` | `Sequence[str] \| None` | 否 | 排除类型匹配的 `Runnable` 事件。 默认： `None`。 |
| `exclude_tags` | `Sequence[str] \| None` | 否 | 排除标签匹配的 `Runnable` 事件。 默认： `None`。 |
| `**kwargs` | `Any` | 否 | 传给 `Runnable` 的其他关键字参数。 |
