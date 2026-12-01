---
kind: "method"
source: "https://reference.langchain.com/python/langchain-core/indexing/in_memory/InMemoryDocumentIndex/get"
title: "get"
qualifiedName: "langchain_core.indexing.in_memory.InMemoryDocumentIndex.get"
descriptionZh: "按 ID 获取文档。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/indexing/in_memory.py#L89"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

按 ID 获取文档。

按输入 ID 的顺序返回找到的文档，不复制存储的对象。不存在的 ID 会被跳过，重复 ID 可以在结果中重复。

## 签名 {#signature}

~~~python
def get(self, ids: Sequence[str], /, **kwargs: Any) -> list[Document]:
~~~

## 参数 {#parameters}

- <span id="ids"></span>`ids`：要查找的 ID 序列。此参数只能按位置传入。
- <span id="kwargs"></span>`**kwargs`：额外的关键字参数。当前实现不使用这些参数。

## 返回值 {#returns}

`list[Document]`：找到的 [`Document`](https://reference.langchain.com/python/langchain-core/documents/base/Document) 对象列表。
