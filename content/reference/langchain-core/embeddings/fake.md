---
kind: "module"
source: "https://reference.langchain.com/python/langchain-core/embeddings/fake"
title: "fake"
qualifiedName: "langchain_core.embeddings.fake"
descriptionZh: "提供用于单元测试的模拟嵌入模型。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/embeddings/fake.py"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

该模块提供两种模拟嵌入模型，用于测试依赖文本嵌入向量的代码。

## 类 {#classes}

- <span id="member-Embeddings-0"></span>[`Embeddings`](https://reference.langchain.com/python/langchain-core/embeddings/embeddings/Embeddings)：从 `langchain_core.embeddings` 导入的基类，定义文本嵌入接口。
- <span id="member-FakeEmbeddings-1"></span>[`FakeEmbeddings`](https://reference.langchain.com/python/langchain-core/embeddings/fake/FakeEmbeddings)：从正态分布中随机采样，每次生成向量时都新建随机数生成器。
- <span id="member-DeterministicFakeEmbedding-2"></span>[`DeterministicFakeEmbedding`](https://reference.langchain.com/python/langchain-core/embeddings/fake/DeterministicFakeEmbedding)：根据文本哈希值设置随机种子后从正态分布中采样，便于复现测试结果。

两种模拟模型都只适合测试，生成的向量不表示文本的语义。
