---
source: https://reference.langchain.com/python/langchain-core/messages/content/NonStandardAnnotation
title: NonStandardAnnotation
kind: class
descriptionZh: 提供商特有的注解格式。
qualifiedName: langchain_core.messages.content.NonStandardAnnotation
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/messages/content.py#L184
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

提供商特有的注解格式。

## 签名 {#signature}

```python
class NonStandardAnnotation(TypedDict):
    type: Literal['non_standard_annotation']
    id: NotRequired[str]
    value: dict[str, Any]
```

## 继承关系 {#extends}

- `TypedDict`

## 构造函数 {#constructors}

<span id="member-__init__-0"></span>

```python
__init__(
    type: Literal['non_standard_annotation'],
    id: NotRequired[str],
    value: dict[str, Any],
)
```

| 名称 | 类型 |
| --- | --- |
| `type` | `Literal['non_standard_annotation']` |
| `id` | `NotRequired[str]` |
| `value` | `dict[str, Any]` |

## 属性 {#properties}

- <span id="member-type-0"></span>[`type: Literal['non_standard_annotation']`](https://reference.langchain.com/python/langchain-core/messages/content/NonStandardAnnotation/type)
- <span id="member-id-1"></span>[`id: NotRequired[str]`](https://reference.langchain.com/python/langchain-core/messages/content/NonStandardAnnotation/id)
- <span id="member-value-2"></span>[`value: dict[str, Any]`](https://reference.langchain.com/python/langchain-core/messages/content/NonStandardAnnotation/value)
