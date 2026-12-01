---
kind: "class"
source: "https://reference.langchain.com/python/langchain-core/indexing/base/DeleteResponse"
title: "DeleteResponse"
qualifiedName: "langchain_core.indexing.base.DeleteResponse"
descriptionZh: "删除操作的通用响应。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/indexing/base.py#L460"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

删除操作的通用响应。

这是一个 `TypedDict`，所有字段均为可选。向量存储或文档索引可以根据自身实现决定返回哪些字段。

## 签名 {#signature}

~~~python
class DeleteResponse(TypedDict, total=False):
    num_deleted: int
    succeeded: Sequence[str]
    failed: Sequence[str]
    num_failed: int
~~~

## 继承关系 {#extends}

- `typing.TypedDict`

## 构造方法 {#constructors}

<span id="member-__init__-0"></span>

~~~python
DeleteResponse(
    **kwargs,
)
~~~

可传入上述任意字段作为关键字参数。字段是可选的，无需用默认值占位。

## 字段 {#properties}

- <span id="member-num_deleted-0"></span>[`num_deleted`](https://reference.langchain.com/python/langchain-core/indexing/base/DeleteResponse/num_deleted)：实际删除成功的条目数。
- <span id="member-succeeded-1"></span>[`succeeded`](https://reference.langchain.com/python/langchain-core/indexing/base/DeleteResponse/succeeded)：实际删除成功的条目 ID。
- <span id="member-failed-2"></span>[`failed`](https://reference.langchain.com/python/langchain-core/indexing/base/DeleteResponse/failed)：未能删除的条目 ID。
- <span id="member-num_failed-3"></span>[`num_failed`](https://reference.langchain.com/python/langchain-core/indexing/base/DeleteResponse/num_failed)：删除失败的条目数。
