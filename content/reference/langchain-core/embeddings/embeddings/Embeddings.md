---
kind: "class"
source: "https://reference.langchain.com/python/langchain-core/embeddings/embeddings/Embeddings"
title: "Embeddings"
qualifiedName: "langchain_core.embeddings.embeddings.Embeddings"
descriptionZh: "用于实现文本嵌入模型的抽象接口。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/embeddings/embeddings.py#L8"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

这是用于实现文本嵌入模型的接口。

文本嵌入模型将文本映射为向量，也就是 n 维空间中的一个点。相似的文本通常会被映射到彼此较近的点。什么算作「相似」，以及如何衡量空间中的「距离」，取决于具体的嵌入模型。

这一接口分别提供对文档列表和查询文本生成嵌入的方法。对单条查询文本生成嵌入时，返回一个向量；对文档列表生成嵌入时，返回一个向量列表。

查询和文档通常使用相同的嵌入方式，但此接口也允许分别处理两者。

除同步方法外，接口还提供对应的异步方法。默认实现通过执行器调用同步方法。子类可以用原生异步实现覆盖这些方法，以提高性能。

## 签名 {#signature}

~~~python
class Embeddings(ABC):
    ...
~~~

`Embeddings` 继承自 `ABC`，不能直接实例化。子类须实现 `embed_documents()` 和 `embed_query()`。

## 相关文档 {#related-docs}

- [Elasticsearch 集成](https://docs.langchain.com/oss/python/integrations/retrievers/elasticsearch_retriever)

## 方法 {#methods}

- <span id="member-embed_documents-0"></span>[`embed_documents()`](https://reference.langchain.com/python/langchain-core/embeddings/embeddings/Embeddings/embed_documents)：为检索用的文档文本生成嵌入向量
- <span id="member-embed_query-1"></span>[`embed_query()`](https://reference.langchain.com/python/langchain-core/embeddings/embeddings/Embeddings/embed_query)：为查询文本生成嵌入向量
- <span id="member-aembed_documents-2"></span>[`aembed_documents()`](https://reference.langchain.com/python/langchain-core/embeddings/embeddings/Embeddings/aembed_documents)：异步为检索用的文档文本生成嵌入向量
- <span id="member-aembed_query-3"></span>[`aembed_query()`](https://reference.langchain.com/python/langchain-core/embeddings/embeddings/Embeddings/aembed_query)：异步为查询文本生成嵌入向量
