---
kind: "class"
source: "https://reference.langchain.com/python/langchain-core/structured_query/StructuredQuery"
title: "StructuredQuery"
qualifiedName: "langchain_core.structured_query.StructuredQuery"
descriptionZh: "结构化查询。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/structured_query.py#L176"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

结构化查询。

包含查询字符串、可空的筛选表达式，以及可选的结果数量上限。

## 签名 {#signature}

~~~python
StructuredQuery(
    query: str,
    filter: FilterDirective | None,
    limit: int | None = None,
    **kwargs: Any,
)
~~~

## 参数 {#parameters}

- <span id="query"></span>`query`：要执行的查询字符串。
- <span id="filter"></span>`filter`：筛选表达式。
- <span id="limit"></span>`limit`：结果数量上限。
- <span id="kwargs"></span>`**kwargs`：传给 Pydantic 基类的其他关键字参数。

## 继承关系 {#extends}

- [`Expr`](https://reference.langchain.com/python/langchain-core/structured_query/Expr)

<span id="member-__init__-0"></span>

## 构造方法 {#constructors}

~~~python
def __init__(
    self,
    query: str,
    filter: FilterDirective | None,
    limit: int | None = None,
    **kwargs: Any,
) -> None:
~~~

## 属性 {#properties}

- <span id="member-query-0"></span>[`query`](https://reference.langchain.com/python/langchain-core/structured_query/StructuredQuery/query)：要执行的查询字符串。
- <span id="member-filter-1"></span>[`filter`](https://reference.langchain.com/python/langchain-core/structured_query/StructuredQuery/filter)：筛选表达式。
- <span id="member-limit-2"></span>[`limit`](https://reference.langchain.com/python/langchain-core/structured_query/StructuredQuery/limit)：结果数量上限。

## 继承自 `Expr` {#inherited-expr}

- <span id="inherited-Expr-accept-0"></span>[`accept`](https://reference.langchain.com/python/langchain-core/structured_query/Expr/accept)：调用访问者处理当前表达式。
