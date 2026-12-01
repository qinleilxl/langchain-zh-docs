---
source: https://reference.langchain.com/python/langchain-core/messages/content/ReasoningContentBlock
title: ReasoningContentBlock
kind: class
descriptionZh: 大语言模型的推理输出。
qualifiedName: langchain_core.messages.content.ReasoningContentBlock
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/messages/content.py#L456
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

大语言模型的推理输出。

**工厂函数**

也可以通过工厂函数 `create_reasoning_block` 创建 `ReasoningContentBlock`，好处如下：

* 未提供 ID 时自动生成。
- 创建时严格校验必填参数。

## 签名 {#signature}

```python
class ReasoningContentBlock(TypedDict):
    type: Literal['reasoning']
    id: NotRequired[str]
    reasoning: NotRequired[str]
    index: NotRequired[int | str]
    extras: NotRequired[dict[str, Any]]
```

## 继承关系 {#extends}

- `TypedDict`

## 构造函数 {#constructors}

<span id="member-__init__-0"></span>

```python
__init__(
    type: Literal['reasoning'],
    id: NotRequired[str],
    reasoning: NotRequired[str],
    index: NotRequired[int | str],
    extras: NotRequired[dict[str, Any]],
)
```

| 名称 | 类型 |
| --- | --- |
| `type` | `Literal['reasoning']` |
| `id` | `NotRequired[str]` |
| `reasoning` | `NotRequired[str]` |
| `index` | `NotRequired[int \| str]` |
| `extras` | `NotRequired[dict[str, Any]]` |

## 属性 {#properties}

- <span id="member-type-0"></span>[`type: Literal['reasoning']`](https://reference.langchain.com/python/langchain-core/messages/content/ReasoningContentBlock/type)
- <span id="member-id-1"></span>[`id: NotRequired[str]`](https://reference.langchain.com/python/langchain-core/messages/content/ReasoningContentBlock/id)
- <span id="member-reasoning-2"></span>[`reasoning: NotRequired[str]`](https://reference.langchain.com/python/langchain-core/messages/content/ReasoningContentBlock/reasoning)
- <span id="member-index-3"></span>[`index: NotRequired[int | str]`](https://reference.langchain.com/python/langchain-core/messages/content/ReasoningContentBlock/index)
- <span id="member-extras-4"></span>[`extras: NotRequired[dict[str, Any]]`](https://reference.langchain.com/python/langchain-core/messages/content/ReasoningContentBlock/extras)
