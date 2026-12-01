---
source: https://reference.langchain.com/python/langchain-core/messages/content/ToolCallChunk
title: ToolCallChunk
kind: class
descriptionZh: 流式传输中产生的工具调用分块。
qualifiedName: langchain_core.messages.content.ToolCallChunk
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/messages/content.py#L291
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

流式传输中产生的工具调用分块。

合并多个 `ToolCallChunk`（例如通过 `AIMessageChunk.__add__`）时，所有字符串属性都会拼接在一起。只有两个分块的 `index` 相同且都不是 `None` 时才会合并。

示例：

```python
left_chunks = [ToolCallChunk(name="foo", args='{"a":', index=0)]
right_chunks = [ToolCallChunk(name=None, args="1}", index=0)]

(
    AIMessageChunk(content="", tool_call_chunks=left_chunks)
    + AIMessageChunk(content="", tool_call_chunks=right_chunks)
).tool_call_chunks == [ToolCallChunk(name="foo", args='{"a":1}', index=0)]
```

## 签名 {#signature}

```python
class ToolCallChunk(TypedDict):
    type: Literal['tool_call_chunk']
    id: str | None
    name: str | None
    args: str | None
    index: NotRequired[int | str]
    extras: NotRequired[dict[str, Any]]
```

## 继承关系 {#extends}

- `TypedDict`

## 构造函数 {#constructors}

<span id="member-__init__-0"></span>

```python
__init__(
    type: Literal['tool_call_chunk'],
    id: str | None,
    name: str | None,
    args: str | None,
    index: NotRequired[int | str],
    extras: NotRequired[dict[str, Any]],
)
```

| 名称 | 类型 |
| --- | --- |
| `type` | `Literal['tool_call_chunk']` |
| `id` | `str \| None` |
| `name` | `str \| None` |
| `args` | `str \| None` |
| `index` | `NotRequired[int \| str]` |
| `extras` | `NotRequired[dict[str, Any]]` |

## 属性 {#properties}

- <span id="member-type-0"></span>[`type: Literal['tool_call_chunk']`](https://reference.langchain.com/python/langchain-core/messages/content/ToolCallChunk/type)
- <span id="member-id-1"></span>[`id: str | None`](https://reference.langchain.com/python/langchain-core/messages/content/ToolCallChunk/id)
- <span id="member-name-2"></span>[`name: str | None`](https://reference.langchain.com/python/langchain-core/messages/content/ToolCallChunk/name)
- <span id="member-args-3"></span>[`args: str | None`](https://reference.langchain.com/python/langchain-core/messages/content/ToolCallChunk/args)
- <span id="member-index-4"></span>[`index: NotRequired[int | str]`](https://reference.langchain.com/python/langchain-core/messages/content/ToolCallChunk/index)
- <span id="member-extras-5"></span>[`extras: NotRequired[dict[str, Any]]`](https://reference.langchain.com/python/langchain-core/messages/content/ToolCallChunk/extras)
