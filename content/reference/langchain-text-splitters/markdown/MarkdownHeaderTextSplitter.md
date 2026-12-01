---
source: "https://reference.langchain.com/python/langchain-text-splitters/markdown/MarkdownHeaderTextSplitter"
title: "MarkdownHeaderTextSplitter"
kind: "class"
descriptionZh: "按指定标题切分 Markdown 文本。"
status: "translated"
qualifiedName: "langchain_text_splitters.markdown.MarkdownHeaderTextSplitter"
version: "1.1.3"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/e2db474707c90248f74b1398ea6f13883605f7e7/libs/text-splitters/langchain_text_splitters/markdown.py#L23"
licenseSource: "https://github.com/langchain-ai/langchain/blob/e2db474707c90248f74b1398ea6f13883605f7e7/libs/text-splitters/LICENSE"
---

按指定标题切分 Markdown 文本。

## 签名 {#signature}

~~~python
class MarkdownHeaderTextSplitter: ...
~~~

## 构造函数 {#constructors}

<span id="member-__init__-0"></span>

~~~python
def __init__(
    self,
    headers_to_split_on: list[tuple[str, str]],
    return_each_line: bool=False,
    strip_headers: bool=True,
    custom_header_patterns: dict[str, int] | None=None,
) -> None: ...
~~~

## 参数 {#parameters}

| 参数 | 类型 | 必填 | 说明 |
|---|---|---|---|
| <span id="headers_to_split_on"></span>`headers_to_split_on` | `list[tuple[str, str]]` | 是 | 要追踪的标题标记及对应的元数据键。 |
| <span id="return_each_line"></span>`return_each_line` | `bool` | 否 | 是否逐行返回，并为每行附上对应的标题元数据。默认：`False`。 |
| <span id="strip_headers"></span>`strip_headers` | `bool` | 否 | 是否从切分结果中移除标题行。默认：`True`。 |
| <span id="custom_header_patterns"></span>`custom_header_patterns` | `dict[str, int] \| None` | 否 | 可选的字典，指定标题模式及级别。例如，可用 `{"**": 1, "***": 2}` 将 `**Header**` 视为一级标题，将 `***Header***` 视为二级标题。默认：`None`。 |

## 字段 {#properties}

- <span id="member-return_each_line-0"></span>[`return_each_line`](https://reference.langchain.com/python/langchain-text-splitters/markdown/MarkdownHeaderTextSplitter/return_each_line)：是否逐行返回文档。启用时，每行都会带上对应的标题元数据。
- <span id="member-headers_to_split_on-1"></span>[`headers_to_split_on`](https://reference.langchain.com/python/langchain-text-splitters/markdown/MarkdownHeaderTextSplitter/headers_to_split_on)：需要识别的标题标记及其元数据键，按标题标记的长度降序排列。
- <span id="member-strip_headers-2"></span>[`strip_headers`](https://reference.langchain.com/python/langchain-text-splitters/markdown/MarkdownHeaderTextSplitter/strip_headers)：是否从切分结果的正文中移除匹配到的标题行，标题元数据仍会保留。
- <span id="member-custom_header_patterns-3"></span>[`custom_header_patterns`](https://reference.langchain.com/python/langchain-text-splitters/markdown/MarkdownHeaderTextSplitter/custom_header_patterns)：从自定义 Markdown 标题模式到标题级别的映射；未指定时为空字典。

## 方法 {#methods}

- <span id="member-aggregate_lines_to_chunks-0"></span>[`aggregate_lines_to_chunks()`](https://reference.langchain.com/python/langchain-text-splitters/markdown/MarkdownHeaderTextSplitter/aggregate_lines_to_chunks)：将元数据相同的文本行合并为块。
- <span id="member-split_text-1"></span>[`split_text()`](https://reference.langchain.com/python/langchain-text-splitters/markdown/MarkdownHeaderTextSplitter/split_text)：按标题切分 Markdown 文本。

## 相关指南 {#related-docs}

- [Docling 集成](https://docs.langchain.com/oss/python/integrations/document_loaders/docling)
- [切分 Markdown](https://docs.langchain.com/oss/python/integrations/splitters/markdown_header_metadata_splitter)

[在 GitHub 上查看固定版本的源码](https://github.com/langchain-ai/langchain/blob/e2db474707c90248f74b1398ea6f13883605f7e7/libs/text-splitters/langchain_text_splitters/markdown.py#L23)
