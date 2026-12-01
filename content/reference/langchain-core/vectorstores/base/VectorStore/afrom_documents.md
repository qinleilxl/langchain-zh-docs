---
kind: "method"
source: "https://reference.langchain.com/python/langchain-core/vectorstores/base/VectorStore/afrom_documents"
title: "afrom_documents"
qualifiedName: "langchain_core.vectorstores.base.VectorStore.afrom_documents"
descriptionZh: "异步用文档和嵌入函数初始化并返回 `VectorStore`。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/vectorstores/base.py#L817"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

异步用文档和嵌入函数初始化并返回 `VectorStore`。

## 签名 {#signature}

```python
async def afrom_documents(
    cls,
    documents: list[Document],
    embedding: Embeddings,
    **kwargs: Any,
) -> Self:
    ...
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| ------ | ------ | ---------- | ------------- |
| <span id="documents"></span>`documents` | `list[Document]` | 是 | 要添加到 `VectorStore` 的 `Document` 对象列表。 |
| <span id="embedding"></span>`embedding` | `Embeddings` | 是 | 要使用的嵌入函数。 |
| <span id="kwargs"></span>`**kwargs` | `Any` | 否 | 其他关键字参数。 |

## 返回值 {#returns}

`Self`

用文档和嵌入函数初始化的 `VectorStore`。
