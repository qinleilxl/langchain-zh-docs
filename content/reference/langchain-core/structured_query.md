---
kind: "module"
source: "https://reference.langchain.com/python/langchain-core/structured_query"
title: "structured_query"
qualifiedName: "langchain_core.structured_query"
descriptionZh: "结构化查询语言的内部表示。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/structured_query.py"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

结构化查询语言的内部表示。

用表达式表示查询文本、筛选条件和返回结果的数量上限。筛选条件可按属性与给定值进行比较，也可通过逻辑运算组合多个条件。各后端可实现 [`Visitor`](https://reference.langchain.com/python/langchain-core/structured_query/Visitor)，把这些表达式转换成自己支持的查询格式。

## 类 {#classes}

- <span id="member-Visitor-0"></span>[`Visitor`](https://reference.langchain.com/python/langchain-core/structured_query/Visitor)：定义用访问者模式转换中间表示（IR）的接口。
- <span id="member-Expr-1"></span>[`Expr`](https://reference.langchain.com/python/langchain-core/structured_query/Expr)：所有查询表达式的基类。
- <span id="member-Operator-2"></span>[`Operator`](https://reference.langchain.com/python/langchain-core/structured_query/Operator)：逻辑运算符的枚举。
- <span id="member-Comparator-3"></span>[`Comparator`](https://reference.langchain.com/python/langchain-core/structured_query/Comparator)：比较运算符的枚举。
- <span id="member-FilterDirective-4"></span>[`FilterDirective`](https://reference.langchain.com/python/langchain-core/structured_query/FilterDirective)：筛选表达式的基类。
- <span id="member-Comparison-5"></span>[`Comparison`](https://reference.langchain.com/python/langchain-core/structured_query/Comparison)：将属性与给定值进行比较。
- <span id="member-Operation-6"></span>[`Operation`](https://reference.langchain.com/python/langchain-core/structured_query/Operation)：对筛选表达式进行逻辑运算。
- <span id="member-StructuredQuery-7"></span>[`StructuredQuery`](https://reference.langchain.com/python/langchain-core/structured_query/StructuredQuery)：结构化查询。
