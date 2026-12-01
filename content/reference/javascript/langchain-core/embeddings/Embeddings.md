---
title: Embeddings
kind: class
source: https://reference.langchain.com/javascript/langchain-core/embeddings/Embeddings
descriptionZh: "嵌入模型的抽象基类，提供文档嵌入和查询嵌入两类方法。"
status: translated
qualifiedName: "@langchain/core/embeddings/Embeddings"
version: 1.4.1
since: 1.4
sourceDate: 2026-11-15
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/embeddings.ts#L32
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# Embeddings

> `@langchain/core/embeddings` 类。上游参考页标注为自 v1.4 起提供。

嵌入模型的抽象基类，提供文档嵌入和查询嵌入两类方法。 `TOutput` 是单个嵌入的类型，默认为 `number[]`。

## 签名 {#signature}

```typescript
export abstract class Embeddings<TOutput = number[]>
  implements EmbeddingsInterface<TOutput>
```

## 构造函数 {#constructors}

### [`constructor`](https://reference.langchain.com/javascript/langchain-core/embeddings/Embeddings/constructor) {#member-constructor-0}

```typescript
constructor(params: EmbeddingsParams)
```

接收 [`EmbeddingsParams`](https://reference.langchain.com/javascript/langchain-core/embeddings/EmbeddingsParams)；它是 `AsyncCallerParams` 的别名。构造函数据此建立异步调用器。

## 属性 {#properties}

### `caller` {#member-caller-0}

类型：[`AsyncCaller`](https://reference.langchain.com/javascript/langchain-core/utils/async_caller/AsyncCaller)。子类应通过它发起异步调用，以使用并发控制和重试。

## 方法 {#methods}

### [`embedDocuments`](https://reference.langchain.com/javascript/langchain-core/embeddings/Embeddings/embedDocuments) {#member-embedDocuments-0}

```typescript
abstract embedDocuments(documents: string[]): Promise<TOutput[]>;
```

接收待嵌入的文档文本数组 `documents`，返回包含各份文档嵌入的数组。

### [`embedQuery`](https://reference.langchain.com/javascript/langchain-core/embeddings/Embeddings/embedQuery) {#member-embedQuery-1}

```typescript
abstract embedQuery(document: string): Promise<TOutput>;
```

接收一段用于查询的文本 `document`，返回它的单个嵌入。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/embeddings.ts#L32)
