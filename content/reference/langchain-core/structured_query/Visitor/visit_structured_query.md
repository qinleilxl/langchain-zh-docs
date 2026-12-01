---
kind: "method"
source: "https://reference.langchain.com/python/langchain-core/structured_query/Visitor/visit_structured_query"
title: "visit_structured_query"
qualifiedName: "langchain_core.structured_query.Visitor.visit_structured_query"
descriptionZh: "转换一条结构化查询。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/structured_query.py#L62"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

转换一条结构化查询。

## 签名 {#signature}

~~~python
def visit_structured_query(self, structured_query: StructuredQuery) -> Any:
~~~

## 参数 {#parameters}

- <span id="structured_query"></span>`structured_query`：要转换的 [`StructuredQuery`](https://reference.langchain.com/python/langchain-core/structured_query/StructuredQuery) 对象。

## 返回值 {#returns}

由访问者实现决定的转换结果。
