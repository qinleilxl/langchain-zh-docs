---
kind: "module"
source: "https://reference.langchain.com/python/langchain-core/indexing/in_memory"
title: "in_memory"
qualifiedName: "langchain_core.indexing.in_memory"
descriptionZh: "提供通过字典存储文档的内存文档索引。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/indexing/in_memory.py"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

在字典中按 ID 存储文档，并按查询文本在文档中出现的次数检索；不需要向量存储后端。

## 函数 {#functions}

- <span id="member-beta-0"></span>[`beta()`](https://reference.langchain.com/python/langchain-core/_api/beta_decorator/beta)：标记仍可能变更的测试版接口。

## 类 {#classes}

- <span id="member-CallbackManagerForRetrieverRun-0"></span>[`CallbackManagerForRetrieverRun`](https://reference.langchain.com/python/langchain-core/callbacks/manager/CallbackManagerForRetrieverRun)：管理单次同步检索运行的回调。
- <span id="member-Document-1"></span>[`Document`](https://reference.langchain.com/python/langchain-core/documents/base/Document)：包含文本和元数据的文档。
- <span id="member-UpsertResponse-2"></span>[`UpsertResponse`](https://reference.langchain.com/python/langchain-core/indexing/base/UpsertResponse)：新增或更新操作的通用响应。
- <span id="member-DeleteResponse-3"></span>[`DeleteResponse`](https://reference.langchain.com/python/langchain-core/indexing/base/DeleteResponse)：删除操作的通用响应。
- <span id="member-DocumentIndex-4"></span>[`DocumentIndex`](https://reference.langchain.com/python/langchain-core/indexing/base/DocumentIndex)：支持写入、删除和查询的文档检索器接口。
- <span id="member-InMemoryDocumentIndex-5"></span>[`InMemoryDocumentIndex`](https://reference.langchain.com/python/langchain-core/indexing/in_memory/InMemoryDocumentIndex)：在内存中存储并按查询文本的出现次数检索文档。
