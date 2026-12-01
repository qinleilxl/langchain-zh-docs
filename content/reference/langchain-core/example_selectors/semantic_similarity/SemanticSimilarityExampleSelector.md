---
title: "SemanticSimilarityExampleSelector"
kind: "class"
descriptionZh: "按语义相似度选取示例。"
qualifiedName: "langchain_core.example_selectors.semantic_similarity.SemanticSimilarityExampleSelector"
source: "https://reference.langchain.com/python/langchain-core/example_selectors/semantic_similarity/SemanticSimilarityExampleSelector"
status: "translated"
version: "1.8.0"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/example_selectors/semantic_similarity.py#L101"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

按语义相似度选取示例。

向量存储中的文档元数据保存原始示例字段。检索得到文档后，选择器从元数据中还原示例；`input_keys` 控制哪些字段参与检索，`example_keys` 控制哪些字段出现在结果里。

基类 `_VectorStoreExampleSelector` 提供 [`vectorstore`](https://reference.langchain.com/python/langchain-core/example_selectors/semantic_similarity/_VectorStoreExampleSelector/vectorstore)、[`k`](https://reference.langchain.com/python/langchain-core/example_selectors/semantic_similarity/_VectorStoreExampleSelector/k)、[`input_keys`](https://reference.langchain.com/python/langchain-core/example_selectors/semantic_similarity/_VectorStoreExampleSelector/input_keys)、[`example_keys`](https://reference.langchain.com/python/langchain-core/example_selectors/semantic_similarity/_VectorStoreExampleSelector/example_keys)、[`vectorstore_kwargs`](https://reference.langchain.com/python/langchain-core/example_selectors/semantic_similarity/_VectorStoreExampleSelector/vectorstore_kwargs)，以及 [`add_example`](https://reference.langchain.com/python/langchain-core/example_selectors/semantic_similarity/_VectorStoreExampleSelector/add_example) 和 [`aadd_example`](https://reference.langchain.com/python/langchain-core/example_selectors/semantic_similarity/_VectorStoreExampleSelector/aadd_example)。 查询会使用向量存储的相似度搜索。

以下构造参数由 Pydantic 根据模型字段生成。上游参考页的空括号未列出这些字段。

## 签名 {#signature}

~~~python
SemanticSimilarityExampleSelector(
    *,
    vectorstore: VectorStore,
    k: int = 4,
    example_keys: list[str] | None = None,
    input_keys: list[str] | None = None,
    vectorstore_kwargs: dict[str, Any] | None = None,
)
~~~

## 基类 {#extends}

`_VectorStoreExampleSelector`

## 方法 {#methods}

- <span id="member-select_examples-0"></span>[`select_examples`](https://reference.langchain.com/python/langchain-core/example_selectors/semantic_similarity/SemanticSimilarityExampleSelector/select_examples)：按语义相似度选取与输入最接近的示例。
- <span id="member-aselect_examples-1"></span>[`aselect_examples`](https://reference.langchain.com/python/langchain-core/example_selectors/semantic_similarity/SemanticSimilarityExampleSelector/aselect_examples)：以异步方式按语义相似度选取示例。
- <span id="member-from_examples-2"></span>[`from_examples`](https://reference.langchain.com/python/langchain-core/example_selectors/semantic_similarity/SemanticSimilarityExampleSelector/from_examples)：使用示例列表和嵌入接口创建少样本（k-shot）示例选择器。
- <span id="member-afrom_examples-3"></span>[`afrom_examples`](https://reference.langchain.com/python/langchain-core/example_selectors/semantic_similarity/SemanticSimilarityExampleSelector/afrom_examples)：使用示例列表和嵌入接口异步创建少样本（k-shot）示例选择器。
