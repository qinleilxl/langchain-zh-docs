---
kind: "method"
source: "https://reference.langchain.com/python/langchain-core/vectorstores/in_memory/InMemoryVectorStore/max_marginal_relevance_search"
title: "max_marginal_relevance_search"
qualifiedName: "langchain_core.vectorstores.in_memory.InMemoryVectorStore.max_marginal_relevance_search"
descriptionZh: "将文本查询转换为向量，并使用最大边际相关性选出文档。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/vectorstores/in_memory.py#L450"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

将文本查询转换为向量，并使用最大边际相关性选出文档。

## 签名 {#signature}

```python
def max_marginal_relevance_search(
    self,
    query: str,
    k: int = 4,
    fetch_k: int = 20,
    lambda_mult: float = 0.5,
    **kwargs: Any,
) -> list[Document]:
    ...
```

`k` 为返回的文档数，`fetch_k` 为参与选择的候选数，`lambda_mult` 在相关性与多样性之间取舍。它会将筛选等关键字参数传给按向量搜索的实现。
