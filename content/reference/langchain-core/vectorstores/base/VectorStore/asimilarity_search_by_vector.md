---
kind: "method"
source: "https://reference.langchain.com/python/langchain-core/vectorstores/base/VectorStore/asimilarity_search_by_vector"
title: "asimilarity_search_by_vector"
qualifiedName: "langchain_core.vectorstores.base.VectorStore.asimilarity_search_by_vector"
descriptionZh: "异步返回与嵌入向量最相似的文档。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/vectorstores/base.py#L640"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

异步返回与嵌入向量最相似的文档。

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

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| ------ | ------ | ---------- | ------------- |
| <span id="embedding"></span>`embedding` | `list[float]` | 是 | 用于查找相似文档的查询嵌入向量。 |
| <span id="k"></span>`k` | `int` | 否 | 要返回的 `Document` 对象数量。默认值：`4`。 |
| <span id="kwargs"></span>`**kwargs` | `Any` | 否 | 传给搜索方法的参数。 |

## 返回值 {#returns}

`list[Document]`

与查询向量最相似的 `Document` 对象列表。
