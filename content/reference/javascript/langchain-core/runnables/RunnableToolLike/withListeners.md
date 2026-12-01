---
title: withListeners
kind: method
source: https://reference.langchain.com/javascript/langchain-core/runnables/RunnableToolLike/withListeners
descriptionZh: 绑定 Runnable 的生命周期监听器，并返回新的 Runnable。
status: translated
qualifiedName: "@langchain/core/runnables/RunnableToolLike/withListeners"
version: 1.4.1
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/runnables/base.ts#L1567
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# withListeners

> `@langchain/core/runnables` 中 [`RunnableToolLike`](https://reference.langchain.com/javascript/langchain-core/runnables/RunnableToolLike) 的方法。自 v1.4 起提供。

将生命周期监听器绑定到 Runnable，并返回新的 Runnable。传给监听器的 [`Run`](https://reference.langchain.com/javascript/langchain-core/tracers/base/Run) 对象保存本次运行的信息，包括 ID、类型、输入、输出、错误、开始时间、结束时间，以及运行附带的标签和元数据。源码中，运行类型、输入和输出分别为 `run_type`、`inputs` 和 `outputs`，时间字段为 `start_time` 和 `end_time`；上游说明中的 `startTime` 和 `endTime` 并不是这个版本的字段名。

## 签名 {#signature}

上游页面用 `__type` 代替监听器对象的类型。以下按本版本源码展开该类型。

```typescript
withListeners({
  onStart,
  onEnd,
  onError,
}: {
  onStart?: (run: Run, config?: RunnableConfig) => void | Promise<void>;
  onEnd?: (run: Run, config?: RunnableConfig) => void | Promise<void>;
  onError?: (run: Run, config?: RunnableConfig) => void | Promise<void>;
}): Runnable<InferInteropZodOutput<RunInput>, RunOutput, RunnableConfig>;
```

## 参数 {#parameters}

### `params` {#params}

必填。包含监听器回调的对象。以下三个属性均可省略。回调接收 `Run` 和可选的 `RunnableConfig`，可以同步执行，也可以返回 `Promise<void>`。

- `onStart`：在 Runnable 开始运行前调用。
- `onEnd`：在 Runnable 成功完成时调用。
- `onError`：在 Runnable 发生错误时调用。

## 返回值 {#returns}

返回带有监听器的新 Runnable，类型为 `Runnable<InferInteropZodOutput<RunInput>, RunOutput, RunnableConfig>`。监听器跟踪每次调用的根运行，而不是这次调用中的子运行。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/runnables/base.ts#L1567)
