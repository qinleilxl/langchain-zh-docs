---
source: https://reference.langchain.com/python/langgraph.store/base/batch/AsyncBatchedBaseStore/alist_namespaces
title: alist_namespaces
kind: method
descriptionZh: 向后台队列提交列出并筛选命名空间的操作，并等待其结果。
qualifiedName: langgraph.store.base.batch.AsyncBatchedBaseStore.alist_namespaces
version: 4.3.2
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/langgraph/store/base/batch.py#L167
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/LICENSE
status: translated
---

向后台队列提交列出并筛选命名空间的操作，并等待其结果。

参数含义见 [`BaseStore.alist_namespaces()`](https://reference.langchain.com/python/langgraph.store/base/BaseStore/alist_namespaces)。

## 签名 {#signature}

```python
async alist_namespaces(
    self,
    *,
    prefix: NamespacePath | None = None,
    suffix: NamespacePath | None = None,
    max_depth: int | None = None,
    limit: int = 100,
    offset: int = 0,
) -> list[tuple[str, ...]]
```

## 参数 {#parameters}

- `prefix`（`NamespacePath | None`）：仅保留以此路径开头的命名空间。
- `suffix`（`NamespacePath | None`）：仅保留以此路径结尾的命名空间。
- `max_depth`（`int | None`）：返回路径的最大层级深度，更深的路径会截断到该深度。
- `limit`（`int`）：最多返回的结果数。
- `offset`（`int`）：返回结果前跳过的数量，用于分页。

## 返回值 {#returns}

`list[tuple[str, ...]]`：返回与条件匹配的命名空间路径。
