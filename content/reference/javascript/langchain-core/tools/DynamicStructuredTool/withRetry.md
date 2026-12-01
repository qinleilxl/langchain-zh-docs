---
title: withRetry
kind: method
source: https://reference.langchain.com/javascript/langchain-core/tools/DynamicStructuredTool/withRetry
descriptionZh: "为现有 Runnable 加上重试机制。"
status: translated
qualifiedName: "@langchain/core/tools/DynamicStructuredTool/withRetry"
version: 1.4.1
since: 1.4
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/runnables/base.ts#L157
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

## 签名 {#signature}

```typescript
withRetry(fields?: {
  stopAfterAttempt?: number;
  onFailedAttempt?: RunnableRetryFailedAttemptHandler;
}): RunnableRetry<RunInput, RunOutput, CallOptions> {
  return new RunnableRetry({
    bound: this,
    kwargs: {},
    config: {},
    maxAttemptNumber: fields?.stopAfterAttempt,
    ...fields,
  });
}

withConfig(
  config: Partial<CallOptions>
): Runnable<RunInput, RunOutput, CallOptions>;
```

此条目属于 [`DynamicStructuredTool`](https://reference.langchain.com/javascript/langchain-core/tools/DynamicStructuredTool)。

为现有 Runnable 加上重试机制。

可通过 `stopAfterAttempt` 设置尝试次数，通过 `onFailedAttempt` 接收尝试失败的回调。

此成员继承自 [`Runnable`](https://reference.langchain.com/javascript/langchain-core/runnables/Runnable)。签名中的泛型沿用基类或基接口中的声明；具体输入和输出由当前工具类别决定。

## 参数 {#parameters}

### `fields` {#fields}

用于配置此操作的对象。

## 返回值 {#returns}

返回附加重试机制的 `RunnableRetry`。

相关类型：[`RunnableRetry`](https://reference.langchain.com/javascript/langchain-core/runnables/RunnableRetry)、[`StructuredToolCallInput`](https://reference.langchain.com/javascript/langchain-core/tools/StructuredToolCallInput)。

