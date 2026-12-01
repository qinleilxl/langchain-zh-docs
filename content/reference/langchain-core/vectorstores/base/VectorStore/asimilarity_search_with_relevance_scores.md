---
kind: "method"
source: "https://reference.langchain.com/python/langchain-core/vectorstores/base/VectorStore/asimilarity_search_with_relevance_scores"
title: "asimilarity_search_with_relevance_scores"
qualifiedName: "langchain_core.vectorstores.base.VectorStore.asimilarity_search_with_relevance_scores"
descriptionZh: "异步返回文档及其相关性分数，分数范围为 `[0, 1]`。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/vectorstores/base.py#L557"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

异步返回文档及其相关性分数，分数范围为 `[0, 1]`。

`0` 表示不相似，`1` 表示最相似。

## 签名 {#signature}

```python
async def asimilarity_search_with_relevance_scores(
    self,
    query: str,
    k: int = 4,
    **kwargs: Any,
) -> list[tuple[Document, float]]:
    ...
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| ------ | ------ | ---------- | ------------- |
| <span id="query"></span>`query` | `str` | 是 | 输入文本。 |
| <span id="k"></span>`k` | `int` | 否 | 要返回的 `Document` 对象数量。默认值：`4`。 |
| <span id="kwargs"></span>`**kwargs` | `Any` | 否 | 传给相似度搜索的关键字参数。可传入 `score_threshold`，即一个介于 `0` 和 `1` 之间的可选浮点数，用于筛选检索结果。 |

## 返回值 {#returns}

`list[tuple[Document, float]]`

由 `(doc, similarity_score)` 元组组成的列表。
