---
kind: "attribute"
source: "https://reference.langchain.com/python/langchain-core/decisions/types/Score/criteria"
title: "criteria"
qualifiedName: "langchain_core.decisions.types.Score.criteria"
descriptionZh: "按顺序列出的评分等级说明，至少两项，从零开始编号。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/decisions/types.py#L202"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

按顺序列出的评分等级说明，至少两项，从零开始编号。

## 签名 {#signature}

~~~python
criteria: list[JsonValue] = Field(min_length=2)
~~~
