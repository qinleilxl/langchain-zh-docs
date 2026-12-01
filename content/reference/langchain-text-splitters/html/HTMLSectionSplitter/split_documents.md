---
source: "https://reference.langchain.com/python/langchain-text-splitters/html/HTMLSectionSplitter/split_documents"
title: "split_documents"
kind: "method"
descriptionZh: "将文档切分成更小的文档。"
status: "translated"
qualifiedName: "langchain_text_splitters.html.HTMLSectionSplitter.split_documents"
version: "1.1.3"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/e2db474707c90248f74b1398ea6f13883605f7e7/libs/text-splitters/langchain_text_splitters/html.py#L398"
licenseSource: "https://github.com/langchain-ai/langchain/blob/e2db474707c90248f74b1398ea6f13883605f7e7/libs/text-splitters/LICENSE"
---

将文档切分成更小的文档。

## 签名 {#signature}

~~~python
def split_documents(self, documents: Iterable[Document]) -> list[Document]: ...
~~~

## 参数 {#parameters}

| 参数 | 类型 | 必填 | 说明 |
|---|---|---|---|
| <span id="documents"></span>`documents` | `Iterable[Document]` | 是 | 待切分的 `Document` 对象的可迭代对象。 |

## 返回值 {#returns}

`list[Document]`

切分后的 `Document` 对象列表。

[在 GitHub 上查看固定版本的源码](https://github.com/langchain-ai/langchain/blob/e2db474707c90248f74b1398ea6f13883605f7e7/libs/text-splitters/langchain_text_splitters/html.py#L398)
