---
kind: "method"
source: "https://reference.langchain.com/python/langchain-core/embeddings/fake/FakeEmbeddings/embed_query"
title: "embed_query"
qualifiedName: "langchain_core.embeddings.fake.FakeEmbeddings.embed_query"
descriptionZh: "生成单条查询文本的嵌入向量。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/embeddings/fake.py#L65"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

生成单条查询文本的嵌入向量。

从正态分布中随机采样。参数保留了嵌入接口的调用形式，但此实现不使用文本内容。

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

一个维度为 `FakeEmbeddings.size` 的向量。
