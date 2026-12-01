---
title: EmbeddingsInterface
kind: interface
source: https://reference.langchain.com/javascript/langchain-core/embeddings/EmbeddingsInterface
descriptionZh: "嵌入模型须实现的两个方法。文档批次与单个查询分别使用各自的方法。"
status: translated
qualifiedName: "@langchain/core/embeddings/EmbeddingsInterface"
version: 1.4.1
since: 1.4
sourceDate: 2026-11-15
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/embeddings.ts#L9
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# EmbeddingsInterface

> `@langchain/core/embeddings` 接口。上游参考页标注为自 v1.4 起提供。

嵌入模型须实现的两个方法。文档批次与单个查询分别使用各自的方法。 `TOutput` 是单个嵌入的类型，默认为 `number[]`。

## 签名 {#signature}

```typescript
export interface EmbeddingsInterface<TOutput = number[]>
```

## 方法 {#methods}

### [`embedDocuments`](https://reference.langchain.com/javascript/langchain-core/embeddings/EmbeddingsInterface/embedDocuments) {#member-embedDocuments-0}

```typescript
embedDocuments(documents: string[]): Promise<TOutput[]>;
```

接收待嵌入的文档文本数组 `documents`，返回包含各份文档嵌入的数组。

### [`embedQuery`](https://reference.langchain.com/javascript/langchain-core/embeddings/EmbeddingsInterface/embedQuery) {#member-embedQuery-1}

```typescript
embedQuery(document: string): Promise<TOutput>;
```

接收一段用于查询的文本 `document`，返回它的单个嵌入。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/embeddings.ts#L9)
