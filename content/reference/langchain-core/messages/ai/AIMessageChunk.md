---
source: https://reference.langchain.com/python/langchain-core/messages/ai/AIMessageChunk
title: AIMessageChunk
kind: class
descriptionZh: 聊天模型流式输出的消息片段。
qualifiedName: langchain_core.messages.ai.AIMessageChunk
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/messages/ai.py#L418
version: 1.8.0
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

流式响应返回 `AIMessageChunk`。可用 `+` 合并片段。工具调用参数在流中可能以多个文本片段传输，参见 [`ToolCallChunk`](https://reference.langchain.com/python/langchain-core/messages/tool/ToolCallChunk)。

## 签名 {#signature}

```python
AIMessageChunk(
    content: str | list[str | dict[Any, Any]] | None = None,
    content_blocks: list[types.ContentBlock] | None = None,
    **kwargs: Any,
)
```

## 参数 {#parameters}

可将 `content` 作为位置参数传入。提供 `content_blocks` 时，构造函数使用它作为消息内容。

| 参数 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `content` | `str \| list[str \| dict[Any, Any]] \| None` | `None` | 字符串，或由字符串和字典组成的列表。 |
| `content_blocks` | `list[types.ContentBlock] \| None` | `None` | 带类型的标准内容块。 |
| `**kwargs` | `Any` | 无 | 其他关键字参数，由 [`AIMessage`](https://reference.langchain.com/python/langchain-core/messages/ai/AIMessage) 处理。 |

## 继承关系 {#extends}

- [`AIMessage`](https://reference.langchain.com/python/langchain-core/messages/ai/AIMessage)
- [`BaseMessageChunk`](https://reference.langchain.com/python/langchain-core/messages/base/BaseMessageChunk)

## 属性 {#properties}

### `type` {#member-type-0}

类型为 `Literal["AIMessageChunk"]`，默认 `"AIMessageChunk"`。反序列化时据此区分消息片段和完整消息。

### `tool_call_chunks` {#member-tool_call_chunks-1}

类型为 `list[ToolCallChunk]`，默认为空列表。记录与消息关联的工具调用片段，详见 [`ToolCallChunk`](https://reference.langchain.com/python/langchain-core/messages/tool/ToolCallChunk)。

### `chunk_position` {#member-chunk_position-2}

类型为 `Literal["last"] | None`，默认 `None`。若合并片段时包含标为 `"last"` 的片段，聚合消息会把工具调用片段解析为 `tool_calls`。

### `lc_attributes` {#member-lc_attributes-3}

类型为 `dict[str, Any]`。序列化的派生属性包括 `tool_calls` 和 `invalid_tool_calls`。

### `content_blocks` {#member-content_blocks-4}

类型为 `list[types.ContentBlock]`。从流式消息片段提取标准内容块；尚未聚合完成的工具调用仍可保留为片段。

## 方法 {#methods}

### `init_tool_calls` {#member-init_tool_calls-0}

```python
def init_tool_calls(self) -> Self: ...
```

Pydantic 校验方法，根据工具调用片段初始化工具调用。工具调用片段格式无效时可能抛出 `ValueError`。

[英文方法参考](https://reference.langchain.com/python/langchain-core/messages/ai/AIMessageChunk/init_tool_calls)

### `init_server_tool_calls` {#member-init_server_tool_calls-1}

```python
def init_server_tool_calls(self) -> Self: ...
```

Pydantic 校验方法。在最后一个聚合片段中解析标准格式（`output_version="v1"`）的服务端工具调用参数。

[英文方法参考](https://reference.langchain.com/python/langchain-core/messages/ai/AIMessageChunk/init_server_tool_calls)
