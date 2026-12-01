---
title: streamEvents
kind: method
source: https://reference.langchain.com/javascript/langchain-core/runnables/RunnableToolLike/streamEvents
descriptionZh: 实时读取 Runnable 及其各步骤发出的事件。
status: translated
qualifiedName: "@langchain/core/runnables/RunnableToolLike/streamEvents"
version: 1.4.1
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/runnables/base.ts#L1472
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# streamEvents

> `@langchain/core/runnables` 中 [`RunnableToolLike`](https://reference.langchain.com/javascript/langchain-core/runnables/RunnableToolLike) 的方法。自 v1.4 起提供。

生成由 Runnable 内部各步骤发出的事件流。

你可以遍历这些事件，实时了解 Runnable 的执行进度，包括与中间结果对应的事件。

[`StreamEvent`](https://reference.langchain.com/javascript/langchain-core/types/stream/StreamEvent) 对象包含以下字段。字段类型以本版本源码为准，原文将 `data` 概括为 `Record<string, any>`，也未标出 `tags` 是可选字段。

- `event`（`string`）：标准事件的名称采用 `on_[runnable_type]_(start|stream|end)` 格式。
- `name`（`string`）：发出该事件的 Runnable 的名称。
- `run_id`（`string`）：发出该事件的那次运行的 ID，通常随机生成。父 Runnable 调用的每个子 Runnable 都有各自的运行 ID。
- `tags`（`string[]`，可选）：发出事件的 Runnable 的标签。
- `metadata`（`Record<string, any>`）：发出事件的 Runnable 的元数据。
- `data`（`StreamEventData`）：事件携带的数据。标准事件可能包含 `input`、`output`、`chunk` 或 `error`，具体取决于事件类型。

## 标准事件 {#standard-events}

下表以 v2 版事件模式为例，列出了各类组件可能发出的事件。为便于阅读，表中省略了元数据。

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

不属于表中其他类别的 Runnable 默认会发出 `on_chain_*` 事件。

## 自定义事件 {#custom-events}

除了标准事件，你还可以主动发出自定义事件。只有 v2 版 API 会返回这些事件；它们的 `event` 字段为 `on_custom_event`。

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `name` | `string` | 由调用方为自定义事件指定的名称。 |
| `data` | `any` | 事件携带的数据，可以是任意值。 |

下面的示例调用 `dispatchCustomEvent` 来报告进度，并从事件流中筛选出自定义事件。若在不支持 `async_hooks` 的 Web 环境中使用，请改用示例注释中的 Web 入口，并显式传递运行配置。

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

## 签名 {#signature}

上游页面只显示第一个重载，并用 `__type` 代替内联类型。以下列出本版本源码中的全部六个公开重载。

这一实现由 `RunnableBinding` 定义。它先合并绑定配置和传入的调用选项，再由被包装的 Runnable 生成事件。这里的 `streamOptions` 类型为 `LogStreamCallbackHandlerInput` 的子集。

```typescript
streamEvents(
  input: InferInteropZodOutput<RunInput>,
  options: Partial<RunnableConfig> & { version: "v2" },
  streamOptions?: Omit<LogStreamCallbackHandlerInput, "autoClose">
): IterableReadableStream<StreamEvent>;

streamEvents(
  input: InferInteropZodOutput<RunInput>,
  options: Partial<RunnableConfig> & {
    version: "v2";
    encoding: "text/event-stream";
  },
  streamOptions?: Omit<LogStreamCallbackHandlerInput, "autoClose">
): IterableReadableStream<Uint8Array>;

streamEvents(
  input: InferInteropZodOutput<RunInput>,
  options: Partial<RunnableConfig> & { version: "v1" },
  streamOptions?: Omit<LogStreamCallbackHandlerInput, "autoClose">
): IterableReadableStream<StreamEvent>;

streamEvents(
  input: InferInteropZodOutput<RunInput>,
  options: Partial<RunnableConfig> & {
    version: "v1";
    encoding: "text/event-stream";
  },
  streamOptions?: Omit<LogStreamCallbackHandlerInput, "autoClose">
): IterableReadableStream<Uint8Array>;

streamEvents(
  input: InferInteropZodOutput<RunInput>,
  options: Partial<RunnableConfig> & { version: "v1" | "v2" },
  streamOptions?: Omit<LogStreamCallbackHandlerInput, "autoClose">
): IterableReadableStream<StreamEvent>;

streamEvents(
  input: InferInteropZodOutput<RunInput>,
  options: Partial<RunnableConfig> & {
    version: "v1" | "v2";
    encoding: "text/event-stream";
  },
  streamOptions?: Omit<LogStreamCallbackHandlerInput, "autoClose">
): IterableReadableStream<Uint8Array>;
```

## 参数 {#parameters}

### `input` {#input}

必填。类型为 `InferInteropZodOutput<RunInput>`。传给工具包装器的输入，类型由 Zod 模式的输出类型推导得出。

### `options` {#options}

必填。除 `Partial<RunnableConfig>` 中的调用配置外，还要用 `version` 指定事件模式，支持 `"v2"` 和 `"v1"`。默认返回事件对象。如果需要向 HTTP 客户端传输服务端发送事件（SSE），可以设置 `encoding: "text/event-stream"`。常用配置项见 [`RunnableConfig`](https://reference.langchain.com/javascript/langchain-core/runnables/RunnableConfig)。

### `streamOptions` {#streamOptions}

可选。类型为 `Omit<LogStreamCallbackHandlerInput, "autoClose">`。用于配置事件回调处理器，接口见 [`LogStreamCallbackHandlerInput`](https://reference.langchain.com/javascript/langchain-core/tracers/log_stream/LogStreamCallbackHandlerInput)。可以按名称、类型或标签筛选，使用 `includeNames`、`includeTypes`、`includeTags` 或对应的 `exclude*` 字段。此方法管理事件流的关闭，不接受调用方设置 `autoClose`。

## 返回值 {#returns}

直接返回可异步遍历的 [`IterableReadableStream`](https://reference.langchain.com/javascript/langchain-core/utils/stream/IterableReadableStream)。未指定编码时，流中的每一项都是 [`StreamEvent`](https://reference.langchain.com/javascript/langchain-core/types/stream/StreamEvent)；设置 `encoding: "text/event-stream"` 后，流中的每一项都是按 SSE 格式编码的 `Uint8Array`。

## 已弃用 {#deprecated}

`version: "v1"` 的重载已弃用。请改用 `version: "v2"`；如果只需读取 Runnable 的输出数据块，请使用 [`stream()`](https://reference.langchain.com/javascript/langchain-core/runnables/RunnableToolLike/stream)。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/runnables/base.ts#L1472)
