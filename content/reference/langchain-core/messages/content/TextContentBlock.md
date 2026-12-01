---
source: https://reference.langchain.com/python/langchain-core/messages/content/TextContentBlock
title: TextContentBlock
kind: class
descriptionZh: 大语言模型的文本输出。
qualifiedName: langchain_core.messages.content.TextContentBlock
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/messages/content.py#L207
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

大语言模型的文本输出。

此内容块通常代表消息的主要文本，例如语言模型的回复或用户消息的文本。

**工厂函数**

也可以通过工厂函数 `create_text_block` 创建 `TextContentBlock`，好处如下：

* 未提供 ID 时自动生成。
- 创建时严格校验必填参数。

## 签名 {#signature}

```python
class TextContentBlock(TypedDict):
    type: Literal['text']
    id: NotRequired[str]
    text: str
    annotations: NotRequired[list[Annotation]]
    index: NotRequired[int | str]
    extras: NotRequired[dict[str, Any]]
```

## 继承关系 {#extends}

- `TypedDict`

## 构造函数 {#constructors}

<span id="member-__init__-0"></span>

```python
__init__(
    type: Literal['text'],
    id: NotRequired[str],
    text: str,
    annotations: NotRequired[list[Annotation]],
    index: NotRequired[int | str],
    extras: NotRequired[dict[str, Any]],
)
```

| 名称 | 类型 |
| --- | --- |
| `type` | `Literal['text']` |
| `id` | `NotRequired[str]` |
| `text` | `str` |
| `annotations` | `NotRequired[list[Annotation]]` |
| `index` | `NotRequired[int \| str]` |
| `extras` | `NotRequired[dict[str, Any]]` |

## 属性 {#properties}

- <span id="member-type-0"></span>[`type: Literal['text']`](https://reference.langchain.com/python/langchain-core/messages/content/TextContentBlock/type)
- <span id="member-id-1"></span>[`id: NotRequired[str]`](https://reference.langchain.com/python/langchain-core/messages/content/TextContentBlock/id)
- <span id="member-text-2"></span>[`text: str`](https://reference.langchain.com/python/langchain-core/messages/content/TextContentBlock/text)
- <span id="member-annotations-3"></span>[`annotations: NotRequired[list[Annotation]]`](https://reference.langchain.com/python/langchain-core/messages/content/TextContentBlock/annotations)
- <span id="member-index-4"></span>[`index: NotRequired[int | str]`](https://reference.langchain.com/python/langchain-core/messages/content/TextContentBlock/index)
- <span id="member-extras-5"></span>[`extras: NotRequired[dict[str, Any]]`](https://reference.langchain.com/python/langchain-core/messages/content/TextContentBlock/extras)
