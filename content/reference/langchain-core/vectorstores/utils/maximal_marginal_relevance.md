---
kind: "function"
source: "https://reference.langchain.com/python/langchain-core/vectorstores/utils/maximal_marginal_relevance"
title: "maximal_marginal_relevance"
qualifiedName: "langchain_core.vectorstores.utils.maximal_marginal_relevance"
descriptionZh: "计算最大边际相关性。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/vectorstores/utils.py#L112"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

计算最大边际相关性。

## 签名 {#signature}

```python
def maximal_marginal_relevance(
    query_embedding: npt.NDArray[np.floating],
    embedding_list: list[list[float]],
    lambda_mult: float = 0.5,
    k: int = 4,
) -> list[int]:
    ...
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| ------ | ------ | ---------- | ------------- |
| <span id="query_embedding"></span>`query_embedding` | `npt.NDArray[np.floating]` | 是 | 查询的嵌入向量。 |
| <span id="embedding_list"></span>`embedding_list` | `list[list[float]]` | 是 | 嵌入向量列表。 |
| <span id="lambda_mult"></span>`lambda_mult` | `float` | 否 | MMR 的 `lambda` 参数。默认值：`0.5`。 |
| <span id="k"></span>`k` | `int` | 否 | 要返回的嵌入向量数量。默认值：`4`。 |

## 返回值 {#returns}

`list[int]`

应返回的嵌入向量在输入列表中的索引。

## 异常 {#raises}

- `ImportError`：未安装 NumPy 时抛出。
