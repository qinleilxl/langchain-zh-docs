---
kind: "method"
source: "https://reference.langchain.com/python/langchain-core/vectorstores/in_memory/InMemoryVectorStore/afrom_texts"
title: "afrom_texts"
qualifiedName: "langchain_core.vectorstores.in_memory.InMemoryVectorStore.afrom_texts"
descriptionZh: "基于文本和嵌入对象异步创建内存向量存储。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/vectorstores/in_memory.py#L501"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

基于文本和嵌入对象异步创建内存向量存储。

## 签名 {#signature}

```python
async def afrom_texts(
    cls,
    texts: list[str],
    embedding: Embeddings,
    metadatas: list[dict[str, Any]] | None = None,
    **kwargs: Any,
) -> InMemoryVectorStore:
    ...
```

可用 `metadatas` 为每段文本提供元数据，其他关键字参数转交给 `aadd_texts()`。
