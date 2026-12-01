---
source: "https://reference.langchain.com/python/langchain-text-splitters/base/TextSplitter/split_documents"
title: "split_documents"
kind: "method"
descriptionZh: "将文档切分成更小的文档。"
status: "translated"
qualifiedName: "langchain_text_splitters.base.TextSplitter.split_documents"
version: "1.1.3"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/e2db474707c90248f74b1398ea6f13883605f7e7/libs/text-splitters/langchain_text_splitters/base.py#L146"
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
| <span id="documents"></span>`documents` | `Iterable[Document]` | 是 | 待切分的文档。 |

## 返回值 {#returns}

`list[Document]`

切分后的文档列表。

[在 GitHub 上查看固定版本的源码](https://github.com/langchain-ai/langchain/blob/e2db474707c90248f74b1398ea6f13883605f7e7/libs/text-splitters/langchain_text_splitters/base.py#L146)
