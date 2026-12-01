---
title: batch
kind: method
source: https://reference.langchain.com/javascript/langchain-core/runnables/RunnableInterface/batch
descriptionZh: 批量执行多个输入，按输入顺序返回结果。
status: translated
qualifiedName: "@langchain/core/runnables/RunnableInterface/batch"
version: 1.4.1
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/runnables/types.ts#L34
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# batch

> `@langchain/core/runnables` 方法。自 v1.4 起提供。

批量执行多个输入，按输入顺序返回结果。

可选择在结果中保留单项异常。固定版本源码定义了三种重载；官方页面只显示第一种，且把交叉类型中的对象简写成 `__type`。

## 签名 {#signature}

```typescript
batch(
  inputs: RunInput[],
  options?: Partial<CallOptions> | Partial<CallOptions>[],
  batchOptions?: RunnableBatchOptions & { returnExceptions?: false }
): Promise<RunOutput[]>;
batch(
  inputs: RunInput[],
  options?: Partial<CallOptions> | Partial<CallOptions>[],
  batchOptions?: RunnableBatchOptions & { returnExceptions: true }
): Promise<(RunOutput | Error)[]>;
batch(
  inputs: RunInput[],
  options?: Partial<CallOptions> | Partial<CallOptions>[],
  batchOptions?: RunnableBatchOptions
): Promise<(RunOutput | Error)[]>;
```

## 参数 {#parameters}

### `inputs` {#inputs}

类型：`RunInput[]`。要执行的一组输入。必填。

### `options` {#options}

类型：`Partial<CallOptions> | Partial<CallOptions>[]`。可选。可为所有输入共用一份配置，也可按输入顺序分别传入配置。

### `batchOptions` {#batchOptions}

类型：`RunnableBatchOptions`。可选。设 `returnExceptions: true` 时，单项失败会作为 `Error` 放在对应的位置。

## 返回值 {#returns}

成功时返回解析为结果数组的 Promise。若启用 `returnExceptions`，数组可以同时包含输出及异常；否则执行失败会拒绝 Promise。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/runnables/types.ts#L34)
