---
kind: "attribute"
source: "https://reference.langchain.com/python/langchain-core/decisions/types/ChoiceAnswer/probabilities"
title: "probabilities"
qualifiedName: "langchain_core.decisions.types.ChoiceAnswer.probabilities"
descriptionZh: "每个候选标签对应的概率，以标签名为键。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/decisions/types.py#L261"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

每个候选标签对应的概率，以标签名为键。

答案会保留完整的概率分布，因此应用可以自行计算置信度或采用与提供方不同的风险策略。

## 签名 {#signature}

~~~python
probabilities: dict[str, float]
~~~
