---
source: https://reference.langchain.com/python/langchain-core/vectorstores/base/VectorStore/max_marginal_relevance_search
title: max_marginal_relevance_search
kind: method
descriptionZh: 用最大边际相关性选择相关且多样的文档。
qualifiedName: langchain_core.vectorstores.base.VectorStore.max_marginal_relevance_search
version: 1.8.0
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/vectorstores/base.py#L660
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

最大边际相关性（MMR）综合考虑文档与查询的相似度以及候选结果之间的多样性。

## 签名 {#signature}

```python
max_marginal_relevance_search(
    self,
    query: str,
    k: int = 4,
    fetch_k: int = 20,
    lambda_mult: float = 0.5,
    **kwargs: Any,
) -> list[Document]
```

## 参数 {#parameters}

| 参数 | 类型 | 必需 | 说明 |
| --- | --- | --- | --- |
| `query` | `str` | 是 | 用于搜索相似文档的文本。 |
| `k` | `int` | 否 | 返回的 `Document` 数量。 默认： `4`。 |
| `fetch_k` | `int` | 否 | 提交给 MMR 算法的候选文档数量。 默认： `20`。 |
| `lambda_mult` | `float` | 否 | 控制多样性的系数，范围为 `0` 到 `1`。`0` 对应最大多样性，`1` 对应最小多样性。 默认： `0.5`。 |
| `**kwargs` | `Any` | 否 | 传给搜索方法的其他参数。 |

## 返回值 {#returns}

`list[Document]`

返回使用最大边际相关性选出的文档列表。
