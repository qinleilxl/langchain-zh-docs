---
kind: "exception"
source: "https://reference.langchain.com/python/langchain-core/indexing/api/IndexingException"
title: "IndexingException"
qualifiedName: "langchain_core.indexing.api.IndexingException"
descriptionZh: "索引操作失败时抛出的异常。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/indexing/api.py#L153"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

索引操作失败时抛出的异常。

索引操作失败时抛出此异常。例如，删除过程中，向量存储明确返回失败，或文档索引报告有删除失败的条目时，[索引函数](https://reference.langchain.com/python/langchain-core/indexing/api/index)会抛出该异常。

## 签名 {#signature}

~~~python
IndexingException(*args)
~~~

沿用 Python 异常的构造方式；例如可传入一条错误消息。

## 继承关系 {#extends}

- [`LangChainException`](https://reference.langchain.com/python/langchain-core/exceptions/LangChainException)
