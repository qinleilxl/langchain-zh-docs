---
title: batch
kind: method
source: https://reference.langchain.com/javascript/langchain-core/runnables/RunnableParallel/batch
descriptionZh: 批量执行一组输入。
status: translated
qualifiedName: "@langchain/core/runnables/RunnableParallel/batch"
version: 1.4.1
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/runnables/base.ts#L244
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# batch

> `RunnableParallel` 继承的 [`Runnable.batch`](https://reference.langchain.com/javascript/langchain-core/runnables/Runnable/batch) 方法。自 v1.4 起提供。

批量执行一组输入。

默认实现对每个输入分别调用一次 `invoke()`。如果子类能更高效地批量处理输入，应覆盖此方法。调用配置中设置的 `maxConcurrency` 优先于批处理选项中已弃用的同名字段。

以下签名保留固定源码中的三个重载；官方页面只显示第一种，并以 `__type` 代指内联对象类型。

## 签名 {#signature}

```typescript
async batch(
  inputs: RunInput[],
  options?: Partial<RunnableConfig> | Partial<RunnableConfig>[],
  batchOptions?: RunnableBatchOptions & { returnExceptions?: false }
): Promise<Record<string, any>[]>;

async batch(
  inputs: RunInput[],
  options?: Partial<RunnableConfig> | Partial<RunnableConfig>[],
  batchOptions?: RunnableBatchOptions & { returnExceptions: true }
): Promise<(Record<string, any> | Error)[]>;

async batch(
  inputs: RunInput[],
  options?: Partial<RunnableConfig> | Partial<RunnableConfig>[],
  batchOptions?: RunnableBatchOptions
): Promise<(Record<string, any> | Error)[]>;
```

## 参数 {#parameters}

### `inputs` {#inputs}

类型：`RunInput[]`。每次调用的输入组成的数组。必填。

### `options` {#options}

类型：`Partial<RunnableConfig> | Partial<RunnableConfig>[]`。可选。可以为所有输入共用一个配置对象，也可以为每个输入分别提供配置。后一种形式必须与 `inputs` 等长。

### `batchOptions` {#batchOptions}

类型：`RunnableBatchOptions`。可选。设置 `returnExceptions: true` 时，在结果数组中保留出错项，而不是在第一项出错时抛出异常。

## 返回值 {#returns}

返回解析为输出数组的 Promise。启用 `returnExceptions` 时，数组可混合包含输出和错误，顺序与 `inputs` 一致。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/runnables/base.ts#L244)
