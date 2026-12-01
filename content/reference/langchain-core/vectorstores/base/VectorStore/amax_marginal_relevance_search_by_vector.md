---
kind: "method"
source: "https://reference.langchain.com/python/langchain-core/vectorstores/base/VectorStore/amax_marginal_relevance_search_by_vector"
title: "amax_marginal_relevance_search_by_vector"
qualifiedName: "langchain_core.vectorstores.base.VectorStore.amax_marginal_relevance_search_by_vector"
descriptionZh: "异步返回通过最大边际相关性选出的文档。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/vectorstores/base.py#L752"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

异步返回通过最大边际相关性选出的文档。

最大边际相关性（MMR）同时优化文档与查询的相似度以及入选文档之间的多样性。

## 签名 {#signature}

```python
async def amax_marginal_relevance_search_by_vector(
    self,
    embedding: list[float],
    k: int = 4,
    fetch_k: int = 20,
    lambda_mult: float = 0.5,
    **kwargs: Any,
) -> list[Document]:
    ...
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| ------ | ------ | ---------- | ------------- |
| <span id="embedding"></span>`embedding` | `list[float]` | 是 | 用于查找相似文档的查询嵌入向量。 |
| <span id="k"></span>`k` | `int` | 否 | 要返回的 `Document` 对象数量。默认值：`4`。 |
| <span id="fetch_k"></span>`fetch_k` | `int` | 否 | 先检索并交给 MMR 算法的候选 `Document` 数量。默认值：`20`。 |
| <span id="lambda_mult"></span>`lambda_mult` | `float` | 否 | 取值为 `0` 到 `1`，用于控制结果的多样性。`0` 表示多样性最高，`1` 表示多样性最低。默认值：`0.5`。 |
| <span id="kwargs"></span>`**kwargs` | `Any` | 否 | 传给搜索方法的参数。 |

## 返回值 {#returns}

`list[Document]`

通过最大边际相关性选出的 `Document` 对象列表。
