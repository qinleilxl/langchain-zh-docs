---
title: "MaxMarginalRelevanceExampleSelector"
kind: "class"
descriptionZh: "用最大边际相关性（Maximal Marginal Relevance，MMR）选择示例。"
qualifiedName: "langchain_core.example_selectors.semantic_similarity.MaxMarginalRelevanceExampleSelector"
source: "https://reference.langchain.com/python/langchain-core/example_selectors/semantic_similarity/MaxMarginalRelevanceExampleSelector"
status: "translated"
version: "1.8.0"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/example_selectors/semantic_similarity.py#L231"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

用最大边际相关性（Maximal Marginal Relevance，MMR）选择示例。

MMR 先取 `fetch_k` 个候选，再选出至多 `k` 个示例，兼顾其与查询的相关性和彼此之间的多样性。上游引用的[研究论文](https://arxiv.org/pdf/2211.13892.pdf)报告了这种选择方法在相关实验中的效果。

基类 `_VectorStoreExampleSelector` 提供 [`vectorstore`](https://reference.langchain.com/python/langchain-core/example_selectors/semantic_similarity/_VectorStoreExampleSelector/vectorstore)、[`k`](https://reference.langchain.com/python/langchain-core/example_selectors/semantic_similarity/_VectorStoreExampleSelector/k)、[`input_keys`](https://reference.langchain.com/python/langchain-core/example_selectors/semantic_similarity/_VectorStoreExampleSelector/input_keys)、[`example_keys`](https://reference.langchain.com/python/langchain-core/example_selectors/semantic_similarity/_VectorStoreExampleSelector/example_keys)、[`vectorstore_kwargs`](https://reference.langchain.com/python/langchain-core/example_selectors/semantic_similarity/_VectorStoreExampleSelector/vectorstore_kwargs)，以及 [`add_example`](https://reference.langchain.com/python/langchain-core/example_selectors/semantic_similarity/_VectorStoreExampleSelector/add_example) 和 [`aadd_example`](https://reference.langchain.com/python/langchain-core/example_selectors/semantic_similarity/_VectorStoreExampleSelector/aadd_example)。

以下构造参数由 Pydantic 根据模型字段生成。上游参考页的空括号未列出这些字段。

## 签名 {#signature}

~~~python
MaxMarginalRelevanceExampleSelector(
    *,
    vectorstore: VectorStore,
    k: int = 4,
    example_keys: list[str] | None = None,
    input_keys: list[str] | None = None,
    vectorstore_kwargs: dict[str, Any] | None = None,
    fetch_k: int = 20,
)
~~~

## 基类 {#extends}

`_VectorStoreExampleSelector`

## 属性 {#properties}

- <span id="member-fetch_k-0"></span>[`fetch_k`](https://reference.langchain.com/python/langchain-core/example_selectors/semantic_similarity/MaxMarginalRelevanceExampleSelector/fetch_k)：重新排序前从向量存储检索的候选示例数。

## 方法 {#methods}

- <span id="member-select_examples-0"></span>[`select_examples`](https://reference.langchain.com/python/langchain-core/example_selectors/semantic_similarity/MaxMarginalRelevanceExampleSelector/select_examples)：用最大边际相关性（MMR）按输入选取示例。
- <span id="member-aselect_examples-1"></span>[`aselect_examples`](https://reference.langchain.com/python/langchain-core/example_selectors/semantic_similarity/MaxMarginalRelevanceExampleSelector/aselect_examples)：以异步方式用最大边际相关性（MMR）选取示例。
- <span id="member-from_examples-2"></span>[`from_examples`](https://reference.langchain.com/python/langchain-core/example_selectors/semantic_similarity/MaxMarginalRelevanceExampleSelector/from_examples)：使用示例列表和嵌入接口创建少样本（k-shot）示例选择器。
- <span id="member-afrom_examples-3"></span>[`afrom_examples`](https://reference.langchain.com/python/langchain-core/example_selectors/semantic_similarity/MaxMarginalRelevanceExampleSelector/afrom_examples)：使用示例列表和嵌入接口异步创建少样本（k-shot）示例选择器。
