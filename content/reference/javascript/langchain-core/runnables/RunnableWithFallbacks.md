---
title: RunnableWithFallbacks
kind: class
source: https://reference.langchain.com/javascript/langchain-core/runnables/RunnableWithFallbacks
descriptionZh: 如果主 Runnable 失败，则尝试其他备用 Runnable。外部 API（如语言模型 API）有时会变慢甚至停机。
status: translated
qualifiedName: "@langchain/core/runnables/RunnableWithFallbacks"
version: 1.4.1
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/runnables/base.ts#L2958
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# RunnableWithFallbacks

> `@langchain/core/runnables` 类。自 v1.4 起提供。

如果主 Runnable 失败，则尝试其他备用 Runnable。外部 API（如语言模型 API）有时会变慢甚至停机。

这时可使用备用 Runnable 代替原先的 Runnable，例如切换到另一个大型语言模型提供商。

既可以为单个 Runnable 配置备用项，也可以为整个 Runnable 链配置。按照指定顺序逐个尝试，直到成功或耗尽所有备用项。

可以直接实例化 `RunnableWithFallbacks`；对已有 Runnable 调用 `withFallbacks()` 通常更方便。

流式运行时，只有创建流的初始阶段失败才会尝试备用项。流一旦开始，之后发生的错误不会转交给下一个 Runnable。

## 签名 {#signature}

```typescript
export class RunnableWithFallbacks<RunInput, RunOutput> extends Runnable<
  RunInput,
  RunOutput
>
```

## 基类 {#bases}

[`Runnable<RunInput, RunOutput>`](https://reference.langchain.com/javascript/langchain-core/runnables/Runnable)

## 示例 {#examples}

```typescript
import {
  RunnableLambda,
  RunnableWithFallbacks,
} from "@langchain/core/runnables";

const primaryOperation = (input: string): string => {
  if (input !== "safe") {
    throw new Error("Primary operation failed due to unsafe input");
  }
  return `Processed: ${input}`;
};

// Define a fallback operation that processes the input differently
const fallbackOperation = (input: string): string =>
  `Fallback processed: ${input}`;

const primaryRunnable = RunnableLambda.from(primaryOperation);
const fallbackRunnable = RunnableLambda.from(fallbackOperation);

// Apply the fallback logic using the .withFallbacks() method
const runnableWithFallback = primaryRunnable.withFallbacks([fallbackRunnable]);

// Alternatively, create a RunnableWithFallbacks instance manually
const manualFallbackChain = new RunnableWithFallbacks({
  runnable: primaryRunnable,
  fallbacks: [fallbackRunnable],
});

// Example invocation using .withFallbacks()
const res = await runnableWithFallback
  .invoke("unsafe input")
  .catch((error) => {
    console.error("Failed after all attempts:", error.message);
  });

// "Fallback processed: unsafe input"

// Example invocation using manual instantiation
const res = await manualFallbackChain
  .invoke("safe")
  .catch((error) => {
    console.error("Failed after all attempts:", error.message);
  });

// "Processed: safe"
```

## 构造函数 {#constructors}

### [`constructor`](https://reference.langchain.com/javascript/langchain-core/runnables/RunnableWithFallbacks/constructor) {#member-constructor-0}

返回类型：`RunnableWithFallbacks<RunInput, RunOutput>`。

## 属性 {#properties}

### `fallbacks` {#member-fallbacks-0}

类型：`Runnable<RunInput, RunOutput, RunnableConfig<Record<string, any>>>[]`。

相关类型：[`Runnable`](https://reference.langchain.com/javascript/langchain-core/runnables/Runnable)、[`RunnableConfig`](https://reference.langchain.com/javascript/langchain-core/runnables/RunnableConfig)、[`Record`](https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type)。

### `lc_kwargs` {#member-lc_kwargs-1}

类型：`SerializedFields`。

### `lc_namespace` {#member-lc_namespace-2}

类型：`string[]`。

包含该类的模块路径，例如 `["langchain", "llms"]`。通常应与导出该类的入口路径一致。

### `lc_runnable` {#member-lc_runnable-3}

类型：`boolean`。

### `lc_serializable` {#member-lc_serializable-4}

类型：`boolean`。

### `name` {#member-name-5}

类型：`string`。

### `runnable` {#member-runnable-6}

类型：`Runnable<RunInput, RunOutput>`。

相关类型：[`Runnable`](https://reference.langchain.com/javascript/langchain-core/runnables/Runnable)。

### `lc_aliases` {#member-lc_aliases-7}

类型：`__type | undefined`。

### `lc_attributes` {#member-lc_attributes-8}

类型：`SerializedFields | undefined`。

### `lc_id` {#member-lc_id-9}

类型：`string[]`。

### `lc_secrets` {#member-lc_secrets-10}

类型：`__type | undefined`。

### `lc_serializable_keys` {#member-lc_serializable_keys-11}

类型：`string[] | undefined`。

## 方法 {#methods}

### [`_batchWithConfig`](https://reference.langchain.com/javascript/langchain-core/runnables/RunnableWithFallbacks/_batchWithConfig) {#member-_batchWithConfig-0}

返回类型：`Promise<(RunOutput | Error)[]>`。

> **源码说明：** 参考页把返回类型显示为 `Promise<Error | RunOutput[]>`；按[固定版本源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/runnables/base.ts#L404)，数组中的每个元素才是输出值或 `Error`。

处理 Runnable 批量执行及其配置的内部方法。接收一个函数、一组输入值和可选配置，返回一个以输出值为结果的 Promise。

### [`_callWithConfig`](https://reference.langchain.com/javascript/langchain-core/runnables/RunnableWithFallbacks/_callWithConfig) {#member-_callWithConfig-1}

返回类型：`Promise<RunOutput>`。

### [`_getOptionsList`](https://reference.langchain.com/javascript/langchain-core/runnables/RunnableWithFallbacks/_getOptionsList) {#member-_getOptionsList-2}

返回类型：`Partial<O>[]`。

### [`_separateRunnableConfigFromCallOptions`](https://reference.langchain.com/javascript/langchain-core/runnables/RunnableWithFallbacks/_separateRunnableConfigFromCallOptions) {#member-_separateRunnableConfigFromCallOptions-3}

返回类型：`[RunnableConfig<Record<string, any>>, Omit<Partial<RunnableConfig<Record<string, any>>>, keyof RunnableConfig<Record<string, any>>>]`。

### [`_streamIterator`](https://reference.langchain.com/javascript/langchain-core/runnables/RunnableWithFallbacks/_streamIterator) {#member-_streamIterator-4}

返回类型：`AsyncGenerator<RunOutput>`。

默认的流式输出实现。支持流式输出的子类应覆盖此方法。

### [`_streamLog`](https://reference.langchain.com/javascript/langchain-core/runnables/RunnableWithFallbacks/_streamLog) {#member-_streamLog-5}

返回类型：`AsyncGenerator<RunLogPatch>`。

### [`_transformStreamWithConfig`](https://reference.langchain.com/javascript/langchain-core/runnables/RunnableWithFallbacks/_transformStreamWithConfig) {#member-_transformStreamWithConfig-6}

返回类型：`AsyncGenerator<O>`。

将输入值迭代器转换为输出值迭代器，并处理回调。Runnable 子类可以用此辅助方法实现 `stream()` 或 `transform()`。

### [`assign`](https://reference.langchain.com/javascript/langchain-core/runnables/RunnableWithFallbacks/assign) {#member-assign-7}

返回类型：`Runnable`。

为当前 Runnable 输出的字典添加新字段，并返回新的 Runnable。

### [`asTool`](https://reference.langchain.com/javascript/langchain-core/runnables/RunnableWithFallbacks/asTool) {#member-asTool-8}

返回类型：`RunnableToolLike<InteropZodType<ToolCall<string, Record<string, any>> | T>, RunOutput>`。

将 Runnable 转换为工具，并返回一个新的 `RunnableToolLike` 实例，其中包含原 Runnable、工具名称、描述和输入模式。

### [`batch`](https://reference.langchain.com/javascript/langchain-core/runnables/RunnableWithFallbacks/batch) {#member-batch-9}

返回类型：`Promise<RunOutput[]>`。

`batch` 的默认实现会调用 `invoke` N 次。如果子类能更高效地处理批量输入，应覆盖此方法。

### [`getGraph`](https://reference.langchain.com/javascript/langchain-core/runnables/RunnableWithFallbacks/getGraph) {#member-getGraph-10}

返回类型：`Graph`。

### [`getName`](https://reference.langchain.com/javascript/langchain-core/runnables/RunnableWithFallbacks/getName) {#member-getName-11}

返回类型：`string`。

### [`invoke`](https://reference.langchain.com/javascript/langchain-core/runnables/RunnableWithFallbacks/invoke) {#member-invoke-12}

返回类型：`Promise<RunOutput>`。

### [`pick`](https://reference.langchain.com/javascript/langchain-core/runnables/RunnableWithFallbacks/pick) {#member-pick-13}

返回类型：`Runnable`。

从当前 Runnable 输出的字典中选取指定的键，并返回新的 Runnable。

### [`pipe`](https://reference.langchain.com/javascript/langchain-core/runnables/RunnableWithFallbacks/pipe) {#member-pipe-14}

返回类型：`Runnable<RunInput, Exclude<NewRunOutput, Error>>`。

创建一个新的 Runnable 序列，按顺序执行各个 Runnable，将前一步的输出传给下一个 Runnable 或可转换为 Runnable 的对象。

### [`runnables`](https://reference.langchain.com/javascript/langchain-core/runnables/RunnableWithFallbacks/runnables) {#member-runnables-15}

返回类型：`Generator<Runnable<RunInput, RunOutput, RunnableConfig<Record<string, any>>>, void, unknown>`。

### [`stream`](https://reference.langchain.com/javascript/langchain-core/runnables/RunnableWithFallbacks/stream) {#member-stream-16}

返回类型：`Promise<IterableReadableStream<RunOutput>>`。

以流式方式逐块返回输出。

### [`streamEvents`](https://reference.langchain.com/javascript/langchain-core/runnables/RunnableWithFallbacks/streamEvents) {#member-streamEvents-17}

返回类型：`IterableReadableStream<StreamEvent>`。

生成事件流，其中的事件由 Runnable 内部的各个步骤发出。

可用此方法创建 `StreamEvent` 迭代器，实时了解 Runnable 的执行进度，包括中间结果对应的事件。

`StreamEvent` 是包含以下字段的字典：

- `event`（`string`）：事件名称，格式为 `on_[runnable_type]_(start|stream|end)`。
- `name`（`string`）：发出该事件的 Runnable 的名称。
- `run_id`（`string`）：为发出该事件的这次 Runnable 执行随机生成的 ID。运行父 Runnable 时调用的每个子 Runnable 都有自己的唯一 ID。
- `tags`（`string[]`）：发出该事件的 Runnable 的标签。
- `metadata`（`Record<string, any>`）：发出该事件的 Runnable 的元数据。
- `data`（`Record<string, any>`）。

下表列出各类链可能发出的事件。为便于阅读，表中省略了元数据字段。相关链的定义见表后。

**注意：** 下表适用于 v2 版事件模式。

| 事件 | 输入 | 输出或数据块 |
| --- | --- | --- |
| `on_chat_model_start` | `{"messages": BaseMessage[]}` |  |
| `on_chat_model_stream` |  | `AIMessageChunk("hello")` |
| `on_chat_model_end` | `{"messages": BaseMessage[]}` | `AIMessageChunk("hello world")` |
| `on_llm_start` | `{'input': 'hello'}` |  |
| `on_llm_stream` |  | `'Hello'` |
| `on_llm_end` | `'Hello human!'` |  |
| `on_chain_start` |  |  |
| `on_chain_stream` |  | `"hello world!"` |
| `on_chain_end` | `[Document(...)]` | `"hello world!, goodbye world!"` |
| `on_tool_start` | `{"x": 1, "y": "2"}` |  |
| `on_tool_end` |  | `{"x": 1, "y": "2"}` |
| `on_retriever_start` | `{"query": "hello"}` |  |
| `on_retriever_end` | `{"query": "hello"}` | `[Document(...), ..]` |
| `on_prompt_start` | `{"question": "hello"}` |  |
| `on_prompt_end` | `{"question": "hello"}` | `ChatPromptValue(messages: BaseMessage[])` |

如果 Runnable 不属于上表所列的其他类型，默认发出 `on_chain_*` 事件。

除了这些标准事件，还可以主动发送自定义事件。

只有 `v2` 版 API 会返回自定义事件。

自定义事件包含以下字段：

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `name` | `str` | 用户为该事件指定的名称。 |
| `data` | `Any` | 事件携带的数据，可以是任意值。 |

示例如下：

```typescript
import { RunnableLambda } from "@langchain/core/runnables";
import { dispatchCustomEvent } from "@langchain/core/callbacks/dispatch";
// Use this import for web environments that don't support "async_hooks"
// and manually pass config to child runs.
// import { dispatchCustomEvent } from "@langchain/core/callbacks/dispatch/web";

const slowThing = RunnableLambda.from(async (someInput: string) => {
  // Placeholder for some slow operation
  await new Promise((resolve) => setTimeout(resolve, 100));
  await dispatchCustomEvent("progress_event", {
   message: "Finished step 1 of 2",
 });
 await new Promise((resolve) => setTimeout(resolve, 100));
 return "Done";
});

const eventStream = await slowThing.streamEvents("hello world", {
  version: "v2",
});

for await (const event of eventStream) {
 if (event.event === "on_custom_event") {
   console.log(event);
 }
}
```

### [`toJSON`](https://reference.langchain.com/javascript/langchain-core/runnables/RunnableWithFallbacks/toJSON) {#member-toJSON-18}

返回类型：`Serialized`。

### [`toJSONNotImplemented`](https://reference.langchain.com/javascript/langchain-core/runnables/RunnableWithFallbacks/toJSONNotImplemented) {#member-toJSONNotImplemented-19}

返回类型：`SerializedNotImplemented`。

### [`transform`](https://reference.langchain.com/javascript/langchain-core/runnables/RunnableWithFallbacks/transform) {#member-transform-20}

返回类型：`AsyncGenerator<RunOutput>`。

`transform` 的默认实现会先缓冲输入，再调用 `stream`。如果子类能在输入尚未生成完毕时就开始输出，应覆盖此方法。

### [`withConfig`](https://reference.langchain.com/javascript/langchain-core/runnables/RunnableWithFallbacks/withConfig) {#member-withConfig-21}

返回类型：`Runnable<RunInput, RunOutput, RunnableConfig<Record<string, any>>>`。

将配置绑定到 Runnable，并返回新的 Runnable。

### [`withFallbacks`](https://reference.langchain.com/javascript/langchain-core/runnables/RunnableWithFallbacks/withFallbacks) {#member-withFallbacks-22}

返回类型：`RunnableWithFallbacks<RunInput, RunOutput>`。

根据当前 Runnable 创建一个新的 Runnable。如果初次调用失败，新 Runnable 会尝试调用传入的其他备用 Runnable。

### [`withListeners`](https://reference.langchain.com/javascript/langchain-core/runnables/RunnableWithFallbacks/withListeners) {#member-withListeners-23}

返回类型：`Runnable<RunInput, RunOutput, RunnableConfig<Record<string, any>>>`。

将生命周期监听器绑定到 Runnable，并返回新的 Runnable。`Run` 对象记录本次运行的信息，包括 `id`、`type`、`input`、`output`、`error`、`startTime`、`endTime`，以及添加到本次运行的标签和元数据。

### [`withRetry`](https://reference.langchain.com/javascript/langchain-core/runnables/RunnableWithFallbacks/withRetry) {#member-withRetry-24}

返回类型：`RunnableRetry<RunInput, RunOutput, RunnableConfig<Record<string, any>>>`。

为已有的 Runnable 添加重试逻辑。

### [`isRunnable`](https://reference.langchain.com/javascript/langchain-core/runnables/RunnableWithFallbacks/isRunnable) {#member-isRunnable-25}

返回类型：`thing is Runnable<any, any, RunnableConfig<Record<string, any>>>`。

### [`lc_name`](https://reference.langchain.com/javascript/langchain-core/runnables/RunnableWithFallbacks/lc_name) {#member-lc_name-26}

返回类型：`string`。

用于序列化的名称。覆盖此方法可以指定别名，或在代码压缩后保留序列化所用的模块名称。

此方法采用静态方法形式，以支持加载逻辑。

### [`streamLog`](https://reference.langchain.com/javascript/langchain-core/runnables/RunnableWithFallbacks/streamLog) {#member-streamLog-27}

返回类型：`AsyncGenerator<RunLogPatch>`。

**已弃用。**

以流式方式返回 Runnable 向回调系统报告的全部输出，包括 LLM、检索器和工具等组件的内部运行。输出元素是 `Log` 对象，其中包含一组 JSON Patch 操作，用来描述每一步的状态变化及本次运行的最终状态。按顺序应用这些操作即可重建状态。

## 继承的成员 {#inherited-members}

### 继承自 [`Runnable`](https://reference.langchain.com/javascript/langchain-core/runnables/Runnable) {#inherited-Runnable}

**属性**

- <span id="inherited-Runnable-lc_kwargs-0"></span>[`lc_kwargs`](https://reference.langchain.com/javascript/langchain-core/runnables/Runnable/lc_kwargs)：`SerializedFields`
- <span id="inherited-Runnable-lc_namespace-1"></span>[`lc_namespace`](https://reference.langchain.com/javascript/langchain-core/runnables/Runnable/lc_namespace)：`string[]`。包含该类的模块路径，例如 `["langchain", "llms"]`。
- <span id="inherited-Runnable-lc_runnable-2"></span>[`lc_runnable`](https://reference.langchain.com/javascript/langchain-core/runnables/Runnable/lc_runnable)：`boolean`
- <span id="inherited-Runnable-lc_serializable-3"></span>[`lc_serializable`](https://reference.langchain.com/javascript/langchain-core/runnables/Runnable/lc_serializable)：`boolean`
- <span id="inherited-Runnable-name-4"></span>[`name`](https://reference.langchain.com/javascript/langchain-core/runnables/Runnable/name)：`string`
- <span id="inherited-Runnable-lc_aliases-5"></span>[`lc_aliases`](https://reference.langchain.com/javascript/langchain-core/runnables/Runnable/lc_aliases)：`__type | undefined`
- <span id="inherited-Runnable-lc_attributes-6"></span>[`lc_attributes`](https://reference.langchain.com/javascript/langchain-core/runnables/Runnable/lc_attributes)：`SerializedFields | undefined`
- <span id="inherited-Runnable-lc_id-7"></span>[`lc_id`](https://reference.langchain.com/javascript/langchain-core/runnables/Runnable/lc_id)：`string[]`
- <span id="inherited-Runnable-lc_secrets-8"></span>[`lc_secrets`](https://reference.langchain.com/javascript/langchain-core/runnables/Runnable/lc_secrets)：`__type | undefined`
- <span id="inherited-Runnable-lc_serializable_keys-9"></span>[`lc_serializable_keys`](https://reference.langchain.com/javascript/langchain-core/runnables/Runnable/lc_serializable_keys)：`string[] | undefined`

**方法**

- <span id="inherited-Runnable-_batchWithConfig-0"></span>[`_batchWithConfig`](https://reference.langchain.com/javascript/langchain-core/runnables/Runnable/_batchWithConfig) → `Promise<(RunOutput | Error)[]>`。处理 Runnable 批量执行及其配置的内部方法。
- <span id="inherited-Runnable-_callWithConfig-1"></span>[`_callWithConfig`](https://reference.langchain.com/javascript/langchain-core/runnables/Runnable/_callWithConfig) → `Promise<RunOutput>`
- <span id="inherited-Runnable-_getOptionsList-2"></span>[`_getOptionsList`](https://reference.langchain.com/javascript/langchain-core/runnables/Runnable/_getOptionsList) → `Partial<O>[]`
- <span id="inherited-Runnable-_separateRunnableConfigFromCallOptions-3"></span>[`_separateRunnableConfigFromCallOptions`](https://reference.langchain.com/javascript/langchain-core/runnables/Runnable/_separateRunnableConfigFromCallOptions) → `[RunnableConfig<Record<string, any>>, Omit<Partial<CallOptions>, keyof RunnableConfig<Record<string, any>>>]`
- <span id="inherited-Runnable-_streamIterator-4"></span>[`_streamIterator`](https://reference.langchain.com/javascript/langchain-core/runnables/Runnable/_streamIterator) → `AsyncGenerator<RunOutput>`。默认的流式输出实现。
- <span id="inherited-Runnable-_streamLog-5"></span>[`_streamLog`](https://reference.langchain.com/javascript/langchain-core/runnables/Runnable/_streamLog) → `AsyncGenerator<RunLogPatch>`
- <span id="inherited-Runnable-_transformStreamWithConfig-6"></span>[`_transformStreamWithConfig`](https://reference.langchain.com/javascript/langchain-core/runnables/Runnable/_transformStreamWithConfig) → `AsyncGenerator<O>`。将输入值迭代器转换为输出值迭代器的辅助方法。
- <span id="inherited-Runnable-assign-7"></span>[`assign`](https://reference.langchain.com/javascript/langchain-core/runnables/Runnable/assign) → `Runnable`。为当前 Runnable 输出的字典添加新字段，并返回新的 Runnable。
- <span id="inherited-Runnable-asTool-8"></span>[`asTool`](https://reference.langchain.com/javascript/langchain-core/runnables/Runnable/asTool) → `RunnableToolLike<InteropZodType<T | ToolCall<string, Record<string, any>>>, RunOutput>`。将 Runnable 转换为工具，并返回新的 `RunnableToolLike` 实例。
- <span id="inherited-Runnable-batch-9"></span>[`batch`](https://reference.langchain.com/javascript/langchain-core/runnables/Runnable/batch) → `Promise<RunOutput[]>`。`batch` 的默认实现会调用 `invoke` N 次。
- <span id="inherited-Runnable-getGraph-10"></span>[`getGraph`](https://reference.langchain.com/javascript/langchain-core/runnables/Runnable/getGraph) → `Graph`
- <span id="inherited-Runnable-getName-11"></span>[`getName`](https://reference.langchain.com/javascript/langchain-core/runnables/Runnable/getName) → `string`
- <span id="inherited-Runnable-invoke-12"></span>[`invoke`](https://reference.langchain.com/javascript/langchain-core/runnables/Runnable/invoke) → `Promise<RunOutput>`
- <span id="inherited-Runnable-pick-13"></span>[`pick`](https://reference.langchain.com/javascript/langchain-core/runnables/Runnable/pick) → `Runnable`。从当前 Runnable 输出的字典中选取指定的键，并返回新的 Runnable。
- <span id="inherited-Runnable-pipe-14"></span>[`pipe`](https://reference.langchain.com/javascript/langchain-core/runnables/Runnable/pipe) → `Runnable<RunInput, Exclude<NewRunOutput, Error>>`。创建一个新的 Runnable 序列，按顺序执行各个 Runnable。
- <span id="inherited-Runnable-stream-15"></span>[`stream`](https://reference.langchain.com/javascript/langchain-core/runnables/Runnable/stream) → `Promise<IterableReadableStream<RunOutput>>`。以流式方式逐块返回输出。
- <span id="inherited-Runnable-streamEvents-16"></span>[`streamEvents`](https://reference.langchain.com/javascript/langchain-core/runnables/Runnable/streamEvents) → `IterableReadableStream<StreamEvent>`。生成事件流，其中的事件由 Runnable 内部的各个步骤发出。
- <span id="inherited-Runnable-streamLog-17"></span>[`streamLog`](https://reference.langchain.com/javascript/langchain-core/runnables/Runnable/streamLog) → `AsyncGenerator<RunLogPatch>`。以流式方式返回 Runnable 向回调系统报告的全部输出。
- <span id="inherited-Runnable-toJSON-18"></span>[`toJSON`](https://reference.langchain.com/javascript/langchain-core/runnables/Runnable/toJSON) → `Serialized`
- <span id="inherited-Runnable-toJSONNotImplemented-19"></span>[`toJSONNotImplemented`](https://reference.langchain.com/javascript/langchain-core/runnables/Runnable/toJSONNotImplemented) → `SerializedNotImplemented`
- <span id="inherited-Runnable-transform-20"></span>[`transform`](https://reference.langchain.com/javascript/langchain-core/runnables/Runnable/transform) → `AsyncGenerator<RunOutput>`。`transform` 的默认实现会先缓冲输入，再调用 `stream`。
- <span id="inherited-Runnable-withConfig-21"></span>[`withConfig`](https://reference.langchain.com/javascript/langchain-core/runnables/Runnable/withConfig) → `Runnable<RunInput, RunOutput, CallOptions>`。将配置绑定到 Runnable，并返回新的 Runnable。
- <span id="inherited-Runnable-withFallbacks-22"></span>[`withFallbacks`](https://reference.langchain.com/javascript/langchain-core/runnables/Runnable/withFallbacks) → `RunnableWithFallbacks<RunInput, RunOutput>`。根据当前 Runnable 创建新的 Runnable，必要时尝试调用备用 Runnable。
- <span id="inherited-Runnable-withListeners-23"></span>[`withListeners`](https://reference.langchain.com/javascript/langchain-core/runnables/Runnable/withListeners) → `Runnable<RunInput, RunOutput, CallOptions>`。将生命周期监听器绑定到 Runnable，并返回新的 Runnable。
- <span id="inherited-Runnable-withRetry-24"></span>[`withRetry`](https://reference.langchain.com/javascript/langchain-core/runnables/Runnable/withRetry) → `RunnableRetry<RunInput, RunOutput, CallOptions>`。为已有的 Runnable 添加重试逻辑。
- <span id="inherited-Runnable-isRunnable-25"></span>[`isRunnable`](https://reference.langchain.com/javascript/langchain-core/runnables/Runnable/isRunnable) → `thing is Runnable<any, any, RunnableConfig<Record<string, any>>>`
- <span id="inherited-Runnable-lc_name-26"></span>[`lc_name`](https://reference.langchain.com/javascript/langchain-core/runnables/Runnable/lc_name) → `string`。用于序列化的名称。可覆盖此方法来指定别名。

### 继承自 [`Serializable`](https://reference.langchain.com/javascript/langchain-core/load/serializable/Serializable) {#inherited-Serializable}

**属性**

- <span id="inherited-Serializable-lc_kwargs-0"></span>[`lc_kwargs`](https://reference.langchain.com/javascript/langchain-core/load/serializable/Serializable/lc_kwargs)：`SerializedFields`
- <span id="inherited-Serializable-lc_namespace-1"></span>[`lc_namespace`](https://reference.langchain.com/javascript/langchain-core/load/serializable/Serializable/lc_namespace)：`string[]`。包含该类的模块路径，例如 `["langchain", "llms"]`。
- <span id="inherited-Serializable-lc_serializable-2"></span>[`lc_serializable`](https://reference.langchain.com/javascript/langchain-core/load/serializable/Serializable/lc_serializable)：`boolean`
- <span id="inherited-Serializable-lc_aliases-3"></span>[`lc_aliases`](https://reference.langchain.com/javascript/langchain-core/load/serializable/Serializable/lc_aliases)：`__type | undefined`
- <span id="inherited-Serializable-lc_attributes-4"></span>[`lc_attributes`](https://reference.langchain.com/javascript/langchain-core/load/serializable/Serializable/lc_attributes)：`SerializedFields | undefined`
- <span id="inherited-Serializable-lc_id-5"></span>[`lc_id`](https://reference.langchain.com/javascript/langchain-core/load/serializable/Serializable/lc_id)：`string[]`
- <span id="inherited-Serializable-lc_secrets-6"></span>[`lc_secrets`](https://reference.langchain.com/javascript/langchain-core/load/serializable/Serializable/lc_secrets)：`__type | undefined`
- <span id="inherited-Serializable-lc_serializable_keys-7"></span>[`lc_serializable_keys`](https://reference.langchain.com/javascript/langchain-core/load/serializable/Serializable/lc_serializable_keys)：`string[] | undefined`

**方法**

- <span id="inherited-Serializable-toJSON-0"></span>[`toJSON`](https://reference.langchain.com/javascript/langchain-core/load/serializable/Serializable/toJSON) → `Serialized`
- <span id="inherited-Serializable-toJSONNotImplemented-1"></span>[`toJSONNotImplemented`](https://reference.langchain.com/javascript/langchain-core/load/serializable/Serializable/toJSONNotImplemented) → `SerializedNotImplemented`
- <span id="inherited-Serializable-lc_name-2"></span>[`lc_name`](https://reference.langchain.com/javascript/langchain-core/load/serializable/Serializable/lc_name) → `string`。用于序列化的名称。可覆盖此方法来指定别名。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/runnables/base.ts#L2958)
