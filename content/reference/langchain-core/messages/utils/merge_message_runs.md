---
source: https://reference.langchain.com/python/langchain-core/messages/utils/merge_message_runs
title: merge_message_runs
kind: function
descriptionZh: 合并相邻的同类型消息。
qualifiedName: langchain_core.messages.utils.merge_message_runs
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/messages/utils.py#L1014
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

合并相邻的同类型消息。

**说明**

不会合并 `ToolMessage`：每条这类消息都有一个独立的工具调用 ID，不能合并。

## 签名 {#signature}

```python
def merge_message_runs(
    messages: Iterable[MessageLikeRepresentation] | PromptValue,
    *,
    chunk_separator: str='\n',
) -> list[BaseMessage]: ...
```

## 说明 {#description}

**示例：**

```python
from langchain_core.messages import (
    merge_message_runs,
    AIMessage,
    HumanMessage,
    SystemMessage,
    ToolCall,
)

messages = [
    SystemMessage("you're a good assistant."),
    HumanMessage(
        "what's your favorite color",
        id="foo",
    ),
    HumanMessage(
        "wait your favorite food",
        id="bar",
    ),
    AIMessage(
        "my favorite colo",
        tool_calls=[
            ToolCall(
                name="blah_tool", args={"x": 2}, id="123", type="tool_call"
            )
        ],
        id="baz",
    ),
    AIMessage(
        [{"type": "text", "text": "my favorite dish is lasagna"}],
        tool_calls=[
            ToolCall(
                name="blah_tool",
                args={"x": -10},
                id="456",
                type="tool_call",
            )
        ],
        id="blur",
    ),
]

merge_message_runs(messages)
```

```python
[
    SystemMessage("you're a good assistant."),
    HumanMessage(
        "what's your favorite color\\n"
        "wait your favorite food", id="foo",
    ),
    AIMessage(
        [
            "my favorite colo",
            {"type": "text", "text": "my favorite dish is lasagna"}
        ],
        tool_calls=[
            ToolCall({
                "name": "blah_tool",
                "args": {"x": 2},
                "id": "123",
                "type": "tool_call"
            }),
            ToolCall({
                "name": "blah_tool",
                "args": {"x": -10},
                "id": "456",
                "type": "tool_call"
            })
        ]
        id="baz"
    ),
]

```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| <span id="messages"></span>`messages` | `Iterable[MessageLikeRepresentation] \| PromptValue` | 是 | 要合并的类消息对象序列。 |
| <span id="chunk_separator"></span>`chunk_separator` | `str` | 否 | 合并消息分块时在其间插入的字符串。 默认值：`'\n'`。 |

## 返回值 {#returns}

`list[BaseMessage]`

由 `BaseMessage` 组成的列表，其中连续出现的同类型消息归并成一条。

如果合并的两条消息内容都是字符串，默认使用换行符将字符串拼接起来。可通过 `chunk_separator` 指定要插入各分块之间的任意字符串。

只要其中一条消息的内容是内容块列表，合并后的内容就是内容块列表。
