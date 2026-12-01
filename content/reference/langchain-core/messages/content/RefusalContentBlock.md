---
source: https://reference.langchain.com/python/langchain-core/messages/content/RefusalContentBlock
title: RefusalContentBlock
kind: class
descriptionZh: 模型提供商明确报告的拒绝。
qualifiedName: langchain_core.messages.content.RefusalContentBlock
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/messages/content.py#L495
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

模型提供商明确报告的拒绝。

各提供商报告拒绝的方式不同：OpenAI 返回拒绝内容，而 Anthropic 在响应中给出拒绝类型的停止原因。这里统一表示为同一种内容块，调用方无需编写提供商专用代码即可检测拒绝。模型以普通文本写出的拒绝不会被识别。

**自 `langchain-core` 1.7.5 起提供**

## 签名 {#signature}

```python
class RefusalContentBlock(TypedDict):
    type: Literal['refusal']
    refusal: str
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
    type: Literal['refusal'],
    refusal: str,
    id: NotRequired[str],
    index: NotRequired[int | str],
    extras: NotRequired[dict[str, Any]],
)
```

| 名称 | 类型 |
| --- | --- |
| `type` | `Literal['refusal']` |
| `refusal` | `str` |
| `id` | `NotRequired[str]` |
| `index` | `NotRequired[int \| str]` |
| `extras` | `NotRequired[dict[str, Any]]` |

## 属性 {#properties}

- <span id="member-type-0"></span>[`type: Literal['refusal']`](https://reference.langchain.com/python/langchain-core/messages/content/RefusalContentBlock/type)
- <span id="member-refusal-1"></span>[`refusal: str`](https://reference.langchain.com/python/langchain-core/messages/content/RefusalContentBlock/refusal)
- <span id="member-id-2"></span>[`id: NotRequired[str]`](https://reference.langchain.com/python/langchain-core/messages/content/RefusalContentBlock/id)
- <span id="member-index-3"></span>[`index: NotRequired[int | str]`](https://reference.langchain.com/python/langchain-core/messages/content/RefusalContentBlock/index)
- <span id="member-extras-4"></span>[`extras: NotRequired[dict[str, Any]]`](https://reference.langchain.com/python/langchain-core/messages/content/RefusalContentBlock/extras)
