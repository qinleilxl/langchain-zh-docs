---
source: "https://reference.langchain.com/python/langchain-text-splitters/html/HTMLSectionSplitter/split_html_by_headers"
title: "split_html_by_headers"
kind: "method"
descriptionZh: "按指定的标题标签将 HTML 文档分成若干区段。"
status: "translated"
qualifiedName: "langchain_text_splitters.html.HTMLSectionSplitter.split_html_by_headers"
version: "1.1.3"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/e2db474707c90248f74b1398ea6f13883605f7e7/libs/text-splitters/langchain_text_splitters/html.py#L454"
licenseSource: "https://github.com/langchain-ai/langchain/blob/e2db474707c90248f74b1398ea6f13883605f7e7/libs/text-splitters/LICENSE"
---

按指定的标题标签将 HTML 文档分成若干区段。

该方法用 Beautiful Soup 解析 HTML，再按 `headers_to_split_on` 中的标题分区。每个区段包含标题文本、标题下的内容和标签名。

## 签名 {#signature}

~~~python
def split_html_by_headers(self, html_doc: str) -> list[dict[str, str | None]]: ...
~~~

## 参数 {#parameters}

| 参数 | 类型 | 必填 | 说明 |
|---|---|---|---|
| <span id="html_doc"></span>`html_doc` | `str` | 是 | 要划分区段的 HTML 文档。 |

## 返回值 {#returns}

`list[dict[str, str | None]]`

以字典表示的区段列表。

每个字典包含：

- `'header'`：标题文本，或首个区段的默认标题。
- `'content'`：标题下的内容。
- `'tag_name'`：标题标签的名称，如 `h1` 或 `h2`。

[在 GitHub 上查看固定版本的源码](https://github.com/langchain-ai/langchain/blob/e2db474707c90248f74b1398ea6f13883605f7e7/libs/text-splitters/langchain_text_splitters/html.py#L454)
