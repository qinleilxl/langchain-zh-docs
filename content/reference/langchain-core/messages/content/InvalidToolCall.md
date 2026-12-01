---
source: https://reference.langchain.com/python/langchain-core/messages/content/InvalidToolCall
title: InvalidToolCall
kind: class
descriptionZh: 记录大语言模型生成的无效工具调用。
qualifiedName: langchain_core.messages.content.InvalidToolCall
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/messages/content.py#L336
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

记录大语言模型生成的无效工具调用。

`error` 键用于暴露生成过程中出现的错误，例如参数不是有效的 JSON。

## 签名 {#signature}

```python
class InvalidToolCall(TypedDict):
    type: Literal['invalid_tool_call']
    id: str | None
    name: str | None
    args: str | None
    error: str | None
    index: NotRequired[int | str]
    extras: NotRequired[dict[str, Any]]
```

## 继承关系 {#extends}

- `TypedDict`

## 构造函数 {#constructors}

<span id="member-__init__-0"></span>

```python
__init__(
    type: Literal['invalid_tool_call'],
    id: str | None,
    name: str | None,
    args: str | None,
    error: str | None,
    index: NotRequired[int | str],
    extras: NotRequired[dict[str, Any]],
)
```

| 名称 | 类型 |
| --- | --- |
| `type` | `Literal['invalid_tool_call']` |
| `id` | `str \| None` |
| `name` | `str \| None` |
| `args` | `str \| None` |
| `error` | `str \| None` |
| `index` | `NotRequired[int \| str]` |
| `extras` | `NotRequired[dict[str, Any]]` |

## 属性 {#properties}

- <span id="member-type-0"></span>[`type: Literal['invalid_tool_call']`](https://reference.langchain.com/python/langchain-core/messages/content/InvalidToolCall/type)
- <span id="member-id-1"></span>[`id: str | None`](https://reference.langchain.com/python/langchain-core/messages/content/InvalidToolCall/id)
- <span id="member-name-2"></span>[`name: str | None`](https://reference.langchain.com/python/langchain-core/messages/content/InvalidToolCall/name)
- <span id="member-args-3"></span>[`args: str | None`](https://reference.langchain.com/python/langchain-core/messages/content/InvalidToolCall/args)
- <span id="member-error-4"></span>[`error: str | None`](https://reference.langchain.com/python/langchain-core/messages/content/InvalidToolCall/error)
- <span id="member-index-5"></span>[`index: NotRequired[int | str]`](https://reference.langchain.com/python/langchain-core/messages/content/InvalidToolCall/index)
- <span id="member-extras-6"></span>[`extras: NotRequired[dict[str, Any]]`](https://reference.langchain.com/python/langchain-core/messages/content/InvalidToolCall/extras)
