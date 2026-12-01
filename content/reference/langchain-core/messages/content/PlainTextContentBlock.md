---
source: https://reference.langchain.com/python/langchain-core/messages/content/PlainTextContentBlock
title: PlainTextContentBlock
kind: class
descriptionZh: 纯文本数据，例如来自 `.txt` 或 `.md` 文档。
qualifiedName: langchain_core.messages.content.PlainTextContentBlock
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/messages/content.py#L678
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

纯文本数据，例如来自 `.txt` 或 `.md` 文档。

**说明**

`langchain-core<1.0.0` 已有 `PlainTextContentBlock`。新旧版本沿用了相同的名称，但结构有较大变化。两者只有 `type` 和 `text` 两个同名键，而且 `type` 的值已从 `'text'` 改为 `'text-plain'`。

**说明**

标题和上下文是可以传给模型的可选字段。参见 Anthropic 的[示例](https://platform.claude.com/docs/en/build-with-claude/citations#citable-vs-non-citable-content)。

**工厂函数**

也可以通过工厂函数 `create_plaintext_block` 创建 `PlainTextContentBlock`，好处如下：

* 未提供 ID 时自动生成。
- 创建时严格校验必填参数。

## 签名 {#signature}

```python
class PlainTextContentBlock(TypedDict):
    type: Literal['text-plain']
    id: NotRequired[str]
    file_id: NotRequired[str]
    mime_type: Literal['text/plain']
    index: NotRequired[int | str]
    url: NotRequired[str]
    base64: NotRequired[str]
    text: NotRequired[str]
    title: NotRequired[str]
    context: NotRequired[str]
    extras: NotRequired[dict[str, Any]]
```

## 继承关系 {#extends}

- `TypedDict`

## 构造函数 {#constructors}

<span id="member-__init__-0"></span>

```python
__init__(
    type: Literal['text-plain'],
    id: NotRequired[str],
    file_id: NotRequired[str],
    mime_type: Literal['text/plain'],
    index: NotRequired[int | str],
    url: NotRequired[str],
    base64: NotRequired[str],
    text: NotRequired[str],
    title: NotRequired[str],
    context: NotRequired[str],
    extras: NotRequired[dict[str, Any]],
)
```

| 名称 | 类型 |
| --- | --- |
| `type` | `Literal['text-plain']` |
| `id` | `NotRequired[str]` |
| `file_id` | `NotRequired[str]` |
| `mime_type` | `Literal['text/plain']` |
| `index` | `NotRequired[int \| str]` |
| `url` | `NotRequired[str]` |
| `base64` | `NotRequired[str]` |
| `text` | `NotRequired[str]` |
| `title` | `NotRequired[str]` |
| `context` | `NotRequired[str]` |
| `extras` | `NotRequired[dict[str, Any]]` |

## 属性 {#properties}

- <span id="member-type-0"></span>[`type: Literal['text-plain']`](https://reference.langchain.com/python/langchain-core/messages/content/PlainTextContentBlock/type)
- <span id="member-id-1"></span>[`id: NotRequired[str]`](https://reference.langchain.com/python/langchain-core/messages/content/PlainTextContentBlock/id)
- <span id="member-file_id-2"></span>[`file_id: NotRequired[str]`](https://reference.langchain.com/python/langchain-core/messages/content/PlainTextContentBlock/file_id)
- <span id="member-mime_type-3"></span>[`mime_type: Literal['text/plain']`](https://reference.langchain.com/python/langchain-core/messages/content/PlainTextContentBlock/mime_type)
- <span id="member-index-4"></span>[`index: NotRequired[int | str]`](https://reference.langchain.com/python/langchain-core/messages/content/PlainTextContentBlock/index)
- <span id="member-url-5"></span>[`url: NotRequired[str]`](https://reference.langchain.com/python/langchain-core/messages/content/PlainTextContentBlock/url)
- <span id="member-base64-6"></span>[`base64: NotRequired[str]`](https://reference.langchain.com/python/langchain-core/messages/content/PlainTextContentBlock/base64)
- <span id="member-text-7"></span>[`text: NotRequired[str]`](https://reference.langchain.com/python/langchain-core/messages/content/PlainTextContentBlock/text)
- <span id="member-title-8"></span>[`title: NotRequired[str]`](https://reference.langchain.com/python/langchain-core/messages/content/PlainTextContentBlock/title)
- <span id="member-context-9"></span>[`context: NotRequired[str]`](https://reference.langchain.com/python/langchain-core/messages/content/PlainTextContentBlock/context)
- <span id="member-extras-10"></span>[`extras: NotRequired[dict[str, Any]]`](https://reference.langchain.com/python/langchain-core/messages/content/PlainTextContentBlock/extras)
