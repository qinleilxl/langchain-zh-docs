---
kind: "attribute"
source: "https://reference.langchain.com/python/langchain-core/decisions/types/ScoreAnswer/score"
title: "score"
qualifiedName: "langchain_core.decisions.types.ScoreAnswer.score"
descriptionZh: "按有序标准得到的等级期望值。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/decisions/types.py#L282"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

按有序标准得到的等级期望值。

该值概括各整数等级的概率分布，不代表只选中了某一级，因此可能带有小数。

## 签名 {#signature}

~~~python
score: float
~~~
