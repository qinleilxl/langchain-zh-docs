---
kind: "method"
source: "https://reference.langchain.com/python/langchain-core/vectorstores/base/VectorStore/asearch"
title: "asearch"
qualifiedName: "langchain_core.vectorstores.base.VectorStore.asearch"
descriptionZh: "用指定搜索类型异步返回与查询最相似的文档。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/vectorstores/base.py#L327"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

用指定搜索类型异步返回与查询最相似的文档。

## 签名 {#signature}

```python
async def asearch(
    self,
    query: str,
    search_type: str,
    **kwargs: Any,
) -> list[Document]:
    ...
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| ------ | ------ | ---------- | ------------- |
| <span id="query"></span>`query` | `str` | 是 | 输入文本。 |
| <span id="search_type"></span>`search_type` | `str` | 是 | 搜索类型，可以是 `'similarity'`、`'mmr'` 或 `'similarity_score_threshold'`。 |
| <span id="kwargs"></span>`**kwargs` | `Any` | 否 | 传给搜索方法的参数。 |

## 返回值 {#returns}

`list[Document]`

与查询最相似的 `Document` 对象列表。

## 异常 {#raises}

- `ValueError`：当 `search_type` 不是 `'similarity'`、`'mmr'` 或 `'similarity_score_threshold'` 时抛出。
