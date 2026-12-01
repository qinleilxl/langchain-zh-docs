---
kind: "method"
source: "https://reference.langchain.com/python/langchain-core/structured_query/Visitor/visit_operation"
title: "visit_operation"
qualifiedName: "langchain_core.structured_query.Visitor.visit_operation"
descriptionZh: "转换一个逻辑运算表达式。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/structured_query.py#L46"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

转换一个逻辑运算表达式。

## 签名 {#signature}

~~~python
def visit_operation(self, operation: Operation) -> Any:
~~~

## 参数 {#parameters}

- <span id="operation"></span>`operation`：要转换的 [`Operation`](https://reference.langchain.com/python/langchain-core/structured_query/Operation) 对象。

## 返回值 {#returns}

由访问者实现决定的转换结果。
