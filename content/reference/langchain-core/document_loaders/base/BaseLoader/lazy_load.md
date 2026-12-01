---
title: "lazy_load"
kind: "method"
descriptionZh: "按需产出文档。"
qualifiedName: "langchain_core.document_loaders.base.BaseLoader.lazy_load"
source: "https://reference.langchain.com/python/langchain-core/document_loaders/base/BaseLoader/lazy_load"
status: "translated"
version: "1.8.0"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/document_loaders/base.py#L91"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

按需产出文档。

子类应通过生成器实现它。为兼容早期只重写 `load()` 的实现，基类会把该方法返回的结果转换成迭代器；该兼容路径并不能避免一次性加载。

## 签名 {#signature}

~~~python
def lazy_load(self) -> Iterator[Document]
~~~

## 返回值 {#returns}

`Iterator[Document]`：按需产出的文档迭代器。

## 异常 {#raises}

`NotImplementedError`：子类既未实现此方法，也未重写 `load()`。
