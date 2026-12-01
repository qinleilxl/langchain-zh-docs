---
kind: "method"
source: "https://reference.langchain.com/python/langchain-core/indexing/in_memory/InMemoryDocumentIndex/delete"
title: "delete"
qualifiedName: "langchain_core.indexing.in_memory.InMemoryDocumentIndex.delete"
descriptionZh: "在当前索引中按 ID 删除文档。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/indexing/in_memory.py#L60"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

在当前索引中按 ID 删除文档。

从当前实例的字典中按 ID 删除文档。ID 不存在时跳过；否则将它计入实际删除的结果。空列表有效，删除数量为零。

## 签名 {#signature}

~~~python
def delete(self, ids: list[str] | None = None, **kwargs: Any) -> DeleteResponse:
~~~

## 参数 {#parameters}

- <span id="ids"></span>`ids`：要删除的 ID 列表。默认值为 `None`。
- <span id="kwargs"></span>`**kwargs`：额外的关键字参数。当前实现不使用这些参数。

## 返回值 {#returns}

[`DeleteResponse`](https://reference.langchain.com/python/langchain-core/indexing/base/DeleteResponse)：报告实际删除和删除失败的条目。

## 异常 {#raises}

- `ValueError`：未提供 `ids`（或传入 `None`）。
