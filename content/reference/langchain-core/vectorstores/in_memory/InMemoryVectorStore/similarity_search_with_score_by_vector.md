---
kind: "method"
source: "https://reference.langchain.com/python/langchain-core/vectorstores/in_memory/InMemoryVectorStore/similarity_search_with_score_by_vector"
title: "similarity_search_with_score_by_vector"
qualifiedName: "langchain_core.vectorstores.in_memory.InMemoryVectorStore.similarity_search_with_score_by_vector"
descriptionZh: "搜索与给定嵌入向量最相似的文档。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/vectorstores/in_memory.py#L334"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

搜索与给定嵌入向量最相似的文档。

## 签名 {#signature}

```python
def similarity_search_with_score_by_vector(
    self,
    embedding: list[float],
    k: int = 4,
    filter: Callable[[Document], bool] | None = None,
    **_kwargs: Any,
) -> list[tuple[Document, float]]:
    ...
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| ------ | ------ | ---------- | ------------- |
| <span id="embedding"></span>`embedding` | `list[float]` | 是 | 用于搜索的嵌入向量。 |
| <span id="k"></span>`k` | `int` | 否 | 要返回的文档数量。默认值：`4`。 |
| <span id="filter"></span>`filter` | `Callable[[Document], bool] \| None` | 否 | 用于筛选文档的函数。默认值：`None`。 |

## 返回值 {#returns}

`list[tuple[Document, float]]`

由 `Document` 对象及其相似度分数组成的元组列表。
