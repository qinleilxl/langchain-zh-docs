---
source: https://reference.langchain.com/python/langchain-core/messages/content/Citation
title: Citation
kind: class
descriptionZh: 用于引用文档内容的注解。
qualifiedName: langchain_core.messages.content.Citation
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/messages/content.py#L126
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

用于引用文档内容的注解。

**说明**

`start` 和 `end` 索引以**响应文本**为准。因此，索引相对于模型的响应，不是相对于 `url` 指定的源文档。

**工厂函数**

也可以通过工厂函数 `create_citation` 创建 `Citation`，好处如下：

* 未提供 ID 时自动生成。
- 创建时严格校验必填参数。

## 签名 {#signature}

```python
class Citation(TypedDict):
    type: Literal['citation']
    id: NotRequired[str]
    url: NotRequired[str]
    title: NotRequired[str]
    start_index: NotRequired[int]
    end_index: NotRequired[int]
    cited_text: NotRequired[str]
    extras: NotRequired[dict[str, Any]]
```

## 继承关系 {#extends}

- `TypedDict`

## 构造函数 {#constructors}

<span id="member-__init__-0"></span>

```python
__init__(
    type: Literal['citation'],
    id: NotRequired[str],
    url: NotRequired[str],
    title: NotRequired[str],
    start_index: NotRequired[int],
    end_index: NotRequired[int],
    cited_text: NotRequired[str],
    extras: NotRequired[dict[str, Any]],
)
```

| 名称 | 类型 |
| --- | --- |
| `type` | `Literal['citation']` |
| `id` | `NotRequired[str]` |
| `url` | `NotRequired[str]` |
| `title` | `NotRequired[str]` |
| `start_index` | `NotRequired[int]` |
| `end_index` | `NotRequired[int]` |
| `cited_text` | `NotRequired[str]` |
| `extras` | `NotRequired[dict[str, Any]]` |

## 属性 {#properties}

- <span id="member-type-0"></span>[`type: Literal['citation']`](https://reference.langchain.com/python/langchain-core/messages/content/Citation/type)
- <span id="member-id-1"></span>[`id: NotRequired[str]`](https://reference.langchain.com/python/langchain-core/messages/content/Citation/id)
- <span id="member-url-2"></span>[`url: NotRequired[str]`](https://reference.langchain.com/python/langchain-core/messages/content/Citation/url)
- <span id="member-title-3"></span>[`title: NotRequired[str]`](https://reference.langchain.com/python/langchain-core/messages/content/Citation/title)
- <span id="member-start_index-4"></span>[`start_index: NotRequired[int]`](https://reference.langchain.com/python/langchain-core/messages/content/Citation/start_index)
- <span id="member-end_index-5"></span>[`end_index: NotRequired[int]`](https://reference.langchain.com/python/langchain-core/messages/content/Citation/end_index)
- <span id="member-cited_text-6"></span>[`cited_text: NotRequired[str]`](https://reference.langchain.com/python/langchain-core/messages/content/Citation/cited_text)
- <span id="member-extras-7"></span>[`extras: NotRequired[dict[str, Any]]`](https://reference.langchain.com/python/langchain-core/messages/content/Citation/extras)
