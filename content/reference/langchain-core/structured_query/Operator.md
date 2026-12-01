---
kind: "class"
source: "https://reference.langchain.com/python/langchain-core/structured_query/Operator"
title: "Operator"
qualifiedName: "langchain_core.structured_query.Operator"
descriptionZh: "逻辑运算符的枚举。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/structured_query.py#L99"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

逻辑运算符的枚举。

具体如何执行逻辑运算由后端访问者决定。

## 签名 {#signature}

~~~python
class Operator(StrEnum):
    AND = "and"
    OR = "or"
    NOT = "not"
~~~

## 继承关系 {#extends}

- `enum.StrEnum`

## 属性 {#properties}

- <span id="member-AND-0"></span>[`AND`](https://reference.langchain.com/python/langchain-core/structured_query/Operator/AND)：逻辑与，用于要求条件同时成立。
- <span id="member-OR-1"></span>[`OR`](https://reference.langchain.com/python/langchain-core/structured_query/Operator/OR)：逻辑或，用于要求至少一个条件成立。
- <span id="member-NOT-2"></span>[`NOT`](https://reference.langchain.com/python/langchain-core/structured_query/Operator/NOT)：逻辑非，用于对条件取反。
