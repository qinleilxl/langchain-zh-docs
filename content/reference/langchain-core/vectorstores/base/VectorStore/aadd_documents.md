---
kind: "method"
source: "https://reference.langchain.com/python/langchain-core/vectorstores/base/VectorStore/aadd_documents"
title: "aadd_documents"
qualifiedName: "langchain_core.vectorstores.base.VectorStore.aadd_documents"
descriptionZh: "异步将新文档转换为嵌入向量，并添加到 `VectorStore`。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/vectorstores/base.py#L266"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

异步将新文档转换为嵌入向量，并添加到 `VectorStore`。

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
| <span id="kwargs"></span>`**kwargs` | `Any` | 否 | 其他关键字参数。 |

## 返回值 {#returns}

`list[str]`

已添加文本的 ID 列表。

此基类实现会优先调用子类重写的 `aadd_texts()`；如果子类未重写，则在线程执行器中调用同步的 `add_documents()`。
