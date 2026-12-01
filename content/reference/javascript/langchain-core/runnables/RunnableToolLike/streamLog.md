---
title: streamLog
kind: method
source: https://reference.langchain.com/javascript/langchain-core/runnables/RunnableToolLike/streamLog
descriptionZh: 以 JSON Patch 流的形式读取运行日志。
status: translated
qualifiedName: "@langchain/core/runnables/RunnableToolLike/streamLog"
version: 1.4.1
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/runnables/base.ts#L688
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# streamLog

> `@langchain/core/runnables` 中 [`RunnableToolLike`](https://reference.langchain.com/javascript/langchain-core/runnables/RunnableToolLike) 的方法。自 v1.4 起提供。

以流式方式返回 Runnable 向回调系统报告的全部输出，包括 LLM、检索器和工具等组件的子运行。每项输出是一个日志补丁，包含一组 JSON Patch 操作，用来记录运行状态在各个步骤中的变化，直至最终状态。按顺序应用这些操作即可重建运行状态。

## 签名 {#signature}

上游导出的输入类型省略了泛型参数；完整类型为 `InferInteropZodOutput<RunInput>`。

```typescript
async *streamLog(
  input: InferInteropZodOutput<RunInput>,
  options?: Partial<RunnableConfig>,
  streamOptions?: Omit<LogStreamCallbackHandlerInput, "autoClose">
): AsyncGenerator<RunLogPatch>;
```

## 参数 {#parameters}

### `input` {#input}

必填。类型为 `InferInteropZodOutput<RunInput>`。传给工具包装器的输入，类型由 Zod 模式的输出类型推导得出。

### `options` {#options}

可选。类型为 `Partial<RunnableConfig>`。Runnable 的调用配置，例如回调、标签和元数据。配置项见 [`RunnableConfig`](https://reference.langchain.com/javascript/langchain-core/runnables/RunnableConfig)。

### `streamOptions` {#streamOptions}

可选。类型为 `Omit<LogStreamCallbackHandlerInput, "autoClose">`。用于配置 [`LogStreamCallbackHandlerInput`](https://reference.langchain.com/javascript/langchain-core/tracers/log_stream/LogStreamCallbackHandlerInput) 定义的日志回调选项。可以按名称、类型或标签筛选，使用 `includeNames`、`includeTypes`、`includeTags` 或对应的 `exclude*` 字段。此方法会自行关闭流，不能在此处设置 `autoClose`。

## 返回值 {#returns}

返回 `AsyncGenerator<RunLogPatch>`。每次迭代产出一个 [`RunLogPatch`](https://reference.langchain.com/javascript/langchain-core/tracers/log_stream/RunLogPatch)，可通过 `ops` 读取对应的 JSON Patch 操作。

## 已弃用 {#deprecated}

`streamLog` 已弃用。上游建议改用 [`stream()`](https://reference.langchain.com/javascript/langchain-core/runnables/RunnableToolLike/stream)。请注意，`stream()` 返回的是输出数据块，并非日志补丁。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/runnables/base.ts#L688)
