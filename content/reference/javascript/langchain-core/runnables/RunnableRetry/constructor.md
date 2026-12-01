---
title: constructor
kind: constructor
source: https://reference.langchain.com/javascript/langchain-core/runnables/RunnableRetry/constructor
descriptionZh: "创建按重试策略调用底层 Runnable 的包装器。"
status: translated
qualifiedName: "@langchain/core/runnables/RunnableRetry/constructor"
version: 1.4.1
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/runnables/base.ts#L1759
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# constructor

> [`@langchain/core`](https://reference.langchain.com/javascript/langchain-core) 的 `runnables` 模块中 [`RunnableRetry`](https://reference.langchain.com/javascript/langchain-core/runnables/RunnableRetry) 的构造函数。自 v1.4 起提供。

创建按重试策略调用底层 Runnable 的包装器。

## 签名 {#signature}

```typescript
new <
  RunInput = any,
  RunOutput = any,
  CallOptions extends RunnableConfig = RunnableConfig,
>(
  fields: RunnableBindingArgs<RunInput, RunOutput, CallOptions> & {
    maxAttemptNumber?: number;
    onFailedAttempt?: RunnableRetryFailedAttemptHandler;
  }
) => RunnableRetry<RunInput, RunOutput, CallOptions>
```

## 参数 {#parameters}

### `fields` {#fields}

类型见上面的签名。必填。需要 [`RunnableBindingArgs`](https://reference.langchain.com/javascript/langchain-core/runnables/RunnableBindingArgs) 中的绑定字段，也可指定以下重试选项。

- `maxAttemptNumber`（可选）：最多尝试的次数，包含初次调用。默认值为 `3`。
- `onFailedAttempt`（可选）：每次尝试失败时调用的处理函数，类型见 [`RunnableRetryFailedAttemptHandler`](https://reference.langchain.com/javascript/langchain-core/runnables/RunnableRetryFailedAttemptHandler)。默认不执行操作。

## 返回值 {#returns}

`RunnableRetry<RunInput, RunOutput, CallOptions>`。新建的 [`RunnableRetry`](https://reference.langchain.com/javascript/langchain-core/runnables/RunnableRetry) 实例。

## 相关类型 {#related-types}

- [`RunnableConfig`](https://reference.langchain.com/javascript/langchain-core/runnables/RunnableConfig)
- [`Record`](https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type)

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/runnables/base.ts#L1759)
