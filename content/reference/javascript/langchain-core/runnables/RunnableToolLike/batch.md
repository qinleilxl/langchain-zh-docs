---
title: batch
kind: method
source: https://reference.langchain.com/javascript/langchain-core/runnables/RunnableToolLike/batch
descriptionZh: 按批处理多个输入并返回结果。
status: translated
qualifiedName: "@langchain/core/runnables/RunnableToolLike/batch"
version: 1.4.1
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/runnables/base.ts#L1404
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# batch

> `RunnableToolLike` 的方法。自 v1.4 起提供。

按批处理多个输入并返回结果。

为每个输入合并已绑定的配置和本次配置，再调用底层 Runnable 的 `batch()`。输入顺序和批处理选项照原样传递。

上游同时展示了基础 `Runnable.batch()` 的通用说明：逐项调用 `invoke()` 是其默认做法，能更高效地批量处理时可以覆盖。下面列出本方法在固定源码中的三个重载。

## 签名 {#signature}

```typescript
async batch(
  inputs: InferInteropZodOutput<RunInput>[],
  options?: Partial<RunnableConfig> | Partial<RunnableConfig>[],
  batchOptions?: RunnableBatchOptions & { returnExceptions?: false }
): Promise<RunOutput[]>;

async batch(
  inputs: InferInteropZodOutput<RunInput>[],
  options?: Partial<RunnableConfig> | Partial<RunnableConfig>[],
  batchOptions?: RunnableBatchOptions & { returnExceptions: true }
): Promise<(RunOutput | Error)[]>;

async batch(
  inputs: InferInteropZodOutput<RunInput>[],
  options?: Partial<RunnableConfig> | Partial<RunnableConfig>[],
  batchOptions?: RunnableBatchOptions
): Promise<(RunOutput | Error)[]>;
```

## 参数 {#parameters}

### `inputs` {#inputs}

类型：`InferInteropZodOutput<InferInteropZodOutput<RunInput>>[]`。必填。一组待处理的输入。

### `options` {#options}

类型：`Partial<RunnableConfig<Record<string, any>>> | Partial<RunnableConfig<Record<string, any>>>[]`。可选。可为所有批处理调用共用一份配置，也可按输入顺序提供配置数组。

### `batchOptions` {#batchOptions}

类型：`RunnableBatchOptions`。可选。批处理选项。设为 `returnExceptions: true` 时，可以把失败项作为错误返回。

## 返回值 {#returns}

`Promise<RunOutput[]>`。返回按输入顺序排列的结果。当调用选项要求保留异常时，另一个重载返回 `Promise<(RunOutput | Error)[]>`，结果项可以是输出或错误。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/runnables/base.ts#L1404)
