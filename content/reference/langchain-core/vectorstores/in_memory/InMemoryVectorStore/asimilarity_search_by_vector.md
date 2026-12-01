---
kind: "method"
source: "https://reference.langchain.com/python/langchain-core/vectorstores/in_memory/InMemoryVectorStore/asimilarity_search_by_vector"
title: "asimilarity_search_by_vector"
qualifiedName: "langchain_core.vectorstores.in_memory.InMemoryVectorStore.asimilarity_search_by_vector"
descriptionZh: "异步接口：返回与给定向量最相似的文档，不附带分数。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/vectorstores/in_memory.py#L397"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

异步接口：返回与给定向量最相似的文档，不附带分数。

## 签名 {#signature}

```python
async def asimilarity_search_by_vector(
    self,
    embedding: list[float],
    k: int = 4,
    **kwargs: Any,
) -> list[Document]:
    ...
```

此方法调用同步的 `similarity_search_by_vector()`。最多返回 `k` 个文档，也可将 `filter` 转交给搜索实现。
