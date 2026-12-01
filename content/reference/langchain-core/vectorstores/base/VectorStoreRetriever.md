---
source: https://reference.langchain.com/python/langchain-core/vectorstores/base/VectorStoreRetriever
title: VectorStoreRetriever
kind: class
descriptionZh: 将向量存储作为标准的文档检索器使用。
qualifiedName: langchain_core.vectorstores.base.VectorStoreRetriever
version: 1.8.0
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/vectorstores/base.py#L965
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

以 [`BaseRetriever`](https://reference.langchain.com/python/langchain-core/retrievers/BaseRetriever) 接口调用向量存储。可通过 `search_type` 选择搜索策略，并通过 `search_kwargs` 传递搜索选项。

## 签名 {#signature}

```python
VectorStoreRetriever(
    self,
    *args: Any,
    **kwargs: Any,
)
```

## 继承关系 {#extends}

- `BaseRetriever`

## 属性 {#properties}

- `vectorstore`
- `search_type`
- `search_kwargs`
- `allowed_search_types`
- `model_config`

## 方法 {#methods}

- [`validate_search_type()`](https://reference.langchain.com/python/langchain-core/vectorstores/base/VectorStoreRetriever/validate_search_type)
- [`add_documents()`](https://reference.langchain.com/python/langchain-core/vectorstores/base/VectorStoreRetriever/add_documents)
- [`aadd_documents()`](https://reference.langchain.com/python/langchain-core/vectorstores/base/VectorStoreRetriever/aadd_documents)
