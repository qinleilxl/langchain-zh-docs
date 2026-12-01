---
title: RunnableBatchOptions
kind: alias
source: https://reference.langchain.com/javascript/langchain-core/runnables/RunnableBatchOptions
descriptionZh: 设置 Runnable 批量执行时的异常处理方式。
status: translated
qualifiedName: "@langchain/core/runnables/RunnableBatchOptions"
version: 1.4.1
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/runnables/types.ts#L6
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# RunnableBatchOptions

> `@langchain/core/runnables` 类型别名。自 v1.4 起提供。

设置 Runnable 批量执行时的异常处理方式。

## 签名 {#signature}

```typescript
type RunnableBatchOptions = {
  maxConcurrency?: number;
  returnExceptions?: boolean;
};
```

## 属性 {#properties}

### `returnExceptions` {#member-returnExceptions-0}

类型：`boolean`。可选。设为 `true` 时，将单个输入的异常放在结果数组的对应位置，而不是直接拒绝整次批调用。

### `maxConcurrency` {#member-maxConcurrency-1}

类型：`number`。可选。已弃用，请在标准 [`RunnableConfig`](https://reference.langchain.com/javascript/langchain-core/runnables/RunnableConfig) 中设置 `maxConcurrency`。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/runnables/types.ts#L6)
