---
kind: "method"
source: "https://reference.langchain.com/python/langchain-core/embeddings/fake/DeterministicFakeEmbedding/embed_documents"
title: "embed_documents"
qualifiedName: "langchain_core.embeddings.fake.DeterministicFakeEmbedding.embed_documents"
descriptionZh: "为每条文档文本生成一个嵌入向量。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/embeddings/fake.py#L123"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

为每条文档文本生成一个嵌入向量。

对列表中的每条文本，根据其哈希值设置随机种子，再从正态分布中采样。返回的向量顺序与输入文本的顺序一致。

## 签名 {#signature}

~~~python
def embed_documents(
    self,
    texts: list[str],
) -> list[list[float]]:
    ...
~~~

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| <span id="texts"></span>`texts` | `list[str]` | 是 | 要生成嵌入的文档文本列表。 |

## 返回值 {#returns}

`list[list[float]]`

向量列表，每个向量的维度为 `DeterministicFakeEmbedding.size`。
