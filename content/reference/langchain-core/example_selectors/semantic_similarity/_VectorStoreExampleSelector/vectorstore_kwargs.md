---
title: "vectorstore_kwargs"
kind: "attribute"
descriptionZh: "供向量存储相似度搜索使用的额外关键字参数。"
qualifiedName: "langchain_core.example_selectors.semantic_similarity._VectorStoreExampleSelector.vectorstore_kwargs"
source: "https://reference.langchain.com/python/langchain-core/example_selectors/semantic_similarity/_VectorStoreExampleSelector/vectorstore_kwargs"
status: "translated"
version: "1.8.0"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/example_selectors/semantic_similarity.py#L47"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

供向量存储相似度搜索使用的额外关键字参数。

传给向量存储相似度搜索方法的额外关键字参数：同步用 `similarity_search()`，异步用 `asimilarity_search()`。 最大边际相关性选择器不会把此字段传给 MMR 搜索方法。

## 签名 {#signature}

~~~python
vectorstore_kwargs: dict[str, Any] | None = None
~~~
