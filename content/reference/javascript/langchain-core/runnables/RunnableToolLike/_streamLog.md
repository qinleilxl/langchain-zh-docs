---
title: _streamLog
kind: method
source: https://reference.langchain.com/javascript/langchain-core/runnables/RunnableToolLike/_streamLog
descriptionZh: 通过指定的日志回调处理器产生运行日志补丁。
status: translated
qualifiedName: "@langchain/core/runnables/RunnableToolLike/_streamLog"
version: 1.4.1
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/runnables/base.ts#L702
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# _streamLog

> `@langchain/core/runnables` 中 [`RunnableToolLike`](https://reference.langchain.com/javascript/langchain-core/runnables/RunnableToolLike) 的方法。自 v1.4 起提供。

此方法是供 Runnable 子类使用的受保护方法。它将给定的日志回调处理器加入调用配置，通过 `stream()` 执行 Runnable，并逐项产出运行日志补丁。Runnable 生成的每个输出数据块都会写入 `/streamed_output/-`。

## 签名 {#signature}

此类继承了 Runnable 的实现，配置类型参数在这里为 `RunnableConfig`。上游页面在这一签名中仍显示基类的 `CallOptions`。

上游导出的输入类型省略了泛型参数；完整类型为 `InferInteropZodOutput<RunInput>`。

```typescript
protected async *_streamLog(
  input: InferInteropZodOutput<RunInput>,
  logStreamCallbackHandler: LogStreamCallbackHandler,
  config: Partial<RunnableConfig>
): AsyncGenerator<RunLogPatch>;
```

## 参数 {#parameters}

### `input` {#input}

必填。类型为 `InferInteropZodOutput<RunInput>`。传给工具包装器的输入，类型由 Zod 模式的输出类型推导得出。

### `logStreamCallbackHandler` {#logStreamCallbackHandler}

必填。[`LogStreamCallbackHandler`](https://reference.langchain.com/javascript/langchain-core/tracers/log_stream/LogStreamCallbackHandler) 实例，负责接收回调以及输出日志补丁。

### `config` {#config}

必填。类型为 `Partial<RunnableConfig>`。Runnable 的调用配置，例如回调、标签和元数据。配置项见 [`RunnableConfig`](https://reference.langchain.com/javascript/langchain-core/runnables/RunnableConfig)。该方法会更新这个配置对象的 `callbacks`，加入传入的日志回调处理器。

## 返回值 {#returns}

返回 `AsyncGenerator<RunLogPatch>`。迭代此异步生成器即可读取回调处理器生成的 [`RunLogPatch`](https://reference.langchain.com/javascript/langchain-core/tracers/log_stream/RunLogPatch)。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/runnables/base.ts#L702)
