---
source: https://reference.langchain.com/python/langchain-core/messages/utils/filter_messages
title: filter_messages
kind: function
descriptionZh: 根据 `name`、`type` 或 `id` 筛选消息。
qualifiedName: langchain_core.messages.utils.filter_messages
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/messages/utils.py#L869
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

根据 `name`、`type` 或 `id` 筛选消息。

## 签名 {#signature}

```python
def filter_messages(
    messages: Iterable[MessageLikeRepresentation] | PromptValue,
    *,
    include_names: Sequence[str] | None=None,
    exclude_names: Sequence[str] | None=None,
    include_types: Sequence[str | type[BaseMessage]] | None=None,
    exclude_types: Sequence[str | type[BaseMessage]] | None=None,
    include_ids: Sequence[str] | None=None,
    exclude_ids: Sequence[str] | None=None,
    exclude_tool_calls: Sequence[str] | bool | None=None,
) -> list[BaseMessage]: ...
```

## 说明 {#description}

**示例：**

```python
from langchain_core.messages import (
    filter_messages,
    AIMessage,
    HumanMessage,
    SystemMessage,
)

messages = [
    SystemMessage("you're a good assistant."),
    HumanMessage("what's your name", id="foo", name="example_user"),
    AIMessage("steve-o", id="bar", name="example_assistant"),
    HumanMessage(
        "what's your favorite color",
        id="baz",
    ),
    AIMessage(
        "silicon blue",
        id="blah",
    ),
]

filter_messages(
    messages,
    include_names=("example_user", "example_assistant"),
    include_types=("system",),
    exclude_ids=("bar",),
)
```

```python
[
    SystemMessage("you're a good assistant."),
    HumanMessage("what's your name", id="foo", name="example_user"),
]
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| <span id="messages"></span>`messages` | `Iterable[MessageLikeRepresentation] \| PromptValue` | 是 | 要筛选的类消息对象序列。 |
| <span id="include_names"></span>`include_names` | `Sequence[str] \| None` | 否 | 要保留的消息名称。 默认值：`None`。 |
| <span id="exclude_names"></span>`exclude_names` | `Sequence[str] \| None` | 否 | 要排除的消息名称。 默认值：`None`。 |
| <span id="include_types"></span>`include_types` | `Sequence[str \| type[BaseMessage]] \| None` | 否 | 要保留的消息类型。可使用字符串标识（例如 `'system'`、`'human'`、`'ai'`），也可使用 `BaseMessage` 的子类（例如 `SystemMessage`、`HumanMessage`、`AIMessage`）。 默认值：`None`。 |
| <span id="exclude_types"></span>`exclude_types` | `Sequence[str \| type[BaseMessage]] \| None` | 否 | 要排除的消息类型。可使用字符串标识（例如 `'system'`、`'human'`、`'ai'`），也可使用 `BaseMessage` 的子类（例如 `SystemMessage`、`HumanMessage`、`AIMessage`）。 默认值：`None`。 |
| <span id="include_ids"></span>`include_ids` | `Sequence[str] \| None` | 否 | 要保留的消息 ID。 默认值：`None`。 |
| <span id="exclude_ids"></span>`exclude_ids` | `Sequence[str] \| None` | 否 | 要排除的消息 ID。 默认值：`None`。 |
| <span id="exclude_tool_calls"></span>`exclude_tool_calls` | `Sequence[str] \| bool \| None` | 否 | 要排除的工具调用 ID。设为 `True` 时，排除所有包含工具调用的 `AIMessage` 以及所有 `ToolMessage`。传入 ID 序列时，排除工具调用 ID 在序列中的 `ToolMessage`，并从 `AIMessage.tool_calls` 中删除匹配项。如果某条 AI 消息的所有工具调用都被删除，则排除整条消息。 默认值：`None`。 |

## 返回值 {#returns}

`list[BaseMessage]`

返回符合至少一个包含条件（`include_*`）且不符合任何排除条件（`exclude_*`）的消息列表。

如果没有设置任何包含条件，则保留所有未明确排除的消息。

## 异常 {#raises}

- `ValueError`：传入的两个参数互不兼容。
