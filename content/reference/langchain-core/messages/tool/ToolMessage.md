---
source: https://reference.langchain.com/python/langchain-core/messages/tool/ToolMessage
title: ToolMessage
kind: class
descriptionZh: 将工具执行结果传回聊天模型的消息。
qualifiedName: langchain_core.messages.tool.ToolMessage
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/messages/tool.py#L26
version: 1.8.0
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

工具调用的结果通常放在 `content` 中。消息使用 `tool_call_id` 将结果与对应的请求关联，尤其适合模型并行请求多个工具的场景。

## 签名 {#signature}

```python
ToolMessage(
    content: str | list[str | dict[Any, Any]] | None = None,
    content_blocks: list[types.ContentBlock] | None = None,
    **kwargs: Any,
)
```

## 示例 {#description}

把工具调用的结果 `42` 返回给模型。

```python
from langchain_core.messages import ToolMessage

ToolMessage(content="42", tool_call_id="call_Jja7J89XsjrOLA5r!MEOW!SL")
```

只把标准输出传给模型，把完整的工具输出保存在 `artifact` 中。

```python
from langchain_core.messages import ToolMessage

tool_output = {
    "stdout": "From the graph we can see that the correlation between "
    "x and y is ...",
    "stderr": None,
    "artifacts": {"type": "image", "base64_data": "/9j/4gIcSU..."},
}

ToolMessage(
    content=tool_output["stdout"],
    artifact=tool_output,
    tool_call_id="call_Jja7J89XsjrOLA5r!MEOW!SL",
)
```

## 参数 {#parameters}

可将 `content` 作为位置参数传入。提供 `content_blocks` 时，构造函数使用它作为消息内容。

| 参数 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `content` | `str \| list[str \| dict[Any, Any]] \| None` | `None` | 字符串，或由字符串和字典组成的列表。 |
| `content_blocks` | `list[types.ContentBlock] \| None` | `None` | 带类型的标准内容块。 |
| `**kwargs` | `Any` | 无 | 接收消息的其他字段。需要提供 `tool_call_id`，还可按需提供 `artifact` 或 `status`。 |

## 继承关系 {#extends}

- [`BaseMessage`](https://reference.langchain.com/python/langchain-core/messages/base/BaseMessage)
- [`ToolOutputMixin`](https://reference.langchain.com/python/langchain-core/messages/tool/ToolOutputMixin)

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

### `tool_call_id` {#member-tool_call_id-0}

必填字段，类型为 `str`。对应的工具调用标识符。

### `type` {#member-type-1}

类型为 `Literal["tool"]`，默认 `"tool"`。序列化用的消息类型标识。

### `artifact` {#member-artifact-2}

类型为 `Any`，默认 `None`。保留不打算发送给模型的数据。例如，在 `content` 里只传摘要，而应用的其他代码需要完整输出。

### `status` {#member-status-3}

类型为 `Literal["success", "error"]`，默认 `"success"`。工具调用状态。

### `additional_kwargs` {#member-additional_kwargs-4}

类型为 `dict[Any, Any]`，默认为空字典。为兼容基类而保留，此类目前不使用。

### `response_metadata` {#member-response_metadata-5}

类型为 `dict[Any, Any]`，默认为空字典。为兼容基类而保留，此类目前不使用。

## 方法 {#methods}

### `coerce_args` {#member-coerce_args-0}

```python
@classmethod
def coerce_args(cls, values: dict[str, Any]) -> dict[str, Any]: ...
```

Pydantic 校验方法，将消息内容转换为字符串或列表（元素为字符串或字典），并将 UUID、整数或浮点形式的 `tool_call_id` 转成字符串。

[英文方法参考](https://reference.langchain.com/python/langchain-core/messages/tool/ToolMessage/coerce_args)
