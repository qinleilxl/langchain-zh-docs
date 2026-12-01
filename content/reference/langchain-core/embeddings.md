---
kind: "module"
source: "https://reference.langchain.com/python/langchain-core/embeddings"
title: "嵌入模型"
qualifiedName: "langchain_core.embeddings"
descriptionZh: "文本嵌入模型的接口和供测试使用的模拟实现。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/embeddings/__init__.py"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

这些 API 定义了文本嵌入模型的基础接口，并提供了两种供单元测试使用的模拟实现。

## 类 {#section-classes}

- [`Embeddings`](https://reference.langchain.com/python/langchain-core/embeddings/embeddings/Embeddings)：嵌入模型的接口，用于将文本映射为向量，也就是多维空间中的点。
- [`DeterministicFakeEmbedding`](https://reference.langchain.com/python/langchain-core/embeddings/fake/DeterministicFakeEmbedding)：根据文本哈希值设置随机种子，再从正态分布中采样。仅用于测试。
- [`FakeEmbeddings`](https://reference.langchain.com/python/langchain-core/embeddings/fake/FakeEmbeddings)：从正态分布中随机采样生成向量。仅用于测试。

上述三个类都可以从 `langchain_core.embeddings` 导入。
