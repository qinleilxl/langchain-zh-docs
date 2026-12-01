---
title: "model_config"
kind: "attribute"
descriptionZh: "向量存储示例选择器的 Pydantic 配置。"
qualifiedName: "langchain_core.example_selectors.semantic_similarity._VectorStoreExampleSelector.model_config"
source: "https://reference.langchain.com/python/langchain-core/example_selectors/semantic_similarity/_VectorStoreExampleSelector/model_config"
status: "translated"
version: "1.8.0"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/example_selectors/semantic_similarity.py#L50"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

向量存储示例选择器的 Pydantic 配置。

`arbitrary_types_allowed=True` 允许使用向量存储等任意类型；`extra="forbid"` 拒绝未声明的模型字段。

## 签名 {#signature}

~~~python
model_config = ConfigDict(
    arbitrary_types_allowed=True,
    extra="forbid",
)
~~~
