---
kind: "method"
source: "https://reference.langchain.com/python/langchain-core/embeddings/embeddings/Embeddings/aembed_query"
title: "aembed_query"
qualifiedName: "langchain_core.embeddings.embeddings.Embeddings.aembed_query"
descriptionZh: "异步为查询文本生成嵌入向量。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/embeddings/embeddings.py#L69"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

异步为查询文本生成嵌入向量。

默认通过执行器调用同步方法 [`embed_query()`](https://reference.langchain.com/python/langchain-core/embeddings/embeddings/Embeddings/embed_query)。子类可以覆盖此方法，提供原生异步实现。

## 签名 {#signature}

~~~python
async def aembed_query(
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
