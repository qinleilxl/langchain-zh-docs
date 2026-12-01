---
kind: "method"
source: "https://reference.langchain.com/python/langchain-core/indexing/in_memory/InMemoryDocumentIndex/upsert"
title: "upsert"
qualifiedName: "langchain_core.indexing.in_memory.InMemoryDocumentIndex.upsert"
descriptionZh: "向索引新增或更新文档。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/indexing/in_memory.py#L31"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

向索引新增或更新文档。

以文档的 `id` 为键，向当前实例的字典新增或更新文档。如果文档没有 ID，方法会为文档的副本生成一个随机 UUID，不修改传入的对象。

## 签名 {#signature}

~~~python
def upsert(self, items: Sequence[Document], /, **kwargs: Any) -> UpsertResponse:
~~~

## 参数 {#parameters}

- <span id="items"></span>`items`：要写入索引的文档序列。此参数只能按位置传入。
- <span id="kwargs"></span>`**kwargs`：额外的关键字参数。当前实现不使用这些参数。

## 返回值 {#returns}

[`UpsertResponse`](https://reference.langchain.com/python/langchain-core/indexing/base/UpsertResponse)：分别列出新增或更新成功与失败的 ID。当前内存实现返回的失败列表为空。
