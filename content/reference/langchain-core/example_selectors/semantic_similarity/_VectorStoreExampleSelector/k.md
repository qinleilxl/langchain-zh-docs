---
title: "k"
kind: "attribute"
descriptionZh: "要选取的示例数量。"
qualifiedName: "langchain_core.example_selectors.semantic_similarity._VectorStoreExampleSelector.k"
source: "https://reference.langchain.com/python/langchain-core/example_selectors/semantic_similarity/_VectorStoreExampleSelector/k"
status: "translated"
version: "1.8.0"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/example_selectors/semantic_similarity.py#L37"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

要选取的示例数量。

默认选取 4 条。如果向量存储返回的结果更少，选择器不会补齐。

## 签名 {#signature}

~~~python
k: int = 4
~~~
