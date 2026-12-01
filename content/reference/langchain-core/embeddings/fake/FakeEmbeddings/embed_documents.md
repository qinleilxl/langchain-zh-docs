---
kind: "method"
source: "https://reference.langchain.com/python/langchain-core/embeddings/fake/FakeEmbeddings/embed_documents"
title: "embed_documents"
qualifiedName: "langchain_core.embeddings.fake.FakeEmbeddings.embed_documents"
descriptionZh: "为每条文档文本生成一个嵌入向量。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/embeddings/fake.py#L61"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

为每条文档文本生成一个嵌入向量。

按输入顺序为每条文本独立采样，向量不取决于文本内容。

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

向量列表，每个向量的维度为 `FakeEmbeddings.size`。
