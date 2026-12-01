---
kind: "method"
source: "https://reference.langchain.com/python/langchain-core/vectorstores/in_memory/InMemoryVectorStore/aadd_documents"
title: "aadd_documents"
qualifiedName: "langchain_core.vectorstores.in_memory.InMemoryVectorStore.aadd_documents"
descriptionZh: "异步生成文档嵌入向量，将文档添加到内存存储或更新已有记录，并返回文档 ID。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/vectorstores/in_memory.py#L223"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

异步生成文档嵌入向量，将文档添加到内存存储或更新已有记录，并返回文档 ID。

## 签名 {#signature}

```python
async def aadd_documents(
    self,
    documents: list[Document],
    ids: list[str] | None = None,
    **kwargs: Any,
) -> list[str]:
    ...
```

与同步实现一样，非空的 `ids` 优先于文档自身的 ID；如果提供了非空 ID 列表，其长度必须与文档数相同。没有有效 ID 的文档会获得生成的 UUID。
