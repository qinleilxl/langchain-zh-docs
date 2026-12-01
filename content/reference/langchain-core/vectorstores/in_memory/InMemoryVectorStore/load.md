---
kind: "method"
source: "https://reference.langchain.com/python/langchain-core/vectorstores/in_memory/InMemoryVectorStore/load"
title: "load"
qualifiedName: "langchain_core.vectorstores.in_memory.InMemoryVectorStore.load"
descriptionZh: "从文件加载向量存储。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/vectorstores/in_memory.py#L516"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

从文件加载向量存储。

## 签名 {#signature}

```python
def load(
    cls,
    path: str,
    embedding: Embeddings,
    **kwargs: Any,
) -> InMemoryVectorStore:
    ...
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| ------ | ------ | ---------- | ------------- |
| <span id="path"></span>`path` | `str` | 是 | 要加载的向量存储文件路径。 |
| <span id="embedding"></span>`embedding` | `Embeddings` | 是 | 要使用的嵌入对象。 |
| <span id="kwargs"></span>`**kwargs` | `Any` | 否 | 要传给构造函数的其他参数。 |

## 返回值 {#returns}

`InMemoryVectorStore`

一个 `VectorStore` 对象。
