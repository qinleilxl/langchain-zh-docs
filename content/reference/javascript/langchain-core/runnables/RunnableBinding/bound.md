---
title: bound
kind: property
source: https://reference.langchain.com/javascript/langchain-core/runnables/RunnableBinding/bound
descriptionZh: "保存由包装器调用的底层 Runnable。"
status: translated
qualifiedName: "@langchain/core/runnables/RunnableBinding/bound"
version: 1.4.1
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/runnables/base.ts#L1328
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# bound

> [`@langchain/core`](https://reference.langchain.com/javascript/langchain-core) 中 [`RunnableBinding`](https://reference.langchain.com/javascript/langchain-core/runnables/RunnableBinding) 的属性。自 v1.4 起提供。

保存由包装器调用的底层 Runnable。

调用包装器时，会把输入与合并后的配置传给这个 [`Runnable`](https://reference.langchain.com/javascript/langchain-core/runnables/Runnable)。

## 签名 {#signature}

```typescript
bound: Runnable<RunInput, RunOutput, CallOptions>
```

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/runnables/base.ts#L1328)
