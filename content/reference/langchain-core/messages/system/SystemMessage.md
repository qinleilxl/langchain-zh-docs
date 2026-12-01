---
source: https://reference.langchain.com/python/langchain-core/messages/system/SystemMessage
title: SystemMessage
kind: class
descriptionZh: 用于设定模型行为的系统消息。通常作为输入消息序列的第一条消息。
qualifiedName: langchain_core.messages.system.SystemMessage
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/messages/system.py#L9
version: 1.8.0
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

用于设定模型行为的系统消息。通常作为输入消息序列的第一条消息。

## 签名 {#signature}

```python
SystemMessage(
    content: str | list[str | dict[Any, Any]] | None = None,
    content_blocks: list[types.ContentBlock] | None = None,
    **kwargs: Any,
)
```

## 示例 {#description}

以下示例将系统消息和用户消息一起传给聊天模型。代码中的 `model` 需要替换为已初始化的聊天模型。

```python
from langchain_core.messages import HumanMessage, SystemMessage

messages = [
    SystemMessage(content="You are a helpful assistant! Your name is Bob."),
    HumanMessage(content="What is your name?"),
]

# Define a chat model and invoke it with the messages
print(model.invoke(messages))
```

## 参数 {#parameters}

可将 `content` 作为位置参数传入。提供 `content_blocks` 时，构造函数使用它作为消息内容。

| 参数 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `content` | `str \| list[str \| dict[Any, Any]] \| None` | `None` | 字符串，或由字符串和字典组成的列表。 |
| `content_blocks` | `list[types.ContentBlock] \| None` | `None` | 带类型的标准内容块。 |
| `**kwargs` | `Any` | 无 | 其他关键字参数，例如可选的消息名称 `name` 或 ID `id`。参见 [`BaseMessage`](https://reference.langchain.com/python/langchain-core/messages/base/BaseMessage)。 |

## 继承关系 {#extends}

- [`BaseMessage`](https://reference.langchain.com/python/langchain-core/messages/base/BaseMessage)

## 构造函数 {#constructors}

### `__init__` {#member-__init__-0}

```python
def __init__(
    self,
    content: str | list[str | dict[Any, Any]] | None = None,
    content_blocks: list[types.ContentBlock] | None = None,
    **kwargs: Any,
) -> None: ...
```

## 属性 {#properties}

### `type` {#member-type-0}

类型为 `Literal["system"]`，默认 `"system"`。序列化使用的消息类型标识。
