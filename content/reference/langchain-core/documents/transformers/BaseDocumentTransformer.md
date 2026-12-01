---
kind: "class"
source: "https://reference.langchain.com/python/langchain-core/documents/transformers/BaseDocumentTransformer"
title: "BaseDocumentTransformer"
qualifiedName: "langchain_core.documents.transformers.BaseDocumentTransformer"
descriptionZh: "文档转换器的抽象基类。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/documents/transformers.py#L16"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

文档转换器的抽象基类。

文档转换接收一个 `Document` 对象序列，并返回转换后的 `Document` 对象序列。

## 签名 {#signature}

```python
BaseDocumentTransformer()
```

## 说明 {#description}

**示例**

```python
class EmbeddingsRedundantFilter(BaseDocumentTransformer, BaseModel):
    embeddings: Embeddings
    similarity_fn: Callable = cosine_similarity
    similarity_threshold: float = 0.95

    class Config:
        arbitrary_types_allowed = True

    def transform_documents(
        self, documents: Sequence[Document], **kwargs: Any
    ) -> Sequence[Document]:
        stateful_documents = get_stateful_documents(documents)
        embedded_documents = _get_embeddings_from_stateful_docs(
            self.embeddings, stateful_documents
        )
        included_idxs = _filter_similar_embeddings(
            embedded_documents,
            self.similarity_fn,
            self.similarity_threshold,
        )
        return [stateful_documents[i] for i in sorted(included_idxs)]

    async def atransform_documents(
        self, documents: Sequence[Document], **kwargs: Any
    ) -> Sequence[Document]:
        raise NotImplementedError
```

## 继承关系 {#extends}

- `ABC`

## 方法 {#methods}

- <span id="member-transform_documents-0"></span>[`transform_documents()`](https://reference.langchain.com/python/langchain-core/documents/transformers/BaseDocumentTransformer/transform_documents)：转换一组文档。
- <span id="member-atransform_documents-1"></span>[`atransform_documents()`](https://reference.langchain.com/python/langchain-core/documents/transformers/BaseDocumentTransformer/atransform_documents)：异步转换一组文档。
