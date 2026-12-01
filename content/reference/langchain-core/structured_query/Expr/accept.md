---
kind: "method"
source: "https://reference.langchain.com/python/langchain-core/structured_query/Expr/accept"
title: "accept"
qualifiedName: "langchain_core.structured_query.Expr.accept"
descriptionZh: "调用访问者处理当前表达式。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/structured_query.py#L85"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

调用访问者处理当前表达式。

根据当前表达式的类名选择访问者方法。例如，[`StructuredQuery`](https://reference.langchain.com/python/langchain-core/structured_query/StructuredQuery) 会调用 `visitor.visit_structured_query(self)`。

## 签名 {#signature}

~~~python
def accept(self, visitor: Visitor) -> Any:
~~~

## 参数 {#parameters}

- <span id="visitor"></span>`visitor`：要接收当前表达式的访问者。

## 返回值 {#returns}

访问者方法处理该表达式后返回的结果。
