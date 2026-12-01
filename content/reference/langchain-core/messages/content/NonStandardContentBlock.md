---
source: https://reference.langchain.com/python/langchain-core/messages/content/NonStandardContentBlock
title: NonStandardContentBlock
kind: class
descriptionZh: 提供商特有的内容数据。
qualifiedName: langchain_core.messages.content.NonStandardContentBlock
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/messages/content.py#L817
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

提供商特有的内容数据。

这种内容块存放尚无标准类型可表示的数据。

此内容块只负责保存提供商特有的负载。如果提供商的非标准输出中包含推理和工具调用，应由适配器解析，并输出对应的标准 `ReasoningContentBlock` 和工具调用。

此块没有 `extras` 字段，提供商特有的数据应放在 `value` 字段中。

**工厂函数**

也可以通过工厂函数 `create_non_standard_block` 创建 `NonStandardContentBlock`，好处如下：

* 未提供 ID 时自动生成。
- 创建时严格校验必填参数。

## 签名 {#signature}

```python
class NonStandardContentBlock(TypedDict):
    type: Literal['non_standard']
    id: NotRequired[str]
    value: dict[str, Any]
    index: NotRequired[int | str]
```

## 继承关系 {#extends}

- `TypedDict`

## 构造函数 {#constructors}

<span id="member-__init__-0"></span>

```python
__init__(
    type: Literal['non_standard'],
    id: NotRequired[str],
    value: dict[str, Any],
    index: NotRequired[int | str],
)
```

| 名称 | 类型 |
| --- | --- |
| `type` | `Literal['non_standard']` |
| `id` | `NotRequired[str]` |
| `value` | `dict[str, Any]` |
| `index` | `NotRequired[int \| str]` |

## 属性 {#properties}

- <span id="member-type-0"></span>[`type: Literal['non_standard']`](https://reference.langchain.com/python/langchain-core/messages/content/NonStandardContentBlock/type)
- <span id="member-id-1"></span>[`id: NotRequired[str]`](https://reference.langchain.com/python/langchain-core/messages/content/NonStandardContentBlock/id)
- <span id="member-value-2"></span>[`value: dict[str, Any]`](https://reference.langchain.com/python/langchain-core/messages/content/NonStandardContentBlock/value)
- <span id="member-index-3"></span>[`index: NotRequired[int | str]`](https://reference.langchain.com/python/langchain-core/messages/content/NonStandardContentBlock/index)
