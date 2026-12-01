---
kind: "module"
source: "https://reference.langchain.com/python/langchain-core/indexing/base"
title: "base"
qualifiedName: "langchain_core.indexing.base"
descriptionZh: "定义索引所用的记录管理器、文档索引和写入响应。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/indexing/base.py"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

本模块定义文档索引和记录管理器的接口，并提供用于测试的内存记录管理器以及新增、更新和删除操作的响应类型。

## 函数 {#functions}

- <span id="member-beta-0"></span>[`beta()`](https://reference.langchain.com/python/langchain-core/_api/beta_decorator/beta)：标记仍可能变更的测试版接口。
- <span id="member-run_in_executor-1"></span>[`run_in_executor()`](https://reference.langchain.com/python/langchain-core/runnables/config/run_in_executor)：通过执行器运行函数。

## 类 {#classes}

- <span id="member-BaseRetriever-0"></span>[`BaseRetriever`](https://reference.langchain.com/python/langchain-core/retrievers/BaseRetriever)：文档检索器的抽象接口。
- <span id="member-Document-1"></span>[`Document`](https://reference.langchain.com/python/langchain-core/documents/base/Document)：包含文本和元数据的文档。
- <span id="member-RecordManager-2"></span>[`RecordManager`](https://reference.langchain.com/python/langchain-core/indexing/base/RecordManager)：记录已写入文档和写入时间的抽象接口。
- <span id="member-InMemoryRecordManager-3"></span>[`InMemoryRecordManager`](https://reference.langchain.com/python/langchain-core/indexing/base/InMemoryRecordManager)：供测试使用的内存记录管理器。
- <span id="member-UpsertResponse-4"></span>[`UpsertResponse`](https://reference.langchain.com/python/langchain-core/indexing/base/UpsertResponse)：新增或更新操作的通用响应。
- <span id="member-DeleteResponse-5"></span>[`DeleteResponse`](https://reference.langchain.com/python/langchain-core/indexing/base/DeleteResponse)：删除操作的通用响应。
- <span id="member-DocumentIndex-6"></span>[`DocumentIndex`](https://reference.langchain.com/python/langchain-core/indexing/base/DocumentIndex)：支持写入、删除和查询的文档检索器接口。
