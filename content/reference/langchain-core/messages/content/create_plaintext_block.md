---
source: https://reference.langchain.com/python/langchain-core/messages/content/create_plaintext_block
title: create_plaintext_block
kind: function
descriptionZh: 创建一个 `PlainTextContentBlock`。
qualifiedName: langchain_core.messages.content.create_plaintext_block
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/messages/content.py#L1284
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

创建一个 `PlainTextContentBlock`。

## 签名 {#signature}

```python
def create_plaintext_block(
    text: str | None=None,
    url: str | None=None,
    base64: str | None=None,
    file_id: str | None=None,
    title: str | None=None,
    context: str | None=None,
    id: str | None=None,
    index: int | str | None=None,
    **kwargs: Any,
) -> PlainTextContentBlock: ...
```

## 说明 {#description}

**说明**

如果未提供 `id`，LangChain 会自动生成 UUID4，并加上 `'lc_'` 前缀，表明它是由 LangChain 生成的 ID。

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| <span id="text"></span>`text` | `str \| None` | 否 | 纯文本内容。 默认值：`None`。 |
| <span id="url"></span>`url` | `str \| None` | 否 | 纯文本文件的 URL。 默认值：`None`。 |
| <span id="base64"></span>`base64` | `str \| None` | 否 | Base64 编码的纯文本数据。 默认值：`None`。 |
| <span id="file_id"></span>`file_id` | `str \| None` | 否 | 文件存储系统中纯文本文件的 ID。 默认值：`None`。 |
| <span id="title"></span>`title` | `str \| None` | 否 | 文本数据的标题。 默认值：`None`。 |
| <span id="context"></span>`context` | `str \| None` | 否 | 文本内容的上下文或说明。 默认值：`None`。 |
| <span id="id"></span>`id` | `str \| None` | 否 | 内容块的标识符。如果未提供，则自动生成。 默认值：`None`。 |
| <span id="index"></span>`index` | `int \| str \| None` | 否 | 内容块在汇总响应中的索引，用于流式传输。 默认值：`None`。 |

## 返回值 {#returns}

`PlainTextContentBlock`

格式正确的 `PlainTextContentBlock`。
