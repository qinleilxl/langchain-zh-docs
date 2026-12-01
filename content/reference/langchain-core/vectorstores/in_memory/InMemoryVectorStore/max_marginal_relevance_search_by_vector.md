---
kind: "method"
source: "https://reference.langchain.com/python/langchain-core/vectorstores/in_memory/InMemoryVectorStore/max_marginal_relevance_search_by_vector"
title: "max_marginal_relevance_search_by_vector"
qualifiedName: "langchain_core.vectorstores.in_memory.InMemoryVectorStore.max_marginal_relevance_search_by_vector"
descriptionZh: "根据查询向量筛选候选文档，再使用最大边际相关性选出相似且多样的文档。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/vectorstores/in_memory.py#L418"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

根据查询向量筛选候选文档，再使用最大边际相关性选出相似且多样的文档。

## 签名 {#signature}

```python
def max_marginal_relevance_search_by_vector(
    self,
    embedding: list[float],
    k: int = 4,
    fetch_k: int = 20,
    lambda_mult: float = 0.5,
    *,
    filter: Callable[[Document], bool] | None = None,
    **kwargs: Any,
) -> list[Document]:
    ...
```

`filter` 接收 `Document` 对象，筛选发生在获取候选文档之前。`fetch_k` 控制候选文档数，`k` 控制返回的文档数。`lambda_mult` 为 `0` 时结果最多样，为 `1` 时结果最相似。此方法需要 NumPy。
