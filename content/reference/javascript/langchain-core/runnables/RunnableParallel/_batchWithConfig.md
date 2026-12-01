---
title: _batchWithConfig
kind: method
source: https://reference.langchain.com/javascript/langchain-core/runnables/RunnableParallel/_batchWithConfig
descriptionZh: 处理带有运行配置的 Runnable 批处理。
status: translated
qualifiedName: "@langchain/core/runnables/RunnableParallel/_batchWithConfig"
version: 1.4.1
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/runnables/base.ts#L404
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# _batchWithConfig

> `RunnableParallel` 的方法。自 v1.4 起提供。

处理带有运行配置的 Runnable 批处理。

接收要执行的函数、输入数组和可选配置，返回解析为输出值的 Promise。方法先生成每个输入的配置和回调管理器，再调用该批处理函数。失败时向回调报告错误并继续抛出；成功时报告结束。若提供中止信号，使用第一项配置中的信号。

> **源码说明：** 签名保留源码中的函数类型和数组括号。参考页把 `(RunOutput | Error)[]` 简写错成了联合类型与数组的组合。

## 签名 {#signature}

```typescript
async _batchWithConfig<T extends RunInput>(
  func: (
    inputs: T[],
    options?: Partial<RunnableConfig>[],
    runManagers?: (CallbackManagerForChainRun | undefined)[],
    batchOptions?: RunnableBatchOptions
  ) => Promise<(Record<string, any> | Error)[]>,
  inputs: T[],
  options?:
    | Partial<RunnableConfig & { runType?: string }>
    | Partial<RunnableConfig & { runType?: string }>[],
  batchOptions?: RunnableBatchOptions
): Promise<(Record<string, any> | Error)[]>
```

## 参数 {#parameters}

### `func` {#func}

类型：`(inputs: T[], options?: Partial<RunnableConfig>[], runManagers?: (CallbackManagerForChainRun | undefined)[], batchOptions?: RunnableBatchOptions) => Promise<(Record<string, any> | Error)[]>`。必填。用于处理一批输入的函数。接收输入数组、对应的配置和运行管理器，以及批处理选项。

### `inputs` {#inputs}

类型：`T[]`。必填。要处理的输入数组。

### `options` {#options}

类型：`Partial<RunnableConfig & { runType?: string }> | Partial<RunnableConfig & { runType?: string }>[]`。可选。一份共享配置，或为每项输入分别提供的配置数组。可选的 `runType` 字段用于指定回调中的运行类型。

### `batchOptions` {#batchOptions}

类型：`RunnableBatchOptions`。可选。要传给批处理函数的批处理选项。

## 返回值 {#returns}

`Promise<(Record<string, any> | Error)[]>`。解析为输出和错误组成的数组。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/runnables/base.ts#L404)
