---
kind: "method"
source: "https://reference.langchain.com/python/langchain-core/indexing/base/DocumentIndex/delete"
title: "delete"
qualifiedName: "langchain_core.indexing.base.DocumentIndex.delete"
descriptionZh: "按 ID 或其他条件删除文档。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/indexing/base.py#L564"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

按 ID 或其他条件删除文档。

## 签名 {#signature}

~~~python
def delete(self, ids: list[str] | None = None, **kwargs: Any) -> DeleteResponse:
~~~

## 参数 {#parameters}

- <span id="ids"></span>`ids`：要删除的 ID 列表。默认值为 `None`。
- <span id="kwargs"></span>`**kwargs`：额外的关键字参数。由实现定义，可用于支持清空整个索引或发起非阻塞删除等操作。

## 返回值 {#returns}

[`DeleteResponse`](https://reference.langchain.com/python/langchain-core/indexing/base/DeleteResponse)：报告实际删除和删除失败的条目。

## 异常 {#raises}

- `ValueError`：未提供 ID 或其他删除条件；后端应拒绝这类调用。
