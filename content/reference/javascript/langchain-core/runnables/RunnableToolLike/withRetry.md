---
title: withRetry
kind: method
source: https://reference.langchain.com/javascript/langchain-core/runnables/RunnableToolLike/withRetry
descriptionZh: 保留现有绑定并为底层 Runnable 设置重试策略。
status: translated
qualifiedName: "@langchain/core/runnables/RunnableToolLike/withRetry"
version: 1.4.1
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/runnables/base.ts#L1380
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# withRetry

> `RunnableToolLike` 的方法。自 v1.4 起提供。

保留现有绑定并为底层 Runnable 设置重试策略。

返回新的 `RunnableRetry`。保留底层 Runnable、已绑定的配置及 `kwargs`，并应用本次传入的重试设置。

## 签名 {#signature}

```typescript
withRetry(fields?: {
  stopAfterAttempt?: number;
  onFailedAttempt?: RunnableRetryFailedAttemptHandler;
}): RunnableRetry<InferInteropZodOutput<RunInput>, RunOutput, RunnableConfig>
```

## 参数 {#parameters}

### `fields` {#fields}

类型：`object`。可选。重试设置。

- `stopAfterAttempt`：最大尝试次数，包括初次调用；未传入时使用 `RunnableRetry` 的默认值 `3`。
- `onFailedAttempt`：每次尝试失败后调用的函数。

## 返回值 {#returns}

`RunnableRetry<InferInteropZodOutput<InferInteropZodOutput<RunInput>>, RunOutput, RunnableConfig<Record<string, any>>>`。返回按指定设置重试的 [`RunnableRetry`](https://reference.langchain.com/javascript/langchain-core/runnables/RunnableRetry)。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/runnables/base.ts#L1380)
