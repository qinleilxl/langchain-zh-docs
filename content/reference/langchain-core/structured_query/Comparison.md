---
kind: "class"
source: "https://reference.langchain.com/python/langchain-core/structured_query/Comparison"
title: "Comparison"
qualifiedName: "langchain_core.structured_query.Comparison"
descriptionZh: "将属性与给定值进行比较。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/structured_query.py#L126"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

将属性与给定值进行比较。

## 签名 {#signature}

~~~python
Comparison(
    comparator: Comparator,
    attribute: str,
    value: Any,
    **kwargs: Any,
)
~~~

## 参数 {#parameters}

- <span id="comparator"></span>`comparator`：使用的比较运算符。
- <span id="attribute"></span>`attribute`：指定要与给定值比较的属性名。
- <span id="value"></span>`value`：用来与属性值比较的目标值。
- <span id="kwargs"></span>`**kwargs`：传给 Pydantic 基类的其他关键字参数。

## 继承关系 {#extends}

- [`FilterDirective`](https://reference.langchain.com/python/langchain-core/structured_query/FilterDirective)

<span id="member-__init__-0"></span>

## 构造方法 {#constructors}

~~~python
def __init__(
    self, comparator: Comparator, attribute: str, value: Any, **kwargs: Any
) -> None:
~~~

## 属性 {#properties}

- <span id="member-comparator-0"></span>[`comparator`](https://reference.langchain.com/python/langchain-core/structured_query/Comparison/comparator)：使用的比较运算符。
- <span id="member-attribute-1"></span>[`attribute`](https://reference.langchain.com/python/langchain-core/structured_query/Comparison/attribute)：指定要与给定值比较的属性名。
- <span id="member-value-2"></span>[`value`](https://reference.langchain.com/python/langchain-core/structured_query/Comparison/value)：用来与属性值比较的目标值。

## 继承自 `Expr` {#inherited-expr}

- <span id="inherited-Expr-accept-0"></span>[`accept`](https://reference.langchain.com/python/langchain-core/structured_query/Expr/accept)：调用访问者处理当前表达式。
