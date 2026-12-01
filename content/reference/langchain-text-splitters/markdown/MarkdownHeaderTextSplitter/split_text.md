---
source: "https://reference.langchain.com/python/langchain-text-splitters/markdown/MarkdownHeaderTextSplitter/split_text"
title: "split_text"
kind: "method"
descriptionZh: "按标题切分 Markdown 文本。"
status: "translated"
qualifiedName: "langchain_text_splitters.markdown.MarkdownHeaderTextSplitter.split_text"
version: "1.1.3"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/e2db474707c90248f74b1398ea6f13883605f7e7/libs/text-splitters/langchain_text_splitters/markdown.py#L134"
licenseSource: "https://github.com/langchain-ai/langchain/blob/e2db474707c90248f74b1398ea6f13883605f7e7/libs/text-splitters/LICENSE"
---

按标题切分 Markdown 文本。

## 签名 {#signature}

~~~python
def split_text(self, text: str) -> list[Document]: ...
~~~

## 参数 {#parameters}

| 参数 | 类型 | 必填 | 说明 |
|---|---|---|---|
| <span id="text"></span>`text` | `str` | 是 | 待切分的 Markdown 文本。 |

## 返回值 {#returns}

`list[Document]`

切分得到的 `Document` 对象列表。

[在 GitHub 上查看固定版本的源码](https://github.com/langchain-ai/langchain/blob/e2db474707c90248f74b1398ea6f13883605f7e7/libs/text-splitters/langchain_text_splitters/markdown.py#L134)
