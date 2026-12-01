---
kind: "module"
source: "https://reference.langchain.com/python/langchain-core/indexing/api"
title: "api"
qualifiedName: "langchain_core.indexing.api"
descriptionZh: "将文档写入向量存储或文档索引，并跟踪变更和清理旧条目。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/indexing/api.py"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

本模块实现同步和异步索引流程。根据文档内容和元数据生成 ID，借助记录管理器判断哪些文档需要写入或清理。

## 函数 {#functions}

- <span id="member-index-0"></span>[`index()`](https://reference.langchain.com/python/langchain-core/indexing/api/index)：将文档写入向量存储或文档索引。
- <span id="member-aindex-1"></span>[`aindex()`](https://reference.langchain.com/python/langchain-core/indexing/api/aindex)：异步将文档写入向量存储或文档索引。

## 类 {#classes}

- <span id="member-BaseLoader-0"></span>[`BaseLoader`](https://reference.langchain.com/python/langchain-core/document_loaders/base/BaseLoader)：数据加载器的基类。
- <span id="member-Document-1"></span>[`Document`](https://reference.langchain.com/python/langchain-core/documents/base/Document)：包含文本和元数据的文档。
- <span id="member-LangChainException-2"></span>[`LangChainException`](https://reference.langchain.com/python/langchain-core/exceptions/LangChainException)：LangChain 异常的基类。
- <span id="member-DocumentIndex-3"></span>[`DocumentIndex`](https://reference.langchain.com/python/langchain-core/indexing/base/DocumentIndex)：支持写入、删除和查询的文档检索器接口。
- <span id="member-RecordManager-4"></span>[`RecordManager`](https://reference.langchain.com/python/langchain-core/indexing/base/RecordManager)：记录已写入文档和写入时间的抽象接口。
- <span id="member-VectorStore-5"></span>[`VectorStore`](https://reference.langchain.com/python/langchain-core/vectorstores/base/VectorStore)：向量存储的抽象接口。
- <span id="member-IndexingException-6"></span>[`IndexingException`](https://reference.langchain.com/python/langchain-core/indexing/api/IndexingException)：索引操作失败时抛出的异常。
- <span id="member-IndexingResult-7"></span>[`IndexingResult`](https://reference.langchain.com/python/langchain-core/indexing/api/IndexingResult)：汇总一次索引操作中新增、更新、删除和跳过的文档数量。

## 属性 {#properties}

- <span id="member-NAMESPACE_UUID-0"></span>[`NAMESPACE_UUID`](https://reference.langchain.com/python/langchain-core/indexing/api/NAMESPACE_UUID)：将文档内容和元数据的哈希值映射到 UUID 时使用的固定命名空间。
- <span id="member-T-1"></span>[`T`](https://reference.langchain.com/python/langchain-core/indexing/api/T)：批处理和迭代工具使用的泛型类型变量，表示输入元素的类型。
