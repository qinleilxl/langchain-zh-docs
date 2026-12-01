---
source: https://reference.langchain.com/python/langchain-core/messages/content/create_text_block
title: create_text_block
kind: function
descriptionZh: 创建一个 `TextContentBlock`。
qualifiedName: langchain_core.messages.content.create_text_block
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/messages/content.py#L979
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

创建一个 `TextContentBlock`。

## 签名 {#signature}

```python
def create_text_block(
    text: str,
    *,
    id: str | None=None,
    annotations: list[Annotation] | None=None,
    index: int | str | None=None,
    **kwargs: Any,
) -> TextContentBlock: ...
```

## 说明 {#description}

**说明**

如果未提供 `id`，LangChain 会自动生成 UUID4，并加上 `'lc_'` 前缀，表明它是由 LangChain 生成的 ID。

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| <span id="text"></span>`text` | `str` | 是 | 内容块中的文本。 |
| <span id="id"></span>`id` | `str \| None` | 否 | 内容块的标识符。如果未提供，则自动生成。 默认值：`None`。 |
| <span id="annotations"></span>`annotations` | `list[Annotation] \| None` | 否 | 文本的引用（`Citation`）及其他注解。 默认值：`None`。 |
| <span id="index"></span>`index` | `int \| str \| None` | 否 | 内容块在汇总响应中的索引，用于流式传输。 默认值：`None`。 |

## 返回值 {#returns}

`TextContentBlock`

格式正确的 `TextContentBlock`。
