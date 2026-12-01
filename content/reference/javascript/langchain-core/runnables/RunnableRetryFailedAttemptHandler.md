---
title: RunnableRetryFailedAttemptHandler
kind: alias
source: https://reference.langchain.com/javascript/langchain-core/runnables/RunnableRetryFailedAttemptHandler
descriptionZh: 表示重试过程中单次尝试失败时调用的处理函数。
status: translated
qualifiedName: "@langchain/core/runnables/RunnableRetryFailedAttemptHandler"
version: 1.4.1
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/runnables/base.ts#L102
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# RunnableRetryFailedAttemptHandler

> `@langchain/core/runnables` 类型别名。自 v1.4 起提供。

表示重试过程中单次尝试失败时调用的处理函数。

函数接收失败原因 `error` 和本次尝试原始输入 `input`。[`RunnableRetry`](https://reference.langchain.com/javascript/langchain-core/runnables/RunnableRetry) 可通过 `onFailedAttempt` 接收该处理函数。

## 签名 {#signature}

```typescript
type RunnableRetryFailedAttemptHandler = (
  error: any,
  input: any
) => any;
```

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/runnables/base.ts#L102)
