---
kind: "module"
source: "https://reference.langchain.com/python/langchain-core/indexing"
title: "indexing"
qualifiedName: "langchain_core.indexing"
descriptionZh: "用于向量存储的文档索引工具。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/indexing/__init__.py"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

`langchain_core.indexing` 提供将数据编入向量存储的辅助功能。索引时会去除重复内容，并跳过未改变的文档，避免覆写。

## 模块 {#modules}

- <span id="member-base-0"></span>[`base`](https://reference.langchain.com/python/langchain-core/indexing/base)：定义索引所用的记录管理器、文档索引和写入响应。
- <span id="member-in_memory-1"></span>[`in_memory`](https://reference.langchain.com/python/langchain-core/indexing/in_memory)：提供通过字典存储文档的内存文档索引。
- <span id="member-api-2"></span>[`api`](https://reference.langchain.com/python/langchain-core/indexing/api)：将文档写入向量存储或文档索引，并跟踪变更和清理旧条目。

## 函数 {#functions}

- <span id="member-import_attr-0"></span>[`import_attr()`](https://reference.langchain.com/python/langchain-core/_import_utils/import_attr)：从包内模块动态导入属性。
- <span id="member-aindex-1"></span>[`aindex()`](https://reference.langchain.com/python/langchain-core/indexing/api/aindex)：异步将文档写入向量存储或文档索引。
- <span id="member-index-2"></span>[`index()`](https://reference.langchain.com/python/langchain-core/indexing/api/index)：将文档写入向量存储或文档索引。

## 类 {#classes}

- <span id="member-IndexingResult-0"></span>[`IndexingResult`](https://reference.langchain.com/python/langchain-core/indexing/api/IndexingResult)：汇总一次索引操作中新增、更新、删除和跳过的文档数量。
- <span id="member-DeleteResponse-1"></span>[`DeleteResponse`](https://reference.langchain.com/python/langchain-core/indexing/base/DeleteResponse)：删除操作的通用响应。
- <span id="member-DocumentIndex-2"></span>[`DocumentIndex`](https://reference.langchain.com/python/langchain-core/indexing/base/DocumentIndex)：支持写入、删除和查询的文档检索器接口。
- <span id="member-InMemoryRecordManager-3"></span>[`InMemoryRecordManager`](https://reference.langchain.com/python/langchain-core/indexing/base/InMemoryRecordManager)：供测试使用的内存记录管理器。
- <span id="member-RecordManager-4"></span>[`RecordManager`](https://reference.langchain.com/python/langchain-core/indexing/base/RecordManager)：记录已写入文档和写入时间的抽象接口。
- <span id="member-UpsertResponse-5"></span>[`UpsertResponse`](https://reference.langchain.com/python/langchain-core/indexing/base/UpsertResponse)：新增或更新操作的通用响应。
