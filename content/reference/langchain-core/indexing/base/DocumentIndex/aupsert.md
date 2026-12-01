---
kind: "method"
source: "https://reference.langchain.com/python/langchain-core/indexing/base/DocumentIndex/aupsert"
title: "aupsert"
qualifiedName: "langchain_core.indexing.base.DocumentIndex.aupsert"
descriptionZh: "异步向索引新增或更新文档。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/indexing/base.py#L535"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

异步向索引新增或更新文档。

有 `id` 时使用该值；未提供时，实现可以生成 ID。指定的 ID 已存在时覆写原文档，否则新增文档。

异步接口默认通过执行器调用相应的同步方法。

## 签名 {#signature}

~~~python
async def aupsert(
        self, items: Sequence[Document], /, **kwargs: Any
    ) -> UpsertResponse:
~~~

## 参数 {#parameters}

- <span id="items"></span>`items`：要写入索引的文档序列。此参数只能按位置传入。
- <span id="kwargs"></span>`**kwargs`：额外的关键字参数。由后端实现解释。

## 返回值 {#returns}

[`UpsertResponse`](https://reference.langchain.com/python/langchain-core/indexing/base/UpsertResponse)：分别列出新增或更新成功与失败的 ID。
