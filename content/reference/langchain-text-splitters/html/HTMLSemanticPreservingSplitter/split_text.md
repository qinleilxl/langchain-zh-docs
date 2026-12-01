---
source: "https://reference.langchain.com/python/langchain-text-splitters/html/HTMLSemanticPreservingSplitter/split_text"
title: "split_text"
kind: "method"
descriptionZh: "按配置将提供的 HTML 文本切分成较小的文档。"
status: "translated"
qualifiedName: "langchain_text_splitters.html.HTMLSemanticPreservingSplitter.split_text"
version: "1.1.3"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/e2db474707c90248f74b1398ea6f13883605f7e7/libs/text-splitters/langchain_text_splitters/html.py#L731"
licenseSource: "https://github.com/langchain-ai/langchain/blob/e2db474707c90248f74b1398ea6f13883605f7e7/libs/text-splitters/LICENSE"
---

按配置将提供的 HTML 文本切分成较小的文档。

## 签名 {#signature}

~~~python
def split_text(self, text: str) -> list[Document]: ...
~~~

## 参数 {#parameters}

| 参数 | 类型 | 必填 | 说明 |
|---|---|---|---|
| <span id="text"></span>`text` | `str` | 是 | 待切分的 HTML 内容。 |

## 返回值 {#returns}

`list[Document]`

包含切分后内容的 `Document` 对象列表。

[在 GitHub 上查看固定版本的源码](https://github.com/langchain-ai/langchain/blob/e2db474707c90248f74b1398ea6f13883605f7e7/libs/text-splitters/langchain_text_splitters/html.py#L731)
