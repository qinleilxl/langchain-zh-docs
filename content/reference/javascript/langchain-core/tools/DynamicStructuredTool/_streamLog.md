---
title: _streamLog
kind: method
source: https://reference.langchain.com/javascript/langchain-core/tools/DynamicStructuredTool/_streamLog
descriptionZh: "以流的方式输出 Runnable 的运行日志。"
status: translated
qualifiedName: "@langchain/core/tools/DynamicStructuredTool/_streamLog"
version: 1.4.1
since: 1.4
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/runnables/base.ts#L702
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

## 签名 {#signature}

```typescript
protected async *_streamLog(
  input: RunInput,
  logStreamCallbackHandler: LogStreamCallbackHandler,
  config: Partial<CallOptions>
): AsyncGenerator<RunLogPatch>;
```

此条目属于 [`DynamicStructuredTool`](https://reference.langchain.com/javascript/langchain-core/tools/DynamicStructuredTool)。

以流的方式输出 Runnable 的运行日志。

此成员继承自 [`Runnable`](https://reference.langchain.com/javascript/langchain-core/runnables/Runnable)。签名中的泛型沿用基类或基接口中的声明；具体输入和输出由当前工具类别决定。

## 参数 {#parameters}

### `input` {#input}

类型：`StructuredToolCallInput`。

传入本次调用的输入值。

相关类型：[`StructuredToolCallInput`](https://reference.langchain.com/javascript/langchain-core/tools/StructuredToolCallInput)。

### `logStreamCallbackHandler` {#logStreamCallbackHandler}

类型：`LogStreamCallbackHandler`。

接收日志流事件的回调处理器。

相关类型：[`LogStreamCallbackHandler`](https://reference.langchain.com/javascript/langchain-core/tracers/log_stream/LogStreamCallbackHandler)。

### `config` {#config}

类型：`Partial<CallOptions>`。

本次调用的运行配置。

相关类型：[`Partial`](https://www.typescriptlang.org/docs/handbook/utility-types.html#partialtype)。

## 返回值 {#returns}

返回逐步产生 `RunLogPatch` 的异步生成器。

相关类型：[`StructuredToolCallInput`](https://reference.langchain.com/javascript/langchain-core/tools/StructuredToolCallInput)、[`LogStreamCallbackHandler`](https://reference.langchain.com/javascript/langchain-core/tracers/log_stream/LogStreamCallbackHandler)、[`Partial`](https://www.typescriptlang.org/docs/handbook/utility-types.html#partialtype)、[`AsyncGenerator`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/AsyncGenerator)、[`RunLogPatch`](https://reference.langchain.com/javascript/langchain-core/tracers/log_stream/RunLogPatch)。

