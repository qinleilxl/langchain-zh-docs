---
title: "fetch_k"
kind: "attribute"
descriptionZh: "重新排序前从向量存储检索的候选示例数。"
qualifiedName: "langchain_core.example_selectors.semantic_similarity.MaxMarginalRelevanceExampleSelector.fetch_k"
source: "https://reference.langchain.com/python/langchain-core/example_selectors/semantic_similarity/MaxMarginalRelevanceExampleSelector/fetch_k"
status: "translated"
version: "1.8.0"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/example_selectors/semantic_similarity.py#L238"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

重新排序前从向量存储检索的候选示例数。

交给最大边际相关性（MMR）算法重新排序的候选 `Document` 数量。 默认检索 20 条候选，再选出至多 `k` 条。

## 签名 {#signature}

~~~python
fetch_k: int = 20
~~~
