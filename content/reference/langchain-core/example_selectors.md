---
title: "example_selectors"
kind: "module"
descriptionZh: "从候选示例中为提示词选择例子。"
qualifiedName: "langchain_core.example_selectors"
source: "https://reference.langchain.com/python/langchain-core/example_selectors"
status: "translated"
version: "1.8.0"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/example_selectors/__init__.py"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

从候选示例中为提示词选择例子。

示例选择器负责决定哪些示例放进提示词，以便针对当前输入选择最合适的例子。可按长度控制示例预算，也可借助向量存储按语义相似度或最大边际相关性（MMR）检索。

## 函数 {#functions}

- <span id="member-import_attr-0"></span>[`import_attr`](https://reference.langchain.com/python/langchain-core/_import_utils/import_attr)：按需导入模块中的属性。
- <span id="member-sorted_values-1"></span>[`sorted_values`](https://reference.langchain.com/python/langchain-core/example_selectors/semantic_similarity/sorted_values)：按字典键的顺序取出各键对应的值。

## 类 {#classes}

- <span id="member-BaseExampleSelector-0"></span>[`BaseExampleSelector`](https://reference.langchain.com/python/langchain-core/example_selectors/base/BaseExampleSelector)：用于选择提示词示例的抽象接口。
- <span id="member-LengthBasedExampleSelector-1"></span>[`LengthBasedExampleSelector`](https://reference.langchain.com/python/langchain-core/example_selectors/length_based/LengthBasedExampleSelector)：按提示词的长度预算选取示例。
- <span id="member-MaxMarginalRelevanceExampleSelector-2"></span>[`MaxMarginalRelevanceExampleSelector`](https://reference.langchain.com/python/langchain-core/example_selectors/semantic_similarity/MaxMarginalRelevanceExampleSelector)：用最大边际相关性（Maximal Marginal Relevance，MMR）选择示例。
- <span id="member-SemanticSimilarityExampleSelector-3"></span>[`SemanticSimilarityExampleSelector`](https://reference.langchain.com/python/langchain-core/example_selectors/semantic_similarity/SemanticSimilarityExampleSelector)：按语义相似度选取示例。

## 子模块 {#modules}

- <span id="member-base-0"></span>[`base`](https://reference.langchain.com/python/langchain-core/example_selectors/base)：定义在提示词中选用示例的接口。
- <span id="member-semantic_similarity-1"></span>[`semantic_similarity`](https://reference.langchain.com/python/langchain-core/example_selectors/semantic_similarity)：利用向量存储按语义相关性为提示词选择示例。
- <span id="member-length_based-2"></span>[`length_based`](https://reference.langchain.com/python/langchain-core/example_selectors/length_based)：根据长度预算选择提示词示例。
