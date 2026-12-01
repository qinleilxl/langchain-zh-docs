---
kind: "method"
source: "https://reference.langchain.com/python/langchain-core/embeddings/embeddings/Embeddings/aembed_documents"
title: "aembed_documents"
qualifiedName: "langchain_core.embeddings.embeddings.Embeddings.aembed_documents"
descriptionZh: "异步为检索用的文档文本生成嵌入向量。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/embeddings/embeddings.py#L58"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

异步为检索用的文档文本生成嵌入向量。

默认通过执行器调用同步方法 [`embed_documents()`](https://reference.langchain.com/python/langchain-core/embeddings/embeddings/Embeddings/embed_documents)。子类可以覆盖此方法，提供原生异步实现。

## 签名 {#signature}

~~~python
async def aembed_documents(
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

嵌入向量列表。
