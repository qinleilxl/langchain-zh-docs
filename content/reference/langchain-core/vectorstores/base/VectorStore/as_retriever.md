---
kind: "method"
source: "https://reference.langchain.com/python/langchain-core/vectorstores/base/VectorStore/as_retriever"
title: "as_retriever"
qualifiedName: "langchain_core.vectorstores.base.VectorStore.as_retriever"
descriptionZh: "用当前 `VectorStore` 创建并返回 `VectorStoreRetriever`。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/vectorstores/base.py#L906"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

用当前 `VectorStore` 创建并返回 `VectorStoreRetriever`。

## 签名 {#signature}

```python
def as_retriever(
    self,
    **kwargs: Any,
) -> VectorStoreRetriever:
    ...
```

## 说明 {#description}

**示例**

```python
# Retrieve more documents with higher diversity
# Useful if your dataset has many similar documents
docsearch.as_retriever(
    search_type="mmr", search_kwargs={"k": 6, "lambda_mult": 0.25}
)

# Fetch more documents for the MMR algorithm to consider
# But only return the top 5
docsearch.as_retriever(search_type="mmr", search_kwargs={"k": 5, "fetch_k": 50})

# Only retrieve documents that have a relevance score
# Above a certain threshold
docsearch.as_retriever(
    search_type="similarity_score_threshold",
    search_kwargs={"score_threshold": 0.8},
)

# Only get the single most similar document from the dataset
docsearch.as_retriever(search_kwargs={"k": 1})

# Use a filter to only retrieve documents from a specific paper
docsearch.as_retriever(
    search_kwargs={"filter": {"paper_title": "GPT-4 Technical Report"}}
)
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| ------ | ------ | ---------- | ------------- |
| <span id="kwargs"></span>`**kwargs` | `Any` | 否 | 可传入 `search_type` 和 `search_kwargs`。各项设置见下文。 |

## 返回值 {#returns}

`VectorStoreRetriever`

用于 `VectorStore` 的检索器。

### 搜索设置 {#search-settings}

- `search_type` 指定搜索类型：`'similarity'`（默认）、`'mmr'` 或 `'similarity_score_threshold'`。
- `search_kwargs` 将关键字参数转交给向量存储的搜索方法。可用选项随向量存储而异，常见选项包括：
  - `k`：返回的文档数，默认 `4`。
  - `score_threshold`：使用 `'similarity_score_threshold'` 时的最低相关性分数。
  - `fetch_k`：交给 MMR 算法的候选文档数，默认 `20`。
  - `lambda_mult`：MMR 结果的多样性，`1` 表示最低、`0` 表示最高，默认 `0.5`。
  - `filter`：按文档元数据筛选。
