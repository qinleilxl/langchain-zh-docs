---
source: https://reference.langchain.com/python/langchain-core/messages/utils/convert_to_openai_messages
title: convert_to_openai_messages
kind: function
descriptionZh: 将 LangChain 消息转换为 OpenAI 格式的消息字典。
qualifiedName: langchain_core.messages.utils.convert_to_openai_messages
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/messages/utils.py#L1562
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

将 LangChain 消息转换为 OpenAI 格式的消息字典。

## 签名 {#signature}

```python
def convert_to_openai_messages(
    messages: MessageLikeRepresentation | Sequence[MessageLikeRepresentation],
    *,
    text_format: Literal['string', 'block']='string',
    include_id: bool=False,
    pass_through_unknown_blocks: bool=True,
) -> dict[str, Any] | list[dict[str, Any]]: ...
```

## 说明 {#description}

**示例：**

```python
from langchain_core.messages import (
    convert_to_openai_messages,
    AIMessage,
    SystemMessage,
    ToolMessage,
)

messages = [
    SystemMessage([{"type": "text", "text": "foo"}]),
    {
        "role": "user",
        "content": [
            {"type": "text", "text": "what's in this"},
            {
                "type": "image_url",
                "image_url": {"url": "data:image/png;base64,'/9j/4AAQSk'"},
            },
        ],
    },
    AIMessage(
        "",
        tool_calls=[
            {
                "name": "analyze",
                "args": {"baz": "buz"},
                "id": "1",
                "type": "tool_call",
            }
        ],
    ),
    ToolMessage("foobar", tool_call_id="1", name="bar"),
    {"role": "assistant", "content": "that's nice"},
]
oai_messages = convert_to_openai_messages(messages)
# -> [
#   {'role': 'system', 'content': 'foo'},
#   {'role': 'user', 'content': [{'type': 'text', 'text': 'what's in this'}, {'type': 'image_url', 'image_url': {'url': "data:image/png;base64,'/9j/4AAQSk'"}}]},
#   {'role': 'assistant', 'tool_calls': [{'type': 'function', 'id': '1','function': {'name': 'analyze', 'arguments': '{"baz": "buz"}'}}], 'content': ''},
#   {'role': 'tool', 'name': 'bar', 'content': 'foobar'},
#   {'role': 'assistant', 'content': 'that's nice'}
# ]
```

**自 `langchain-core` 0.3.11 起提供**

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| <span id="messages"></span>`messages` | `MessageLikeRepresentation \| Sequence[MessageLikeRepresentation]` | 是 | 单个类消息对象或这类对象的可迭代集合；内容可以使用 OpenAI、Anthropic、Bedrock Converse 或 Vertex AI 格式。 |
| <span id="text_format"></span>`text_format` | `Literal['string', 'block']` | 否 | 指定如何格式化字符串或文本块内容。`'string'`：如果内容已经是字符串，则原样保留。如果消息只包含 `'text'` 类型的内容块，则用换行符拼接成一个字符串；只要其中有非 `'text'` 类型的内容块，就将所有块保留为字典。`'block'`：如果内容是字符串，转换为只包含一个 `'text'` 内容块的列表。如果消息已经由内容块组成，则原样保留。 默认值：`'string'`。 |
| <span id="include_id"></span>`include_id` | `bool` | 否 | 如果源消息带有 ID，是否将这些 ID 写入 OpenAI 格式的消息。 默认值：`False`。 |
| <span id="pass_through_unknown_blocks"></span>`pass_through_unknown_blocks` | `bool` | 否 | 是否在输出中保留未知格式的内容块。设为 `False` 时，遇到未知内容块会引发异常。 默认值：`True`。 |

## 返回值 {#returns}

`dict[str, Any] | list[dict[str, Any]]`

返回类型取决于输入类型：

## 相关指南 {#related-docs}

- [对智能体的新版本运行回测](https://docs.langchain.com/langsmith/run-backtests-new-agent)

## 返回形式 {#return-shape}

- `dict`：传入一个类消息对象时，返回一个 OpenAI 格式的消息字典。
- `list[dict]`：传入类消息对象序列时，返回由 OpenAI 格式的消息字典组成的列表。

## 异常 {#raises}

- `ValueError`：`text_format` 的值无法识别，或消息内容块缺少预期的键。
