---
source: https://reference.langchain.com/python/langchain-core/prompts/structured/StructuredPrompt/from_messages_and_schema
title: from_messages_and_schema
kind: method
descriptionZh: 用多种格式的消息创建聊天提示模板。
qualifiedName: langchain_core.prompts.structured.StructuredPrompt.from_messages_and_schema
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/prompts/structured.py#L96
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

用多种格式的消息创建聊天提示模板。

## 签名 {#signature}

```python
@classmethod
def from_messages_and_schema(
    cls,
    messages: Sequence[MessageLikeRepresentation],
    schema: dict[str, Any] | type,
    **kwargs: Any,
) -> ChatPromptTemplate: ...
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| <span id="messages"></span>`messages` | `Sequence[MessageLikeRepresentation]` | 是 | 消息表示的序列。每条消息可表示为 `BaseMessagePromptTemplate`、`BaseMessage`、`(消息类型, 模板)` 二元组（例如 `("human", "{user_input}")`）、`(消息类, 模板)` 二元组，或 `("human", template)` 的字符串简写（例如 `"{user_input}"`）。 |
| <span id="schema"></span>`schema` | `dict[str, Any] \| type` | 是 | 表示函数调用的字典，或一个 Pydantic 模型。 |
| <span id="kwargs"></span>`**kwargs` | `Any` | 否 | 传给 `ChatModel.with_structured_output(schema, **kwargs)` 的其他关键字参数。 |

## 返回值 {#returns}

`ChatPromptTemplate`

结构化提示模板。

## 示例 {#examples}

从消息模板列表构造结构化提示模板。此源码示例引用了 Pydantic 的 `BaseModel`。

```python
from langchain_core.prompts import StructuredPrompt


class OutputSchema(BaseModel):
    name: str
    value: int


template = StructuredPrompt(
    [
        ("human", "Hello, how are you?"),
        ("ai", "I'm doing well, thanks!"),
        ("human", "That's good to hear."),
    ],
    OutputSchema,
)
```
