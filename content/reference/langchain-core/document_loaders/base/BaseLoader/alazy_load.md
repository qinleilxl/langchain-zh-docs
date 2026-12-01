---
title: "alazy_load"
kind: "method"
descriptionZh: "异步地按需产出文档。"
qualifiedName: "langchain_core.document_loaders.base.BaseLoader.alazy_load"
source: "https://reference.langchain.com/python/langchain-core/document_loaders/base/BaseLoader/alazy_load"
status: "translated"
version: "1.8.0"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/document_loaders/base.py#L102"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

异步地按需产出文档。

基类在执行器中调用同步的 `lazy_load()` 并逐个取出元素，使调用方可以用 `async for` 逐篇消费。

## 签名 {#signature}

~~~python
async def alazy_load(self) -> AsyncIterator[Document]
~~~

## 返回值 {#returns}

`AsyncIterator[Document]`：按需产出的文档异步迭代器。
