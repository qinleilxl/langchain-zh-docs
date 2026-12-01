---
kind: "class"
source: "https://reference.langchain.com/python/langchain-core/embeddings/fake/DeterministicFakeEmbedding"
title: "DeterministicFakeEmbedding"
qualifiedName: "langchain_core.embeddings.fake.DeterministicFakeEmbedding"
descriptionZh: "用于单元测试的确定性模拟嵌入模型。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/embeddings/fake.py#L70"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

用于单元测试的确定性模拟嵌入模型。

该模型根据输入文本的哈希值设置随机数生成器的种子，然后从正态分布中采样，生成嵌入向量。

> [!WARNING]
> **玩具模型。** 这不是真正的嵌入模型，请勿在测试以外的场景使用。

## 签名 {#signature}

~~~python
DeterministicFakeEmbedding(*, size: int)
~~~

`size` 必须以关键字参数传入。此类继承自 [`Embeddings`](https://reference.langchain.com/python/langchain-core/embeddings/embeddings/Embeddings) 和 Pydantic 的 `BaseModel`。运行示例需要 NumPy。

## 示例 {#description}

### 创建实例

~~~python
from langchain_core.embeddings import DeterministicFakeEmbedding

embed = DeterministicFakeEmbedding(size=100)
~~~

### 为单条文本生成嵌入

~~~python
input_text = "The meaning of life is 42"
vector = embed.embed_query(input_text)
print(vector[:3])
~~~

示例输出：

~~~python
[-0.700234640213188, -0.581266257710429, -1.1328482266445354]
~~~

### 为多条文本生成嵌入

~~~python
input_texts = ["Document 1...", "Document 2..."]
vectors = embed.embed_documents(input_texts)
print(len(vectors))
# The first 3 coordinates for the first vector
print(vectors[0][:3])
~~~

示例输出：

~~~python
2
[-0.5670477847544458, -0.31403828652395727, -0.5840547508955257]
~~~

> [!NOTE]
> 上游示例保留了原文的输出数字。相同的输入文本会得到相同的向量，但用当前源码运行时，向量坐标可能与示例所列的数字不同。

## 相关文档 {#related-docs}

- [向量存储集成](https://docs.langchain.com/oss/python/integrations/vectorstores)

## 属性 {#attributes}

- <span id="member-size-0"></span>[`size: int`](https://reference.langchain.com/python/langchain-core/embeddings/fake/DeterministicFakeEmbedding/size)：嵌入向量的维度，没有默认值。

## 方法 {#methods}

- <span id="member-embed_documents-0"></span>[`embed_documents()`](https://reference.langchain.com/python/langchain-core/embeddings/fake/DeterministicFakeEmbedding/embed_documents)：为一组文本生成向量
- <span id="member-embed_query-1"></span>[`embed_query()`](https://reference.langchain.com/python/langchain-core/embeddings/fake/DeterministicFakeEmbedding/embed_query)：为单条文本生成向量

## 从 `Embeddings` 继承的方法 {#inherited-methods}

- <span id="inherited-Embeddings-aembed_documents-0"></span>[`aembed_documents()`](https://reference.langchain.com/python/langchain-core/embeddings/embeddings/Embeddings/aembed_documents)：异步为检索用的文档文本生成嵌入向量
- <span id="inherited-Embeddings-aembed_query-1"></span>[`aembed_query()`](https://reference.langchain.com/python/langchain-core/embeddings/embeddings/Embeddings/aembed_query)：异步为查询文本生成嵌入向量
