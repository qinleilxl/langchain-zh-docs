---
title: "aload"
kind: "method"
descriptionZh: "异步读取全部文档。"
qualifiedName: "langchain_core.document_loaders.base.BaseLoader.aload"
source: "https://reference.langchain.com/python/langchain-core/document_loaders/base/BaseLoader/aload"
status: "translated"
version: "1.8.0"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/document_loaders/base.py#L45"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

异步读取全部文档。

遍历 `alazy_load()` 返回的异步迭代器并收集结果。

## 签名 {#signature}

~~~python
async def aload(self) -> list[Document]
~~~

## 返回值 {#returns}

`list[Document]`：全部已加载文档。
