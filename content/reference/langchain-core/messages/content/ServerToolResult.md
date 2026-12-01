---
source: https://reference.langchain.com/python/langchain-core/messages/content/ServerToolResult
title: ServerToolResult
kind: class
descriptionZh: 服务端工具调用的结果。
qualifiedName: langchain_core.messages.content.ServerToolResult
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/messages/content.py#L425
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

服务端工具调用的结果。

## 签名 {#signature}

```python
class ServerToolResult(TypedDict):
    type: Literal['server_tool_result']
    id: NotRequired[str]
    tool_call_id: str
    status: Literal['success', 'error']
    output: NotRequired[Any]
    index: NotRequired[int | str]
    extras: NotRequired[dict[str, Any]]
```

## 继承关系 {#extends}

- `TypedDict`

## 构造函数 {#constructors}

<span id="member-__init__-0"></span>

```python
__init__(
    type: Literal['server_tool_result'],
    id: NotRequired[str],
    tool_call_id: str,
    status: Literal['success', 'error'],
    output: NotRequired[Any],
    index: NotRequired[int | str],
    extras: NotRequired[dict[str, Any]],
)
```

| 名称 | 类型 |
| --- | --- |
| `type` | `Literal['server_tool_result']` |
| `id` | `NotRequired[str]` |
| `tool_call_id` | `str` |
| `status` | `Literal['success', 'error']` |
| `output` | `NotRequired[Any]` |
| `index` | `NotRequired[int \| str]` |
| `extras` | `NotRequired[dict[str, Any]]` |

## 属性 {#properties}

- <span id="member-type-0"></span>[`type: Literal['server_tool_result']`](https://reference.langchain.com/python/langchain-core/messages/content/ServerToolResult/type)
- <span id="member-id-1"></span>[`id: NotRequired[str]`](https://reference.langchain.com/python/langchain-core/messages/content/ServerToolResult/id)
- <span id="member-tool_call_id-2"></span>[`tool_call_id: str`](https://reference.langchain.com/python/langchain-core/messages/content/ServerToolResult/tool_call_id)
- <span id="member-status-3"></span>[`status: Literal['success', 'error']`](https://reference.langchain.com/python/langchain-core/messages/content/ServerToolResult/status)
- <span id="member-output-4"></span>[`output: NotRequired[Any]`](https://reference.langchain.com/python/langchain-core/messages/content/ServerToolResult/output)
- <span id="member-index-5"></span>[`index: NotRequired[int | str]`](https://reference.langchain.com/python/langchain-core/messages/content/ServerToolResult/index)
- <span id="member-extras-6"></span>[`extras: NotRequired[dict[str, Any]]`](https://reference.langchain.com/python/langchain-core/messages/content/ServerToolResult/extras)
