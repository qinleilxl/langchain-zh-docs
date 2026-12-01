---
title: streamLog
kind: method
source: https://reference.langchain.com/javascript/langchain-core/tools/DynamicStructuredTool/streamLog
descriptionZh: "以流的方式输出回调系统收到的 Runnable 输出，包括大语言模型、检索器、工具等所有内部运行的输出。输出采用日志对象，其中列出各步骤用于描述运行状态变化的 JSON Patch 操作，并包含运行的最终状态。按顺序应用这些操作即可还原状态。"
status: translated
qualifiedName: "@langchain/core/tools/DynamicStructuredTool/streamLog"
version: 1.4.1
since: 1.4
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/runnables/base.ts#L688
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

## 签名 {#signature}

```typescript
async *streamLog(
  input: RunInput,
  options?: Partial<CallOptions>,
  streamOptions?: Omit<LogStreamCallbackHandlerInput, "autoClose">
): AsyncGenerator<RunLogPatch>;
```

此条目属于 [`DynamicStructuredTool`](https://reference.langchain.com/javascript/langchain-core/tools/DynamicStructuredTool)。

以流的方式输出回调系统收到的 Runnable 输出，包括大语言模型、检索器、工具等所有内部运行的输出。输出采用日志对象，其中列出各步骤用于描述运行状态变化的 JSON Patch 操作，并包含运行的最终状态。按顺序应用这些操作即可还原状态。

流中的日志会描述内部运行输出和相关状态如何随时间变化。

此成员继承自 [`Runnable`](https://reference.langchain.com/javascript/langchain-core/runnables/Runnable)。签名中的泛型沿用基类或基接口中的声明；具体输入和输出由当前工具类别决定。

## 参数 {#parameters}

### `input` {#input}

类型：`StructuredToolCallInput`。

传入本次调用的输入值。

相关类型：[`StructuredToolCallInput`](https://reference.langchain.com/javascript/langchain-core/tools/StructuredToolCallInput)。

### `options` {#options}

类型：`Partial<RunnableConfig<Record<string, any>>>`。

传给 Runnable 的运行配置或调用选项。

相关类型：[`Partial`](https://www.typescriptlang.org/docs/handbook/utility-types.html#partialtype)、[`RunnableConfig`](https://reference.langchain.com/javascript/langchain-core/runnables/RunnableConfig)、[`Record`](https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type)。

### `streamOptions` {#streamOptions}

类型：`Omit<LogStreamCallbackHandlerInput, "autoClose">`。

控制流输出的选项。

相关类型：[`Omit`](https://www.typescriptlang.org/docs/handbook/utility-types.html#omittype-keys)、[`LogStreamCallbackHandlerInput`](https://reference.langchain.com/javascript/langchain-core/tracers/log_stream/LogStreamCallbackHandlerInput)。

## 返回值 {#returns}

返回逐步产生 `RunLogPatch` 的异步生成器。

相关类型：[`StructuredToolCallInput`](https://reference.langchain.com/javascript/langchain-core/tools/StructuredToolCallInput)、[`Partial`](https://www.typescriptlang.org/docs/handbook/utility-types.html#partialtype)、[`RunnableConfig`](https://reference.langchain.com/javascript/langchain-core/runnables/RunnableConfig)、[`Record`](https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type)、[`Omit`](https://www.typescriptlang.org/docs/handbook/utility-types.html#omittype-keys)、[`LogStreamCallbackHandlerInput`](https://reference.langchain.com/javascript/langchain-core/tracers/log_stream/LogStreamCallbackHandlerInput)、[`AsyncGenerator`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/AsyncGenerator)、[`RunLogPatch`](https://reference.langchain.com/javascript/langchain-core/tracers/log_stream/RunLogPatch)。

