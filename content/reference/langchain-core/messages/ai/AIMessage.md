---
source: https://reference.langchain.com/python/langchain-core/messages/ai/AIMessage
title: AIMessage
kind: class
descriptionZh: 聊天模型对提示的响应。
qualifiedName: langchain_core.messages.ai.AIMessage
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/messages/ai.py#L160
version: 1.8.0
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

聊天模型收到提示后，通常返回 `AIMessage`。它包含模型返回的原始内容，以及 LangChain 统一表示的工具调用、用量元数据等字段。

## 签名 {#signature}

```python
AIMessage(
    content: str | list[str | dict[Any, Any]] | None = None,
    content_blocks: list[types.ContentBlock] | None = None,
    **kwargs: Any,
)
```

## 参数 {#parameters}

提供 `content_blocks` 时，它会作为消息内容保存。如果没有显式传入 `tool_calls`，构造函数也会从这些内容块中提取 `type="tool_call"` 的调用。

| 参数 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `content` | `str \| list[str \| dict[Any, Any]] \| None` | `None` | 字符串，或由字符串和字典组成的列表。 |
| `content_blocks` | `list[types.ContentBlock] \| None` | `None` | 带类型的标准内容块。 |
| `**kwargs` | `Any` | 无 | 其他关键字参数，传给父类。 |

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

### `tool_calls` {#member-tool_calls-0}

类型为 `list[ToolCall]`，默认为空列表。与该消息关联的工具调用。详见 [`ToolCall`](https://reference.langchain.com/python/langchain-core/messages/tool/ToolCall)。

### `invalid_tool_calls` {#member-invalid_tool_calls-1}

类型为 `list[InvalidToolCall]`，默认为空列表。解析失败的工具调用。

### `usage_metadata` {#member-usage_metadata-2}

类型为 `UsageMetadata | None`，默认 `None`。记录 token 数等标准化用量信息，详见 [`UsageMetadata`](https://reference.langchain.com/python/langchain-core/messages/ai/UsageMetadata)。

### `type` {#member-type-3}

类型为 `Literal["ai"]`，默认 `"ai"`。反序列化用的类型标识。

### `lc_attributes` {#member-lc_attributes-4}

类型为 `dict[str, Any]`。用于序列化的属性包括 `tool_calls` 和 `invalid_tool_calls`，即使它们来自其他初始化参数。

### `content_blocks` {#member-content_blocks-5}

类型为 `list[types.ContentBlock]`。以标准内容块表示模型响应。对于已知提供商，优先使用其格式转换器，否则尽可能解析。

## 方法 {#methods}

### `pretty_repr` {#member-pretty_repr-0}

```python
def pretty_repr(self, html: bool = False) -> str: ...
```

返回便于阅读的消息表示，并附上工具调用摘要。设 `html=True` 时使用 HTML 格式。

[英文方法参考](https://reference.langchain.com/python/langchain-core/messages/ai/AIMessage/pretty_repr)
