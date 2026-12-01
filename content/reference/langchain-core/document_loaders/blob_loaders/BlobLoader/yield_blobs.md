---
title: "yield_blobs"
kind: "method"
descriptionZh: "按需产出封装原始数据的 Blob。"
qualifiedName: "langchain_core.document_loaders.blob_loaders.BlobLoader.yield_blobs"
source: "https://reference.langchain.com/python/langchain-core/document_loaders/blob_loaders/BlobLoader/yield_blobs"
status: "translated"
version: "1.8.0"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/document_loaders/blob_loaders.py#L26"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

按需产出封装原始数据的 `Blob`。

这是抽象方法，由加载器子类实现。

## 签名 {#signature}

~~~python
@abstractmethod
def yield_blobs(
    self,
) -> Iterator[Blob]
~~~

## 返回值 {#returns}

`Iterator[Blob]`：原始数据块迭代器。
