---
source: https://reference.langchain.com/python/langchain-core/messages/content/ServerToolCallChunk
title: ServerToolCallChunk
kind: class
descriptionZh: 流式传输中产生的服务端工具调用分块。
qualifiedName: langchain_core.messages.content.ServerToolCallChunk
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/messages/content.py#L397
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

流式传输中产生的服务端工具调用分块。

## 签名 {#signature}

```python
class ServerToolCallChunk(TypedDict):
    type: Literal['server_tool_call_chunk']
    name: NotRequired[str]
    args: NotRequired[str]
    id: NotRequired[str]
    index: NotRequired[int | str]
    extras: NotRequired[dict[str, Any]]
```

## 继承关系 {#extends}

- `TypedDict`

## 构造函数 {#constructors}

<span id="member-__init__-0"></span>

```python
__init__(
    type: Literal['server_tool_call_chunk'],
    name: NotRequired[str],
    args: NotRequired[str],
    id: NotRequired[str],
    index: NotRequired[int | str],
    extras: NotRequired[dict[str, Any]],
)
```

| 名称 | 类型 |
| --- | --- |
| `type` | `Literal['server_tool_call_chunk']` |
| `name` | `NotRequired[str]` |
| `args` | `NotRequired[str]` |
| `id` | `NotRequired[str]` |
| `index` | `NotRequired[int \| str]` |
| `extras` | `NotRequired[dict[str, Any]]` |

## 属性 {#properties}

- <span id="member-type-0"></span>[`type: Literal['server_tool_call_chunk']`](https://reference.langchain.com/python/langchain-core/messages/content/ServerToolCallChunk/type)
- <span id="member-name-1"></span>[`name: NotRequired[str]`](https://reference.langchain.com/python/langchain-core/messages/content/ServerToolCallChunk/name)
- <span id="member-args-2"></span>[`args: NotRequired[str]`](https://reference.langchain.com/python/langchain-core/messages/content/ServerToolCallChunk/args)
- <span id="member-id-3"></span>[`id: NotRequired[str]`](https://reference.langchain.com/python/langchain-core/messages/content/ServerToolCallChunk/id)
- <span id="member-index-4"></span>[`index: NotRequired[int | str]`](https://reference.langchain.com/python/langchain-core/messages/content/ServerToolCallChunk/index)
- <span id="member-extras-5"></span>[`extras: NotRequired[dict[str, Any]]`](https://reference.langchain.com/python/langchain-core/messages/content/ServerToolCallChunk/extras)
