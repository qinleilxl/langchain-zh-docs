---
kind: "method"
source: "https://reference.langchain.com/python/langchain-core/embeddings/fake/DeterministicFakeEmbedding/embed_query"
title: "embed_query"
qualifiedName: "langchain_core.embeddings.fake.DeterministicFakeEmbedding.embed_query"
descriptionZh: "生成单条查询文本的嵌入向量。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/embeddings/fake.py#L127"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

生成单条查询文本的嵌入向量。

根据查询文本的哈希值设置随机种子，再从正态分布中采样。同一文本在此模型中用于文档和查询时，会以相同的方式生成向量。

## 签名 {#signature}

~~~python
def embed_query(
    self,
    text: str,
) -> list[float]:
    ...
~~~

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| <span id="text"></span>`text` | `str` | 是 | 要生成嵌入的查询文本。 |

## 返回值 {#returns}

`list[float]`

一个维度为 `DeterministicFakeEmbedding.size` 的向量。
