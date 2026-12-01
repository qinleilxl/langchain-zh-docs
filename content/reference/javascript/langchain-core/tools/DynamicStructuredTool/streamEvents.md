---
title: streamEvents
kind: method
source: https://reference.langchain.com/javascript/langchain-core/tools/DynamicStructuredTool/streamEvents
descriptionZh: "以流的方式输出 Runnable 各个内部步骤发出的事件。"
status: translated
qualifiedName: "@langchain/core/tools/DynamicStructuredTool/streamEvents"
version: 1.4.1
since: 1.4
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/runnables/base.ts#L855
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

## 签名 {#signature}

```typescript
streamEvents(
  input: RunInput,
  options: Partial<CallOptions> & { version: "v2" },
  streamOptions?: Omit<EventStreamCallbackHandlerInput, "autoClose">
): IterableReadableStream<StreamEvent>;

streamEvents(
  input: RunInput,
  options: Partial<CallOptions> & {
    version: "v2";
    encoding: "text/event-stream";
  },
  streamOptions?: Omit<EventStreamCallbackHandlerInput, "autoClose">
): IterableReadableStream<Uint8Array>;

streamEvents(
  input: RunInput,
  options: Partial<CallOptions> & { version: "v1" },
  streamOptions?: Omit<EventStreamCallbackHandlerInput, "autoClose">
): IterableReadableStream<StreamEvent>;

streamEvents(
  input: RunInput,
  options: Partial<CallOptions> & {
    version: "v1";
    encoding: "text/event-stream";
  },
  streamOptions?: Omit<EventStreamCallbackHandlerInput, "autoClose">
): IterableReadableStream<Uint8Array>;
```

此条目属于 [`DynamicStructuredTool`](https://reference.langchain.com/javascript/langchain-core/tools/DynamicStructuredTool)。

以流的方式输出 Runnable 各个内部步骤发出的事件。

用此方法创建一个遍历 `StreamEvent` 的迭代器，以便实时观察 Runnable 的运行进度和中间结果。

`StreamEvent` 是具有以下字段的字典：

- `event`（`string`）：事件名称，格式为 `on_[runnable_type]_(start|stream|end)`。
- `name`（`string`）：发出事件的 Runnable 名称。
- `run_id`（`string`）：随机生成的本次执行 ID。父 Runnable 在执行期间调用的子 Runnable 有自己独立的 ID。
- `tags`（`string[]`）：发出事件的 Runnable 的标签。
- `metadata`（`Record<string, any>`）：发出事件的 Runnable 的元数据。
- `data`（`Record<string, any>`）：事件的数据。

下表列举各类链可能发出的部分事件。为便于阅读，表中省略了元数据字段，链的定义列在表后。

**注意：**下表使用的是 V2 版事件模式。

```text
+----------------------+-----------------------------+------------------------------------------+
| event                | input                       | output/chunk                             |
+======================+=============================+==========================================+
| on_chat_model_start  | {"messages": BaseMessage[]} |                                          |
+----------------------+-----------------------------+------------------------------------------+
| on_chat_model_stream |                             | AIMessageChunk("hello")                  |
+----------------------+-----------------------------+------------------------------------------+
| on_chat_model_end    | {"messages": BaseMessage[]} | AIMessageChunk("hello world")            |
+----------------------+-----------------------------+------------------------------------------+
| on_llm_start         | {'input': 'hello'}          |                                          |
+----------------------+-----------------------------+------------------------------------------+
| on_llm_stream        |                             | 'Hello'                                  |
+----------------------+-----------------------------+------------------------------------------+
| on_llm_end           | 'Hello human!'              |                                          |
+----------------------+-----------------------------+------------------------------------------+
| on_chain_start       |                             |                                          |
+----------------------+-----------------------------+------------------------------------------+
| on_chain_stream      |                             | "hello world!"                           |
+----------------------+-----------------------------+------------------------------------------+
| on_chain_end         | [Document(...)]             | "hello world!, goodbye world!"           |
+----------------------+-----------------------------+------------------------------------------+
| on_tool_start        | {"x": 1, "y": "2"}          |                                          |
+----------------------+-----------------------------+------------------------------------------+
| on_tool_end          |                             | {"x": 1, "y": "2"}                       |
+----------------------+-----------------------------+------------------------------------------+
| on_retriever_start   | {"query": "hello"}          |                                          |
+----------------------+-----------------------------+------------------------------------------+
| on_retriever_end     | {"query": "hello"}          | [Document(...), ..]                      |
+----------------------+-----------------------------+------------------------------------------+
| on_prompt_start      | {"question": "hello"}       |                                          |
+----------------------+-----------------------------+------------------------------------------+
| on_prompt_end        | {"question": "hello"}       | ChatPromptValue(messages: BaseMessage[]) |
+----------------------+-----------------------------+------------------------------------------+
```

如果 Runnable 不属于表中列出的类别，默认发出 `"on_chain_*"` 事件。

除了上述标准事件，也可以发出自定义事件。

只有 API 的 `v2` 版会输出自定义事件。

自定义事件格式如下：

```text
+-----------+------+------------------------------------------------------------+
| Attribute | Type | Description                                                |
+===========+======+============================================================+
| name      | str  | A user defined name for the event.                         |
+-----------+------+------------------------------------------------------------+
| data      | Any  | The data associated with the event. This can be anything.  |
+-----------+------+------------------------------------------------------------+
```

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

如果只需要 Runnable 本身的输出块，可以使用 `stream()`。

上方保留固定版本定义中的全部公开重载。

此成员继承自 [`Runnable`](https://reference.langchain.com/javascript/langchain-core/runnables/Runnable)。签名中的泛型沿用基类或基接口中的声明；具体输入和输出由当前工具类别决定。

## 参数 {#parameters}

### `input` {#input}

类型：`StructuredToolCallInput`。

传入本次调用的输入值。

相关类型：[`StructuredToolCallInput`](https://reference.langchain.com/javascript/langchain-core/tools/StructuredToolCallInput)。

### `options` {#options}

传给 Runnable 的运行配置或调用选项。

相关类型：[`Partial`](https://www.typescriptlang.org/docs/handbook/utility-types.html#partialtype)、[`RunnableConfig`](https://reference.langchain.com/javascript/langchain-core/runnables/RunnableConfig)、[`Record`](https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type)。

### `streamOptions` {#streamOptions}

类型：`Omit<EventStreamCallbackHandlerInput, "autoClose">`。

控制流输出的选项。

相关类型：[`Omit`](https://www.typescriptlang.org/docs/handbook/utility-types.html#omittype-keys)。

## 返回值 {#returns}

返回可迭代的事件流。设置 `encoding: "text/event-stream"` 时输出编码后的字节串。V1 重载已弃用，请使用 V2 或 `stream()`。

相关类型：[`StructuredToolCallInput`](https://reference.langchain.com/javascript/langchain-core/tools/StructuredToolCallInput)、[`Partial`](https://www.typescriptlang.org/docs/handbook/utility-types.html#partialtype)、[`RunnableConfig`](https://reference.langchain.com/javascript/langchain-core/runnables/RunnableConfig)、[`Record`](https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type)、[`Omit`](https://www.typescriptlang.org/docs/handbook/utility-types.html#omittype-keys)、[`IterableReadableStream`](https://reference.langchain.com/javascript/langchain-core/utils/stream/IterableReadableStream)、[`StreamEvent`](https://reference.langchain.com/javascript/langchain-core/types/stream/StreamEvent)。

