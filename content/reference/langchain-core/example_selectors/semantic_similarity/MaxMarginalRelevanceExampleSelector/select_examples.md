---
title: "select_examples"
kind: "method"
descriptionZh: "用最大边际相关性（MMR）按输入选取示例。"
qualifiedName: "langchain_core.example_selectors.semantic_similarity.MaxMarginalRelevanceExampleSelector.select_examples"
source: "https://reference.langchain.com/python/langchain-core/example_selectors/semantic_similarity/MaxMarginalRelevanceExampleSelector/select_examples"
status: "translated"
version: "1.8.0"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/example_selectors/semantic_similarity.py#L241"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

用最大边际相关性（MMR）按输入选取示例。

将选中的输入字段转成检索文本，带上 `k` 和 `fetch_k` 调用 `vectorstore.max_marginal_relevance_search()`，兼顾相关性与多样性。

## 签名 {#signature}

~~~python
def select_examples(self, input_variables: dict[str, str]) -> list[dict[str, Any]]
~~~

## 参数 {#parameters}

- <span id="input_variables"></span>`input_variables: dict[str, str]`：要用于检索的输入变量字典。

## 返回值 {#returns}

`list[dict[str, Any]]`：从检索结果的文档元数据还原而成的示例列表；若设置了非空的 `example_keys`，仅返回指定字段。

## 异常 {#raises}

`KeyError`：输入缺少非空 `input_keys` 中选定的键，或检索结果的元数据缺少非空 `example_keys` 中选定的键。
