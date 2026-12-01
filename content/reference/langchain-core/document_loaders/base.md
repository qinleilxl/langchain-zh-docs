---
title: "base"
kind: "module"
descriptionZh: "定义文档加载器的抽象接口。"
qualifiedName: "langchain_core.document_loaders.base"
source: "https://reference.langchain.com/python/langchain-core/document_loaders/base"
status: "translated"
version: "1.8.0"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/document_loaders/base.py"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

定义文档加载器的抽象接口。

[`BaseLoader`](https://reference.langchain.com/python/langchain-core/document_loaders/base/BaseLoader)提供同步和异步的文档加载接口；[`BaseBlobParser`](https://reference.langchain.com/python/langchain-core/document_loaders/base/BaseBlobParser)将原始数据解析为一个或多个文档。

## 函数 {#functions}

- <span id="member-run_in_executor-0"></span>[`run_in_executor`](https://reference.langchain.com/python/langchain-core/runnables/config/run_in_executor)：在执行器中运行同步函数，并以异步方式获取结果。

## 类 {#classes}

- <span id="member-Document-0"></span>[`Document`](https://reference.langchain.com/python/langchain-core/documents/base/Document)：封装正文与元数据的文档类型。
- <span id="member-Blob-1"></span>[`Blob`](https://reference.langchain.com/python/langchain-core/documents/base/Blob)：封装用于加载文档和处理文件的原始字节或文本。
- <span id="member-BaseLoader-2"></span>[`BaseLoader`](https://reference.langchain.com/python/langchain-core/document_loaders/base/BaseLoader)：文档加载器的基类。
- <span id="member-BaseBlobParser-3"></span>[`BaseBlobParser`](https://reference.langchain.com/python/langchain-core/document_loaders/base/BaseBlobParser)：原始数据解析器的抽象基类。
