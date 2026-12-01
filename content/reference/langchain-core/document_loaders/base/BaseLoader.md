---
title: "BaseLoader"
kind: "class"
descriptionZh: "文档加载器的基类。"
qualifiedName: "langchain_core.document_loaders.base.BaseLoader"
source: "https://reference.langchain.com/python/langchain-core/document_loaders/base/BaseLoader"
status: "translated"
version: "1.8.0"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/document_loaders/base.py#L26"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

文档加载器的基类。

实现加载器时，应编写基于生成器的 `lazy_load()`，避免一次把所有文档读入内存。`load()` 是供调用者使用的便捷方法，子类不应重写。

## 签名 {#signature}

~~~python
BaseLoader()
~~~

## 基类 {#extends}

`abc.ABC`

## 方法 {#methods}

- <span id="member-load-0"></span>[`load`](https://reference.langchain.com/python/langchain-core/document_loaders/base/BaseLoader/load)：一次性读取全部文档。
- <span id="member-aload-1"></span>[`aload`](https://reference.langchain.com/python/langchain-core/document_loaders/base/BaseLoader/aload)：异步读取全部文档。
- <span id="member-load_and_split-2"></span>[`load_and_split`](https://reference.langchain.com/python/langchain-core/document_loaders/base/BaseLoader/load_and_split)：加载文档并将其切分为文档分块。
- <span id="member-lazy_load-3"></span>[`lazy_load`](https://reference.langchain.com/python/langchain-core/document_loaders/base/BaseLoader/lazy_load)：按需产出文档。
- <span id="member-alazy_load-4"></span>[`alazy_load`](https://reference.langchain.com/python/langchain-core/document_loaders/base/BaseLoader/alazy_load)：异步地按需产出文档。
