---
source: https://reference.langchain.com/python/langchain-core/messages/content/FileContentBlock
title: FileContentBlock
kind: class
descriptionZh: 不属于其他多模态内容块类型的文件数据。
qualifiedName: langchain_core.messages.content.FileContentBlock
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/messages/content.py#L748
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

不属于其他多模态内容块类型的文件数据。

用于图像、音频或纯文本之外的文件，例如 PDF 或 Word 文档。

如果文件是图像、音频或纯文本，应使用对应的内容块类型，例如 `ImageContentBlock`、`AudioContentBlock` 或 `PlainTextContentBlock`。

**工厂函数**

也可以通过工厂函数 `create_file_block` 创建 `FileContentBlock`，好处如下：

* 未提供 ID 时自动生成。
- 创建时严格校验必填参数。

## 签名 {#signature}

```python
class FileContentBlock(TypedDict):
    type: Literal['file']
    id: NotRequired[str]
    file_id: NotRequired[str]
    mime_type: NotRequired[str]
    index: NotRequired[int | str]
    url: NotRequired[str]
    base64: NotRequired[str]
    extras: NotRequired[dict[str, Any]]
```

## 继承关系 {#extends}

- `TypedDict`

## 构造函数 {#constructors}

<span id="member-__init__-0"></span>

```python
__init__(
    type: Literal['file'],
    id: NotRequired[str],
    file_id: NotRequired[str],
    mime_type: NotRequired[str],
    index: NotRequired[int | str],
    url: NotRequired[str],
    base64: NotRequired[str],
    extras: NotRequired[dict[str, Any]],
)
```

| 名称 | 类型 |
| --- | --- |
| `type` | `Literal['file']` |
| `id` | `NotRequired[str]` |
| `file_id` | `NotRequired[str]` |
| `mime_type` | `NotRequired[str]` |
| `index` | `NotRequired[int \| str]` |
| `url` | `NotRequired[str]` |
| `base64` | `NotRequired[str]` |
| `extras` | `NotRequired[dict[str, Any]]` |

## 属性 {#properties}

- <span id="member-type-0"></span>[`type: Literal['file']`](https://reference.langchain.com/python/langchain-core/messages/content/FileContentBlock/type)
- <span id="member-id-1"></span>[`id: NotRequired[str]`](https://reference.langchain.com/python/langchain-core/messages/content/FileContentBlock/id)
- <span id="member-file_id-2"></span>[`file_id: NotRequired[str]`](https://reference.langchain.com/python/langchain-core/messages/content/FileContentBlock/file_id)
- <span id="member-mime_type-3"></span>[`mime_type: NotRequired[str]`](https://reference.langchain.com/python/langchain-core/messages/content/FileContentBlock/mime_type)
- <span id="member-index-4"></span>[`index: NotRequired[int | str]`](https://reference.langchain.com/python/langchain-core/messages/content/FileContentBlock/index)
- <span id="member-url-5"></span>[`url: NotRequired[str]`](https://reference.langchain.com/python/langchain-core/messages/content/FileContentBlock/url)
- <span id="member-base64-6"></span>[`base64: NotRequired[str]`](https://reference.langchain.com/python/langchain-core/messages/content/FileContentBlock/base64)
- <span id="member-extras-7"></span>[`extras: NotRequired[dict[str, Any]]`](https://reference.langchain.com/python/langchain-core/messages/content/FileContentBlock/extras)
