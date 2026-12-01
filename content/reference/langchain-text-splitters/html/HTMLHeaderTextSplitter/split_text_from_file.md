---
source: "https://reference.langchain.com/python/langchain-text-splitters/html/HTMLHeaderTextSplitter/split_text_from_file"
title: "split_text_from_file"
kind: "method"
descriptionZh: "读取文件中的 HTML，并切分为 Document 对象列表。"
status: "translated"
qualifiedName: "langchain_text_splitters.html.HTMLHeaderTextSplitter.split_text_from_file"
version: "1.1.3"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/e2db474707c90248f74b1398ea6f13883605f7e7/libs/text-splitters/langchain_text_splitters/html.py#L234"
licenseSource: "https://github.com/langchain-ai/langchain/blob/e2db474707c90248f74b1398ea6f13883605f7e7/libs/text-splitters/LICENSE"
---

读取文件中的 HTML，并切分为 `Document` 对象列表。

## 签名 {#signature}

~~~python
def split_text_from_file(self, file: str | IO[str]) -> list[Document]: ...
~~~

## 参数 {#parameters}

| 参数 | 类型 | 必填 | 说明 |
|---|---|---|---|
| <span id="file"></span>`file` | `str \| IO[str]` | 是 | 包含 HTML 内容的文件路径或类文件对象。 |

## 返回值 {#returns}

`list[Document]`

切分后的 `Document` 对象列表。

每个 `Document` 的 `page_content` 保存提取出的文本，`metadata` 则记录各级标题及其文本。

[在 GitHub 上查看固定版本的源码](https://github.com/langchain-ai/langchain/blob/e2db474707c90248f74b1398ea6f13883605f7e7/libs/text-splitters/langchain_text_splitters/html.py#L234)
