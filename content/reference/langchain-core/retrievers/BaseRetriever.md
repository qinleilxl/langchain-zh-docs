---
source: https://reference.langchain.com/python/langchain-core/retrievers/BaseRetriever
title: BaseRetriever
kind: class
descriptionZh: 文档检索系统的抽象基类。
qualifiedName: langchain_core.retrievers.BaseRetriever
version: 1.8.0
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/retrievers.py#L55
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

检索器接收字符串查询，从数据源中返回相关文档。它遵循 [`Runnable`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable) 接口，调用方可使用 `invoke`、`ainvoke`、`batch` 和 `abatch`。

编写自定义检索器时，实现 `_get_relevant_documents` 定义检索逻辑。可按需重写 `_aget_relevant_documents` 提供原生异步实现。

**示例：返回列表中的前五个文档**

```python
from langchain_core.documents import Document
from langchain_core.retrievers import BaseRetriever

class SimpleRetriever(BaseRetriever):
    docs: list[Document]
    k: int = 5

    def _get_relevant_documents(self, query: str) -> list[Document]:
        """Return the first k documents from the list of documents"""
        return self.docs[:self.k]

    async def _aget_relevant_documents(self, query: str) -> list[Document]:
        """(Optional) async native implementation."""
        return self.docs[:self.k]
```

**示例：通过 scikit-learn 向量化器实现简单检索**

```python
from sklearn.metrics.pairwise import cosine_similarity

class TFIDFRetriever(BaseRetriever, BaseModel):
    vectorizer: Any
    docs: list[Document]
    tfidf_array: Any
    k: int = 4

    class Config:
        arbitrary_types_allowed = True

    def _get_relevant_documents(self, query: str) -> list[Document]:
        # Ip -- (n_docs,x), Op -- (n_docs,n_Feats)
        query_vec = self.vectorizer.transform([query])
        # Op -- (n_docs,1) -- Cosine Sim with each doc
        results = cosine_similarity(self.tfidf_array, query_vec).reshape((-1,))
        return [self.docs[i] for i in results.argsort()[-self.k :][::-1]]
```

## 签名 {#signature}

```python
BaseRetriever(
    self,
    *args: Any,
    **kwargs: Any,
)
```

## 继承关系 {#extends}

- `RunnableSerializable[RetrieverInput, RetrieverOutput]`
- `ABC`

## 属性 {#properties}

- `model_config`
- `tags`
- `metadata`

## 方法 {#methods}

- [`invoke()`](https://reference.langchain.com/python/langchain-core/retrievers/BaseRetriever/invoke)
- [`ainvoke()`](https://reference.langchain.com/python/langchain-core/retrievers/BaseRetriever/ainvoke)
