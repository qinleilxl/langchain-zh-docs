---
source: https://reference.langchain.com/python/langchain-core/messages/content/ServerToolCall
title: ServerToolCall
kind: class
descriptionZh: 在服务端执行的工具调用。
qualifiedName: langchain_core.messages.content.ServerToolCall
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/messages/content.py#L372
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

在服务端执行的工具调用。

例如执行代码或搜索网页。

## 签名 {#signature}

```python
class ServerToolCall(TypedDict):
    type: Literal['server_tool_call']
    id: str
    name: str
    args: dict[str, Any]
    index: NotRequired[int | str]
    extras: NotRequired[dict[str, Any]]
```

## 继承关系 {#extends}

- `TypedDict`

## 构造函数 {#constructors}

<span id="member-__init__-0"></span>

```python
__init__(
    type: Literal['server_tool_call'],
    id: str,
    name: str,
    args: dict[str, Any],
    index: NotRequired[int | str],
    extras: NotRequired[dict[str, Any]],
)
```

| 名称 | 类型 |
| --- | --- |
| `type` | `Literal['server_tool_call']` |
| `id` | `str` |
| `name` | `str` |
| `args` | `dict[str, Any]` |
| `index` | `NotRequired[int \| str]` |
| `extras` | `NotRequired[dict[str, Any]]` |

## 属性 {#properties}

- <span id="member-type-0"></span>[`type: Literal['server_tool_call']`](https://reference.langchain.com/python/langchain-core/messages/content/ServerToolCall/type)
- <span id="member-id-1"></span>[`id: str`](https://reference.langchain.com/python/langchain-core/messages/content/ServerToolCall/id)
- <span id="member-name-2"></span>[`name: str`](https://reference.langchain.com/python/langchain-core/messages/content/ServerToolCall/name)
- <span id="member-args-3"></span>[`args: dict[str, Any]`](https://reference.langchain.com/python/langchain-core/messages/content/ServerToolCall/args)
- <span id="member-index-4"></span>[`index: NotRequired[int | str]`](https://reference.langchain.com/python/langchain-core/messages/content/ServerToolCall/index)
- <span id="member-extras-5"></span>[`extras: NotRequired[dict[str, Any]]`](https://reference.langchain.com/python/langchain-core/messages/content/ServerToolCall/extras)
