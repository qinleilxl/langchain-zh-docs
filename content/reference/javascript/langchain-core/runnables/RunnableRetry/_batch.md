---
title: _batch
kind: method
source: https://reference.langchain.com/javascript/langchain-core/runnables/RunnableRetry/_batch
descriptionZh: 批量执行底层 Runnable，并重试其中失败的输入。
status: translated
qualifiedName: "@langchain/core/runnables/RunnableRetry/_batch"
version: 1.4.1
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/runnables/base.ts#L1817
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# _batch

> `RunnableRetry` 的方法。自 v1.4 起提供。

批量执行底层 Runnable，并重试其中失败的输入。

保存已经成功的结果，后续尝试只执行没有成功的项。重试结束后按原输入位置返回结果。若没有请求在结果中保留失败项，重试耗尽后的错误会继续抛出。

> **源码说明：** 参考页省略了若干数组元素类型的括号。下方签名按固定源码写出每个元素的联合类型。

## 签名 {#signature}

```typescript
async _batch<ReturnExceptions extends boolean = false>(
  inputs: RunInput[],
  configs?: RunnableConfig[],
  runManagers?: (CallbackManagerForChainRun | undefined)[],
  batchOptions?: RunnableBatchOptions
): Promise<ReturnExceptions extends false ? RunOutput[] : (RunOutput | Error)[]>
```

## 参数 {#parameters}

### `inputs` {#inputs}

类型：`RunInput[]`。必填。待处理的输入数组。

### `configs` {#configs}

类型：`RunnableConfig[]`。可选。依输入顺序排列的运行配置。

### `runManagers` {#runManagers}

类型：`(CallbackManagerForChainRun | undefined)[]`。可选。依输入顺序排列的回调管理器；没有管理器的位置可以是 `undefined`。

### `batchOptions` {#batchOptions}

类型：`RunnableBatchOptions`。可选。批处理设置。可用 `returnExceptions` 指定是否保留单项错误。

## 返回值 {#returns}

`Promise<ReturnExceptions extends false ? RunOutput[] : (RunOutput | Error)[]>`。解析为按输入顺序排列的结果。保留异常时，失败项可以是 `Error`。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/runnables/base.ts#L1817)
