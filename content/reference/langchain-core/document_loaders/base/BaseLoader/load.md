---
title: "load"
kind: "method"
descriptionZh: "一次性读取全部文档。"
qualifiedName: "langchain_core.document_loaders.base.BaseLoader.load"
source: "https://reference.langchain.com/python/langchain-core/document_loaders/base/BaseLoader/load"
status: "translated"
version: "1.8.0"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/document_loaders/base.py#L37"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

一次性读取全部文档。

将 `lazy_load()` 产出的文档收集到列表。子类应实现惰性接口，不应重写此便捷方法。

## 签名 {#signature}

~~~python
def load(self) -> list[Document]
~~~

## 返回值 {#returns}

`list[Document]`：全部已加载文档。
