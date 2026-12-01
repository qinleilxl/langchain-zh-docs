---
kind: "class"
source: "https://reference.langchain.com/python/langchain-core/structured_query/FilterDirective"
title: "FilterDirective"
qualifiedName: "langchain_core.structured_query.FilterDirective"
descriptionZh: "筛选表达式的基类。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/structured_query.py#L122"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

筛选表达式的基类。

用于表示结构化查询中的筛选条件，例如 [`Comparison`](https://reference.langchain.com/python/langchain-core/structured_query/Comparison) 或 [`Operation`](https://reference.langchain.com/python/langchain-core/structured_query/Operation)。

## 签名 {#signature}

~~~python
class FilterDirective(Expr, ABC): ...
~~~

## 继承关系 {#extends}

- [`Expr`](https://reference.langchain.com/python/langchain-core/structured_query/Expr)
- `abc.ABC`

## 继承自 `Expr` {#inherited-expr}

- <span id="inherited-Expr-accept-0"></span>[`accept`](https://reference.langchain.com/python/langchain-core/structured_query/Expr/accept)：调用访问者处理当前表达式。
