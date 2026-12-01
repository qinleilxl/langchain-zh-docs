---
title: embeddings
kind: module
source: https://reference.langchain.com/javascript/langchain-core/embeddings
descriptionZh: "嵌入模型的公共接口与抽象基类，用于向量化文档和检索查询。"
status: translated
qualifiedName: "@langchain/core/embeddings"
version: 1.4.1
sourceDate: 2026-11-15
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/embeddings.ts#L1
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

对批量文档使用 `embedDocuments(documents)`，它返回每份文档对应的向量；对单个查询使用 `embedQuery(query)`，它返回单个向量。二者独立定义，允许模型对文档和查询采用不同的实现。

## 导入 {#signature}

```typescript
import { Embeddings, type EmbeddingsInterface } from "@langchain/core/embeddings";
```

## 类 {#classes}

### [`Embeddings`](https://reference.langchain.com/javascript/langchain-core/embeddings/Embeddings) {#member-Embeddings-0}

定义文档和查询嵌入方法的抽象基类，并提供异步调用器供集成使用。

## 接口 {#interfaces}

### [`EmbeddingsInterface`](https://reference.langchain.com/javascript/langchain-core/embeddings/EmbeddingsInterface) {#member-EmbeddingsInterface-0}

嵌入模型的契约：文档数组转为向量数组，查询字符串转为单个向量。

## 类型别名 {#type-aliases}

### [`EmbeddingsParams`](https://reference.langchain.com/javascript/langchain-core/embeddings/EmbeddingsParams) {#member-EmbeddingsParams-0}

构造 `Embeddings` 所用的异步调用配置。
