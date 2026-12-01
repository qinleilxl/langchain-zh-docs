---
kind: "method"
source: "https://reference.langchain.com/python/langchain-core/vectorstores/in_memory/InMemoryVectorStore/asimilarity_search_with_score"
title: "asimilarity_search_with_score"
qualifiedName: "langchain_core.vectorstores.in_memory.InMemoryVectorStore.asimilarity_search_with_score"
descriptionZh: "异步生成查询的嵌入向量，返回最相似的文档及其余弦相似度。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/vectorstores/in_memory.py#L372"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

异步生成查询的嵌入向量，返回最相似的文档及其余弦相似度。

## 签名 {#signature}

```python
async def asimilarity_search_with_score(
    self,
    query: str,
    k: int = 4,
    **kwargs: Any,
) -> list[tuple[Document, float]]:
    ...
```

最多返回 `k` 个 `(Document, float)` 元组，按相似度从高到低排列。传入 `filter` 可在评分前筛选文档。
