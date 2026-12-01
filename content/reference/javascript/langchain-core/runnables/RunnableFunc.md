---
title: RunnableFunc
kind: alias
source: https://reference.langchain.com/javascript/langchain-core/runnables/RunnableFunc
descriptionZh: 描述可以作为 Runnable 执行的同步或异步函数。
status: translated
qualifiedName: "@langchain/core/runnables/RunnableFunc"
version: 1.4.1
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/runnables/base.ts#L73
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# RunnableFunc

> `@langchain/core/runnables` 类型别名。自 v1.4 起提供。

描述可以作为 Runnable 执行的同步或异步函数。

函数接收输入和调用选项，直接返回结果或返回一个解析为该结果的 Promise。类型参数 `CallOptions` 默认为 `RunnableConfig`。

## 签名 {#signature}

```typescript
type RunnableFunc<
  RunInput,
  RunOutput,
  CallOptions extends RunnableConfig = RunnableConfig,
> = (
  input: RunInput,
  options:
    | CallOptions
    | Record<string, any>
    | (Record<string, any> & CallOptions)
) => RunOutput | Promise<RunOutput>;
```

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/runnables/base.ts#L73)
