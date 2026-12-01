---
title: StringOutputParser
kind: class
source: https://reference.langchain.com/javascript/langchain-core/output_parsers/StringOutputParser
descriptionZh: 将 LLM 的生成结果解析为排名最高的那条文本。
status: translated
qualifiedName: "@langchain/core/output_parsers/StringOutputParser"
version: 1.4.1
since: 1.4
sourceDate: 2026-11-15
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/output_parsers/string.ts#L22
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# StringOutputParser

> `@langchain/core/output_parsers` 类。自 v1.4 起提供。

将 LLM 的生成结果解析为排名最高的那条文本。

## 签名 {#signature}

```typescript
class StringOutputParser
```

## 基类 {#bases}

[`BaseTransformOutputParser<string>`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseTransformOutputParser)

## 文档中的用法 {#related-docs}

- [如何评估 Runnable](https://docs.langchain.com/langsmith/langchain-runnable)
- [跟踪 LangChain 智能体（Python 和 JS/TS）](https://docs.langchain.com/langsmith/trace-with-langchain)
- [Fake 集成](https://docs.langchain.com/oss/javascript/integrations/chat/fake)
- [PerplexitySearchRetriever 集成](https://docs.langchain.com/oss/javascript/integrations/retrievers/perplexity_search)
- [Soniox](https://docs.langchain.com/oss/javascript/integrations/document_loaders/web_loaders/soniox)
- [SourceyRetriever 集成](https://docs.langchain.com/oss/javascript/integrations/retrievers/sourcey)

## 示例 {#examples}

将提示词模板、聊天模型和解析器串成一个 Runnable 序列，得到字符串结果。下面保留官网的示例代码。

```typescript
const promptTemplate = PromptTemplate.fromTemplate(
  "Tell me a joke about {topic}",
);

const chain = RunnableSequence.from([
  promptTemplate,
  new ChatOpenAI({ model: "gpt-4o-mini" }),
  new StringOutputParser(),
]);

const result = await chain.invoke({ topic: "bears" });
console.log("What do you call a bear with no teeth? A gummy bear!");
```

## 构造函数 {#constructors}

### [`constructor`](https://reference.langchain.com/javascript/langchain-core/output_parsers/StringOutputParser/constructor) {#member-constructor-0}

返回类型：`StringOutputParser`。

## 属性 {#properties}

### `lc_kwargs` {#member-lc_kwargs-0}

类型：`SerializedFields`。

### `lc_namespace` {#member-lc_namespace-1}

类型：`string[]`。

包含此类的模块路径，例如 `["langchain", "llms"]`。通常应与导出此类的入口路径一致。

本类的命名空间为 `["langchain_core", "output_parsers", "string"]`。

### `lc_runnable` {#member-lc_runnable-2}

类型：`boolean`。

### `lc_serializable` {#member-lc_serializable-3}

类型：`boolean`。

本类可序列化，此值为 `true`。

### `name` {#member-name-4}

类型：`string`。

### `lc_aliases` {#member-lc_aliases-5}

类型：`__type | undefined`。

### `lc_attributes` {#member-lc_attributes-6}

类型：`SerializedFields | undefined`。

### `lc_id` {#member-lc_id-7}

类型：`string[]`。

### `lc_secrets` {#member-lc_secrets-8}

类型：`__type | undefined`。

### `lc_serializable_keys` {#member-lc_serializable_keys-9}

类型：`string[] | undefined`。

## 方法 {#methods}

### [`_baseMessageContentToString`](https://reference.langchain.com/javascript/langchain-core/output_parsers/StringOutputParser/_baseMessageContentToString) {#member-_baseMessageContentToString-0}

返回类型：`string`。

依次将消息内容块转换为字符串并拼接。

### [`_baseMessageToString`](https://reference.langchain.com/javascript/langchain-core/output_parsers/StringOutputParser/_baseMessageToString) {#member-_baseMessageToString-1}

返回类型：`string`。

将消息内容转换为字符串，供解析过程使用。

### [`_batchWithConfig`](https://reference.langchain.com/javascript/langchain-core/output_parsers/StringOutputParser/_batchWithConfig) {#member-_batchWithConfig-2}

返回类型：`Promise<(string | Error)[]>`。

处理 Runnable 批量执行和配置的内部方法。接收函数、一组输入值和可选配置，并返回一个以输出值为结果的 Promise。

> **源码说明：** 参考页显示为 `Promise<string | Error[]>`。按[固定版本源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/runnables/base.ts#L404)，批量结果是一个数组，每项可以是字符串或 `Error`。

### [`_callWithConfig`](https://reference.langchain.com/javascript/langchain-core/output_parsers/StringOutputParser/_callWithConfig) {#member-_callWithConfig-3}

返回类型：`Promise<string>`。

### [`_getOptionsList`](https://reference.langchain.com/javascript/langchain-core/output_parsers/StringOutputParser/_getOptionsList) {#member-_getOptionsList-4}

返回类型：`Partial<O>[]`。

### [`_imageUrlContentToString`](https://reference.langchain.com/javascript/langchain-core/output_parsers/StringOutputParser/_imageUrlContentToString) {#member-_imageUrlContentToString-5}

返回类型：`string`。

固定版本的默认实现抛出错误，无法将 `image_url` 内容块转换为字符串。

### [`_messageContentToString`](https://reference.langchain.com/javascript/langchain-core/output_parsers/StringOutputParser/_messageContentToString) {#member-_messageContentToString-6}

返回类型：`string`。

处理文本、增量文本和图像 URL 内容块。推理或思考内容块返回空字符串；不支持或不合法的类型会抛出错误。

### [`_separateRunnableConfigFromCallOptions`](https://reference.langchain.com/javascript/langchain-core/output_parsers/StringOutputParser/_separateRunnableConfigFromCallOptions) {#member-_separateRunnableConfigFromCallOptions-7}

返回类型：`[RunnableConfig<Record<string, any>>, Omit<Partial<RunnableConfig<Record<string, any>>>, keyof RunnableConfig<Record<string, any>>>]`。

### [`_streamIterator`](https://reference.langchain.com/javascript/langchain-core/output_parsers/StringOutputParser/_streamIterator) {#member-_streamIterator-8}

返回类型：`AsyncGenerator<string>`。

默认的流式实现。支持流式输出的子类应覆盖此方法。

### [`_streamLog`](https://reference.langchain.com/javascript/langchain-core/output_parsers/StringOutputParser/_streamLog) {#member-_streamLog-9}

返回类型：`AsyncGenerator<RunLogPatch>`。

### [`_textContentToString`](https://reference.langchain.com/javascript/langchain-core/output_parsers/StringOutputParser/_textContentToString) {#member-_textContentToString-10}

返回类型：`string`。

读取文本内容块的 `text`。

### [`_transform`](https://reference.langchain.com/javascript/langchain-core/output_parsers/StringOutputParser/_transform) {#member-_transform-11}

返回类型：`AsyncGenerator<string>`。

逐块处理字符串或消息输入，并流式产出解析后的字符串。

### [`_transformStreamWithConfig`](https://reference.langchain.com/javascript/langchain-core/output_parsers/StringOutputParser/_transformStreamWithConfig) {#member-_transformStreamWithConfig-12}

返回类型：`AsyncGenerator<O>`。

把输入值迭代器转换为输出值迭代器，并处理回调。Runnable 子类可用它实现 `stream()` 或 `transform()`。

### [`_type`](https://reference.langchain.com/javascript/langchain-core/output_parsers/StringOutputParser/_type) {#member-_type-13}

返回类型：`string`。

返回唯一标识解析器类型的字符串键。

本类未覆盖继承来的实现。直接调用会抛出错误。

### [`assign`](https://reference.langchain.com/javascript/langchain-core/output_parsers/StringOutputParser/assign) {#member-assign-14}

返回类型：`Runnable`。

给此 Runnable 输出的字典添加新字段，并返回一个新的 Runnable。

### [`asTool`](https://reference.langchain.com/javascript/langchain-core/output_parsers/StringOutputParser/asTool) {#member-asTool-15}

返回类型：`RunnableToolLike<InteropZodType<ToolCall<string, Record<string, any>> | T>, string>`。

将 Runnable 转为工具，返回包含原 Runnable、名称、描述和模式的 `RunnableToolLike`。

### [`batch`](https://reference.langchain.com/javascript/langchain-core/output_parsers/StringOutputParser/batch) {#member-batch-16}

返回类型：`Promise<string[]>`。

默认通过调用 `invoke` N 次完成批量执行。子类若能更高效地批量处理输入，应覆盖此方法。

### [`getFormatInstructions`](https://reference.langchain.com/javascript/langchain-core/output_parsers/StringOutputParser/getFormatInstructions) {#member-getFormatInstructions-17}

返回类型：`string`。

返回描述输出格式的字符串。

此类的固定版本实现返回空字符串。

### [`getGraph`](https://reference.langchain.com/javascript/langchain-core/output_parsers/StringOutputParser/getGraph) {#member-getGraph-18}

返回类型：`Graph`。

### [`getName`](https://reference.langchain.com/javascript/langchain-core/output_parsers/StringOutputParser/getName) {#member-getName-19}

返回类型：`string`。

### [`invoke`](https://reference.langchain.com/javascript/langchain-core/output_parsers/StringOutputParser/invoke) {#member-invoke-20}

返回类型：`Promise<string>`。

使用给定输入和可选配置调用解析器。如果输入是字符串，就以它作为文本创建一条生成结果；如果输入是 `BaseMessage`，则创建一条同时包含原消息和转换后文本的生成结果。随后调用 `parseResult`。

### [`parse`](https://reference.langchain.com/javascript/langchain-core/output_parsers/StringOutputParser/parse) {#member-parse-21}

返回类型：`Promise<string>`。

解析一次 LLM 调用产生的字符串。子类可以实现此方法，以定义如何解析该字符串。

本类原样返回输入文本。

### [`parseResult`](https://reference.langchain.com/javascript/langchain-core/output_parsers/StringOutputParser/parseResult) {#member-parseResult-22}

返回类型：`Promise<string>`。

解析一次 LLM 调用的生成结果。子类可以实现此方法，以定义如何解析模型输出。

本类继承的实现读取第一条生成结果的 `text`，并调用 `parse`。

### [`parseResultWithPrompt`](https://reference.langchain.com/javascript/langchain-core/output_parsers/StringOutputParser/parseResultWithPrompt) {#member-parseResultWithPrompt-23}

返回类型：`Promise<string>`。

结合给定提示词解析一次 LLM 调用的生成结果。默认直接调用 `parseResult`。

### [`parseWithPrompt`](https://reference.langchain.com/javascript/langchain-core/output_parsers/StringOutputParser/parseWithPrompt) {#member-parseWithPrompt-24}

返回类型：`Promise<string>`。

提供提示词上下文的文本解析入口，默认实现直接调用 `parse`。

### [`pick`](https://reference.langchain.com/javascript/langchain-core/output_parsers/StringOutputParser/pick) {#member-pick-25}

返回类型：`Runnable`。

从此 Runnable 输出的字典中选取指定键，并返回一个新的 Runnable。

### [`pipe`](https://reference.langchain.com/javascript/langchain-core/output_parsers/StringOutputParser/pipe) {#member-pipe-26}

返回类型：`Runnable<string | BaseMessage<MessageStructure<MessageToolSet>, MessageType>, Exclude<NewRunOutput, Error>>`。

创建一个新的 Runnable 序列。序列按顺序执行各个 Runnable，并把每一步的输出传给下一个 Runnable 或可转换为 Runnable 的对象。

### [`stream`](https://reference.langchain.com/javascript/langchain-core/output_parsers/StringOutputParser/stream) {#member-stream-27}

返回类型：`Promise<IterableReadableStream<string>>`。

逐块流式返回输出。

### [`streamEvents`](https://reference.langchain.com/javascript/langchain-core/output_parsers/StringOutputParser/streamEvents) {#member-streamEvents-28}

返回类型：`IterableReadableStream<StreamEvent>`。

生成由 Runnable 各个内部步骤发出的事件流，以便通过 `StreamEvent` 迭代器实时跟踪运行进度和中间结果。

`StreamEvent` 是一个字典，包含以下字段：

- `event`（`string`）：事件名，格式为 `on_[runnable_type]_(start|stream|end)`。
- `name`（`string`）：发出该事件的 Runnable 名称。
- `run_id`（`string`）：此次 Runnable 执行的随机 ID。父 Runnable 调用的每个子 Runnable 都有自己的运行 ID。
- `tags`（`string[]`）：Runnable 的标签。
- `metadata`（`Record<string, any>`）：Runnable 的元数据。
- `data`（`Record<string, any>`）：事件数据。

下表是 v2 事件模式的参考，为简洁起见略去元数据字段。相关链的定义见表后。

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

不属于表中其他类别的 Runnable 默认发出 `on_chain_*` 事件。除了这些标准事件，也可以发送自定义事件。只有 v2 版 API 会返回自定义事件。自定义事件的 `name` 由用户定义，`data` 可以是任意值。格式如下：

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

### [`toJSON`](https://reference.langchain.com/javascript/langchain-core/output_parsers/StringOutputParser/toJSON) {#member-toJSON-29}

返回类型：`Serialized`。

### [`toJSONNotImplemented`](https://reference.langchain.com/javascript/langchain-core/output_parsers/StringOutputParser/toJSONNotImplemented) {#member-toJSONNotImplemented-30}

返回类型：`SerializedNotImplemented`。

### [`transform`](https://reference.langchain.com/javascript/langchain-core/output_parsers/StringOutputParser/transform) {#member-transform-31}

返回类型：`AsyncGenerator<string>`。

将输入的异步生成器转换为产出解析结果的异步生成器。

### [`withConfig`](https://reference.langchain.com/javascript/langchain-core/output_parsers/StringOutputParser/withConfig) {#member-withConfig-32}

返回类型：`Runnable<string | BaseMessage<MessageStructure<MessageToolSet>, MessageType>, string, RunnableConfig<Record<string, any>>>`。

为 Runnable 绑定配置，并返回一个新的 Runnable。

### [`withFallbacks`](https://reference.langchain.com/javascript/langchain-core/output_parsers/StringOutputParser/withFallbacks) {#member-withFallbacks-33}

返回类型：`RunnableWithFallbacks<string | BaseMessage<MessageStructure<MessageToolSet>, MessageType>, string>`。

返回一个基于当前 Runnable 的新 Runnable。如果初次调用失败，它会尝试调用传入的备用 Runnable。

### [`withListeners`](https://reference.langchain.com/javascript/langchain-core/output_parsers/StringOutputParser/withListeners) {#member-withListeners-34}

返回类型：`Runnable<string | BaseMessage<MessageStructure<MessageToolSet>, MessageType>, string, RunnableConfig<Record<string, any>>>`。

给 Runnable 绑定生命周期监听器，并返回一个新的 Runnable。`Run` 对象记录运行 ID、类型、输入、输出、错误、开始和结束时间，以及标签和元数据。

### [`withRetry`](https://reference.langchain.com/javascript/langchain-core/output_parsers/StringOutputParser/withRetry) {#member-withRetry-35}

返回类型：`RunnableRetry<string | BaseMessage<MessageStructure<MessageToolSet>, MessageType>, string, RunnableConfig<Record<string, any>>>`。

为已有 Runnable 添加重试逻辑。

### [`isRunnable`](https://reference.langchain.com/javascript/langchain-core/output_parsers/StringOutputParser/isRunnable) {#member-isRunnable-36}

返回类型：`thing is Runnable<any, any, RunnableConfig<Record<string, any>>>`。

### [`lc_name`](https://reference.langchain.com/javascript/langchain-core/output_parsers/StringOutputParser/lc_name) {#member-lc_name-37}

返回类型：`string`。

用于序列化的名称。覆盖此静态方法可以指定别名，或者在代码压缩后保留序列化时的模块名，以供加载器使用。

本类返回 `"StrOutputParser"`。

### [`streamLog`](https://reference.langchain.com/javascript/langchain-core/output_parsers/StringOutputParser/streamLog) {#member-streamLog-38}

返回类型：`AsyncGenerator<RunLogPatch>`。

通过回调系统流式输出 Runnable 的全部信息，包括 LLM、检索器、工具等内部运行。输出的日志对象包含一组 JSON Patch 操作，用来描述每一步的状态变化。应用这些操作即可还原状态。

## 继承的成员 {#inherited-members}

### 继承自 [`BaseTransformOutputParser`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseTransformOutputParser) {#inherited-BaseTransformOutputParser}

**属性**

- <span id="inherited-BaseTransformOutputParser-lc_kwargs-0"></span>[`lc_kwargs`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseTransformOutputParser/lc_kwargs)：`SerializedFields`
- <span id="inherited-BaseTransformOutputParser-lc_namespace-1"></span>[`lc_namespace`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseTransformOutputParser/lc_namespace)：`string[]`。包含此类的模块路径，例如 `["langchain", "llms"]`。
- <span id="inherited-BaseTransformOutputParser-lc_runnable-2"></span>[`lc_runnable`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseTransformOutputParser/lc_runnable)：`boolean`
- <span id="inherited-BaseTransformOutputParser-lc_serializable-3"></span>[`lc_serializable`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseTransformOutputParser/lc_serializable)：`boolean`
- <span id="inherited-BaseTransformOutputParser-name-4"></span>[`name`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseTransformOutputParser/name)：`string`
- <span id="inherited-BaseTransformOutputParser-lc_aliases-5"></span>[`lc_aliases`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseTransformOutputParser/lc_aliases)：`__type | undefined`
- <span id="inherited-BaseTransformOutputParser-lc_attributes-6"></span>[`lc_attributes`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseTransformOutputParser/lc_attributes)：`SerializedFields | undefined`
- <span id="inherited-BaseTransformOutputParser-lc_id-7"></span>[`lc_id`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseTransformOutputParser/lc_id)：`string[]`
- <span id="inherited-BaseTransformOutputParser-lc_secrets-8"></span>[`lc_secrets`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseTransformOutputParser/lc_secrets)：`__type | undefined`
- <span id="inherited-BaseTransformOutputParser-lc_serializable_keys-9"></span>[`lc_serializable_keys`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseTransformOutputParser/lc_serializable_keys)：`string[] | undefined`

**方法**

- <span id="inherited-BaseTransformOutputParser-_baseMessageContentToString-0"></span>[`_baseMessageContentToString`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseTransformOutputParser/_baseMessageContentToString) → `string`
- <span id="inherited-BaseTransformOutputParser-_baseMessageToString-1"></span>[`_baseMessageToString`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseTransformOutputParser/_baseMessageToString) → `string`
- <span id="inherited-BaseTransformOutputParser-_batchWithConfig-2"></span>[`_batchWithConfig`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseTransformOutputParser/_batchWithConfig) → `Promise<(T | Error)[]>`。处理 Runnable 批量执行和配置的内部方法。
- <span id="inherited-BaseTransformOutputParser-_callWithConfig-3"></span>[`_callWithConfig`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseTransformOutputParser/_callWithConfig) → `Promise<T>`
- <span id="inherited-BaseTransformOutputParser-_getOptionsList-4"></span>[`_getOptionsList`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseTransformOutputParser/_getOptionsList) → `Partial<O>[]`
- <span id="inherited-BaseTransformOutputParser-_separateRunnableConfigFromCallOptions-5"></span>[`_separateRunnableConfigFromCallOptions`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseTransformOutputParser/_separateRunnableConfigFromCallOptions) → `[RunnableConfig<Record<string, any>>, Omit<Partial<RunnableConfig<Record<string, any>>>, keyof RunnableConfig<Record<string, any>>>]`
- <span id="inherited-BaseTransformOutputParser-_streamIterator-6"></span>[`_streamIterator`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseTransformOutputParser/_streamIterator) → `AsyncGenerator<T>`。默认的流式实现。
- <span id="inherited-BaseTransformOutputParser-_streamLog-7"></span>[`_streamLog`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseTransformOutputParser/_streamLog) → `AsyncGenerator<RunLogPatch>`
- <span id="inherited-BaseTransformOutputParser-_transform-8"></span>[`_transform`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseTransformOutputParser/_transform) → `AsyncGenerator<T>`
- <span id="inherited-BaseTransformOutputParser-_transformStreamWithConfig-9"></span>[`_transformStreamWithConfig`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseTransformOutputParser/_transformStreamWithConfig) → `AsyncGenerator<O>`。把输入值迭代器转换为输出值迭代器，并处理回调。Runnable 子类可用它实现 `stream()` 或 `transform()`。
- <span id="inherited-BaseTransformOutputParser-_type-10"></span>[`_type`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseTransformOutputParser/_type) → `string`。返回唯一标识解析器类型的字符串键。
- <span id="inherited-BaseTransformOutputParser-assign-11"></span>[`assign`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseTransformOutputParser/assign) → `Runnable`。给此 Runnable 输出的字典添加新字段，并返回一个新的 Runnable。
- <span id="inherited-BaseTransformOutputParser-asTool-12"></span>[`asTool`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseTransformOutputParser/asTool) → `RunnableToolLike<InteropZodType<ToolCall<string, Record<string, any>> | T>, T>`。将 Runnable 转为工具。
- <span id="inherited-BaseTransformOutputParser-batch-13"></span>[`batch`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseTransformOutputParser/batch) → `Promise<T[]>`。默认通过多次调用 `invoke` 完成批量执行。
- <span id="inherited-BaseTransformOutputParser-getFormatInstructions-14"></span>[`getFormatInstructions`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseTransformOutputParser/getFormatInstructions) → `string`。返回描述输出格式的字符串。
- <span id="inherited-BaseTransformOutputParser-getGraph-15"></span>[`getGraph`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseTransformOutputParser/getGraph) → `Graph`
- <span id="inherited-BaseTransformOutputParser-getName-16"></span>[`getName`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseTransformOutputParser/getName) → `string`
- <span id="inherited-BaseTransformOutputParser-invoke-17"></span>[`invoke`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseTransformOutputParser/invoke) → `Promise<T>`。使用给定输入和可选配置调用解析器。
- <span id="inherited-BaseTransformOutputParser-parse-18"></span>[`parse`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseTransformOutputParser/parse) → `Promise<T>`。解析 LLM 调用的输出。
- <span id="inherited-BaseTransformOutputParser-parseResult-19"></span>[`parseResult`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseTransformOutputParser/parseResult) → `Promise<T>`。解析一次 LLM 调用的结果；子类可实现此方法。
- <span id="inherited-BaseTransformOutputParser-parseResultWithPrompt-20"></span>[`parseResultWithPrompt`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseTransformOutputParser/parseResultWithPrompt) → `Promise<T>`。结合给定提示词解析一次 LLM 调用的生成结果。默认直接调用 `parseResult`。
- <span id="inherited-BaseTransformOutputParser-parseWithPrompt-21"></span>[`parseWithPrompt`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseTransformOutputParser/parseWithPrompt) → `Promise<T>`
- <span id="inherited-BaseTransformOutputParser-pick-22"></span>[`pick`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseTransformOutputParser/pick) → `Runnable`。从此 Runnable 输出的字典中选取指定键，并返回一个新的 Runnable。
- <span id="inherited-BaseTransformOutputParser-pipe-23"></span>[`pipe`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseTransformOutputParser/pipe) → `Runnable<string | BaseMessage<MessageStructure<MessageToolSet>, MessageType>, Exclude<NewRunOutput, Error>>`。创建一个依次执行各 Runnable 的新序列。
- <span id="inherited-BaseTransformOutputParser-stream-24"></span>[`stream`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseTransformOutputParser/stream) → `Promise<IterableReadableStream<T>>`。逐块流式返回输出。
- <span id="inherited-BaseTransformOutputParser-streamEvents-25"></span>[`streamEvents`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseTransformOutputParser/streamEvents) → `IterableReadableStream<StreamEvent>`。生成由 Runnable 的内部步骤发出的事件流。
- <span id="inherited-BaseTransformOutputParser-streamLog-26"></span>[`streamLog`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseTransformOutputParser/streamLog) → `AsyncGenerator<RunLogPatch>`。通过回调系统流式输出 Runnable 的全部信息。
- <span id="inherited-BaseTransformOutputParser-toJSON-27"></span>[`toJSON`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseTransformOutputParser/toJSON) → `Serialized`
- <span id="inherited-BaseTransformOutputParser-toJSONNotImplemented-28"></span>[`toJSONNotImplemented`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseTransformOutputParser/toJSONNotImplemented) → `SerializedNotImplemented`
- <span id="inherited-BaseTransformOutputParser-transform-29"></span>[`transform`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseTransformOutputParser/transform) → `AsyncGenerator<T>`。将输入的异步生成器转换为产出解析结果的异步生成器。
- <span id="inherited-BaseTransformOutputParser-withConfig-30"></span>[`withConfig`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseTransformOutputParser/withConfig) → `Runnable<string | BaseMessage<MessageStructure<MessageToolSet>, MessageType>, T, RunnableConfig<Record<string, any>>>`。为 Runnable 绑定配置，并返回一个新的 Runnable。
- <span id="inherited-BaseTransformOutputParser-withFallbacks-31"></span>[`withFallbacks`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseTransformOutputParser/withFallbacks) → `RunnableWithFallbacks<string | BaseMessage<MessageStructure<MessageToolSet>, MessageType>, T>`。返回一个基于当前 Runnable 的新 Runnable。如果初次调用失败，它会尝试调用传入的备用 Runnable。
- <span id="inherited-BaseTransformOutputParser-withListeners-32"></span>[`withListeners`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseTransformOutputParser/withListeners) → `Runnable<string | BaseMessage<MessageStructure<MessageToolSet>, MessageType>, T, RunnableConfig<Record<string, any>>>`。绑定生命周期监听器，并返回一个新的 Runnable。
- <span id="inherited-BaseTransformOutputParser-withRetry-33"></span>[`withRetry`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseTransformOutputParser/withRetry) → `RunnableRetry<string | BaseMessage<MessageStructure<MessageToolSet>, MessageType>, T, RunnableConfig<Record<string, any>>>`。为已有 Runnable 添加重试逻辑。
- <span id="inherited-BaseTransformOutputParser-isRunnable-34"></span>[`isRunnable`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseTransformOutputParser/isRunnable) → `thing is Runnable<any, any, RunnableConfig<Record<string, any>>>`
- <span id="inherited-BaseTransformOutputParser-lc_name-35"></span>[`lc_name`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseTransformOutputParser/lc_name) → `string`。用于序列化的名称，可覆盖以提供别名。

### 继承自 [`BaseOutputParser`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseOutputParser) {#inherited-BaseOutputParser}

**属性**

- <span id="inherited-BaseOutputParser-lc_kwargs-0"></span>[`lc_kwargs`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseOutputParser/lc_kwargs)：`SerializedFields`
- <span id="inherited-BaseOutputParser-lc_namespace-1"></span>[`lc_namespace`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseOutputParser/lc_namespace)：`string[]`。包含此类的模块路径，例如 `["langchain", "llms"]`。
- <span id="inherited-BaseOutputParser-lc_runnable-2"></span>[`lc_runnable`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseOutputParser/lc_runnable)：`boolean`
- <span id="inherited-BaseOutputParser-lc_serializable-3"></span>[`lc_serializable`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseOutputParser/lc_serializable)：`boolean`
- <span id="inherited-BaseOutputParser-name-4"></span>[`name`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseOutputParser/name)：`string`
- <span id="inherited-BaseOutputParser-lc_aliases-5"></span>[`lc_aliases`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseOutputParser/lc_aliases)：`__type | undefined`
- <span id="inherited-BaseOutputParser-lc_attributes-6"></span>[`lc_attributes`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseOutputParser/lc_attributes)：`SerializedFields | undefined`
- <span id="inherited-BaseOutputParser-lc_id-7"></span>[`lc_id`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseOutputParser/lc_id)：`string[]`
- <span id="inherited-BaseOutputParser-lc_secrets-8"></span>[`lc_secrets`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseOutputParser/lc_secrets)：`__type | undefined`
- <span id="inherited-BaseOutputParser-lc_serializable_keys-9"></span>[`lc_serializable_keys`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseOutputParser/lc_serializable_keys)：`string[] | undefined`

**方法**

- <span id="inherited-BaseOutputParser-_baseMessageContentToString-0"></span>[`_baseMessageContentToString`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseOutputParser/_baseMessageContentToString) → `string`
- <span id="inherited-BaseOutputParser-_baseMessageToString-1"></span>[`_baseMessageToString`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseOutputParser/_baseMessageToString) → `string`
- <span id="inherited-BaseOutputParser-_batchWithConfig-2"></span>[`_batchWithConfig`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseOutputParser/_batchWithConfig) → `Promise<(T | Error)[]>`。处理 Runnable 批量执行和配置的内部方法。
- <span id="inherited-BaseOutputParser-_callWithConfig-3"></span>[`_callWithConfig`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseOutputParser/_callWithConfig) → `Promise<T>`
- <span id="inherited-BaseOutputParser-_getOptionsList-4"></span>[`_getOptionsList`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseOutputParser/_getOptionsList) → `Partial<O>[]`
- <span id="inherited-BaseOutputParser-_separateRunnableConfigFromCallOptions-5"></span>[`_separateRunnableConfigFromCallOptions`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseOutputParser/_separateRunnableConfigFromCallOptions) → `[RunnableConfig<Record<string, any>>, Omit<Partial<RunnableConfig<Record<string, any>>>, keyof RunnableConfig<Record<string, any>>>]`
- <span id="inherited-BaseOutputParser-_streamIterator-6"></span>[`_streamIterator`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseOutputParser/_streamIterator) → `AsyncGenerator<T>`。默认的流式实现。
- <span id="inherited-BaseOutputParser-_streamLog-7"></span>[`_streamLog`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseOutputParser/_streamLog) → `AsyncGenerator<RunLogPatch>`
- <span id="inherited-BaseOutputParser-_transformStreamWithConfig-8"></span>[`_transformStreamWithConfig`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseOutputParser/_transformStreamWithConfig) → `AsyncGenerator<O>`。把输入值迭代器转换为输出值迭代器，并处理回调。Runnable 子类可用它实现 `stream()` 或 `transform()`。
- <span id="inherited-BaseOutputParser-_type-9"></span>[`_type`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseOutputParser/_type) → `string`。返回唯一标识解析器类型的字符串键。
- <span id="inherited-BaseOutputParser-assign-10"></span>[`assign`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseOutputParser/assign) → `Runnable`。给此 Runnable 输出的字典添加新字段，并返回一个新的 Runnable。
- <span id="inherited-BaseOutputParser-asTool-11"></span>[`asTool`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseOutputParser/asTool) → `RunnableToolLike<InteropZodType<ToolCall<string, Record<string, any>> | T>, T>`。将 Runnable 转为工具。
- <span id="inherited-BaseOutputParser-batch-12"></span>[`batch`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseOutputParser/batch) → `Promise<T[]>`。默认通过多次调用 `invoke` 完成批量执行。
- <span id="inherited-BaseOutputParser-getFormatInstructions-13"></span>[`getFormatInstructions`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseOutputParser/getFormatInstructions) → `string`。返回描述输出格式的字符串。
- <span id="inherited-BaseOutputParser-getGraph-14"></span>[`getGraph`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseOutputParser/getGraph) → `Graph`
- <span id="inherited-BaseOutputParser-getName-15"></span>[`getName`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseOutputParser/getName) → `string`
- <span id="inherited-BaseOutputParser-invoke-16"></span>[`invoke`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseOutputParser/invoke) → `Promise<T>`。使用给定输入和可选配置调用解析器。
- <span id="inherited-BaseOutputParser-parse-17"></span>[`parse`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseOutputParser/parse) → `Promise<T>`。解析 LLM 调用的输出。
- <span id="inherited-BaseOutputParser-parseResult-18"></span>[`parseResult`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseOutputParser/parseResult) → `Promise<T>`。解析一次 LLM 调用的结果；子类可实现此方法。
- <span id="inherited-BaseOutputParser-parseResultWithPrompt-19"></span>[`parseResultWithPrompt`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseOutputParser/parseResultWithPrompt) → `Promise<T>`。结合给定提示词解析一次 LLM 调用的生成结果。默认直接调用 `parseResult`。
- <span id="inherited-BaseOutputParser-parseWithPrompt-20"></span>[`parseWithPrompt`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseOutputParser/parseWithPrompt) → `Promise<T>`
- <span id="inherited-BaseOutputParser-pick-21"></span>[`pick`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseOutputParser/pick) → `Runnable`。从此 Runnable 输出的字典中选取指定键，并返回一个新的 Runnable。
- <span id="inherited-BaseOutputParser-pipe-22"></span>[`pipe`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseOutputParser/pipe) → `Runnable<string | BaseMessage<MessageStructure<MessageToolSet>, MessageType>, Exclude<NewRunOutput, Error>>`。创建一个依次执行各 Runnable 的新序列。
- <span id="inherited-BaseOutputParser-stream-23"></span>[`stream`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseOutputParser/stream) → `Promise<IterableReadableStream<T>>`。逐块流式返回输出。
- <span id="inherited-BaseOutputParser-streamEvents-24"></span>[`streamEvents`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseOutputParser/streamEvents) → `IterableReadableStream<StreamEvent>`。生成由 Runnable 的内部步骤发出的事件流。
- <span id="inherited-BaseOutputParser-streamLog-25"></span>[`streamLog`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseOutputParser/streamLog) → `AsyncGenerator<RunLogPatch>`。通过回调系统流式输出 Runnable 的全部信息。
- <span id="inherited-BaseOutputParser-toJSON-26"></span>[`toJSON`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseOutputParser/toJSON) → `Serialized`
- <span id="inherited-BaseOutputParser-toJSONNotImplemented-27"></span>[`toJSONNotImplemented`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseOutputParser/toJSONNotImplemented) → `SerializedNotImplemented`
- <span id="inherited-BaseOutputParser-transform-28"></span>[`transform`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseOutputParser/transform) → `AsyncGenerator<T>`。默认实现先缓冲输入，然后调用 `stream`。
- <span id="inherited-BaseOutputParser-withConfig-29"></span>[`withConfig`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseOutputParser/withConfig) → `Runnable<string | BaseMessage<MessageStructure<MessageToolSet>, MessageType>, T, RunnableConfig<Record<string, any>>>`。为 Runnable 绑定配置，并返回一个新的 Runnable。
- <span id="inherited-BaseOutputParser-withFallbacks-30"></span>[`withFallbacks`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseOutputParser/withFallbacks) → `RunnableWithFallbacks<string | BaseMessage<MessageStructure<MessageToolSet>, MessageType>, T>`。返回一个基于当前 Runnable 的新 Runnable。如果初次调用失败，它会尝试调用传入的备用 Runnable。
- <span id="inherited-BaseOutputParser-withListeners-31"></span>[`withListeners`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseOutputParser/withListeners) → `Runnable<string | BaseMessage<MessageStructure<MessageToolSet>, MessageType>, T, RunnableConfig<Record<string, any>>>`。绑定生命周期监听器，并返回一个新的 Runnable。
- <span id="inherited-BaseOutputParser-withRetry-32"></span>[`withRetry`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseOutputParser/withRetry) → `RunnableRetry<string | BaseMessage<MessageStructure<MessageToolSet>, MessageType>, T, RunnableConfig<Record<string, any>>>`。为已有 Runnable 添加重试逻辑。
- <span id="inherited-BaseOutputParser-isRunnable-33"></span>[`isRunnable`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseOutputParser/isRunnable) → `thing is Runnable<any, any, RunnableConfig<Record<string, any>>>`
- <span id="inherited-BaseOutputParser-lc_name-34"></span>[`lc_name`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseOutputParser/lc_name) → `string`。用于序列化的名称，可覆盖以提供别名。

### 继承自 [`BaseLLMOutputParser`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseLLMOutputParser) {#inherited-BaseLLMOutputParser}

**属性**

- <span id="inherited-BaseLLMOutputParser-lc_kwargs-0"></span>[`lc_kwargs`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseLLMOutputParser/lc_kwargs)：`SerializedFields`
- <span id="inherited-BaseLLMOutputParser-lc_namespace-1"></span>[`lc_namespace`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseLLMOutputParser/lc_namespace)：`string[]`。包含此类的模块路径，例如 `["langchain", "llms"]`。
- <span id="inherited-BaseLLMOutputParser-lc_runnable-2"></span>[`lc_runnable`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseLLMOutputParser/lc_runnable)：`boolean`
- <span id="inherited-BaseLLMOutputParser-lc_serializable-3"></span>[`lc_serializable`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseLLMOutputParser/lc_serializable)：`boolean`
- <span id="inherited-BaseLLMOutputParser-name-4"></span>[`name`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseLLMOutputParser/name)：`string`
- <span id="inherited-BaseLLMOutputParser-lc_aliases-5"></span>[`lc_aliases`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseLLMOutputParser/lc_aliases)：`__type | undefined`
- <span id="inherited-BaseLLMOutputParser-lc_attributes-6"></span>[`lc_attributes`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseLLMOutputParser/lc_attributes)：`SerializedFields | undefined`
- <span id="inherited-BaseLLMOutputParser-lc_id-7"></span>[`lc_id`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseLLMOutputParser/lc_id)：`string[]`
- <span id="inherited-BaseLLMOutputParser-lc_secrets-8"></span>[`lc_secrets`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseLLMOutputParser/lc_secrets)：`__type | undefined`
- <span id="inherited-BaseLLMOutputParser-lc_serializable_keys-9"></span>[`lc_serializable_keys`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseLLMOutputParser/lc_serializable_keys)：`string[] | undefined`

**方法**

- <span id="inherited-BaseLLMOutputParser-_baseMessageContentToString-0"></span>[`_baseMessageContentToString`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseLLMOutputParser/_baseMessageContentToString) → `string`
- <span id="inherited-BaseLLMOutputParser-_baseMessageToString-1"></span>[`_baseMessageToString`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseLLMOutputParser/_baseMessageToString) → `string`
- <span id="inherited-BaseLLMOutputParser-_batchWithConfig-2"></span>[`_batchWithConfig`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseLLMOutputParser/_batchWithConfig) → `Promise<(T | Error)[]>`。处理 Runnable 批量执行和配置的内部方法。
- <span id="inherited-BaseLLMOutputParser-_callWithConfig-3"></span>[`_callWithConfig`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseLLMOutputParser/_callWithConfig) → `Promise<T>`
- <span id="inherited-BaseLLMOutputParser-_getOptionsList-4"></span>[`_getOptionsList`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseLLMOutputParser/_getOptionsList) → `Partial<O>[]`
- <span id="inherited-BaseLLMOutputParser-_separateRunnableConfigFromCallOptions-5"></span>[`_separateRunnableConfigFromCallOptions`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseLLMOutputParser/_separateRunnableConfigFromCallOptions) → `[RunnableConfig<Record<string, any>>, Omit<Partial<RunnableConfig<Record<string, any>>>, keyof RunnableConfig<Record<string, any>>>]`
- <span id="inherited-BaseLLMOutputParser-_streamIterator-6"></span>[`_streamIterator`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseLLMOutputParser/_streamIterator) → `AsyncGenerator<T>`。默认的流式实现。
- <span id="inherited-BaseLLMOutputParser-_streamLog-7"></span>[`_streamLog`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseLLMOutputParser/_streamLog) → `AsyncGenerator<RunLogPatch>`
- <span id="inherited-BaseLLMOutputParser-_transformStreamWithConfig-8"></span>[`_transformStreamWithConfig`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseLLMOutputParser/_transformStreamWithConfig) → `AsyncGenerator<O>`。把输入值迭代器转换为输出值迭代器，并处理回调。Runnable 子类可用它实现 `stream()` 或 `transform()`。
- <span id="inherited-BaseLLMOutputParser-assign-9"></span>[`assign`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseLLMOutputParser/assign) → `Runnable`。给此 Runnable 输出的字典添加新字段，并返回一个新的 Runnable。
- <span id="inherited-BaseLLMOutputParser-asTool-10"></span>[`asTool`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseLLMOutputParser/asTool) → `RunnableToolLike<InteropZodType<ToolCall<string, Record<string, any>> | T>, T>`。将 Runnable 转为工具。
- <span id="inherited-BaseLLMOutputParser-batch-11"></span>[`batch`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseLLMOutputParser/batch) → `Promise<T[]>`。默认通过多次调用 `invoke` 完成批量执行。
- <span id="inherited-BaseLLMOutputParser-getGraph-12"></span>[`getGraph`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseLLMOutputParser/getGraph) → `Graph`
- <span id="inherited-BaseLLMOutputParser-getName-13"></span>[`getName`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseLLMOutputParser/getName) → `string`
- <span id="inherited-BaseLLMOutputParser-invoke-14"></span>[`invoke`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseLLMOutputParser/invoke) → `Promise<T>`。使用给定输入和可选配置调用解析器。
- <span id="inherited-BaseLLMOutputParser-parseResult-15"></span>[`parseResult`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseLLMOutputParser/parseResult) → `Promise<T>`。解析一次 LLM 调用的结果；子类可实现此方法。
- <span id="inherited-BaseLLMOutputParser-parseResultWithPrompt-16"></span>[`parseResultWithPrompt`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseLLMOutputParser/parseResultWithPrompt) → `Promise<T>`。结合给定提示词解析一次 LLM 调用的生成结果。默认直接调用 `parseResult`。
- <span id="inherited-BaseLLMOutputParser-pick-17"></span>[`pick`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseLLMOutputParser/pick) → `Runnable`。从此 Runnable 输出的字典中选取指定键，并返回一个新的 Runnable。
- <span id="inherited-BaseLLMOutputParser-pipe-18"></span>[`pipe`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseLLMOutputParser/pipe) → `Runnable<string | BaseMessage<MessageStructure<MessageToolSet>, MessageType>, Exclude<NewRunOutput, Error>>`。创建一个依次执行各 Runnable 的新序列。
- <span id="inherited-BaseLLMOutputParser-stream-19"></span>[`stream`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseLLMOutputParser/stream) → `Promise<IterableReadableStream<T>>`。逐块流式返回输出。
- <span id="inherited-BaseLLMOutputParser-streamEvents-20"></span>[`streamEvents`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseLLMOutputParser/streamEvents) → `IterableReadableStream<StreamEvent>`。生成由 Runnable 的内部步骤发出的事件流。
- <span id="inherited-BaseLLMOutputParser-streamLog-21"></span>[`streamLog`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseLLMOutputParser/streamLog) → `AsyncGenerator<RunLogPatch>`。通过回调系统流式输出 Runnable 的全部信息。
- <span id="inherited-BaseLLMOutputParser-toJSON-22"></span>[`toJSON`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseLLMOutputParser/toJSON) → `Serialized`
- <span id="inherited-BaseLLMOutputParser-toJSONNotImplemented-23"></span>[`toJSONNotImplemented`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseLLMOutputParser/toJSONNotImplemented) → `SerializedNotImplemented`
- <span id="inherited-BaseLLMOutputParser-transform-24"></span>[`transform`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseLLMOutputParser/transform) → `AsyncGenerator<T>`。默认实现先缓冲输入，然后调用 `stream`。
- <span id="inherited-BaseLLMOutputParser-withConfig-25"></span>[`withConfig`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseLLMOutputParser/withConfig) → `Runnable<string | BaseMessage<MessageStructure<MessageToolSet>, MessageType>, T, RunnableConfig<Record<string, any>>>`。为 Runnable 绑定配置，并返回一个新的 Runnable。
- <span id="inherited-BaseLLMOutputParser-withFallbacks-26"></span>[`withFallbacks`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseLLMOutputParser/withFallbacks) → `RunnableWithFallbacks<string | BaseMessage<MessageStructure<MessageToolSet>, MessageType>, T>`。返回一个基于当前 Runnable 的新 Runnable。如果初次调用失败，它会尝试调用传入的备用 Runnable。
- <span id="inherited-BaseLLMOutputParser-withListeners-27"></span>[`withListeners`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseLLMOutputParser/withListeners) → `Runnable<string | BaseMessage<MessageStructure<MessageToolSet>, MessageType>, T, RunnableConfig<Record<string, any>>>`。绑定生命周期监听器，并返回一个新的 Runnable。
- <span id="inherited-BaseLLMOutputParser-withRetry-28"></span>[`withRetry`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseLLMOutputParser/withRetry) → `RunnableRetry<string | BaseMessage<MessageStructure<MessageToolSet>, MessageType>, T, RunnableConfig<Record<string, any>>>`。为已有 Runnable 添加重试逻辑。
- <span id="inherited-BaseLLMOutputParser-isRunnable-29"></span>[`isRunnable`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseLLMOutputParser/isRunnable) → `thing is Runnable<any, any, RunnableConfig<Record<string, any>>>`
- <span id="inherited-BaseLLMOutputParser-lc_name-30"></span>[`lc_name`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseLLMOutputParser/lc_name) → `string`。用于序列化的名称，可覆盖以提供别名。

### 继承自 [`Runnable`](https://reference.langchain.com/javascript/langchain-core/runnables/Runnable) {#inherited-Runnable}

**属性**

- <span id="inherited-Runnable-lc_kwargs-0"></span>[`lc_kwargs`](https://reference.langchain.com/javascript/langchain-core/runnables/Runnable/lc_kwargs)：`SerializedFields`
- <span id="inherited-Runnable-lc_namespace-1"></span>[`lc_namespace`](https://reference.langchain.com/javascript/langchain-core/runnables/Runnable/lc_namespace)：`string[]`。包含此类的模块路径，例如 `["langchain", "llms"]`。
- <span id="inherited-Runnable-lc_runnable-2"></span>[`lc_runnable`](https://reference.langchain.com/javascript/langchain-core/runnables/Runnable/lc_runnable)：`boolean`
- <span id="inherited-Runnable-lc_serializable-3"></span>[`lc_serializable`](https://reference.langchain.com/javascript/langchain-core/runnables/Runnable/lc_serializable)：`boolean`
- <span id="inherited-Runnable-name-4"></span>[`name`](https://reference.langchain.com/javascript/langchain-core/runnables/Runnable/name)：`string`
- <span id="inherited-Runnable-lc_aliases-5"></span>[`lc_aliases`](https://reference.langchain.com/javascript/langchain-core/runnables/Runnable/lc_aliases)：`__type | undefined`
- <span id="inherited-Runnable-lc_attributes-6"></span>[`lc_attributes`](https://reference.langchain.com/javascript/langchain-core/runnables/Runnable/lc_attributes)：`SerializedFields | undefined`
- <span id="inherited-Runnable-lc_id-7"></span>[`lc_id`](https://reference.langchain.com/javascript/langchain-core/runnables/Runnable/lc_id)：`string[]`
- <span id="inherited-Runnable-lc_secrets-8"></span>[`lc_secrets`](https://reference.langchain.com/javascript/langchain-core/runnables/Runnable/lc_secrets)：`__type | undefined`
- <span id="inherited-Runnable-lc_serializable_keys-9"></span>[`lc_serializable_keys`](https://reference.langchain.com/javascript/langchain-core/runnables/Runnable/lc_serializable_keys)：`string[] | undefined`

**方法**

- <span id="inherited-Runnable-_batchWithConfig-0"></span>[`_batchWithConfig`](https://reference.langchain.com/javascript/langchain-core/runnables/Runnable/_batchWithConfig) → `Promise<(RunOutput | Error)[]>`。处理 Runnable 批量执行和配置的内部方法。
- <span id="inherited-Runnable-_callWithConfig-1"></span>[`_callWithConfig`](https://reference.langchain.com/javascript/langchain-core/runnables/Runnable/_callWithConfig) → `Promise<RunOutput>`
- <span id="inherited-Runnable-_getOptionsList-2"></span>[`_getOptionsList`](https://reference.langchain.com/javascript/langchain-core/runnables/Runnable/_getOptionsList) → `Partial<O>[]`
- <span id="inherited-Runnable-_separateRunnableConfigFromCallOptions-3"></span>[`_separateRunnableConfigFromCallOptions`](https://reference.langchain.com/javascript/langchain-core/runnables/Runnable/_separateRunnableConfigFromCallOptions) → `[RunnableConfig<Record<string, any>>, Omit<Partial<CallOptions>, keyof RunnableConfig<Record<string, any>>>]`
- <span id="inherited-Runnable-_streamIterator-4"></span>[`_streamIterator`](https://reference.langchain.com/javascript/langchain-core/runnables/Runnable/_streamIterator) → `AsyncGenerator<RunOutput>`。默认的流式实现。
- <span id="inherited-Runnable-_streamLog-5"></span>[`_streamLog`](https://reference.langchain.com/javascript/langchain-core/runnables/Runnable/_streamLog) → `AsyncGenerator<RunLogPatch>`
- <span id="inherited-Runnable-_transformStreamWithConfig-6"></span>[`_transformStreamWithConfig`](https://reference.langchain.com/javascript/langchain-core/runnables/Runnable/_transformStreamWithConfig) → `AsyncGenerator<O>`。把输入值迭代器转换为输出值迭代器，并处理回调。Runnable 子类可用它实现 `stream()` 或 `transform()`。
- <span id="inherited-Runnable-assign-7"></span>[`assign`](https://reference.langchain.com/javascript/langchain-core/runnables/Runnable/assign) → `Runnable`。给此 Runnable 输出的字典添加新字段，并返回一个新的 Runnable。
- <span id="inherited-Runnable-asTool-8"></span>[`asTool`](https://reference.langchain.com/javascript/langchain-core/runnables/Runnable/asTool) → `RunnableToolLike<InteropZodType<T | ToolCall<string, Record<string, any>>>, RunOutput>`。将 Runnable 转为工具。
- <span id="inherited-Runnable-batch-9"></span>[`batch`](https://reference.langchain.com/javascript/langchain-core/runnables/Runnable/batch) → `Promise<RunOutput[]>`。默认通过多次调用 `invoke` 完成批量执行。
- <span id="inherited-Runnable-getGraph-10"></span>[`getGraph`](https://reference.langchain.com/javascript/langchain-core/runnables/Runnable/getGraph) → `Graph`
- <span id="inherited-Runnable-getName-11"></span>[`getName`](https://reference.langchain.com/javascript/langchain-core/runnables/Runnable/getName) → `string`
- <span id="inherited-Runnable-invoke-12"></span>[`invoke`](https://reference.langchain.com/javascript/langchain-core/runnables/Runnable/invoke) → `Promise<RunOutput>`
- <span id="inherited-Runnable-pick-13"></span>[`pick`](https://reference.langchain.com/javascript/langchain-core/runnables/Runnable/pick) → `Runnable`。从此 Runnable 输出的字典中选取指定键，并返回一个新的 Runnable。
- <span id="inherited-Runnable-pipe-14"></span>[`pipe`](https://reference.langchain.com/javascript/langchain-core/runnables/Runnable/pipe) → `Runnable<RunInput, Exclude<NewRunOutput, Error>>`。创建一个依次执行各 Runnable 的新序列。
- <span id="inherited-Runnable-stream-15"></span>[`stream`](https://reference.langchain.com/javascript/langchain-core/runnables/Runnable/stream) → `Promise<IterableReadableStream<RunOutput>>`。逐块流式返回输出。
- <span id="inherited-Runnable-streamEvents-16"></span>[`streamEvents`](https://reference.langchain.com/javascript/langchain-core/runnables/Runnable/streamEvents) → `IterableReadableStream<StreamEvent>`。生成由 Runnable 的内部步骤发出的事件流。
- <span id="inherited-Runnable-streamLog-17"></span>[`streamLog`](https://reference.langchain.com/javascript/langchain-core/runnables/Runnable/streamLog) → `AsyncGenerator<RunLogPatch>`。通过回调系统流式输出 Runnable 的全部信息。
- <span id="inherited-Runnable-toJSON-18"></span>[`toJSON`](https://reference.langchain.com/javascript/langchain-core/runnables/Runnable/toJSON) → `Serialized`
- <span id="inherited-Runnable-toJSONNotImplemented-19"></span>[`toJSONNotImplemented`](https://reference.langchain.com/javascript/langchain-core/runnables/Runnable/toJSONNotImplemented) → `SerializedNotImplemented`
- <span id="inherited-Runnable-transform-20"></span>[`transform`](https://reference.langchain.com/javascript/langchain-core/runnables/Runnable/transform) → `AsyncGenerator<RunOutput>`。默认实现先缓冲输入，然后调用 `stream`。
- <span id="inherited-Runnable-withConfig-21"></span>[`withConfig`](https://reference.langchain.com/javascript/langchain-core/runnables/Runnable/withConfig) → `Runnable<RunInput, RunOutput, CallOptions>`。为 Runnable 绑定配置，并返回一个新的 Runnable。
- <span id="inherited-Runnable-withFallbacks-22"></span>[`withFallbacks`](https://reference.langchain.com/javascript/langchain-core/runnables/Runnable/withFallbacks) → `RunnableWithFallbacks<RunInput, RunOutput>`。返回一个基于当前 Runnable 的新 Runnable。如果初次调用失败，它会尝试调用传入的备用 Runnable。
- <span id="inherited-Runnable-withListeners-23"></span>[`withListeners`](https://reference.langchain.com/javascript/langchain-core/runnables/Runnable/withListeners) → `Runnable<RunInput, RunOutput, CallOptions>`。绑定生命周期监听器，并返回一个新的 Runnable。
- <span id="inherited-Runnable-withRetry-24"></span>[`withRetry`](https://reference.langchain.com/javascript/langchain-core/runnables/Runnable/withRetry) → `RunnableRetry<RunInput, RunOutput, CallOptions>`。为已有 Runnable 添加重试逻辑。
- <span id="inherited-Runnable-isRunnable-25"></span>[`isRunnable`](https://reference.langchain.com/javascript/langchain-core/runnables/Runnable/isRunnable) → `thing is Runnable<any, any, RunnableConfig<Record<string, any>>>`
- <span id="inherited-Runnable-lc_name-26"></span>[`lc_name`](https://reference.langchain.com/javascript/langchain-core/runnables/Runnable/lc_name) → `string`。用于序列化的名称，可覆盖以提供别名。

### 继承自 [`Serializable`](https://reference.langchain.com/javascript/langchain-core/load/serializable/Serializable) {#inherited-Serializable}

**属性**

- <span id="inherited-Serializable-lc_kwargs-0"></span>[`lc_kwargs`](https://reference.langchain.com/javascript/langchain-core/load/serializable/Serializable/lc_kwargs)：`SerializedFields`
- <span id="inherited-Serializable-lc_namespace-1"></span>[`lc_namespace`](https://reference.langchain.com/javascript/langchain-core/load/serializable/Serializable/lc_namespace)：`string[]`。包含此类的模块路径，例如 `["langchain", "llms"]`。
- <span id="inherited-Serializable-lc_serializable-2"></span>[`lc_serializable`](https://reference.langchain.com/javascript/langchain-core/load/serializable/Serializable/lc_serializable)：`boolean`
- <span id="inherited-Serializable-lc_aliases-3"></span>[`lc_aliases`](https://reference.langchain.com/javascript/langchain-core/load/serializable/Serializable/lc_aliases)：`__type | undefined`
- <span id="inherited-Serializable-lc_attributes-4"></span>[`lc_attributes`](https://reference.langchain.com/javascript/langchain-core/load/serializable/Serializable/lc_attributes)：`SerializedFields | undefined`
- <span id="inherited-Serializable-lc_id-5"></span>[`lc_id`](https://reference.langchain.com/javascript/langchain-core/load/serializable/Serializable/lc_id)：`string[]`
- <span id="inherited-Serializable-lc_secrets-6"></span>[`lc_secrets`](https://reference.langchain.com/javascript/langchain-core/load/serializable/Serializable/lc_secrets)：`__type | undefined`
- <span id="inherited-Serializable-lc_serializable_keys-7"></span>[`lc_serializable_keys`](https://reference.langchain.com/javascript/langchain-core/load/serializable/Serializable/lc_serializable_keys)：`string[] | undefined`

**方法**

- <span id="inherited-Serializable-toJSON-0"></span>[`toJSON`](https://reference.langchain.com/javascript/langchain-core/load/serializable/Serializable/toJSON) → `Serialized`
- <span id="inherited-Serializable-toJSONNotImplemented-1"></span>[`toJSONNotImplemented`](https://reference.langchain.com/javascript/langchain-core/load/serializable/Serializable/toJSONNotImplemented) → `SerializedNotImplemented`
- <span id="inherited-Serializable-lc_name-2"></span>[`lc_name`](https://reference.langchain.com/javascript/langchain-core/load/serializable/Serializable/lc_name) → `string`。用于序列化的名称，可覆盖以提供别名。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/output_parsers/string.ts#L22)
