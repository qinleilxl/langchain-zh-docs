---
title: MessagesPlaceholder
kind: class
source: https://reference.langchain.com/javascript/langchain-core/prompts/MessagesPlaceholder
descriptionZh: "表示聊天提示词中消息占位符的类。它继承 BaseMessagePromptTemplate。"
status: translated
qualifiedName: "@langchain/core/prompts/MessagesPlaceholder"
version: 1.4.1
since: 1.4
sourceDate: 2026-11-15
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/prompts/chat.ts#L101
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

表示聊天提示词中消息占位符的类。它继承 `BaseMessagePromptTemplate`。

## 签名 {#signature}

```typescript
class MessagesPlaceholder
```

## 基类 {#bases}

`BaseMessagePromptTemplate<RunInput>`

## 相关文档 {#related-docs}

- [ChatAnthropic 集成](https://docs.langchain.com/oss/javascript/integrations/chat/anthropic)
- [ChatOpenAI 集成](https://docs.langchain.com/oss/javascript/integrations/chat/openai)

## 构造函数 {#constructors}

### [`constructor`](https://reference.langchain.com/javascript/langchain-core/prompts/MessagesPlaceholder/constructor) {#member-constructor-0}

返回类型：`MessagesPlaceholder<RunInput>`。

## 属性 {#properties}

### `lc_kwargs` {#member-lc_kwargs-0}

类型：`SerializedFields`。

### `lc_namespace` {#member-lc_namespace-1}

类型：`string[]`。

包含该类的模块路径，例如 `["langchain", "llms"]`。通常应与导出该类的入口路径一致。

### `lc_runnable` {#member-lc_runnable-2}

类型：`boolean`。

### `lc_serializable` {#member-lc_serializable-3}

类型：`boolean`。

### `name` {#member-name-4}

类型：`string`。

### `optional` {#member-optional-5}

类型：`boolean`。

### `variableName` {#member-variableName-6}

类型：`Extract<keyof RunInput, string>`。

相关类型：[`Extract`](https://www.typescriptlang.org/docs/handbook/utility-types.html#extracttype-union)。

### `inputVariables` {#member-inputVariables-7}

类型：`Extract<keyof RunInput, string>[]`。

相关类型：[`Extract`](https://www.typescriptlang.org/docs/handbook/utility-types.html#extracttype-union)。

### `lc_aliases` {#member-lc_aliases-8}

类型：`__type | undefined`。

相关类型：[`type`](https://reference.langchain.com/javascript/langchain-core/utils/json_schema/JsonSchema7StringType/type)。

### `lc_attributes` {#member-lc_attributes-9}

类型：`SerializedFields | undefined`。

### `lc_id` {#member-lc_id-10}

类型：`string[]`。

### `lc_secrets` {#member-lc_secrets-11}

类型：`__type | undefined`。

相关类型：[`type`](https://reference.langchain.com/javascript/langchain-core/utils/json_schema/JsonSchema7StringType/type)。

### `lc_serializable_keys` {#member-lc_serializable_keys-12}

类型：`string[] | undefined`。

## 方法 {#methods}

### [`_batchWithConfig`](https://reference.langchain.com/javascript/langchain-core/prompts/MessagesPlaceholder/_batchWithConfig) {#member-_batchWithConfig-0}

返回类型：`Promise<BaseMessage<MessageStructure<MessageToolSet>, MessageType>[] | Error[]>`。

处理 Runnable 批量执行和配置的内部方法。接受函数、输入值和可选配置，并返回一个解析为输出值的 Promise。

### [`_callWithConfig`](https://reference.langchain.com/javascript/langchain-core/prompts/MessagesPlaceholder/_callWithConfig) {#member-_callWithConfig-1}

返回类型：`Promise<BaseMessage<MessageStructure<MessageToolSet>, MessageType>[]>`。

### [`_getOptionsList`](https://reference.langchain.com/javascript/langchain-core/prompts/MessagesPlaceholder/_getOptionsList) {#member-_getOptionsList-2}

返回类型：`Partial<O>[]`。

### [`_separateRunnableConfigFromCallOptions`](https://reference.langchain.com/javascript/langchain-core/prompts/MessagesPlaceholder/_separateRunnableConfigFromCallOptions) {#member-_separateRunnableConfigFromCallOptions-3}

返回类型：`[RunnableConfig<Record<string, any>>, Omit<Partial<RunnableConfig<Record<string, any>>>, keyof RunnableConfig<Record<string, any>>>]`。

### [`_streamIterator`](https://reference.langchain.com/javascript/langchain-core/prompts/MessagesPlaceholder/_streamIterator) {#member-_streamIterator-4}

返回类型：`AsyncGenerator<BaseMessage<MessageStructure<MessageToolSet>, MessageType>[]>`。

默认的流式实现。支持流式输出的子类应覆盖此方法。

### [`_streamLog`](https://reference.langchain.com/javascript/langchain-core/prompts/MessagesPlaceholder/_streamLog) {#member-_streamLog-5}

返回类型：`AsyncGenerator<RunLogPatch>`。

### [`_transformStreamWithConfig`](https://reference.langchain.com/javascript/langchain-core/prompts/MessagesPlaceholder/_transformStreamWithConfig) {#member-_transformStreamWithConfig-6}

返回类型：`AsyncGenerator<O>`。

辅助方法：将输入值的迭代器转换为输出值的迭代器，并支持回调。可用于在 Runnable 子类中实现 `stream()` 或 `transform()`。

### [`assign`](https://reference.langchain.com/javascript/langchain-core/prompts/MessagesPlaceholder/assign) {#member-assign-7}

返回类型：`Runnable`。

给该 Runnable 的字典输出添加字段，并返回新的 Runnable。

### [`asTool`](https://reference.langchain.com/javascript/langchain-core/prompts/MessagesPlaceholder/asTool) {#member-asTool-8}

返回类型：`RunnableToolLike<InteropZodType<ToolCall<string, Record<string, any>> | T>, BaseMessage<MessageStructure<MessageToolSet>, MessageType>[]>`。

将 Runnable 转为工具，返回一个新的 `RunnableToolLike` 实例，其中包含该 Runnable、名称、描述和模式。

### [`batch`](https://reference.langchain.com/javascript/langchain-core/prompts/MessagesPlaceholder/batch) {#member-batch-9}

返回类型：`Promise<BaseMessage<MessageStructure<MessageToolSet>, MessageType>[][]>`。

`batch()` 的默认实现会调用 `invoke()` N 次。如果子类有更高效的批处理方式，应覆盖此方法。

### [`formatMessages`](https://reference.langchain.com/javascript/langchain-core/prompts/MessagesPlaceholder/formatMessages) {#member-formatMessages-10}

返回类型：`Promise<BaseMessage<MessageStructure<MessageToolSet>, MessageType>[]>`。

接受一个 `TypedPromptInputValues` 对象，并返回一个解析为 `BaseMessage` 实例数组的 Promise。

### [`getGraph`](https://reference.langchain.com/javascript/langchain-core/prompts/MessagesPlaceholder/getGraph) {#member-getGraph-11}

返回类型：`Graph`。

### [`getName`](https://reference.langchain.com/javascript/langchain-core/prompts/MessagesPlaceholder/getName) {#member-getName-12}

返回类型：`string`。

### [`invoke`](https://reference.langchain.com/javascript/langchain-core/prompts/MessagesPlaceholder/invoke) {#member-invoke-13}

返回类型：`Promise<BaseMessage<MessageStructure<MessageToolSet>, MessageType>[]>`。

使用提供的输入和选项调用 `formatMessages()`。

### [`pick`](https://reference.langchain.com/javascript/langchain-core/prompts/MessagesPlaceholder/pick) {#member-pick-14}

返回类型：`Runnable`。

从该 Runnable 的字典输出中选取指定键，并返回新的 Runnable。

### [`pipe`](https://reference.langchain.com/javascript/langchain-core/prompts/MessagesPlaceholder/pipe) {#member-pipe-15}

返回类型：`Runnable<RunInput, Exclude<NewRunOutput, Error>>`。

创建一个按顺序执行的 Runnable 序列，将一个 Runnable 的输出传给下一个 Runnable 或兼容对象。

### [`stream`](https://reference.langchain.com/javascript/langchain-core/prompts/MessagesPlaceholder/stream) {#member-stream-16}

返回类型：`Promise<IterableReadableStream<BaseMessage<MessageStructure<MessageToolSet>, MessageType>[]>>`。

以流式方式逐块返回输出。

### [`streamEvents`](https://reference.langchain.com/javascript/langchain-core/prompts/MessagesPlaceholder/streamEvents) {#member-streamEvents-17}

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

### [`toJSON`](https://reference.langchain.com/javascript/langchain-core/prompts/MessagesPlaceholder/toJSON) {#member-toJSON-18}

返回类型：`Serialized`。

### [`toJSONNotImplemented`](https://reference.langchain.com/javascript/langchain-core/prompts/MessagesPlaceholder/toJSONNotImplemented) {#member-toJSONNotImplemented-19}

返回类型：`SerializedNotImplemented`。

### [`transform`](https://reference.langchain.com/javascript/langchain-core/prompts/MessagesPlaceholder/transform) {#member-transform-20}

返回类型：`AsyncGenerator<BaseMessage<MessageStructure<MessageToolSet>, MessageType>[]>`。

`transform()` 的默认实现会先缓冲输入，再调用 `stream()`。如果子类能在输入尚未生成完毕时就开始输出，应覆盖此方法。

### [`withConfig`](https://reference.langchain.com/javascript/langchain-core/prompts/MessagesPlaceholder/withConfig) {#member-withConfig-21}

返回类型：`Runnable<RunInput, BaseMessage<MessageStructure<MessageToolSet>, MessageType>[], RunnableConfig<Record<string, any>>>`。

将配置绑定到 Runnable 并返回新的 Runnable。

### [`withFallbacks`](https://reference.langchain.com/javascript/langchain-core/prompts/MessagesPlaceholder/withFallbacks) {#member-withFallbacks-22}

返回类型：`RunnableWithFallbacks<RunInput, BaseMessage<MessageStructure<MessageToolSet>, MessageType>[]>`。

基于当前 Runnable 创建一个新的 Runnable。第一次调用失败时，它会尝试调用传入的备用 Runnable。

### [`withListeners`](https://reference.langchain.com/javascript/langchain-core/prompts/MessagesPlaceholder/withListeners) {#member-withListeners-23}

返回类型：`Runnable<RunInput, BaseMessage<MessageStructure<MessageToolSet>, MessageType>[], RunnableConfig<Record<string, any>>>`。

将生命周期监听器绑定到 Runnable，并返回新的 Runnable。`Run` 对象记录本次运行的 `id`、`type`、`input`、`output`、`error`、`startTime`、`endTime`，以及为本次运行添加的标签和元数据。

### [`withRetry`](https://reference.langchain.com/javascript/langchain-core/prompts/MessagesPlaceholder/withRetry) {#member-withRetry-24}

返回类型：`RunnableRetry<RunInput, BaseMessage<MessageStructure<MessageToolSet>, MessageType>[], RunnableConfig<Record<string, any>>>`。

给现有 Runnable 添加重试逻辑。

### [`isRunnable`](https://reference.langchain.com/javascript/langchain-core/prompts/MessagesPlaceholder/isRunnable) {#member-isRunnable-25}

返回类型：`thing is Runnable<any, any, RunnableConfig<Record<string, any>>>`。

### [`lc_name`](https://reference.langchain.com/javascript/langchain-core/prompts/MessagesPlaceholder/lc_name) {#member-lc_name-26}

返回类型：`string`。

可序列化对象的名称。可通过覆盖该方法提供别名，或在代码压缩后保留序列化模块的名称。为支持加载逻辑，此方法设计为静态方法。

### [`streamLog`](https://reference.langchain.com/javascript/langchain-core/prompts/MessagesPlaceholder/streamLog) {#member-streamLog-27}

返回类型：`AsyncGenerator<RunLogPatch>`。

**已弃用。**

以流式方式返回 Runnable 向回调系统报告的全部输出，包括 LLM、检索器和工具等组件的内部运行。输出是 `Log` 对象，其中包含一组 JSON Patch 操作，记录每一步的状态变化和运行的最终状态。按顺序应用这些操作即可重建状态。

## 继承的成员 {#inherited-members}

### 继承自 [`BaseMessagePromptTemplate`](https://reference.langchain.com/javascript/langchain-core/prompts/BaseMessagePromptTemplate) {#inherited-BaseMessagePromptTemplate}

#### 属性 {#inherited-BaseMessagePromptTemplate-properties}

- <span id="inherited-BaseMessagePromptTemplate-inputVariables-0"></span>[`inputVariables`](https://reference.langchain.com/javascript/langchain-core/prompts/BaseMessagePromptTemplate/inputVariables)：`Extract<keyof RunInput, string>[]`。
- <span id="inherited-BaseMessagePromptTemplate-lc_kwargs-1"></span>[`lc_kwargs`](https://reference.langchain.com/javascript/langchain-core/prompts/BaseMessagePromptTemplate/lc_kwargs)：`SerializedFields`。
- <span id="inherited-BaseMessagePromptTemplate-lc_namespace-2"></span>[`lc_namespace`](https://reference.langchain.com/javascript/langchain-core/prompts/BaseMessagePromptTemplate/lc_namespace)：`string[]`。 包含该类的模块路径，例如 `["langchain", "llms"]`。通常应与导出该类的入口路径一致。
- <span id="inherited-BaseMessagePromptTemplate-lc_runnable-3"></span>[`lc_runnable`](https://reference.langchain.com/javascript/langchain-core/prompts/BaseMessagePromptTemplate/lc_runnable)：`boolean`。
- <span id="inherited-BaseMessagePromptTemplate-lc_serializable-4"></span>[`lc_serializable`](https://reference.langchain.com/javascript/langchain-core/prompts/BaseMessagePromptTemplate/lc_serializable)：`boolean`。
- <span id="inherited-BaseMessagePromptTemplate-name-5"></span>[`name`](https://reference.langchain.com/javascript/langchain-core/prompts/BaseMessagePromptTemplate/name)：`string`。
- <span id="inherited-BaseMessagePromptTemplate-lc_aliases-6"></span>[`lc_aliases`](https://reference.langchain.com/javascript/langchain-core/prompts/BaseMessagePromptTemplate/lc_aliases)：`__type | undefined`。
- <span id="inherited-BaseMessagePromptTemplate-lc_attributes-7"></span>[`lc_attributes`](https://reference.langchain.com/javascript/langchain-core/prompts/BaseMessagePromptTemplate/lc_attributes)：`SerializedFields | undefined`。
- <span id="inherited-BaseMessagePromptTemplate-lc_id-8"></span>[`lc_id`](https://reference.langchain.com/javascript/langchain-core/prompts/BaseMessagePromptTemplate/lc_id)：`string[]`。
- <span id="inherited-BaseMessagePromptTemplate-lc_secrets-9"></span>[`lc_secrets`](https://reference.langchain.com/javascript/langchain-core/prompts/BaseMessagePromptTemplate/lc_secrets)：`__type | undefined`。
- <span id="inherited-BaseMessagePromptTemplate-lc_serializable_keys-10"></span>[`lc_serializable_keys`](https://reference.langchain.com/javascript/langchain-core/prompts/BaseMessagePromptTemplate/lc_serializable_keys)：`string[] | undefined`。

#### 方法 {#inherited-BaseMessagePromptTemplate-methods}

- <span id="inherited-BaseMessagePromptTemplate-_batchWithConfig-0"></span>[`_batchWithConfig`](https://reference.langchain.com/javascript/langchain-core/prompts/BaseMessagePromptTemplate/_batchWithConfig) → `Promise<Error | RunOutput[]>`。 处理 Runnable 批量执行和配置的内部方法。接受函数、输入值和可选配置，并返回一个解析为输出值的 Promise。
- <span id="inherited-BaseMessagePromptTemplate-_callWithConfig-1"></span>[`_callWithConfig`](https://reference.langchain.com/javascript/langchain-core/prompts/BaseMessagePromptTemplate/_callWithConfig) → `Promise<RunOutput>`。
- <span id="inherited-BaseMessagePromptTemplate-_getOptionsList-2"></span>[`_getOptionsList`](https://reference.langchain.com/javascript/langchain-core/prompts/BaseMessagePromptTemplate/_getOptionsList) → `Partial<O>[]`。
- <span id="inherited-BaseMessagePromptTemplate-_separateRunnableConfigFromCallOptions-3"></span>[`_separateRunnableConfigFromCallOptions`](https://reference.langchain.com/javascript/langchain-core/prompts/BaseMessagePromptTemplate/_separateRunnableConfigFromCallOptions) → `[RunnableConfig<Record<string, any>>, Omit<Partial<RunnableConfig<Record<string, any>>>, keyof RunnableConfig<Record<string, any>>>]`。
- <span id="inherited-BaseMessagePromptTemplate-_streamIterator-4"></span>[`_streamIterator`](https://reference.langchain.com/javascript/langchain-core/prompts/BaseMessagePromptTemplate/_streamIterator) → `AsyncGenerator<RunOutput>`。 默认的流式实现。支持流式输出的子类应覆盖此方法。
- <span id="inherited-BaseMessagePromptTemplate-_streamLog-5"></span>[`_streamLog`](https://reference.langchain.com/javascript/langchain-core/prompts/BaseMessagePromptTemplate/_streamLog) → `AsyncGenerator<RunLogPatch>`。
- <span id="inherited-BaseMessagePromptTemplate-_transformStreamWithConfig-6"></span>[`_transformStreamWithConfig`](https://reference.langchain.com/javascript/langchain-core/prompts/BaseMessagePromptTemplate/_transformStreamWithConfig) → `AsyncGenerator<O>`。 辅助方法：将输入值的迭代器转换为输出值的迭代器，并支持回调。可用于在 Runnable 子类中实现 `stream()` 或 `transform()`。
- <span id="inherited-BaseMessagePromptTemplate-assign-7"></span>[`assign`](https://reference.langchain.com/javascript/langchain-core/prompts/BaseMessagePromptTemplate/assign) → `Runnable`。 给该 Runnable 的字典输出添加字段，并返回新的 Runnable。
- <span id="inherited-BaseMessagePromptTemplate-asTool-8"></span>[`asTool`](https://reference.langchain.com/javascript/langchain-core/prompts/BaseMessagePromptTemplate/asTool) → `RunnableToolLike<InteropZodType<ToolCall<string, Record<string, any>> | T>, RunOutput>`。 将 Runnable 转为工具，返回一个新的 `RunnableToolLike` 实例，其中包含该 Runnable、名称、描述和模式。
- <span id="inherited-BaseMessagePromptTemplate-batch-9"></span>[`batch`](https://reference.langchain.com/javascript/langchain-core/prompts/BaseMessagePromptTemplate/batch) → `Promise<RunOutput[]>`。 `batch()` 的默认实现会调用 `invoke()` N 次。如果子类有更高效的批处理方式，应覆盖此方法。
- <span id="inherited-BaseMessagePromptTemplate-formatMessages-10"></span>[`formatMessages`](https://reference.langchain.com/javascript/langchain-core/prompts/BaseMessagePromptTemplate/formatMessages) → `Promise<RunOutput>`。 接受一个 `TypedPromptInputValues` 对象，并返回一个解析为 `BaseMessage` 实例数组的 Promise。
- <span id="inherited-BaseMessagePromptTemplate-getGraph-11"></span>[`getGraph`](https://reference.langchain.com/javascript/langchain-core/prompts/BaseMessagePromptTemplate/getGraph) → `Graph`。
- <span id="inherited-BaseMessagePromptTemplate-getName-12"></span>[`getName`](https://reference.langchain.com/javascript/langchain-core/prompts/BaseMessagePromptTemplate/getName) → `string`。
- <span id="inherited-BaseMessagePromptTemplate-invoke-13"></span>[`invoke`](https://reference.langchain.com/javascript/langchain-core/prompts/BaseMessagePromptTemplate/invoke) → `Promise<RunOutput>`。 使用提供的输入和选项调用 `formatMessages()`。
- <span id="inherited-BaseMessagePromptTemplate-pick-14"></span>[`pick`](https://reference.langchain.com/javascript/langchain-core/prompts/BaseMessagePromptTemplate/pick) → `Runnable`。 从该 Runnable 的字典输出中选取指定键，并返回新的 Runnable。
- <span id="inherited-BaseMessagePromptTemplate-pipe-15"></span>[`pipe`](https://reference.langchain.com/javascript/langchain-core/prompts/BaseMessagePromptTemplate/pipe) → `Runnable<RunInput, Exclude<NewRunOutput, Error>>`。 创建一个按顺序执行的 Runnable 序列，将一个 Runnable 的输出传给下一个 Runnable 或兼容对象。
- <span id="inherited-BaseMessagePromptTemplate-stream-16"></span>[`stream`](https://reference.langchain.com/javascript/langchain-core/prompts/BaseMessagePromptTemplate/stream) → `Promise<IterableReadableStream<RunOutput>>`。 以流式方式逐块返回输出。
- <span id="inherited-BaseMessagePromptTemplate-streamEvents-17"></span>[`streamEvents`](https://reference.langchain.com/javascript/langchain-core/prompts/BaseMessagePromptTemplate/streamEvents) → `IterableReadableStream<StreamEvent>`。 生成由 Runnable 内部各步骤发出的事件流。
- <span id="inherited-BaseMessagePromptTemplate-streamLog-18"></span>[`streamLog`](https://reference.langchain.com/javascript/langchain-core/prompts/BaseMessagePromptTemplate/streamLog) → `AsyncGenerator<RunLogPatch>`。 以流式方式返回 Runnable 向回调系统报告的全部输出，包括 LLM、检索器和工具等组件的内部运行。输出是 `Log` 对象，其中包含一组 JSON Patch 操作，记录每一步的状态变化和运行的最终状态。按顺序应用这些操作即可重建状态。
- <span id="inherited-BaseMessagePromptTemplate-toJSON-19"></span>[`toJSON`](https://reference.langchain.com/javascript/langchain-core/prompts/BaseMessagePromptTemplate/toJSON) → `Serialized`。
- <span id="inherited-BaseMessagePromptTemplate-toJSONNotImplemented-20"></span>[`toJSONNotImplemented`](https://reference.langchain.com/javascript/langchain-core/prompts/BaseMessagePromptTemplate/toJSONNotImplemented) → `SerializedNotImplemented`。
- <span id="inherited-BaseMessagePromptTemplate-transform-21"></span>[`transform`](https://reference.langchain.com/javascript/langchain-core/prompts/BaseMessagePromptTemplate/transform) → `AsyncGenerator<RunOutput>`。 `transform()` 的默认实现会先缓冲输入，再调用 `stream()`。如果子类能在输入尚未生成完毕时就开始输出，应覆盖此方法。
- <span id="inherited-BaseMessagePromptTemplate-withConfig-22"></span>[`withConfig`](https://reference.langchain.com/javascript/langchain-core/prompts/BaseMessagePromptTemplate/withConfig) → `Runnable<RunInput, RunOutput, RunnableConfig<Record<string, any>>>`。 将配置绑定到 Runnable 并返回新的 Runnable。
- <span id="inherited-BaseMessagePromptTemplate-withFallbacks-23"></span>[`withFallbacks`](https://reference.langchain.com/javascript/langchain-core/prompts/BaseMessagePromptTemplate/withFallbacks) → `RunnableWithFallbacks<RunInput, RunOutput>`。 基于当前 Runnable 创建一个新的 Runnable。第一次调用失败时，它会尝试调用传入的备用 Runnable。
- <span id="inherited-BaseMessagePromptTemplate-withListeners-24"></span>[`withListeners`](https://reference.langchain.com/javascript/langchain-core/prompts/BaseMessagePromptTemplate/withListeners) → `Runnable<RunInput, RunOutput, RunnableConfig<Record<string, any>>>`。 将生命周期监听器绑定到 Runnable，并返回新的 Runnable。`Run` 对象记录本次运行的 `id`、`type`、`input`、`output`、`error`、`startTime`、`endTime`，以及为本次运行添加的标签和元数据。
- <span id="inherited-BaseMessagePromptTemplate-withRetry-25"></span>[`withRetry`](https://reference.langchain.com/javascript/langchain-core/prompts/BaseMessagePromptTemplate/withRetry) → `RunnableRetry<RunInput, RunOutput, RunnableConfig<Record<string, any>>>`。 给现有 Runnable 添加重试逻辑。
- <span id="inherited-BaseMessagePromptTemplate-isRunnable-26"></span>[`isRunnable`](https://reference.langchain.com/javascript/langchain-core/prompts/BaseMessagePromptTemplate/isRunnable) → `thing is Runnable<any, any, RunnableConfig<Record<string, any>>>`。
- <span id="inherited-BaseMessagePromptTemplate-lc_name-27"></span>[`lc_name`](https://reference.langchain.com/javascript/langchain-core/prompts/BaseMessagePromptTemplate/lc_name) → `string`。 可序列化对象的名称。可通过覆盖该方法提供别名，或在代码压缩后保留序列化模块的名称。为支持加载逻辑，此方法设计为静态方法。

### 继承自 [`Runnable`](https://reference.langchain.com/javascript/langchain-core/runnables/Runnable) {#inherited-Runnable}

#### 属性 {#inherited-Runnable-properties}

- <span id="inherited-Runnable-lc_kwargs-0"></span>[`lc_kwargs`](https://reference.langchain.com/javascript/langchain-core/runnables/Runnable/lc_kwargs)：`SerializedFields`。
- <span id="inherited-Runnable-lc_namespace-1"></span>[`lc_namespace`](https://reference.langchain.com/javascript/langchain-core/runnables/Runnable/lc_namespace)：`string[]`。 包含该类的模块路径，例如 `["langchain", "llms"]`。通常应与导出该类的入口路径一致。
- <span id="inherited-Runnable-lc_runnable-2"></span>[`lc_runnable`](https://reference.langchain.com/javascript/langchain-core/runnables/Runnable/lc_runnable)：`boolean`。
- <span id="inherited-Runnable-lc_serializable-3"></span>[`lc_serializable`](https://reference.langchain.com/javascript/langchain-core/runnables/Runnable/lc_serializable)：`boolean`。
- <span id="inherited-Runnable-name-4"></span>[`name`](https://reference.langchain.com/javascript/langchain-core/runnables/Runnable/name)：`string`。
- <span id="inherited-Runnable-lc_aliases-5"></span>[`lc_aliases`](https://reference.langchain.com/javascript/langchain-core/runnables/Runnable/lc_aliases)：`__type | undefined`。
- <span id="inherited-Runnable-lc_attributes-6"></span>[`lc_attributes`](https://reference.langchain.com/javascript/langchain-core/runnables/Runnable/lc_attributes)：`SerializedFields | undefined`。
- <span id="inherited-Runnable-lc_id-7"></span>[`lc_id`](https://reference.langchain.com/javascript/langchain-core/runnables/Runnable/lc_id)：`string[]`。
- <span id="inherited-Runnable-lc_secrets-8"></span>[`lc_secrets`](https://reference.langchain.com/javascript/langchain-core/runnables/Runnable/lc_secrets)：`__type | undefined`。
- <span id="inherited-Runnable-lc_serializable_keys-9"></span>[`lc_serializable_keys`](https://reference.langchain.com/javascript/langchain-core/runnables/Runnable/lc_serializable_keys)：`string[] | undefined`。

#### 方法 {#inherited-Runnable-methods}

- <span id="inherited-Runnable-_batchWithConfig-0"></span>[`_batchWithConfig`](https://reference.langchain.com/javascript/langchain-core/runnables/Runnable/_batchWithConfig) → `Promise<Error | RunOutput[]>`。 处理 Runnable 批量执行和配置的内部方法。接受函数、输入值和可选配置，并返回一个解析为输出值的 Promise。
- <span id="inherited-Runnable-_callWithConfig-1"></span>[`_callWithConfig`](https://reference.langchain.com/javascript/langchain-core/runnables/Runnable/_callWithConfig) → `Promise<RunOutput>`。
- <span id="inherited-Runnable-_getOptionsList-2"></span>[`_getOptionsList`](https://reference.langchain.com/javascript/langchain-core/runnables/Runnable/_getOptionsList) → `Partial<O>[]`。
- <span id="inherited-Runnable-_separateRunnableConfigFromCallOptions-3"></span>[`_separateRunnableConfigFromCallOptions`](https://reference.langchain.com/javascript/langchain-core/runnables/Runnable/_separateRunnableConfigFromCallOptions) → `[RunnableConfig<Record<string, any>>, Omit<Partial<CallOptions>, keyof RunnableConfig<Record<string, any>>>]`。
- <span id="inherited-Runnable-_streamIterator-4"></span>[`_streamIterator`](https://reference.langchain.com/javascript/langchain-core/runnables/Runnable/_streamIterator) → `AsyncGenerator<RunOutput>`。 默认的流式实现。支持流式输出的子类应覆盖此方法。
- <span id="inherited-Runnable-_streamLog-5"></span>[`_streamLog`](https://reference.langchain.com/javascript/langchain-core/runnables/Runnable/_streamLog) → `AsyncGenerator<RunLogPatch>`。
- <span id="inherited-Runnable-_transformStreamWithConfig-6"></span>[`_transformStreamWithConfig`](https://reference.langchain.com/javascript/langchain-core/runnables/Runnable/_transformStreamWithConfig) → `AsyncGenerator<O>`。 辅助方法：将输入值的迭代器转换为输出值的迭代器，并支持回调。可用于在 Runnable 子类中实现 `stream()` 或 `transform()`。
- <span id="inherited-Runnable-assign-7"></span>[`assign`](https://reference.langchain.com/javascript/langchain-core/runnables/Runnable/assign) → `Runnable`。 给该 Runnable 的字典输出添加字段，并返回新的 Runnable。
- <span id="inherited-Runnable-asTool-8"></span>[`asTool`](https://reference.langchain.com/javascript/langchain-core/runnables/Runnable/asTool) → `RunnableToolLike<InteropZodType<T | ToolCall<string, Record<string, any>>>, RunOutput>`。 将 Runnable 转为工具，返回一个新的 `RunnableToolLike` 实例，其中包含该 Runnable、名称、描述和模式。
- <span id="inherited-Runnable-batch-9"></span>[`batch`](https://reference.langchain.com/javascript/langchain-core/runnables/Runnable/batch) → `Promise<RunOutput[]>`。 `batch()` 的默认实现会调用 `invoke()` N 次。如果子类有更高效的批处理方式，应覆盖此方法。
- <span id="inherited-Runnable-getGraph-10"></span>[`getGraph`](https://reference.langchain.com/javascript/langchain-core/runnables/Runnable/getGraph) → `Graph`。
- <span id="inherited-Runnable-getName-11"></span>[`getName`](https://reference.langchain.com/javascript/langchain-core/runnables/Runnable/getName) → `string`。
- <span id="inherited-Runnable-invoke-12"></span>[`invoke`](https://reference.langchain.com/javascript/langchain-core/runnables/Runnable/invoke) → `Promise<RunOutput>`。
- <span id="inherited-Runnable-pick-13"></span>[`pick`](https://reference.langchain.com/javascript/langchain-core/runnables/Runnable/pick) → `Runnable`。 从该 Runnable 的字典输出中选取指定键，并返回新的 Runnable。
- <span id="inherited-Runnable-pipe-14"></span>[`pipe`](https://reference.langchain.com/javascript/langchain-core/runnables/Runnable/pipe) → `Runnable<RunInput, Exclude<NewRunOutput, Error>>`。 创建一个按顺序执行的 Runnable 序列，将一个 Runnable 的输出传给下一个 Runnable 或兼容对象。
- <span id="inherited-Runnable-stream-15"></span>[`stream`](https://reference.langchain.com/javascript/langchain-core/runnables/Runnable/stream) → `Promise<IterableReadableStream<RunOutput>>`。 以流式方式逐块返回输出。
- <span id="inherited-Runnable-streamEvents-16"></span>[`streamEvents`](https://reference.langchain.com/javascript/langchain-core/runnables/Runnable/streamEvents) → `IterableReadableStream<StreamEvent>`。 生成由 Runnable 内部各步骤发出的事件流。
- <span id="inherited-Runnable-streamLog-17"></span>[`streamLog`](https://reference.langchain.com/javascript/langchain-core/runnables/Runnable/streamLog) → `AsyncGenerator<RunLogPatch>`。 以流式方式返回 Runnable 向回调系统报告的全部输出，包括 LLM、检索器和工具等组件的内部运行。输出是 `Log` 对象，其中包含一组 JSON Patch 操作，记录每一步的状态变化和运行的最终状态。按顺序应用这些操作即可重建状态。
- <span id="inherited-Runnable-toJSON-18"></span>[`toJSON`](https://reference.langchain.com/javascript/langchain-core/runnables/Runnable/toJSON) → `Serialized`。
- <span id="inherited-Runnable-toJSONNotImplemented-19"></span>[`toJSONNotImplemented`](https://reference.langchain.com/javascript/langchain-core/runnables/Runnable/toJSONNotImplemented) → `SerializedNotImplemented`。
- <span id="inherited-Runnable-transform-20"></span>[`transform`](https://reference.langchain.com/javascript/langchain-core/runnables/Runnable/transform) → `AsyncGenerator<RunOutput>`。 `transform()` 的默认实现会先缓冲输入，再调用 `stream()`。如果子类能在输入尚未生成完毕时就开始输出，应覆盖此方法。
- <span id="inherited-Runnable-withConfig-21"></span>[`withConfig`](https://reference.langchain.com/javascript/langchain-core/runnables/Runnable/withConfig) → `Runnable<RunInput, RunOutput, CallOptions>`。 将配置绑定到 Runnable 并返回新的 Runnable。
- <span id="inherited-Runnable-withFallbacks-22"></span>[`withFallbacks`](https://reference.langchain.com/javascript/langchain-core/runnables/Runnable/withFallbacks) → `RunnableWithFallbacks<RunInput, RunOutput>`。 基于当前 Runnable 创建一个新的 Runnable。第一次调用失败时，它会尝试调用传入的备用 Runnable。
- <span id="inherited-Runnable-withListeners-23"></span>[`withListeners`](https://reference.langchain.com/javascript/langchain-core/runnables/Runnable/withListeners) → `Runnable<RunInput, RunOutput, CallOptions>`。 将生命周期监听器绑定到 Runnable，并返回新的 Runnable。`Run` 对象记录本次运行的 `id`、`type`、`input`、`output`、`error`、`startTime`、`endTime`，以及为本次运行添加的标签和元数据。
- <span id="inherited-Runnable-withRetry-24"></span>[`withRetry`](https://reference.langchain.com/javascript/langchain-core/runnables/Runnable/withRetry) → `RunnableRetry<RunInput, RunOutput, CallOptions>`。 给现有 Runnable 添加重试逻辑。
- <span id="inherited-Runnable-isRunnable-25"></span>[`isRunnable`](https://reference.langchain.com/javascript/langchain-core/runnables/Runnable/isRunnable) → `thing is Runnable<any, any, RunnableConfig<Record<string, any>>>`。
- <span id="inherited-Runnable-lc_name-26"></span>[`lc_name`](https://reference.langchain.com/javascript/langchain-core/runnables/Runnable/lc_name) → `string`。 可序列化对象的名称。可通过覆盖该方法提供别名，或在代码压缩后保留序列化模块的名称。为支持加载逻辑，此方法设计为静态方法。

### 继承自 [`Serializable`](https://reference.langchain.com/javascript/langchain-core/load/serializable/Serializable) {#inherited-Serializable}

#### 属性 {#inherited-Serializable-properties}

- <span id="inherited-Serializable-lc_kwargs-0"></span>[`lc_kwargs`](https://reference.langchain.com/javascript/langchain-core/load/serializable/Serializable/lc_kwargs)：`SerializedFields`。
- <span id="inherited-Serializable-lc_namespace-1"></span>[`lc_namespace`](https://reference.langchain.com/javascript/langchain-core/load/serializable/Serializable/lc_namespace)：`string[]`。 包含该类的模块路径，例如 `["langchain", "llms"]`。通常应与导出该类的入口路径一致。
- <span id="inherited-Serializable-lc_serializable-2"></span>[`lc_serializable`](https://reference.langchain.com/javascript/langchain-core/load/serializable/Serializable/lc_serializable)：`boolean`。
- <span id="inherited-Serializable-lc_aliases-3"></span>[`lc_aliases`](https://reference.langchain.com/javascript/langchain-core/load/serializable/Serializable/lc_aliases)：`__type | undefined`。
- <span id="inherited-Serializable-lc_attributes-4"></span>[`lc_attributes`](https://reference.langchain.com/javascript/langchain-core/load/serializable/Serializable/lc_attributes)：`SerializedFields | undefined`。
- <span id="inherited-Serializable-lc_id-5"></span>[`lc_id`](https://reference.langchain.com/javascript/langchain-core/load/serializable/Serializable/lc_id)：`string[]`。
- <span id="inherited-Serializable-lc_secrets-6"></span>[`lc_secrets`](https://reference.langchain.com/javascript/langchain-core/load/serializable/Serializable/lc_secrets)：`__type | undefined`。
- <span id="inherited-Serializable-lc_serializable_keys-7"></span>[`lc_serializable_keys`](https://reference.langchain.com/javascript/langchain-core/load/serializable/Serializable/lc_serializable_keys)：`string[] | undefined`。

#### 方法 {#inherited-Serializable-methods}

- <span id="inherited-Serializable-toJSON-0"></span>[`toJSON`](https://reference.langchain.com/javascript/langchain-core/load/serializable/Serializable/toJSON) → `Serialized`。
- <span id="inherited-Serializable-toJSONNotImplemented-1"></span>[`toJSONNotImplemented`](https://reference.langchain.com/javascript/langchain-core/load/serializable/Serializable/toJSONNotImplemented) → `SerializedNotImplemented`。
- <span id="inherited-Serializable-lc_name-2"></span>[`lc_name`](https://reference.langchain.com/javascript/langchain-core/load/serializable/Serializable/lc_name) → `string`。 可序列化对象的名称。可通过覆盖该方法提供别名，或在代码压缩后保留序列化模块的名称。为支持加载逻辑，此方法设计为静态方法。
