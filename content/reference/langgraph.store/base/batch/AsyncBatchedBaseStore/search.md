---
source: https://reference.langchain.com/python/langgraph.store/base/batch/AsyncBatchedBaseStore/search
title: search
kind: method
descriptionZh: 把搜索条目的操作调度到存储的事件循环，并同步等待结果。
qualifiedName: langgraph.store.base.batch.AsyncBatchedBaseStore.search
version: 4.3.2
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/langgraph/store/base/batch.py#L211
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/LICENSE
status: translated
---

把搜索条目的操作调度到存储的事件循环，并同步等待结果。

不可从存储自身的事件循环中调用此同步方法。请在同一个事件循环中使用对应的异步方法。

参数含义见 [`BaseStore.search()`](https://reference.langchain.com/python/langgraph.store/base/BaseStore/search)。

## 签名 {#signature}

```python
search(
    self,
    namespace_prefix: tuple[str, ...],
    /,
    *,
    query: str | None = None,
    filter: dict[str, Any] | None = None,
    limit: int = 10,
    offset: int = 0,
    refresh_ttl: bool | None = None,
) -> list[SearchItem]
```

## 参数 {#parameters}

- `namespace_prefix`（`tuple[str, ...]`）：要搜索的分层命名空间的前缀。
- `query`（`str | None`）：可选的自然语言查询。
- `filter`（`dict[str, Any] | None`）：用于筛选结果的键值条件。
- `limit`（`int`）：最多返回的结果数。
- `offset`（`int`）：返回结果前跳过的数量，用于分页。
- `refresh_ttl`（`bool | None`）：是否刷新返回条目的生存时间。条目未设置 TTL 时忽略；使用 `None` 时沿用存储的配置。

## 返回值 {#returns}

`list[SearchItem]`：返回匹配的搜索条目列表。
