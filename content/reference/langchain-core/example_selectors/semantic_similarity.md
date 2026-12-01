---
title: "semantic_similarity"
kind: "module"
descriptionZh: "利用向量存储按语义相关性为提示词选择示例。"
qualifiedName: "langchain_core.example_selectors.semantic_similarity"
source: "https://reference.langchain.com/python/langchain-core/example_selectors/semantic_similarity"
status: "translated"
version: "1.8.0"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/example_selectors/semantic_similarity.py"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

利用向量存储按语义相关性为提示词选择示例。

可以直接选择最相似的示例，也可以用最大边际相关性（MMR）兼顾相关性和多样性。

## 函数 {#functions}

- <span id="member-sorted_values-0"></span>[`sorted_values`](https://reference.langchain.com/python/langchain-core/example_selectors/semantic_similarity/sorted_values)：按字典键的顺序取出各键对应的值。

## 类 {#classes}

- <span id="member-BaseExampleSelector-0"></span>[`BaseExampleSelector`](https://reference.langchain.com/python/langchain-core/example_selectors/base/BaseExampleSelector)：用于选择提示词示例的抽象接口。
- <span id="member-VectorStore-1"></span>[`VectorStore`](https://reference.langchain.com/python/langchain-core/vectorstores/base/VectorStore)：向量存储的抽象接口。
- <span id="member-Document-2"></span>[`Document`](https://reference.langchain.com/python/langchain-core/documents/base/Document)：检索流程中用于保存文本及关联元数据的文档。
- <span id="member-Embeddings-3"></span>[`Embeddings`](https://reference.langchain.com/python/langchain-core/embeddings/embeddings/Embeddings)：将文本映射为向量的嵌入接口。
- <span id="member-SemanticSimilarityExampleSelector-4"></span>[`SemanticSimilarityExampleSelector`](https://reference.langchain.com/python/langchain-core/example_selectors/semantic_similarity/SemanticSimilarityExampleSelector)：按语义相似度选取示例。
- <span id="member-MaxMarginalRelevanceExampleSelector-5"></span>[`MaxMarginalRelevanceExampleSelector`](https://reference.langchain.com/python/langchain-core/example_selectors/semantic_similarity/MaxMarginalRelevanceExampleSelector)：用最大边际相关性（Maximal Marginal Relevance，MMR）选择示例。
