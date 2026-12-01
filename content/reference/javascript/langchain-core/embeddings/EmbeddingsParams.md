---
title: EmbeddingsParams
kind: alias
source: https://reference.langchain.com/javascript/langchain-core/embeddings/EmbeddingsParams
descriptionZh: "初始化嵌入基类时所用的异步调用配置。"
status: translated
qualifiedName: "@langchain/core/embeddings/EmbeddingsParams"
version: 1.4.1
since: 1.4
sourceDate: 2026-11-15
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/embeddings.ts#L7
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# EmbeddingsParams

> `@langchain/core/embeddings` 类型别名。上游参考页标注为自 v1.4 起提供。

[`Embeddings`](https://reference.langchain.com/javascript/langchain-core/embeddings/Embeddings) 构造函数的参数类型，等同于 [`AsyncCallerParams`](https://reference.langchain.com/javascript/langchain-core/utils/async_caller/AsyncCallerParams)。

## 签名 {#signature}

```typescript
export type EmbeddingsParams = AsyncCallerParams;
```

## 配置项 {#options}

- `maxConcurrency?: number`：同时进行的调用数量上限。默认 `Infinity`，不限制并发。
- `maxRetries?: number`：单次调用失败后可重试的最大次数。默认 6 次，对重试采用指数退避。
- `onFailedAttempt?: FailedAttemptHandler`：自定义失败处理函数接收原始错误。若错误不应重试，处理函数应抛出错误。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/embeddings.ts#L7)
