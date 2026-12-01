---
source: "https://reference.langchain.com/python/langchain-text-splitters/markdown/MarkdownHeaderTextSplitter/aggregate_lines_to_chunks"
title: "aggregate_lines_to_chunks"
kind: "method"
descriptionZh: "将元数据相同的文本行合并为块。"
status: "translated"
qualifiedName: "langchain_text_splitters.markdown.MarkdownHeaderTextSplitter.aggregate_lines_to_chunks"
version: "1.1.3"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/e2db474707c90248f74b1398ea6f13883605f7e7/libs/text-splitters/langchain_text_splitters/markdown.py#L88"
licenseSource: "https://github.com/langchain-ai/langchain/blob/e2db474707c90248f74b1398ea6f13883605f7e7/libs/text-splitters/LICENSE"
---

将元数据相同的文本行合并为块。

## 签名 {#signature}

~~~python
def aggregate_lines_to_chunks(self, lines: list[LineType]) -> list[Document]: ...
~~~

## 参数 {#parameters}

| 参数 | 类型 | 必填 | 说明 |
|---|---|---|---|
| <span id="lines"></span>`lines` | `list[LineType]` | 是 | 文本行及相应的标题元数据。 |

## 返回值 {#returns}

`list[Document]`

将元数据相同的行合并后生成的 `Document` 对象列表。

[在 GitHub 上查看固定版本的源码](https://github.com/langchain-ai/langchain/blob/e2db474707c90248f74b1398ea6f13883605f7e7/libs/text-splitters/langchain_text_splitters/markdown.py#L88)
