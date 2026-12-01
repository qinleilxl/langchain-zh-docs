---
title: XMLOutputParser
kind: class
source: https://reference.langchain.com/javascript/langchain-core/output_parsers/XMLOutputParser
descriptionZh: "支持流式输入并可输出差异的 XML 解析器。"
status: translated
qualifiedName: "@langchain/core/output_parsers/XMLOutputParser"
version: 1.4.1
since: 1.4
sourceDate: 2026-11-16
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/output_parsers/xml.ts#L38
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# XMLOutputParser

> `@langchain/core/output_parsers` 类。自 v1.4 起提供。

官网说明：这是可处理流式输入的输出解析器基类，扩展自 `BaseTransformOutputParser`，提供将解析结果转换为差异格式的方法。下方展示的是直接基类。

## 签名 {#signature}

```typescript
class XMLOutputParser
```

## 基类 {#bases}

[`BaseCumulativeTransformOutputParser<XMLResult>`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseCumulativeTransformOutputParser)

## 构造函数 {#constructors}

### [`constructor`](https://reference.langchain.com/javascript/langchain-core/output_parsers/XMLOutputParser/constructor) {#member-constructor-0}

返回类型：`XMLOutputParser`。

## 属性 {#properties}

### `diff` {#member-diff-0}

类型：`boolean`。

### `lc_kwargs` {#member-lc_kwargs-1}

类型：`SerializedFields`。

### `lc_namespace` {#member-lc_namespace-2}

类型：`string[]`。

包含此类的模块路径，例如 `["langchain", "llms"]`。通常应与导出此类的入口路径一致。

### `lc_runnable` {#member-lc_runnable-3}

类型：`boolean`。

### `lc_serializable` {#member-lc_serializable-4}

类型：`boolean`。

### `name` {#member-name-5}

类型：`string`。

### `tags` {#member-tags-6}

类型：`string[]`。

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

### [`_baseMessageContentToString`](https://reference.langchain.com/javascript/langchain-core/output_parsers/XMLOutputParser/_baseMessageContentToString) {#member-_baseMessageContentToString-0}

返回类型：`string`。

### [`_baseMessageToString`](https://reference.langchain.com/javascript/langchain-core/output_parsers/XMLOutputParser/_baseMessageToString) {#member-_baseMessageToString-1}

返回类型：`string`。

### [`_batchWithConfig`](https://reference.langchain.com/javascript/langchain-core/output_parsers/XMLOutputParser/_batchWithConfig) {#member-_batchWithConfig-2}

返回类型：`Promise<Error | XMLResult[]>`。

内部方法，处理 Runnable 的批量执行和配置。它接收函数、输入值和可选配置，返回一个解析为输出值的 Promise。

### [`_callWithConfig`](https://reference.langchain.com/javascript/langchain-core/output_parsers/XMLOutputParser/_callWithConfig) {#member-_callWithConfig-3}

返回类型：`Promise<XMLResult>`。

### [`_diff`](https://reference.langchain.com/javascript/langchain-core/output_parsers/XMLOutputParser/_diff) {#member-_diff-4}

返回类型：`Operation[] | undefined`。

### [`_getOptionsList`](https://reference.langchain.com/javascript/langchain-core/output_parsers/XMLOutputParser/_getOptionsList) {#member-_getOptionsList-5}

返回类型：`Partial<O>[]`。

### [`_separateRunnableConfigFromCallOptions`](https://reference.langchain.com/javascript/langchain-core/output_parsers/XMLOutputParser/_separateRunnableConfigFromCallOptions) {#member-_separateRunnableConfigFromCallOptions-6}

返回类型：`[RunnableConfig<Record<string, any>>, Omit<Partial<RunnableConfig<Record<string, any>>>, keyof RunnableConfig<Record<string, any>>>]`。

### [`_streamIterator`](https://reference.langchain.com/javascript/langchain-core/output_parsers/XMLOutputParser/_streamIterator) {#member-_streamIterator-7}

返回类型：`AsyncGenerator<XMLResult>`。

默认的流式处理实现。支持流式输出的子类应覆写此方法。

### [`_streamLog`](https://reference.langchain.com/javascript/langchain-core/output_parsers/XMLOutputParser/_streamLog) {#member-_streamLog-8}

返回类型：`AsyncGenerator<RunLogPatch>`。

### [`_transform`](https://reference.langchain.com/javascript/langchain-core/output_parsers/XMLOutputParser/_transform) {#member-_transform-9}

返回类型：`AsyncGenerator<XMLResult>`。

### [`_transformStreamWithConfig`](https://reference.langchain.com/javascript/langchain-core/output_parsers/XMLOutputParser/_transformStreamWithConfig) {#member-_transformStreamWithConfig-10}

返回类型：`AsyncGenerator<O>`。

辅助方法，把输入值的迭代器转换为输出值的迭代器，并处理回调。Runnable 子类可用它来实现 `stream()` 或 `transform()`。

### [`_type`](https://reference.langchain.com/javascript/langchain-core/output_parsers/XMLOutputParser/_type) {#member-_type-11}

返回类型：`string`。

返回唯一标识此类解析器的字符串类型键。

### [`assign`](https://reference.langchain.com/javascript/langchain-core/output_parsers/XMLOutputParser/assign) {#member-assign-12}

返回类型：`Runnable`。

向此 Runnable 的字典输出添加字段，返回新的 Runnable。

### [`asTool`](https://reference.langchain.com/javascript/langchain-core/output_parsers/XMLOutputParser/asTool) {#member-asTool-13}

返回类型：`RunnableToolLike<InteropZodType<ToolCall<string, Record<string, any>> | T>, XMLResult>`。

将 Runnable 转换成工具。返回新的 `RunnableToolLike` 实例，包含该 Runnable 及其名称、说明和模式。

### [`batch`](https://reference.langchain.com/javascript/langchain-core/output_parsers/XMLOutputParser/batch) {#member-batch-14}

返回类型：`Promise<XMLResult[]>`。

默认的批量实现，会调用 `invoke` N 次。能更高效地批量执行的子类应覆写此方法。

### [`getFormatInstructions`](https://reference.langchain.com/javascript/langchain-core/output_parsers/XMLOutputParser/getFormatInstructions) {#member-getFormatInstructions-15}

返回类型：`string`。

返回描述输出格式的字符串。

### [`getGraph`](https://reference.langchain.com/javascript/langchain-core/output_parsers/XMLOutputParser/getGraph) {#member-getGraph-16}

返回类型：`Graph`。

### [`getName`](https://reference.langchain.com/javascript/langchain-core/output_parsers/XMLOutputParser/getName) {#member-getName-17}

返回类型：`string`。

### [`invoke`](https://reference.langchain.com/javascript/langchain-core/output_parsers/XMLOutputParser/invoke) {#member-invoke-18}

返回类型：`Promise<XMLResult>`。

用给定输入和可选配置调用解析器。如果输入为字符串，则把它用作生成结果的文本，再调用 `parseResult`。如果输入为 `BaseMessage`，则把该输入用作生成结果的消息，把消息内容用作文本，再调用 `parseResult`。

### [`parse`](https://reference.langchain.com/javascript/langchain-core/output_parsers/XMLOutputParser/parse) {#member-parse-19}

返回类型：`Promise<XMLResult>`。

解析一次 LLM 调用的输出。

### [`parsePartialResult`](https://reference.langchain.com/javascript/langchain-core/output_parsers/XMLOutputParser/parsePartialResult) {#member-parsePartialResult-20}

返回类型：`Promise<XMLResult | undefined>`。

### [`parseResult`](https://reference.langchain.com/javascript/langchain-core/output_parsers/XMLOutputParser/parseResult) {#member-parseResult-21}

返回类型：`Promise<XMLResult>`。

解析一次 LLM 调用的结果。由子类实现，以定义如何解析 LLM 的输出。

### [`parseResultWithPrompt`](https://reference.langchain.com/javascript/langchain-core/output_parsers/XMLOutputParser/parseResultWithPrompt) {#member-parseResultWithPrompt-22}

返回类型：`Promise<XMLResult>`。

结合给定提示词解析一次 LLM 调用的结果。默认只调用 `parseResult`。

### [`parseWithPrompt`](https://reference.langchain.com/javascript/langchain-core/output_parsers/XMLOutputParser/parseWithPrompt) {#member-parseWithPrompt-23}

返回类型：`Promise<XMLResult>`。

### [`pick`](https://reference.langchain.com/javascript/langchain-core/output_parsers/XMLOutputParser/pick) {#member-pick-24}

返回类型：`Runnable`。

从此 Runnable 的字典输出中选取指定的键，返回新的 Runnable。

### [`pipe`](https://reference.langchain.com/javascript/langchain-core/output_parsers/XMLOutputParser/pipe) {#member-pipe-25}

返回类型：`Runnable<string | BaseMessage<MessageStructure<MessageToolSet>, MessageType>, Exclude<NewRunOutput, Error>>`。

构建一个新的 Runnable 序列，按顺序执行各项，将上一步的输出传给下一个 Runnable 或类 Runnable 对象。

### [`stream`](https://reference.langchain.com/javascript/langchain-core/output_parsers/XMLOutputParser/stream) {#member-stream-26}

返回类型：`Promise<IterableReadableStream<XMLResult>>`。

分块流式输出结果。

### [`streamEvents`](https://reference.langchain.com/javascript/langchain-core/output_parsers/XMLOutputParser/streamEvents) {#member-streamEvents-27}

返回类型：`IterableReadableStream<StreamEvent>`。

生成 Runnable 内部步骤发出的事件流。通过遍历 `StreamEvent`，可以实时掌握执行进度，也能拿到中间结果产生的事件。

`StreamEvent` 字典包含：

- `event: string`：事件名，格式为 `on_[runnable_type]_(start|stream|end)`。
- `name: string`：产生此事件的 Runnable 名称。
- `run_id: string`：每次执行随机生成的 ID。作为另一个 Runnable 执行过程一部分而调用的子 Runnable 也有自己的独立 ID。
- `tags: string[]`：产生事件的 Runnable 的标签。
- `metadata: Record<string, any>`：产生事件的 Runnable 的元数据。
- `data: Record<string, any>`：事件数据。

下表展示不同链可能发出的部分事件，为简洁起见省略了元数据字段。注意：这张表对应的是 v2 模式。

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

不属于上述类别的 Runnable 默认使用 `on_chain_*` 事件。除了标准事件，用户还可发送自定义事件；只有 v2 API 会返回它们。自定义事件包含用户自定义的名称 `name`，以及可为任意类型的关联数据 `data`。格式如下：

```text
+-----------+------+------------------------------------------------------------+
| Attribute | Type | Description                                                |
+===========+======+============================================================+
| name      | str  | A user defined name for the event.                         |
+-----------+------+------------------------------------------------------------+
| data      | Any  | The data associated with the event. This can be anything.  |
+-----------+------+------------------------------------------------------------+
```

示例：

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

### [`toJSON`](https://reference.langchain.com/javascript/langchain-core/output_parsers/XMLOutputParser/toJSON) {#member-toJSON-28}

返回类型：`Serialized`。

### [`toJSONNotImplemented`](https://reference.langchain.com/javascript/langchain-core/output_parsers/XMLOutputParser/toJSONNotImplemented) {#member-toJSONNotImplemented-29}

返回类型：`SerializedNotImplemented`。

### [`transform`](https://reference.langchain.com/javascript/langchain-core/output_parsers/XMLOutputParser/transform) {#member-transform-30}

返回类型：`AsyncGenerator<XMLResult>`。

把输入的异步生成器转换为已解析输出的异步生成器。

### [`withConfig`](https://reference.langchain.com/javascript/langchain-core/output_parsers/XMLOutputParser/withConfig) {#member-withConfig-31}

返回类型：`Runnable<string | BaseMessage<MessageStructure<MessageToolSet>, MessageType>, XMLResult, RunnableConfig<Record<string, any>>>`。

把配置绑定到 Runnable，并返回新的 Runnable。

### [`withFallbacks`](https://reference.langchain.com/javascript/langchain-core/output_parsers/XMLOutputParser/withFallbacks) {#member-withFallbacks-32}

返回类型：`RunnableWithFallbacks<string | BaseMessage<MessageStructure<MessageToolSet>, MessageType>, XMLResult>`。

从当前 Runnable 创建一个新的 Runnable；首次调用失败时，尝试调用传入的备用 Runnable。

### [`withListeners`](https://reference.langchain.com/javascript/langchain-core/output_parsers/XMLOutputParser/withListeners) {#member-withListeners-33}

返回类型：`Runnable<string | BaseMessage<MessageStructure<MessageToolSet>, MessageType>, XMLResult, RunnableConfig<Record<string, any>>>`。

把生命周期监听器绑定到 Runnable，返回新的 Runnable。`Run` 对象包含运行的 ID、类型、输入、输出、错误、开始时间、结束时间，以及该运行的标签和元数据。

### [`withRetry`](https://reference.langchain.com/javascript/langchain-core/output_parsers/XMLOutputParser/withRetry) {#member-withRetry-34}

返回类型：`RunnableRetry<string | BaseMessage<MessageStructure<MessageToolSet>, MessageType>, XMLResult, RunnableConfig<Record<string, any>>>`。

为现有 Runnable 添加重试逻辑。

### [`isRunnable`](https://reference.langchain.com/javascript/langchain-core/output_parsers/XMLOutputParser/isRunnable) {#member-isRunnable-35}

返回类型：`thing is Runnable<any, any, RunnableConfig<Record<string, any>>>`。

### [`lc_name`](https://reference.langchain.com/javascript/langchain-core/output_parsers/XMLOutputParser/lc_name) {#member-lc_name-36}

返回类型：`string`。

可序列化对象的名称。可以覆写它以提供别名，或在代码压缩时保留序列化的模块名。它是静态方法，可供加载逻辑使用。

### [`streamLog`](https://reference.langchain.com/javascript/langchain-core/output_parsers/XMLOutputParser/streamLog) {#member-streamLog-37}

返回类型：`AsyncGenerator<RunLogPatch>`。

已弃用。

以流式方式输出回调系统收到的所有 Runnable 输出，包括 LLM、检索器、工具等内部运行。输出为日志对象，包含一组 JSON Patch 操作，描述每一步的运行状态变化和最终状态。按顺序应用这些操作即可重建状态。

## 继承自 [`BaseCumulativeTransformOutputParser`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseCumulativeTransformOutputParser) {#inherited-BaseCumulativeTransformOutputParser}

### 属性 {#inherited-BaseCumulativeTransformOutputParser-properties}

- [`diff`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseCumulativeTransformOutputParser/diff)：`boolean`
- [`lc_kwargs`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseCumulativeTransformOutputParser/lc_kwargs)：`SerializedFields`
- [`lc_namespace`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseCumulativeTransformOutputParser/lc_namespace)：`string[]`。包含此类的模块路径，例如 `["langchain", "llms"]`。通常应与导出此类的入口路径一致。
- [`lc_runnable`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseCumulativeTransformOutputParser/lc_runnable)：`boolean`
- [`lc_serializable`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseCumulativeTransformOutputParser/lc_serializable)：`boolean`
- [`name`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseCumulativeTransformOutputParser/name)：`string`
- [`lc_aliases`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseCumulativeTransformOutputParser/lc_aliases)：`__type | undefined`
- [`lc_attributes`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseCumulativeTransformOutputParser/lc_attributes)：`SerializedFields | undefined`
- [`lc_id`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseCumulativeTransformOutputParser/lc_id)：`string[]`
- [`lc_secrets`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseCumulativeTransformOutputParser/lc_secrets)：`__type | undefined`
- [`lc_serializable_keys`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseCumulativeTransformOutputParser/lc_serializable_keys)：`string[] | undefined`

### 方法 {#inherited-BaseCumulativeTransformOutputParser-methods}

- [`_baseMessageContentToString`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseCumulativeTransformOutputParser/_baseMessageContentToString)：`string`
- [`_baseMessageToString`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseCumulativeTransformOutputParser/_baseMessageToString)：`string`
- [`_batchWithConfig`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseCumulativeTransformOutputParser/_batchWithConfig)：`Promise<Error | T[]>`。内部方法，处理 Runnable 的批量执行和配置。它接收函数、输入值和可选配置，返回一个解析为输出值的 Promise。
- [`_callWithConfig`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseCumulativeTransformOutputParser/_callWithConfig)：`Promise<T>`
- [`_diff`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseCumulativeTransformOutputParser/_diff)：`any`
- [`_getOptionsList`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseCumulativeTransformOutputParser/_getOptionsList)：`Partial<O>[]`
- [`_separateRunnableConfigFromCallOptions`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseCumulativeTransformOutputParser/_separateRunnableConfigFromCallOptions)：`[RunnableConfig<Record<string, any>>, Omit<Partial<RunnableConfig<Record<string, any>>>, keyof RunnableConfig<Record<string, any>>>]`
- [`_streamIterator`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseCumulativeTransformOutputParser/_streamIterator)：`AsyncGenerator<T>`。默认的流式处理实现。支持流式输出的子类应覆写此方法。
- [`_streamLog`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseCumulativeTransformOutputParser/_streamLog)：`AsyncGenerator<RunLogPatch>`
- [`_transform`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseCumulativeTransformOutputParser/_transform)：`AsyncGenerator<T>`
- [`_transformStreamWithConfig`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseCumulativeTransformOutputParser/_transformStreamWithConfig)：`AsyncGenerator<O>`。辅助方法，把输入值的迭代器转换为输出值的迭代器，并处理回调。Runnable 子类可用它来实现 `stream()` 或 `transform()`。
- [`_type`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseCumulativeTransformOutputParser/_type)：`string`。返回唯一标识此类解析器的字符串类型键。
- [`assign`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseCumulativeTransformOutputParser/assign)：`Runnable`。向此 Runnable 的字典输出添加字段，返回新的 Runnable。
- [`asTool`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseCumulativeTransformOutputParser/asTool)：`RunnableToolLike<InteropZodType<ToolCall<string, Record<string, any>> | T>, T>`。将 Runnable 转换成工具。返回新的 `RunnableToolLike` 实例，包含该 Runnable 及其名称、说明和模式。
- [`batch`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseCumulativeTransformOutputParser/batch)：`Promise<T[]>`。默认的批量实现，会调用 `invoke` N 次。能更高效地批量执行的子类应覆写此方法。
- [`getFormatInstructions`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseCumulativeTransformOutputParser/getFormatInstructions)：`string`。返回输出格式说明。
- [`getGraph`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseCumulativeTransformOutputParser/getGraph)：`Graph`
- [`getName`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseCumulativeTransformOutputParser/getName)：`string`
- [`invoke`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseCumulativeTransformOutputParser/invoke)：`Promise<T>`。用给定输入和可选配置调用解析器。如果输入为字符串，则把它用作生成结果的文本，再调用 `parseResult`。如果输入为 `BaseMessage`，则把该输入用作生成结果的消息，把消息内容用作文本，再调用 `parseResult`。
- [`parse`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseCumulativeTransformOutputParser/parse)：`Promise<T>`。解析 LLM 输出。
- [`parsePartialResult`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseCumulativeTransformOutputParser/parsePartialResult)：`Promise<T | undefined>`
- [`parseResult`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseCumulativeTransformOutputParser/parseResult)：`Promise<T>`。解析一次 LLM 调用的结果。由子类实现，以定义如何解析 LLM 的输出。
- [`parseResultWithPrompt`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseCumulativeTransformOutputParser/parseResultWithPrompt)：`Promise<T>`。结合给定提示词解析一次 LLM 调用的结果。默认只调用 `parseResult`。
- [`parseWithPrompt`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseCumulativeTransformOutputParser/parseWithPrompt)：`Promise<T>`
- [`pick`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseCumulativeTransformOutputParser/pick)：`Runnable`。从此 Runnable 的字典输出中选取指定的键，返回新的 Runnable。
- [`pipe`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseCumulativeTransformOutputParser/pipe)：`Runnable<string | BaseMessage<MessageStructure<MessageToolSet>, MessageType>, Exclude<NewRunOutput, Error>>`。构建一个新的 Runnable 序列，按顺序执行各项，将上一步的输出传给下一个 Runnable 或类 Runnable 对象。
- [`stream`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseCumulativeTransformOutputParser/stream)：`Promise<IterableReadableStream<T>>`。分块流式输出结果。
- [`streamEvents`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseCumulativeTransformOutputParser/streamEvents)：`IterableReadableStream<StreamEvent>`。生成反映执行进度和中间结果的事件流。
- [`streamLog`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseCumulativeTransformOutputParser/streamLog)：`AsyncGenerator<RunLogPatch>`。以流式方式输出回调系统收到的所有 Runnable 输出，包括 LLM、检索器、工具等内部运行。输出为日志对象，包含一组 JSON Patch 操作，描述每一步的运行状态变化和最终状态。按顺序应用这些操作即可重建状态。
- [`toJSON`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseCumulativeTransformOutputParser/toJSON)：`Serialized`
- [`toJSONNotImplemented`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseCumulativeTransformOutputParser/toJSONNotImplemented)：`SerializedNotImplemented`
- [`transform`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseCumulativeTransformOutputParser/transform)：`AsyncGenerator<T>`。转换输入和输出的异步生成器。
- [`withConfig`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseCumulativeTransformOutputParser/withConfig)：`Runnable<string | BaseMessage<MessageStructure<MessageToolSet>, MessageType>, T, RunnableConfig<Record<string, any>>>`。把配置绑定到 Runnable，并返回新的 Runnable。
- [`withFallbacks`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseCumulativeTransformOutputParser/withFallbacks)：`RunnableWithFallbacks<string | BaseMessage<MessageStructure<MessageToolSet>, MessageType>, T>`。从当前 Runnable 创建一个新的 Runnable；首次调用失败时，尝试调用传入的备用 Runnable。
- [`withListeners`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseCumulativeTransformOutputParser/withListeners)：`Runnable<string | BaseMessage<MessageStructure<MessageToolSet>, MessageType>, T, RunnableConfig<Record<string, any>>>`。把生命周期监听器绑定到 Runnable，返回新的 Runnable。`Run` 对象包含运行的 ID、类型、输入、输出、错误、开始时间、结束时间，以及该运行的标签和元数据。
- [`withRetry`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseCumulativeTransformOutputParser/withRetry)：`RunnableRetry<string | BaseMessage<MessageStructure<MessageToolSet>, MessageType>, T, RunnableConfig<Record<string, any>>>`。为现有 Runnable 添加重试逻辑。
- [`isRunnable`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseCumulativeTransformOutputParser/isRunnable)：`thing is Runnable<any, any, RunnableConfig<Record<string, any>>>`
- [`lc_name`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseCumulativeTransformOutputParser/lc_name)：`string`。可序列化对象的名称。可以覆写它以提供别名，或在代码压缩时保留序列化的模块名。它是静态方法，可供加载逻辑使用。

## 继承自 [`BaseTransformOutputParser`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseTransformOutputParser) {#inherited-BaseTransformOutputParser}

### 属性 {#inherited-BaseTransformOutputParser-properties}

- [`lc_kwargs`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseTransformOutputParser/lc_kwargs)：`SerializedFields`
- [`lc_namespace`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseTransformOutputParser/lc_namespace)：`string[]`。包含此类的模块路径，例如 `["langchain", "llms"]`。通常应与导出此类的入口路径一致。
- [`lc_runnable`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseTransformOutputParser/lc_runnable)：`boolean`
- [`lc_serializable`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseTransformOutputParser/lc_serializable)：`boolean`
- [`name`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseTransformOutputParser/name)：`string`
- [`lc_aliases`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseTransformOutputParser/lc_aliases)：`__type | undefined`
- [`lc_attributes`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseTransformOutputParser/lc_attributes)：`SerializedFields | undefined`
- [`lc_id`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseTransformOutputParser/lc_id)：`string[]`
- [`lc_secrets`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseTransformOutputParser/lc_secrets)：`__type | undefined`
- [`lc_serializable_keys`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseTransformOutputParser/lc_serializable_keys)：`string[] | undefined`

### 方法 {#inherited-BaseTransformOutputParser-methods}

- [`_baseMessageContentToString`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseTransformOutputParser/_baseMessageContentToString)：`string`
- [`_baseMessageToString`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseTransformOutputParser/_baseMessageToString)：`string`
- [`_batchWithConfig`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseTransformOutputParser/_batchWithConfig)：`Promise<Error | T[]>`。内部方法，处理 Runnable 的批量执行和配置。它接收函数、输入值和可选配置，返回一个解析为输出值的 Promise。
- [`_callWithConfig`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseTransformOutputParser/_callWithConfig)：`Promise<T>`
- [`_getOptionsList`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseTransformOutputParser/_getOptionsList)：`Partial<O>[]`
- [`_separateRunnableConfigFromCallOptions`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseTransformOutputParser/_separateRunnableConfigFromCallOptions)：`[RunnableConfig<Record<string, any>>, Omit<Partial<RunnableConfig<Record<string, any>>>, keyof RunnableConfig<Record<string, any>>>]`
- [`_streamIterator`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseTransformOutputParser/_streamIterator)：`AsyncGenerator<T>`。默认的流式处理实现。支持流式输出的子类应覆写此方法。
- [`_streamLog`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseTransformOutputParser/_streamLog)：`AsyncGenerator<RunLogPatch>`
- [`_transform`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseTransformOutputParser/_transform)：`AsyncGenerator<T>`
- [`_transformStreamWithConfig`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseTransformOutputParser/_transformStreamWithConfig)：`AsyncGenerator<O>`。辅助方法，把输入值的迭代器转换为输出值的迭代器，并处理回调。Runnable 子类可用它来实现 `stream()` 或 `transform()`。
- [`_type`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseTransformOutputParser/_type)：`string`。返回唯一标识此类解析器的字符串类型键。
- [`assign`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseTransformOutputParser/assign)：`Runnable`。向此 Runnable 的字典输出添加字段，返回新的 Runnable。
- [`asTool`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseTransformOutputParser/asTool)：`RunnableToolLike<InteropZodType<ToolCall<string, Record<string, any>> | T>, T>`。将 Runnable 转换成工具。返回新的 `RunnableToolLike` 实例，包含该 Runnable 及其名称、说明和模式。
- [`batch`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseTransformOutputParser/batch)：`Promise<T[]>`。默认的批量实现，会调用 `invoke` N 次。能更高效地批量执行的子类应覆写此方法。
- [`getFormatInstructions`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseTransformOutputParser/getFormatInstructions)：`string`。返回输出格式说明。
- [`getGraph`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseTransformOutputParser/getGraph)：`Graph`
- [`getName`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseTransformOutputParser/getName)：`string`
- [`invoke`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseTransformOutputParser/invoke)：`Promise<T>`。用给定输入和可选配置调用解析器。如果输入为字符串，则把它用作生成结果的文本，再调用 `parseResult`。如果输入为 `BaseMessage`，则把该输入用作生成结果的消息，把消息内容用作文本，再调用 `parseResult`。
- [`parse`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseTransformOutputParser/parse)：`Promise<T>`。解析 LLM 输出。
- [`parseResult`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseTransformOutputParser/parseResult)：`Promise<T>`。解析一次 LLM 调用的结果。由子类实现，以定义如何解析 LLM 的输出。
- [`parseResultWithPrompt`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseTransformOutputParser/parseResultWithPrompt)：`Promise<T>`。结合给定提示词解析一次 LLM 调用的结果。默认只调用 `parseResult`。
- [`parseWithPrompt`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseTransformOutputParser/parseWithPrompt)：`Promise<T>`
- [`pick`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseTransformOutputParser/pick)：`Runnable`。从此 Runnable 的字典输出中选取指定的键，返回新的 Runnable。
- [`pipe`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseTransformOutputParser/pipe)：`Runnable<string | BaseMessage<MessageStructure<MessageToolSet>, MessageType>, Exclude<NewRunOutput, Error>>`。构建一个新的 Runnable 序列，按顺序执行各项，将上一步的输出传给下一个 Runnable 或类 Runnable 对象。
- [`stream`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseTransformOutputParser/stream)：`Promise<IterableReadableStream<T>>`。分块流式输出结果。
- [`streamEvents`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseTransformOutputParser/streamEvents)：`IterableReadableStream<StreamEvent>`。生成反映执行进度和中间结果的事件流。
- [`streamLog`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseTransformOutputParser/streamLog)：`AsyncGenerator<RunLogPatch>`。以流式方式输出回调系统收到的所有 Runnable 输出，包括 LLM、检索器、工具等内部运行。输出为日志对象，包含一组 JSON Patch 操作，描述每一步的运行状态变化和最终状态。按顺序应用这些操作即可重建状态。
- [`toJSON`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseTransformOutputParser/toJSON)：`Serialized`
- [`toJSONNotImplemented`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseTransformOutputParser/toJSONNotImplemented)：`SerializedNotImplemented`
- [`transform`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseTransformOutputParser/transform)：`AsyncGenerator<T>`。转换输入和输出的异步生成器。
- [`withConfig`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseTransformOutputParser/withConfig)：`Runnable<string | BaseMessage<MessageStructure<MessageToolSet>, MessageType>, T, RunnableConfig<Record<string, any>>>`。把配置绑定到 Runnable，并返回新的 Runnable。
- [`withFallbacks`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseTransformOutputParser/withFallbacks)：`RunnableWithFallbacks<string | BaseMessage<MessageStructure<MessageToolSet>, MessageType>, T>`。从当前 Runnable 创建一个新的 Runnable；首次调用失败时，尝试调用传入的备用 Runnable。
- [`withListeners`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseTransformOutputParser/withListeners)：`Runnable<string | BaseMessage<MessageStructure<MessageToolSet>, MessageType>, T, RunnableConfig<Record<string, any>>>`。把生命周期监听器绑定到 Runnable，返回新的 Runnable。`Run` 对象包含运行的 ID、类型、输入、输出、错误、开始时间、结束时间，以及该运行的标签和元数据。
- [`withRetry`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseTransformOutputParser/withRetry)：`RunnableRetry<string | BaseMessage<MessageStructure<MessageToolSet>, MessageType>, T, RunnableConfig<Record<string, any>>>`。为现有 Runnable 添加重试逻辑。
- [`isRunnable`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseTransformOutputParser/isRunnable)：`thing is Runnable<any, any, RunnableConfig<Record<string, any>>>`
- [`lc_name`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseTransformOutputParser/lc_name)：`string`。可序列化对象的名称。可以覆写它以提供别名，或在代码压缩时保留序列化的模块名。它是静态方法，可供加载逻辑使用。

## 继承自 [`BaseOutputParser`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseOutputParser) {#inherited-BaseOutputParser}

### 属性 {#inherited-BaseOutputParser-properties}

- [`lc_kwargs`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseOutputParser/lc_kwargs)：`SerializedFields`
- [`lc_namespace`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseOutputParser/lc_namespace)：`string[]`。包含此类的模块路径，例如 `["langchain", "llms"]`。通常应与导出此类的入口路径一致。
- [`lc_runnable`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseOutputParser/lc_runnable)：`boolean`
- [`lc_serializable`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseOutputParser/lc_serializable)：`boolean`
- [`name`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseOutputParser/name)：`string`
- [`lc_aliases`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseOutputParser/lc_aliases)：`__type | undefined`
- [`lc_attributes`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseOutputParser/lc_attributes)：`SerializedFields | undefined`
- [`lc_id`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseOutputParser/lc_id)：`string[]`
- [`lc_secrets`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseOutputParser/lc_secrets)：`__type | undefined`
- [`lc_serializable_keys`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseOutputParser/lc_serializable_keys)：`string[] | undefined`

### 方法 {#inherited-BaseOutputParser-methods}

- [`_baseMessageContentToString`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseOutputParser/_baseMessageContentToString)：`string`
- [`_baseMessageToString`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseOutputParser/_baseMessageToString)：`string`
- [`_batchWithConfig`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseOutputParser/_batchWithConfig)：`Promise<Error | T[]>`。内部方法，处理 Runnable 的批量执行和配置。它接收函数、输入值和可选配置，返回一个解析为输出值的 Promise。
- [`_callWithConfig`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseOutputParser/_callWithConfig)：`Promise<T>`
- [`_getOptionsList`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseOutputParser/_getOptionsList)：`Partial<O>[]`
- [`_separateRunnableConfigFromCallOptions`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseOutputParser/_separateRunnableConfigFromCallOptions)：`[RunnableConfig<Record<string, any>>, Omit<Partial<RunnableConfig<Record<string, any>>>, keyof RunnableConfig<Record<string, any>>>]`
- [`_streamIterator`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseOutputParser/_streamIterator)：`AsyncGenerator<T>`。默认的流式处理实现。支持流式输出的子类应覆写此方法。
- [`_streamLog`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseOutputParser/_streamLog)：`AsyncGenerator<RunLogPatch>`
- [`_transformStreamWithConfig`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseOutputParser/_transformStreamWithConfig)：`AsyncGenerator<O>`。辅助方法，把输入值的迭代器转换为输出值的迭代器，并处理回调。Runnable 子类可用它来实现 `stream()` 或 `transform()`。
- [`_type`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseOutputParser/_type)：`string`。返回唯一标识此类解析器的字符串类型键。
- [`assign`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseOutputParser/assign)：`Runnable`。向此 Runnable 的字典输出添加字段，返回新的 Runnable。
- [`asTool`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseOutputParser/asTool)：`RunnableToolLike<InteropZodType<ToolCall<string, Record<string, any>> | T>, T>`。将 Runnable 转换成工具。返回新的 `RunnableToolLike` 实例，包含该 Runnable 及其名称、说明和模式。
- [`batch`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseOutputParser/batch)：`Promise<T[]>`。默认的批量实现，会调用 `invoke` N 次。能更高效地批量执行的子类应覆写此方法。
- [`getFormatInstructions`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseOutputParser/getFormatInstructions)：`string`。返回输出格式说明。
- [`getGraph`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseOutputParser/getGraph)：`Graph`
- [`getName`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseOutputParser/getName)：`string`
- [`invoke`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseOutputParser/invoke)：`Promise<T>`。用给定输入和可选配置调用解析器。如果输入为字符串，则把它用作生成结果的文本，再调用 `parseResult`。如果输入为 `BaseMessage`，则把该输入用作生成结果的消息，把消息内容用作文本，再调用 `parseResult`。
- [`parse`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseOutputParser/parse)：`Promise<T>`。解析 LLM 输出。
- [`parseResult`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseOutputParser/parseResult)：`Promise<T>`。解析一次 LLM 调用的结果。由子类实现，以定义如何解析 LLM 的输出。
- [`parseResultWithPrompt`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseOutputParser/parseResultWithPrompt)：`Promise<T>`。结合给定提示词解析一次 LLM 调用的结果。默认只调用 `parseResult`。
- [`parseWithPrompt`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseOutputParser/parseWithPrompt)：`Promise<T>`
- [`pick`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseOutputParser/pick)：`Runnable`。从此 Runnable 的字典输出中选取指定的键，返回新的 Runnable。
- [`pipe`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseOutputParser/pipe)：`Runnable<string | BaseMessage<MessageStructure<MessageToolSet>, MessageType>, Exclude<NewRunOutput, Error>>`。构建一个新的 Runnable 序列，按顺序执行各项，将上一步的输出传给下一个 Runnable 或类 Runnable 对象。
- [`stream`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseOutputParser/stream)：`Promise<IterableReadableStream<T>>`。分块流式输出结果。
- [`streamEvents`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseOutputParser/streamEvents)：`IterableReadableStream<StreamEvent>`。生成反映执行进度和中间结果的事件流。
- [`streamLog`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseOutputParser/streamLog)：`AsyncGenerator<RunLogPatch>`。以流式方式输出回调系统收到的所有 Runnable 输出，包括 LLM、检索器、工具等内部运行。输出为日志对象，包含一组 JSON Patch 操作，描述每一步的运行状态变化和最终状态。按顺序应用这些操作即可重建状态。
- [`toJSON`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseOutputParser/toJSON)：`Serialized`
- [`toJSONNotImplemented`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseOutputParser/toJSONNotImplemented)：`SerializedNotImplemented`
- [`transform`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseOutputParser/transform)：`AsyncGenerator<T>`。转换输入和输出的异步生成器。
- [`withConfig`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseOutputParser/withConfig)：`Runnable<string | BaseMessage<MessageStructure<MessageToolSet>, MessageType>, T, RunnableConfig<Record<string, any>>>`。把配置绑定到 Runnable，并返回新的 Runnable。
- [`withFallbacks`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseOutputParser/withFallbacks)：`RunnableWithFallbacks<string | BaseMessage<MessageStructure<MessageToolSet>, MessageType>, T>`。从当前 Runnable 创建一个新的 Runnable；首次调用失败时，尝试调用传入的备用 Runnable。
- [`withListeners`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseOutputParser/withListeners)：`Runnable<string | BaseMessage<MessageStructure<MessageToolSet>, MessageType>, T, RunnableConfig<Record<string, any>>>`。把生命周期监听器绑定到 Runnable，返回新的 Runnable。`Run` 对象包含运行的 ID、类型、输入、输出、错误、开始时间、结束时间，以及该运行的标签和元数据。
- [`withRetry`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseOutputParser/withRetry)：`RunnableRetry<string | BaseMessage<MessageStructure<MessageToolSet>, MessageType>, T, RunnableConfig<Record<string, any>>>`。为现有 Runnable 添加重试逻辑。
- [`isRunnable`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseOutputParser/isRunnable)：`thing is Runnable<any, any, RunnableConfig<Record<string, any>>>`
- [`lc_name`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseOutputParser/lc_name)：`string`。可序列化对象的名称。可以覆写它以提供别名，或在代码压缩时保留序列化的模块名。它是静态方法，可供加载逻辑使用。

## 继承自 [`BaseLLMOutputParser`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseLLMOutputParser) {#inherited-BaseLLMOutputParser}

### 属性 {#inherited-BaseLLMOutputParser-properties}

- [`lc_kwargs`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseLLMOutputParser/lc_kwargs)：`SerializedFields`
- [`lc_namespace`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseLLMOutputParser/lc_namespace)：`string[]`。包含此类的模块路径，例如 `["langchain", "llms"]`。通常应与导出此类的入口路径一致。
- [`lc_runnable`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseLLMOutputParser/lc_runnable)：`boolean`
- [`lc_serializable`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseLLMOutputParser/lc_serializable)：`boolean`
- [`name`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseLLMOutputParser/name)：`string`
- [`lc_aliases`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseLLMOutputParser/lc_aliases)：`__type | undefined`
- [`lc_attributes`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseLLMOutputParser/lc_attributes)：`SerializedFields | undefined`
- [`lc_id`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseLLMOutputParser/lc_id)：`string[]`
- [`lc_secrets`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseLLMOutputParser/lc_secrets)：`__type | undefined`
- [`lc_serializable_keys`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseLLMOutputParser/lc_serializable_keys)：`string[] | undefined`

### 方法 {#inherited-BaseLLMOutputParser-methods}

- [`_baseMessageContentToString`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseLLMOutputParser/_baseMessageContentToString)：`string`
- [`_baseMessageToString`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseLLMOutputParser/_baseMessageToString)：`string`
- [`_batchWithConfig`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseLLMOutputParser/_batchWithConfig)：`Promise<Error | T[]>`。内部方法，处理 Runnable 的批量执行和配置。它接收函数、输入值和可选配置，返回一个解析为输出值的 Promise。
- [`_callWithConfig`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseLLMOutputParser/_callWithConfig)：`Promise<T>`
- [`_getOptionsList`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseLLMOutputParser/_getOptionsList)：`Partial<O>[]`
- [`_separateRunnableConfigFromCallOptions`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseLLMOutputParser/_separateRunnableConfigFromCallOptions)：`[RunnableConfig<Record<string, any>>, Omit<Partial<RunnableConfig<Record<string, any>>>, keyof RunnableConfig<Record<string, any>>>]`
- [`_streamIterator`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseLLMOutputParser/_streamIterator)：`AsyncGenerator<T>`。默认的流式处理实现。支持流式输出的子类应覆写此方法。
- [`_streamLog`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseLLMOutputParser/_streamLog)：`AsyncGenerator<RunLogPatch>`
- [`_transformStreamWithConfig`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseLLMOutputParser/_transformStreamWithConfig)：`AsyncGenerator<O>`。辅助方法，把输入值的迭代器转换为输出值的迭代器，并处理回调。Runnable 子类可用它来实现 `stream()` 或 `transform()`。
- [`assign`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseLLMOutputParser/assign)：`Runnable`。向此 Runnable 的字典输出添加字段，返回新的 Runnable。
- [`asTool`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseLLMOutputParser/asTool)：`RunnableToolLike<InteropZodType<ToolCall<string, Record<string, any>> | T>, T>`。将 Runnable 转换成工具。返回新的 `RunnableToolLike` 实例，包含该 Runnable 及其名称、说明和模式。
- [`batch`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseLLMOutputParser/batch)：`Promise<T[]>`。默认的批量实现，会调用 `invoke` N 次。能更高效地批量执行的子类应覆写此方法。
- [`getGraph`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseLLMOutputParser/getGraph)：`Graph`
- [`getName`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseLLMOutputParser/getName)：`string`
- [`invoke`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseLLMOutputParser/invoke)：`Promise<T>`。用给定输入和可选配置调用解析器。如果输入为字符串，则把它用作生成结果的文本，再调用 `parseResult`。如果输入为 `BaseMessage`，则把该输入用作生成结果的消息，把消息内容用作文本，再调用 `parseResult`。
- [`parseResult`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseLLMOutputParser/parseResult)：`Promise<T>`。解析一次 LLM 调用的结果。由子类实现，以定义如何解析 LLM 的输出。
- [`parseResultWithPrompt`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseLLMOutputParser/parseResultWithPrompt)：`Promise<T>`。结合给定提示词解析一次 LLM 调用的结果。默认只调用 `parseResult`。
- [`pick`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseLLMOutputParser/pick)：`Runnable`。从此 Runnable 的字典输出中选取指定的键，返回新的 Runnable。
- [`pipe`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseLLMOutputParser/pipe)：`Runnable<string | BaseMessage<MessageStructure<MessageToolSet>, MessageType>, Exclude<NewRunOutput, Error>>`。构建一个新的 Runnable 序列，按顺序执行各项，将上一步的输出传给下一个 Runnable 或类 Runnable 对象。
- [`stream`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseLLMOutputParser/stream)：`Promise<IterableReadableStream<T>>`。分块流式输出结果。
- [`streamEvents`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseLLMOutputParser/streamEvents)：`IterableReadableStream<StreamEvent>`。生成反映执行进度和中间结果的事件流。
- [`streamLog`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseLLMOutputParser/streamLog)：`AsyncGenerator<RunLogPatch>`。以流式方式输出回调系统收到的所有 Runnable 输出，包括 LLM、检索器、工具等内部运行。输出为日志对象，包含一组 JSON Patch 操作，描述每一步的运行状态变化和最终状态。按顺序应用这些操作即可重建状态。
- [`toJSON`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseLLMOutputParser/toJSON)：`Serialized`
- [`toJSONNotImplemented`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseLLMOutputParser/toJSONNotImplemented)：`SerializedNotImplemented`
- [`transform`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseLLMOutputParser/transform)：`AsyncGenerator<T>`。转换输入和输出的异步生成器。
- [`withConfig`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseLLMOutputParser/withConfig)：`Runnable<string | BaseMessage<MessageStructure<MessageToolSet>, MessageType>, T, RunnableConfig<Record<string, any>>>`。把配置绑定到 Runnable，并返回新的 Runnable。
- [`withFallbacks`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseLLMOutputParser/withFallbacks)：`RunnableWithFallbacks<string | BaseMessage<MessageStructure<MessageToolSet>, MessageType>, T>`。从当前 Runnable 创建一个新的 Runnable；首次调用失败时，尝试调用传入的备用 Runnable。
- [`withListeners`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseLLMOutputParser/withListeners)：`Runnable<string | BaseMessage<MessageStructure<MessageToolSet>, MessageType>, T, RunnableConfig<Record<string, any>>>`。把生命周期监听器绑定到 Runnable，返回新的 Runnable。`Run` 对象包含运行的 ID、类型、输入、输出、错误、开始时间、结束时间，以及该运行的标签和元数据。
- [`withRetry`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseLLMOutputParser/withRetry)：`RunnableRetry<string | BaseMessage<MessageStructure<MessageToolSet>, MessageType>, T, RunnableConfig<Record<string, any>>>`。为现有 Runnable 添加重试逻辑。
- [`isRunnable`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseLLMOutputParser/isRunnable)：`thing is Runnable<any, any, RunnableConfig<Record<string, any>>>`
- [`lc_name`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseLLMOutputParser/lc_name)：`string`。可序列化对象的名称。可以覆写它以提供别名，或在代码压缩时保留序列化的模块名。它是静态方法，可供加载逻辑使用。

## 继承自 [`Runnable`](https://reference.langchain.com/javascript/langchain-core/runnables/Runnable) {#inherited-Runnable}

### 属性 {#inherited-Runnable-properties}

- [`lc_kwargs`](https://reference.langchain.com/javascript/langchain-core/runnables/Runnable/lc_kwargs)：`SerializedFields`
- [`lc_namespace`](https://reference.langchain.com/javascript/langchain-core/runnables/Runnable/lc_namespace)：`string[]`。包含此类的模块路径，例如 `["langchain", "llms"]`。通常应与导出此类的入口路径一致。
- [`lc_runnable`](https://reference.langchain.com/javascript/langchain-core/runnables/Runnable/lc_runnable)：`boolean`
- [`lc_serializable`](https://reference.langchain.com/javascript/langchain-core/runnables/Runnable/lc_serializable)：`boolean`
- [`name`](https://reference.langchain.com/javascript/langchain-core/runnables/Runnable/name)：`string`
- [`lc_aliases`](https://reference.langchain.com/javascript/langchain-core/runnables/Runnable/lc_aliases)：`__type | undefined`
- [`lc_attributes`](https://reference.langchain.com/javascript/langchain-core/runnables/Runnable/lc_attributes)：`SerializedFields | undefined`
- [`lc_id`](https://reference.langchain.com/javascript/langchain-core/runnables/Runnable/lc_id)：`string[]`
- [`lc_secrets`](https://reference.langchain.com/javascript/langchain-core/runnables/Runnable/lc_secrets)：`__type | undefined`
- [`lc_serializable_keys`](https://reference.langchain.com/javascript/langchain-core/runnables/Runnable/lc_serializable_keys)：`string[] | undefined`

### 方法 {#inherited-Runnable-methods}

- [`_batchWithConfig`](https://reference.langchain.com/javascript/langchain-core/runnables/Runnable/_batchWithConfig)：`Promise<Error | RunOutput[]>`。内部方法，处理 Runnable 的批量执行和配置。它接收函数、输入值和可选配置，返回一个解析为输出值的 Promise。
- [`_callWithConfig`](https://reference.langchain.com/javascript/langchain-core/runnables/Runnable/_callWithConfig)：`Promise<RunOutput>`
- [`_getOptionsList`](https://reference.langchain.com/javascript/langchain-core/runnables/Runnable/_getOptionsList)：`Partial<O>[]`
- [`_separateRunnableConfigFromCallOptions`](https://reference.langchain.com/javascript/langchain-core/runnables/Runnable/_separateRunnableConfigFromCallOptions)：`[RunnableConfig<Record<string, any>>, Omit<Partial<CallOptions>, keyof RunnableConfig<Record<string, any>>>]`
- [`_streamIterator`](https://reference.langchain.com/javascript/langchain-core/runnables/Runnable/_streamIterator)：`AsyncGenerator<RunOutput>`。默认的流式处理实现。支持流式输出的子类应覆写此方法。
- [`_streamLog`](https://reference.langchain.com/javascript/langchain-core/runnables/Runnable/_streamLog)：`AsyncGenerator<RunLogPatch>`
- [`_transformStreamWithConfig`](https://reference.langchain.com/javascript/langchain-core/runnables/Runnable/_transformStreamWithConfig)：`AsyncGenerator<O>`。辅助方法，把输入值的迭代器转换为输出值的迭代器，并处理回调。Runnable 子类可用它来实现 `stream()` 或 `transform()`。
- [`assign`](https://reference.langchain.com/javascript/langchain-core/runnables/Runnable/assign)：`Runnable`。向此 Runnable 的字典输出添加字段，返回新的 Runnable。
- [`asTool`](https://reference.langchain.com/javascript/langchain-core/runnables/Runnable/asTool)：`RunnableToolLike<InteropZodType<T | ToolCall<string, Record<string, any>>>, RunOutput>`。将 Runnable 转换成工具。返回新的 `RunnableToolLike` 实例，包含该 Runnable 及其名称、说明和模式。
- [`batch`](https://reference.langchain.com/javascript/langchain-core/runnables/Runnable/batch)：`Promise<RunOutput[]>`。默认的批量实现，会调用 `invoke` N 次。能更高效地批量执行的子类应覆写此方法。
- [`getGraph`](https://reference.langchain.com/javascript/langchain-core/runnables/Runnable/getGraph)：`Graph`
- [`getName`](https://reference.langchain.com/javascript/langchain-core/runnables/Runnable/getName)：`string`
- [`invoke`](https://reference.langchain.com/javascript/langchain-core/runnables/Runnable/invoke)：`Promise<RunOutput>`
- [`pick`](https://reference.langchain.com/javascript/langchain-core/runnables/Runnable/pick)：`Runnable`。从此 Runnable 的字典输出中选取指定的键，返回新的 Runnable。
- [`pipe`](https://reference.langchain.com/javascript/langchain-core/runnables/Runnable/pipe)：`Runnable<RunInput, Exclude<NewRunOutput, Error>>`。构建一个新的 Runnable 序列，按顺序执行各项，将上一步的输出传给下一个 Runnable 或类 Runnable 对象。
- [`stream`](https://reference.langchain.com/javascript/langchain-core/runnables/Runnable/stream)：`Promise<IterableReadableStream<RunOutput>>`。分块流式输出结果。
- [`streamEvents`](https://reference.langchain.com/javascript/langchain-core/runnables/Runnable/streamEvents)：`IterableReadableStream<StreamEvent>`。生成反映执行进度和中间结果的事件流。
- [`streamLog`](https://reference.langchain.com/javascript/langchain-core/runnables/Runnable/streamLog)：`AsyncGenerator<RunLogPatch>`。以流式方式输出回调系统收到的所有 Runnable 输出，包括 LLM、检索器、工具等内部运行。输出为日志对象，包含一组 JSON Patch 操作，描述每一步的运行状态变化和最终状态。按顺序应用这些操作即可重建状态。
- [`toJSON`](https://reference.langchain.com/javascript/langchain-core/runnables/Runnable/toJSON)：`Serialized`
- [`toJSONNotImplemented`](https://reference.langchain.com/javascript/langchain-core/runnables/Runnable/toJSONNotImplemented)：`SerializedNotImplemented`
- [`transform`](https://reference.langchain.com/javascript/langchain-core/runnables/Runnable/transform)：`AsyncGenerator<RunOutput>`。转换输入和输出的异步生成器。
- [`withConfig`](https://reference.langchain.com/javascript/langchain-core/runnables/Runnable/withConfig)：`Runnable<RunInput, RunOutput, CallOptions>`。把配置绑定到 Runnable，并返回新的 Runnable。
- [`withFallbacks`](https://reference.langchain.com/javascript/langchain-core/runnables/Runnable/withFallbacks)：`RunnableWithFallbacks<RunInput, RunOutput>`。从当前 Runnable 创建一个新的 Runnable；首次调用失败时，尝试调用传入的备用 Runnable。
- [`withListeners`](https://reference.langchain.com/javascript/langchain-core/runnables/Runnable/withListeners)：`Runnable<RunInput, RunOutput, CallOptions>`。把生命周期监听器绑定到 Runnable，返回新的 Runnable。`Run` 对象包含运行的 ID、类型、输入、输出、错误、开始时间、结束时间，以及该运行的标签和元数据。
- [`withRetry`](https://reference.langchain.com/javascript/langchain-core/runnables/Runnable/withRetry)：`RunnableRetry<RunInput, RunOutput, CallOptions>`。为现有 Runnable 添加重试逻辑。
- [`isRunnable`](https://reference.langchain.com/javascript/langchain-core/runnables/Runnable/isRunnable)：`thing is Runnable<any, any, RunnableConfig<Record<string, any>>>`
- [`lc_name`](https://reference.langchain.com/javascript/langchain-core/runnables/Runnable/lc_name)：`string`。可序列化对象的名称。可以覆写它以提供别名，或在代码压缩时保留序列化的模块名。它是静态方法，可供加载逻辑使用。

## 继承自 [`Serializable`](https://reference.langchain.com/javascript/langchain-core/load/serializable/Serializable) {#inherited-Serializable}

### 属性 {#inherited-Serializable-properties}

- [`lc_kwargs`](https://reference.langchain.com/javascript/langchain-core/load/serializable/Serializable/lc_kwargs)：`SerializedFields`
- [`lc_namespace`](https://reference.langchain.com/javascript/langchain-core/load/serializable/Serializable/lc_namespace)：`string[]`。包含此类的模块路径，例如 `["langchain", "llms"]`。通常应与导出此类的入口路径一致。
- [`lc_serializable`](https://reference.langchain.com/javascript/langchain-core/load/serializable/Serializable/lc_serializable)：`boolean`
- [`lc_aliases`](https://reference.langchain.com/javascript/langchain-core/load/serializable/Serializable/lc_aliases)：`__type | undefined`
- [`lc_attributes`](https://reference.langchain.com/javascript/langchain-core/load/serializable/Serializable/lc_attributes)：`SerializedFields | undefined`
- [`lc_id`](https://reference.langchain.com/javascript/langchain-core/load/serializable/Serializable/lc_id)：`string[]`
- [`lc_secrets`](https://reference.langchain.com/javascript/langchain-core/load/serializable/Serializable/lc_secrets)：`__type | undefined`
- [`lc_serializable_keys`](https://reference.langchain.com/javascript/langchain-core/load/serializable/Serializable/lc_serializable_keys)：`string[] | undefined`

### 方法 {#inherited-Serializable-methods}

- [`toJSON`](https://reference.langchain.com/javascript/langchain-core/load/serializable/Serializable/toJSON)：`Serialized`
- [`toJSONNotImplemented`](https://reference.langchain.com/javascript/langchain-core/load/serializable/Serializable/toJSONNotImplemented)：`SerializedNotImplemented`
- [`lc_name`](https://reference.langchain.com/javascript/langchain-core/load/serializable/Serializable/lc_name)：`string`。可序列化对象的名称。可以覆写它以提供别名，或在代码压缩时保留序列化的模块名。它是静态方法，可供加载逻辑使用。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/output_parsers/xml.ts#L38)
