---
source: https://reference.langchain.com/python/langchain-core/vectorstores/base/VectorStore
title: VectorStore
kind: class
descriptionZh: 向量存储和搜索的抽象接口。
qualifiedName: langchain_core.vectorstores.base.VectorStore
version: 1.8.0
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/vectorstores/base.py#L44
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

定义向量存储的通用接口，包括添加和删除文档、按 ID 获取文档、相似度搜索和转为检索器等操作。异步方法和不同搜索策略的可用性取决于具体实现。

## 签名 {#signature}

```python
VectorStore()
```

## 继承关系 {#extends}

- `ABC`

## 属性 {#properties}

- `embeddings`

## 方法 {#methods}

- [`add_texts()`](https://reference.langchain.com/python/langchain-core/vectorstores/base/VectorStore/add_texts)
- [`delete()`](https://reference.langchain.com/python/langchain-core/vectorstores/base/VectorStore/delete)
- [`get_by_ids()`](https://reference.langchain.com/python/langchain-core/vectorstores/base/VectorStore/get_by_ids)
- [`aget_by_ids()`](https://reference.langchain.com/python/langchain-core/vectorstores/base/VectorStore/aget_by_ids)
- [`adelete()`](https://reference.langchain.com/python/langchain-core/vectorstores/base/VectorStore/adelete)
- [`aadd_texts()`](https://reference.langchain.com/python/langchain-core/vectorstores/base/VectorStore/aadd_texts)
- [`add_documents()`](https://reference.langchain.com/python/langchain-core/vectorstores/base/VectorStore/add_documents)
- [`aadd_documents()`](https://reference.langchain.com/python/langchain-core/vectorstores/base/VectorStore/aadd_documents)
- [`search()`](https://reference.langchain.com/python/langchain-core/vectorstores/base/VectorStore/search)
- [`asearch()`](https://reference.langchain.com/python/langchain-core/vectorstores/base/VectorStore/asearch)
- [`similarity_search()`](https://reference.langchain.com/python/langchain-core/vectorstores/base/VectorStore/similarity_search)
- [`similarity_search_with_score()`](https://reference.langchain.com/python/langchain-core/vectorstores/base/VectorStore/similarity_search_with_score)
- [`asimilarity_search_with_score()`](https://reference.langchain.com/python/langchain-core/vectorstores/base/VectorStore/asimilarity_search_with_score)
- [`similarity_search_with_relevance_scores()`](https://reference.langchain.com/python/langchain-core/vectorstores/base/VectorStore/similarity_search_with_relevance_scores)
- [`asimilarity_search_with_relevance_scores()`](https://reference.langchain.com/python/langchain-core/vectorstores/base/VectorStore/asimilarity_search_with_relevance_scores)
- [`asimilarity_search()`](https://reference.langchain.com/python/langchain-core/vectorstores/base/VectorStore/asimilarity_search)
- [`similarity_search_by_vector()`](https://reference.langchain.com/python/langchain-core/vectorstores/base/VectorStore/similarity_search_by_vector)
- [`asimilarity_search_by_vector()`](https://reference.langchain.com/python/langchain-core/vectorstores/base/VectorStore/asimilarity_search_by_vector)
- [`max_marginal_relevance_search()`](https://reference.langchain.com/python/langchain-core/vectorstores/base/VectorStore/max_marginal_relevance_search)
- [`amax_marginal_relevance_search()`](https://reference.langchain.com/python/langchain-core/vectorstores/base/VectorStore/amax_marginal_relevance_search)
- [`max_marginal_relevance_search_by_vector()`](https://reference.langchain.com/python/langchain-core/vectorstores/base/VectorStore/max_marginal_relevance_search_by_vector)
- [`amax_marginal_relevance_search_by_vector()`](https://reference.langchain.com/python/langchain-core/vectorstores/base/VectorStore/amax_marginal_relevance_search_by_vector)
- [`from_documents()`](https://reference.langchain.com/python/langchain-core/vectorstores/base/VectorStore/from_documents)
- [`afrom_documents()`](https://reference.langchain.com/python/langchain-core/vectorstores/base/VectorStore/afrom_documents)
- [`from_texts()`](https://reference.langchain.com/python/langchain-core/vectorstores/base/VectorStore/from_texts)
- [`afrom_texts()`](https://reference.langchain.com/python/langchain-core/vectorstores/base/VectorStore/afrom_texts)
- [`as_retriever()`](https://reference.langchain.com/python/langchain-core/vectorstores/base/VectorStore/as_retriever)
