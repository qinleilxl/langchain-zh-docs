---
source: https://reference.langchain.com/python/langchain-core/messages/base/BaseMessage
title: BaseMessage
kind: class
descriptionZh: 聊天模型输入和输出消息的抽象基类。
qualifiedName: langchain_core.messages.base.BaseMessage
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/messages/base.py#L92
version: 1.8.0
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

`BaseMessage` 是聊天模型消息的抽象基类。常见的子类包括 [`HumanMessage`](https://reference.langchain.com/python/langchain-core/messages/human/HumanMessage)、[`AIMessage`](https://reference.langchain.com/python/langchain-core/messages/ai/AIMessage) 和 [`SystemMessage`](https://reference.langchain.com/python/langchain-core/messages/system/SystemMessage)。

## 签名 {#signature}

```python
BaseMessage(
    content: str | list[str | dict[Any, Any]] | None = None,
    content_blocks: list[types.ContentBlock] | None = None,
    **kwargs: Any,
)
```

## 参数 {#parameters}

可将 `content` 作为位置参数传入。提供 `content_blocks` 时，其值用作消息内容。虽然签名中两个参数都默认是 `None`，但基类仍要求最终的 `content` 是字符串或列表，并且要有消息类型 `type`。子类通常会设置 `type`。

| 参数 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `content` | `str \| list[str \| dict[Any, Any]] \| None` | `None` | 字符串，或由字符串和字典组成的列表。 |
| `content_blocks` | `list[types.ContentBlock] \| None` | `None` | 带类型的标准内容块。 |
| `**kwargs` | `Any` | 无 | 其他关键字参数，传给父类。 |

## 继承关系 {#extends}

- [`Serializable`](https://reference.langchain.com/python/langchain-core/serialization/serializable/Serializable)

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

### `content` {#member-content-0}

类型为 `str | list[str | dict[Any, Any]]`。保存消息的原始内容。

### `additional_kwargs` {#member-additional_kwargs-1}

类型为 `dict[Any, Any]`，默认为空字典。保存与消息相关的附加数据，例如模型提供商原样返回的工具调用。

### `response_metadata` {#member-response_metadata-2}

类型为 `dict[Any, Any]`，默认为空字典。可记录响应头、对数概率（logprobs）、token 用量、模型名称等。

### `type` {#member-type-3}

类型为 `str`。由消息类型确定，用于在反序列化时识别消息类型。

### `name` {#member-name-4}

类型为 `str | None`，默认 `None`。可读的消息名称，是否使用由模型实现决定。

### `id` {#member-id-5}

类型为 `str | None`，默认 `None`。可选的消息唯一标识符，最好由创建消息的提供商或模型设置。

### `model_config` {#member-model_config-6}

Pydantic 模型配置为 `ConfigDict(extra="allow")`，允许额外字段。

### `content_blocks` {#member-content_blocks-7}

类型为 `list[types.ContentBlock]`。从消息内容得到标准内容块。纯文本转为文本块，无法识别的提供商格式保留为 `non_standard` 块。自 `langchain-core` 1.0.0 提供。

### `text` {#member-text-8}

类型为 `TextAccessor`（`str` 的子类）。只有纯文本和 `type="text"` 的内容块会计入结果。自 `langchain-core` 1.0.0 起，`message.text()` 逐步弃用，计划在 2.0.0 移除。请读属性 `message.text`。

## 方法 {#methods}

### `is_lc_serializable` {#member-is_lc_serializable-0}

```python
@classmethod
def is_lc_serializable(cls) -> bool: ...
```

返回 `True`，表示消息可由 LangChain 序列化。

[英文方法参考](https://reference.langchain.com/python/langchain-core/messages/base/BaseMessage/is_lc_serializable)

### `get_lc_namespace` {#member-get_lc_namespace-1}

```python
@classmethod
def get_lc_namespace(cls) -> list[str]: ...
```

返回 LangChain 对象的命名空间 `["langchain", "schema", "messages"]`。

[英文方法参考](https://reference.langchain.com/python/langchain-core/messages/base/BaseMessage/get_lc_namespace)

### `pretty_repr` {#member-pretty_repr-2}

```python
def pretty_repr(self, html: bool = False) -> str: ...
```

返回便于阅读的消息表示。设 `html=True` 时用 HTML 格式。

[英文方法参考](https://reference.langchain.com/python/langchain-core/messages/base/BaseMessage/pretty_repr)

### `pretty_print` {#member-pretty_print-3}

```python
def pretty_print(self) -> None: ...
```

打印便于阅读的消息表示。

[英文方法参考](https://reference.langchain.com/python/langchain-core/messages/base/BaseMessage/pretty_print)
