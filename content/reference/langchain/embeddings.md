---
source: https://reference.langchain.com/python/langchain/embeddings
title: 嵌入
kind: module
descriptionZh: 查阅文本嵌入模型接口和按模型名称初始化嵌入模型的函数。
sourceDate: 2026-11-14
status: translated
licenseSource: https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/LICENSE
---

<!-- reference-category -->

> **参考文档**
>
> 本页提供**嵌入模型的 API 参考**。概念、教程和用法示例请参阅[检索指南中的嵌入模型介绍](/docs/retrieval/#building-blocks)。

## 类 {#section-classes}

- [`Embeddings`](https://reference.langchain.com/python/langchain-core/embeddings/embeddings/Embeddings)：文本嵌入模型的接口。模型将文本映射为向量，语义相似的文本通常对应向量空间中靠近的点。

## 函数 {#section-functions}

- [`init_embeddings`](https://reference.langchain.com/python/langchain/embeddings/base/init_embeddings)：根据模型名称及可选的提供商参数初始化嵌入模型。使用前需安装所选提供商的集成包，具体包名见 `provider` 参数说明。
