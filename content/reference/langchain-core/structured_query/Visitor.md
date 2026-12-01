---
kind: "class"
source: "https://reference.langchain.com/python/langchain-core/structured_query/Visitor"
title: "Visitor"
qualifiedName: "langchain_core.structured_query.Visitor"
descriptionZh: "定义用访问者模式转换中间表示（IR）的接口。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/structured_query.py#L15"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

定义用访问者模式转换中间表示（IR）的接口。

## 签名 {#signature}

~~~python
class Visitor(ABC): ...
~~~

实现此接口时，需提供处理逻辑运算、比较表达式和结构化查询的三个抽象方法。

## 继承关系 {#extends}

- `abc.ABC`

## 属性 {#properties}

- <span id="member-allowed_comparators-0"></span>[`allowed_comparators`](https://reference.langchain.com/python/langchain-core/structured_query/Visitor/allowed_comparators)：访问者允许使用的比较运算符。
- <span id="member-allowed_operators-1"></span>[`allowed_operators`](https://reference.langchain.com/python/langchain-core/structured_query/Visitor/allowed_operators)：访问者允许使用的逻辑运算符。

## 方法 {#methods}

- <span id="member-visit_operation-0"></span>[`visit_operation()`](https://reference.langchain.com/python/langchain-core/structured_query/Visitor/visit_operation)：转换一个逻辑运算表达式。
- <span id="member-visit_comparison-1"></span>[`visit_comparison()`](https://reference.langchain.com/python/langchain-core/structured_query/Visitor/visit_comparison)：转换一个比较表达式。
- <span id="member-visit_structured_query-2"></span>[`visit_structured_query()`](https://reference.langchain.com/python/langchain-core/structured_query/Visitor/visit_structured_query)：转换一条结构化查询。
