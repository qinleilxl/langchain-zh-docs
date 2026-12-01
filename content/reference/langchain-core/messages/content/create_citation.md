---
source: https://reference.langchain.com/python/langchain-core/messages/content/create_citation
title: create_citation
kind: function
descriptionZh: 创建一个 `Citation`。
qualifiedName: langchain_core.messages.content.create_citation
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/messages/content.py#L1433
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

创建一个 `Citation`。

## 签名 {#signature}

```python
def create_citation(
    *,
    url: str | None=None,
    title: str | None=None,
    start_index: int | None=None,
    end_index: int | None=None,
    cited_text: str | None=None,
    id: str | None=None,
    **kwargs: Any,
) -> Citation: ...
```

## 说明 {#description}

**说明**

如果未提供 `id`，LangChain 会自动生成 UUID4，并加上 `'lc_'` 前缀，表明它是由 LangChain 生成的 ID。

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| <span id="url"></span>`url` | `str \| None` | 否 | 可用于访问源文档的 URL。 默认值：`None`。 |
| <span id="title"></span>`title` | `str \| None` | 否 | 源文档的标题。 默认值：`None`。 |
| <span id="start_index"></span>`start_index` | `int \| None` | 否 | 引用所覆盖的响应文本起始索引。 默认值：`None`。 |
| <span id="end_index"></span>`end_index` | `int \| None` | 否 | 引用所覆盖的响应文本结束索引。 默认值：`None`。 |
| <span id="cited_text"></span>`cited_text` | `str \| None` | 否 | 从源文档中摘取的、在此处引用的文本片段。 默认值：`None`。 |
| <span id="id"></span>`id` | `str \| None` | 否 | 内容块的标识符。如果未提供，则自动生成。 默认值：`None`。 |

## 返回值 {#returns}

`Citation`

格式正确的 `Citation`。
