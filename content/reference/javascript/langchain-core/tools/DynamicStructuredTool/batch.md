---
title: batch
kind: method
source: https://reference.langchain.com/javascript/langchain-core/tools/DynamicStructuredTool/batch
descriptionZh: "默认实现会针对每条输入调用一次 invoke()。如果子类可以更高效地批量处理输入，应重写此方法。"
status: translated
qualifiedName: "@langchain/core/tools/DynamicStructuredTool/batch"
version: 1.4.1
since: 1.4
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/runnables/base.ts#L244
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

## 签名 {#signature}

```typescript
async batch(
  inputs: RunInput[],
  options?: Partial<CallOptions> | Partial<CallOptions>[],
  batchOptions?: RunnableBatchOptions & { returnExceptions?: false }
): Promise<RunOutput[]>;

async batch(
  inputs: RunInput[],
  options?: Partial<CallOptions> | Partial<CallOptions>[],
  batchOptions?: RunnableBatchOptions & { returnExceptions: true }
): Promise<(RunOutput | Error)[]>;

async batch(
  inputs: RunInput[],
  options?: Partial<CallOptions> | Partial<CallOptions>[],
  batchOptions?: RunnableBatchOptions
): Promise<(RunOutput | Error)[]>;
```

此条目属于 [`DynamicStructuredTool`](https://reference.langchain.com/javascript/langchain-core/tools/DynamicStructuredTool)。

默认实现会针对每条输入调用一次 `invoke()`。如果子类可以更高效地批量处理输入，应重写此方法。

上方保留固定版本定义中的全部公开重载。

此成员继承自 [`Runnable`](https://reference.langchain.com/javascript/langchain-core/runnables/Runnable)。签名中的泛型沿用基类或基接口中的声明；具体输入和输出由当前工具类别决定。

## 参数 {#parameters}

### `inputs` {#inputs}

类型：`StructuredToolCallInput<SchemaT, SchemaInputT>[]`。

批量调用时使用的输入值数组。

相关类型：[`StructuredToolCallInput`](https://reference.langchain.com/javascript/langchain-core/tools/StructuredToolCallInput)。

### `options` {#options}

类型：`Partial<RunnableConfig<Record<string, any>>> | Partial<RunnableConfig<Record<string, any>>>[]`。

可传入一个选项对象供所有调用共用，也可传入一个数组为各次调用分别设置选项。

相关类型：[`Partial`](https://www.typescriptlang.org/docs/handbook/utility-types.html#partialtype)、[`RunnableConfig`](https://reference.langchain.com/javascript/langchain-core/runnables/RunnableConfig)、[`Record`](https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type)。

### `batchOptions` {#batchOptions}

控制批处理行为的选项。

相关类型：[`RunnableBatchOptions`](https://reference.langchain.com/javascript/langchain-core/runnables/RunnableBatchOptions)。

## 返回值 {#returns}

返回与输入顺序一致的结果数组。将 `batchOptions.returnExceptions` 设为 `true` 可把错误保留在结果数组中，否则错误会导致返回的 Promise 拒绝。

相关类型：[`StructuredToolCallInput`](https://reference.langchain.com/javascript/langchain-core/tools/StructuredToolCallInput)、[`Partial`](https://www.typescriptlang.org/docs/handbook/utility-types.html#partialtype)、[`RunnableConfig`](https://reference.langchain.com/javascript/langchain-core/runnables/RunnableConfig)、[`Record`](https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type)、[`RunnableBatchOptions`](https://reference.langchain.com/javascript/langchain-core/runnables/RunnableBatchOptions)、[`Promise`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise)、[`ToolMessage`](https://reference.langchain.com/javascript/langchain-core/messages/tool/ToolMessage)、[`MessageStructure`](https://reference.langchain.com/javascript/langchain-core/messages/MessageStructure)、[`MessageToolSet`](https://reference.langchain.com/javascript/langchain-core/messages/MessageToolSet)。

