---
source: "https://reference.langchain.com/python/langchain-text-splitters/html/HTMLSectionSplitter"
title: "HTMLSectionSplitter"
kind: "class"
descriptionZh: "按指定标签和字号切分 HTML 文件。"
status: "translated"
qualifiedName: "langchain_text_splitters.html.HTMLSectionSplitter"
version: "1.1.3"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/e2db474707c90248f74b1398ea6f13883605f7e7/libs/text-splitters/langchain_text_splitters/html.py#L370"
licenseSource: "https://github.com/langchain-ai/langchain/blob/e2db474707c90248f74b1398ea6f13883605f7e7/libs/text-splitters/LICENSE"
---

按指定标签和字号切分 HTML 文件。

需要安装 `lxml`。

构造器会把 `xslt_path` 设为随包提供的样式表。可在实例上替换该路径。解析还需要 Beautiful Soup。

## 签名 {#signature}

~~~python
class HTMLSectionSplitter: ...
~~~

## 构造函数 {#constructors}

<span id="member-__init__-0"></span>

~~~python
def __init__(self, headers_to_split_on: list[tuple[str, str]], **kwargs: Any) -> None: ...
~~~

## 参数 {#parameters}

| 参数 | 类型 | 必填 | 说明 |
|---|---|---|---|
| <span id="headers_to_split_on"></span>`headers_to_split_on` | `list[tuple[str, str]]` | 是 | 要追踪的标题与相应元数据键组成的元组列表，键名可自行选择。标题标签可为 `h1`、`h2`、`h3`、`h4`、`h5` 或 `h6`，例如 `[("h1", "Header 1"), ("h2", "Header 2")]`。 |
| <span id="kwargs"></span>`**kwargs` | `Any` | 否 | 供进一步定制的可选参数。 |

## 字段 {#properties}

- <span id="member-headers_to_split_on-0"></span>[`headers_to_split_on`](https://reference.langchain.com/python/langchain-text-splitters/html/HTMLSectionSplitter/headers_to_split_on)：从 HTML 标题标签到文档元数据键的字典，用于识别区段和记录标题。
- <span id="member-xslt_path-1"></span>[`xslt_path`](https://reference.langchain.com/python/langchain-text-splitters/html/HTMLSectionSplitter/xslt_path)：XSLT 样式表的路径，构造时设为随包附带的 `xsl/converting_to_header.xslt`。
- <span id="member-kwargs-2"></span>[`kwargs`](https://reference.langchain.com/python/langchain-text-splitters/html/HTMLSectionSplitter/kwargs)：构造时传入的额外关键字参数，供 `split_documents()` 创建的 `RecursiveCharacterTextSplitter` 使用。

## 方法 {#methods}

- <span id="member-split_documents-0"></span>[`split_documents()`](https://reference.langchain.com/python/langchain-text-splitters/html/HTMLSectionSplitter/split_documents)：将文档切分成更小的文档。
- <span id="member-split_text-1"></span>[`split_text()`](https://reference.langchain.com/python/langchain-text-splitters/html/HTMLSectionSplitter/split_text)：将 HTML 字符串切分为文档。
- <span id="member-create_documents-2"></span>[`create_documents()`](https://reference.langchain.com/python/langchain-text-splitters/html/HTMLSectionSplitter/create_documents)：将一组文本转换为一组 `Document` 对象。
- <span id="member-split_html_by_headers-3"></span>[`split_html_by_headers()`](https://reference.langchain.com/python/langchain-text-splitters/html/HTMLSectionSplitter/split_html_by_headers)：按指定的标题标签将 HTML 文档分成若干区段。
- <span id="member-convert_possible_tags_to_header-4"></span>[`convert_possible_tags_to_header()`](https://reference.langchain.com/python/langchain-text-splitters/html/HTMLSectionSplitter/convert_possible_tags_to_header)：使用 XSLT 将特定 HTML 标签转换为标题。
- <span id="member-split_text_from_file-5"></span>[`split_text_from_file()`](https://reference.langchain.com/python/langchain-text-splitters/html/HTMLSectionSplitter/split_text_from_file)：读取文件中的 HTML，并切分为 `Document` 对象列表。

## 相关指南 {#related-docs}

- [切分 HTML](https://docs.langchain.com/oss/python/integrations/splitters/split_html)

[在 GitHub 上查看固定版本的源码](https://github.com/langchain-ai/langchain/blob/e2db474707c90248f74b1398ea6f13883605f7e7/libs/text-splitters/langchain_text_splitters/html.py#L370)
