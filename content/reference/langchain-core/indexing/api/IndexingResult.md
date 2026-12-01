---
kind: "class"
source: "https://reference.langchain.com/python/langchain-core/indexing/api/IndexingResult"
title: "IndexingResult"
qualifiedName: "langchain_core.indexing.api.IndexingResult"
descriptionZh: "汇总一次索引操作中新增、更新、删除和跳过的文档数量。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/indexing/api.py#L283"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

汇总一次索引操作中新增、更新、删除和跳过的文档数量。

这是一个 `TypedDict`。索引函数返回普通字典，包含下列四个计数字段；四个字段均为必需。

## 签名 {#signature}

~~~python
class IndexingResult(TypedDict):
    num_added: int
    num_updated: int
    num_deleted: int
    num_skipped: int
~~~

## 继承关系 {#extends}

- `typing.TypedDict`

## 构造方法 {#constructors}

<span id="member-__init__-0"></span>

~~~python
IndexingResult(
    *,
    num_added: int,
    num_updated: int,
    num_deleted: int,
    num_skipped: int,
)
~~~

这里列的是类型声明所要求的字段。运行时构造的是普通字典，`TypedDict` 不对字段执行校验。

## 字段 {#properties}

- <span id="member-num_added-0"></span>[`num_added`](https://reference.langchain.com/python/langchain-core/indexing/api/IndexingResult/num_added)：本次索引新增的文档数量。
- <span id="member-num_updated-1"></span>[`num_updated`](https://reference.langchain.com/python/langchain-core/indexing/api/IndexingResult/num_updated)：本次索引重新写入的已有文档数量。
- <span id="member-num_deleted-2"></span>[`num_deleted`](https://reference.langchain.com/python/langchain-core/indexing/api/IndexingResult/num_deleted)：本次索引清理的旧文档数量。
- <span id="member-num_skipped-3"></span>[`num_skipped`](https://reference.langchain.com/python/langchain-core/indexing/api/IndexingResult/num_skipped)：本次索引跳过写入的文档数量。
