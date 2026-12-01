---
kind: "method"
source: "https://reference.langchain.com/python/langchain-core/embeddings/embeddings/Embeddings/embed_query"
title: "embed_query"
qualifiedName: "langchain_core.embeddings.embeddings.Embeddings.embed_query"
descriptionZh: "为查询文本生成嵌入向量。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/embeddings/embeddings.py#L47"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

为查询文本生成嵌入向量。

这是抽象方法，由具体嵌入模型实现。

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

单条查询文本的嵌入向量。
