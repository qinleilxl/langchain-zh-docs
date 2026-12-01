---
title: withFallbacks
kind: method
source: https://reference.langchain.com/javascript/langchain-core/runnables/RunnableToolLike/withFallbacks
descriptionZh: 为当前 Runnable 添加备用 Runnable。
status: translated
qualifiedName: "@langchain/core/runnables/RunnableToolLike/withFallbacks"
version: 1.4.1
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/runnables/base.ts#L193
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# withFallbacks

> `RunnableToolLike` 继承的 [`Runnable.withFallbacks`](https://reference.langchain.com/javascript/langchain-core/runnables/Runnable/withFallbacks) 方法。自 v1.4 起提供。

为当前 Runnable 添加备用 Runnable。

如果主 Runnable 的初次调用失败，新 Runnable 就按顺序尝试备用项，直到某一项成功或全部失败。签名中的对象结构来自固定版本源码。

## 签名 {#signature}

```typescript
withFallbacks(
  fields:
    | {
        fallbacks: Runnable<InferInteropZodOutput<RunInput>, RunOutput>[];
      }
    | Runnable<InferInteropZodOutput<RunInput>, RunOutput>[]
): RunnableWithFallbacks<InferInteropZodOutput<RunInput>, RunOutput>
```

## 参数 {#parameters}

### `fields` {#fields}

类型：`{ fallbacks: Runnable<InferInteropZodOutput<RunInput>, RunOutput>[] } | Runnable<InferInteropZodOutput<RunInput>, RunOutput>[]`。备用 Runnable 的数组，或包含该数组的 `fallbacks` 对象。必填。

## 返回值 {#returns}

`RunnableWithFallbacks<InferInteropZodOutput<RunInput>, RunOutput>`。返回新的 [`RunnableWithFallbacks`](https://reference.langchain.com/javascript/langchain-core/runnables/RunnableWithFallbacks)。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/runnables/base.ts#L193)
