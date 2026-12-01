---
kind: "class"
source: "https://reference.langchain.com/python/langchain-core/structured_query/Comparator"
title: "Comparator"
qualifiedName: "langchain_core.structured_query.Comparator"
descriptionZh: "比较运算符的枚举。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/structured_query.py#L107"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

比较运算符的枚举。

此处只定义运算符及其字符串值，具体比较语义和支持范围由后端决定。

## 签名 {#signature}

~~~python
class Comparator(StrEnum):
    EQ = "eq"
    NE = "ne"
    GT = "gt"
    GTE = "gte"
    LT = "lt"
    LTE = "lte"
    CONTAIN = "contain"
    LIKE = "like"
    IN = "in"
    NIN = "nin"
~~~

## 继承关系 {#extends}

- `enum.StrEnum`

## 属性 {#properties}

- <span id="member-EQ-0"></span>[`EQ`](https://reference.langchain.com/python/langchain-core/structured_query/Comparator/EQ)：检查属性值是否等于给定值。
- <span id="member-NE-1"></span>[`NE`](https://reference.langchain.com/python/langchain-core/structured_query/Comparator/NE)：检查属性值是否不等于给定值。
- <span id="member-GT-2"></span>[`GT`](https://reference.langchain.com/python/langchain-core/structured_query/Comparator/GT)：检查属性值是否大于给定值。
- <span id="member-GTE-3"></span>[`GTE`](https://reference.langchain.com/python/langchain-core/structured_query/Comparator/GTE)：检查属性值是否大于或等于给定值。
- <span id="member-LT-4"></span>[`LT`](https://reference.langchain.com/python/langchain-core/structured_query/Comparator/LT)：检查属性值是否小于给定值。
- <span id="member-LTE-5"></span>[`LTE`](https://reference.langchain.com/python/langchain-core/structured_query/Comparator/LTE)：检查属性值是否小于或等于给定值。
- <span id="member-CONTAIN-6"></span>[`CONTAIN`](https://reference.langchain.com/python/langchain-core/structured_query/Comparator/CONTAIN)：检查属性值是否包含给定值。
- <span id="member-LIKE-7"></span>[`LIKE`](https://reference.langchain.com/python/langchain-core/structured_query/Comparator/LIKE)：检查属性值是否符合给定模式。
- <span id="member-IN-8"></span>[`IN`](https://reference.langchain.com/python/langchain-core/structured_query/Comparator/IN)：检查属性值是否属于给定集合。
- <span id="member-NIN-9"></span>[`NIN`](https://reference.langchain.com/python/langchain-core/structured_query/Comparator/NIN)：检查属性值是否不属于给定集合。
