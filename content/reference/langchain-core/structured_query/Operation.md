---
kind: "class"
source: "https://reference.langchain.com/python/langchain-core/structured_query/Operation"
title: "Operation"
qualifiedName: "langchain_core.structured_query.Operation"
descriptionZh: "对筛选表达式进行逻辑运算。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/structured_query.py#L154"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

对筛选表达式进行逻辑运算。

## 签名 {#signature}

~~~python
Operation(
    operator: Operator,
    arguments: list[FilterDirective],
    **kwargs: Any,
)
~~~

## 参数 {#parameters}

- <span id="operator"></span>`operator`：使用的逻辑运算符。
- <span id="arguments"></span>`arguments`：传给逻辑运算符的筛选表达式列表。
- <span id="kwargs"></span>`**kwargs`：传给 Pydantic 基类的其他关键字参数。

## 继承关系 {#extends}

- [`FilterDirective`](https://reference.langchain.com/python/langchain-core/structured_query/FilterDirective)

<span id="member-__init__-0"></span>

## 构造方法 {#constructors}

~~~python
def __init__(
    self, operator: Operator, arguments: list[FilterDirective], **kwargs: Any
) -> None:
~~~

## 属性 {#properties}

- <span id="member-operator-0"></span>[`operator`](https://reference.langchain.com/python/langchain-core/structured_query/Operation/operator)：使用的逻辑运算符。
- <span id="member-arguments-1"></span>[`arguments`](https://reference.langchain.com/python/langchain-core/structured_query/Operation/arguments)：传给逻辑运算符的筛选表达式列表。

## 继承自 `Expr` {#inherited-expr}

- <span id="inherited-Expr-accept-0"></span>[`accept`](https://reference.langchain.com/python/langchain-core/structured_query/Expr/accept)：调用访问者处理当前表达式。
