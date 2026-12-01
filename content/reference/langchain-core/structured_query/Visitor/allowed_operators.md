---
kind: "attribute"
source: "https://reference.langchain.com/python/langchain-core/structured_query/Visitor/allowed_operators"
title: "allowed_operators"
qualifiedName: "langchain_core.structured_query.Visitor.allowed_operators"
descriptionZh: "访问者允许使用的逻辑运算符。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/structured_query.py#L21"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

访问者允许使用的逻辑运算符。

默认值为 `None`，表示不通过此字段限制逻辑运算符。

## 签名 {#signature}

~~~python
allowed_operators: Sequence[Operator] | None = None
~~~
