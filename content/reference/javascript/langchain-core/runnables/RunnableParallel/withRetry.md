---
title: withRetry
kind: method
source: https://reference.langchain.com/javascript/langchain-core/runnables/RunnableParallel/withRetry
descriptionZh: 为已有 Runnable 添加重试逻辑。
status: translated
qualifiedName: "@langchain/core/runnables/RunnableParallel/withRetry"
version: 1.4.1
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/runnables/base.ts#L157
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# withRetry

> `RunnableParallel` 继承的 [`Runnable.withRetry`](https://reference.langchain.com/javascript/langchain-core/runnables/Runnable/withRetry) 方法。自 v1.4 起提供。

为已有 Runnable 添加重试逻辑。

返回的包装器在调用失败时按照设置重试。签名中的对象结构来自固定版本源码。

## 签名 {#signature}

```typescript
withRetry(fields?: {
  stopAfterAttempt?: number;
  onFailedAttempt?: RunnableRetryFailedAttemptHandler;
}): RunnableRetry<RunInput, Record<string, any>, RunnableConfig>
```

## 参数 {#parameters}

### `fields` {#fields}

类型：`object`。可选的重试设置。

- `stopAfterAttempt`：总尝试次数上限，初次尝试也计入。未指定时使用 `RunnableRetry` 的默认值 `3`。
- `onFailedAttempt`：尝试失败时调用的处理函数，接收错误和本次调用的输入。

## 返回值 {#returns}

`RunnableRetry<RunInput, Record<string, any>, RunnableConfig>`。返回新的 [`RunnableRetry`](https://reference.langchain.com/javascript/langchain-core/runnables/RunnableRetry)。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/runnables/base.ts#L157)
