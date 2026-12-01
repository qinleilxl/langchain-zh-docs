---
kind: "method"
source: "https://reference.langchain.com/python/langchain-core/vectorstores/base/VectorStoreRetriever/aadd_documents"
title: "aadd_documents"
qualifiedName: "langchain_core.vectorstores.base.VectorStoreRetriever.aadd_documents"
descriptionZh: "异步向 `VectorStore` 添加文档。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/vectorstores/base.py#L1100"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

异步向 `VectorStore` 添加文档。

## 签名 {#signature}

```python
async def aadd_documents(
    self,
    documents: list[Document],
    **kwargs: Any,
) -> list[str]:
    ...
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| ------ | ------ | ---------- | ------------- |
| <span id="documents"></span>`documents` | `list[Document]` | 是 | 要添加到 `VectorStore` 的文档。 |
| <span id="kwargs"></span>`**kwargs` | `Any` | 否 | 子类可能用到的其他关键字参数。 |

## 返回值 {#returns}

`list[str]`

已添加文本的 ID 列表。
