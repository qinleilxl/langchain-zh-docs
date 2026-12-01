---
kind: "class"
source: "https://reference.langchain.com/python/langchain-core/decisions/types/NoulAnswer"
title: "NoulAnswer"
qualifiedName: "langchain_core.decisions.types.NoulAnswer"
descriptionZh: "Noul 问题的答案为“是”的概率。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/decisions/types.py#L242"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

[`Noul`](https://reference.langchain.com/python/langchain-core/decisions/types/Noul) 问题的答案为“是”的概率。

## 签名 {#signature}

~~~python
NoulAnswer(
    *,
    type: Literal["noul"],
    noul: float,
)
~~~

## 继承关系 {#extends}

- `pydantic.BaseModel`

## 属性 {#properties}

- <span id="member-type-0"></span>[`type`](https://reference.langchain.com/python/langchain-core/decisions/types/NoulAnswer/type)：序列化时用来区分答案类型的字段。二元答案使用 `"noul"`。
- <span id="member-noul-1"></span>[`noul`](https://reference.langchain.com/python/langchain-core/decisions/types/NoulAnswer/noul)：肯定答案的概率，取值范围为 `0` 到 `1`，包含端点。
