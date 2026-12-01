---
source: https://reference.langchain.com/python/langgraph.store/base/SearchOp
title: SearchOp
kind: class
descriptionZh: 在指定的命名空间范围内搜索存储条目。
qualifiedName: langgraph.store.base.SearchOp
version: 4.3.2
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/langgraph/store/base/__init__.py#L203
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/LICENSE
status: translated
---

在指定的命名空间范围内搜索存储条目。

可以按字段条件筛选，也可以使用自然语言查询。`limit` 和 `offset` 用于分页。能否进行自然语言搜索取决于存储实现。

## 签名 {#signature}

```python
SearchOp(
    namespace_prefix: tuple[str, ...],
    filter: dict[str, Any] | None = None,
    limit: int = 10,
    offset: int = 0,
    query: str | None = None,
    refresh_ttl: bool = True,
)
```

## 继承关系 {#extends}

- `NamedTuple`

## 示例 {#examples}

### 带筛选条件的分页搜索

```python
SearchOp(
    namespace_prefix=("documents",),
    filter={"type": "report", "status": "active"},
    limit=5,
    offset=10
)
```

### 自然语言搜索

```python
SearchOp(
    namespace_prefix=("users", "content"),
    query="technical documentation about APIs",
    limit=20
)
```

## 字段 {#properties}

### [`namespace_prefix`](https://reference.langchain.com/python/langgraph.store/base/SearchOp/namespace_prefix) {#member-namespace_prefix-0}

类型：`tuple[str, ...]`。

限定搜索范围的命名空间前缀。空元组表示搜索整个存储。

```python
()  # Search entire store
("documents",)  # Search all documents
("users", "content")  # Search within user content
```

### [`filter`](https://reference.langchain.com/python/langgraph.store/base/SearchOp/filter) {#member-filter-1}

类型：`dict[str, Any] | None`。

按键值对筛选结果。可直接指定期望的值，也可使用比较运算符：

- `$eq`：等于，与直接指定值等效。
- `$ne`：不等于。
- `$gt`：大于。
- `$gte`：大于或等于。
- `$lt`：小于。
- `$lte`：小于或等于。

精确匹配：

```python
{"status": "active"}
```

使用比较运算符：

```python
{"score": {"$gt": 4.99}}  # Score greater than 4.99
```

组合多个条件：

```python
{
    "score": {"$gte": 3.0},
    "color": "red"
}
```

### [`limit`](https://reference.langchain.com/python/langgraph.store/base/SearchOp/limit) {#member-limit-2}

类型：`int`。

最多返回多少个搜索结果。默认为 `10`。

### [`offset`](https://reference.langchain.com/python/langgraph.store/base/SearchOp/offset) {#member-offset-3}

类型：`int`。

分页时跳过的匹配条目数。默认为 `0`。

### [`query`](https://reference.langchain.com/python/langgraph.store/base/SearchOp/query) {#member-query-4}

类型：`str | None`。

用于语义搜索的自然语言查询。例如，`"technical documentation about REST APIs"` 表示搜索有关 REST API 的技术文档，`"machine learning papers from 2023"` 表示搜索 2023 年的机器学习论文。

### [`refresh_ttl`](https://reference.langchain.com/python/langgraph.store/base/SearchOp/refresh_ttl) {#member-refresh_ttl-5}

类型：`bool`。

是否刷新返回条目的生存时间（TTL）。默认为 `True`。如果条目没有设置 TTL，或者所用存储适配器未启用 TTL 功能，此字段不起作用。

## 相关指南 {#related-docs}

- [Aerospike 集成](https://docs.langchain.com/oss/python/integrations/providers/aerospike)
