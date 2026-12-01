---
kind: "method"
source: "https://reference.langchain.com/python/langchain-core/vectorstores/base/VectorStore/asimilarity_search_with_score"
title: "asimilarity_search_with_score"
qualifiedName: "langchain_core.vectorstores.base.VectorStore.asimilarity_search_with_score"
descriptionZh: "异步执行相似度搜索，并返回距离分数。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/vectorstores/base.py#L432"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

异步执行相似度搜索，并返回距离分数。

## 签名 {#signature}

```python
async def asimilarity_search_with_score(
    self,
    *args: Any,
    **kwargs: Any,
) -> list[tuple[Document, float]]:
    ...
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| ------ | ------ | ---------- | ------------- |
| <span id="args"></span>`*args` | `Any` | 否 | 传给搜索方法的参数。默认值：`()`。 |
| <span id="kwargs"></span>`**kwargs` | `Any` | 否 | 传给搜索方法的参数。 |

## 返回值 {#returns}

`list[tuple[Document, float]]`

由 `(doc, similarity_score)` 元组组成的列表。
