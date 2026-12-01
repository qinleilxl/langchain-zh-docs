---
title: ChatPromptTemplate
kind: class
source: https://reference.langchain.com/javascript/langchain-core/prompts/ChatPromptTemplate
descriptionZh: "表示聊天提示词的类。它继承 BaseChatPromptTemplate，用一组 BaseMessagePromptTemplate 实例格式化对话中的一系列消息。"
status: translated
qualifiedName: "@langchain/core/prompts/ChatPromptTemplate"
version: 1.4.1
since: 1.4
sourceDate: 2026-11-15
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/prompts/chat.ts#L924
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

表示聊天提示词的类。它继承 `BaseChatPromptTemplate`，用一组 `BaseMessagePromptTemplate` 实例格式化对话中的一系列消息。

## 签名 {#signature}

```typescript
class ChatPromptTemplate
```

## 基类 {#bases}

`BaseChatPromptTemplate<RunInput, PartialVariableName>`

## 相关文档 {#related-docs}

- [评估 Runnable](https://docs.langchain.com/langsmith/langchain-runnable)
- [评估应用的中间步骤](https://docs.langchain.com/langsmith/evaluate-on-intermediate-steps)
- [通过代码管理提示词](https://docs.langchain.com/langsmith/manage-prompts-programmatically)
- [结构化输出](https://docs.langchain.com/oss/javascript/langchain/structured-output)
- [跟踪 LangChain 智能体（Python 和 JS/TS）](https://docs.langchain.com/langsmith/trace-with-langchain)

官方页面还标注了 11 篇相关文档。

## 示例 {#examples}

```typescript
const message = SystemMessagePromptTemplate.fromTemplate("{text}");
const chatPrompt = ChatPromptTemplate.fromMessages([
  ["ai", "You are a helpful assistant."],
  message,
]);
const formattedChatPrompt = await chatPrompt.invoke({
  text: "Hello world!",
});
```

## 构造函数 {#constructors}

### [`constructor`](https://reference.langchain.com/javascript/langchain-core/prompts/ChatPromptTemplate/constructor) {#member-constructor-0}

返回类型：`ChatPromptTemplate<RunInput, PartialVariableName>`。

## 属性 {#properties}

### `inputVariables` {#member-inputVariables-0}

类型：`Extract<keyof RunInput, string>[]`。

提示词模板所需的变量名列表。

相关类型：[`Extract`](https://www.typescriptlang.org/docs/handbook/utility-types.html#extracttype-union)。

### `lc_kwargs` {#member-lc_kwargs-1}

类型：`SerializedFields`。

### `lc_namespace` {#member-lc_namespace-2}

类型：`string[]`。

包含该类的模块路径，例如 `["langchain", "llms"]`。通常应与导出该类的入口路径一致。

### `lc_runnable` {#member-lc_runnable-3}

类型：`boolean`。

### `lc_serializable` {#member-lc_serializable-4}

类型：`boolean`。

### `metadata` {#member-metadata-5}

类型：`Record<string, unknown>`。

用于追踪的元数据。

相关类型：[`Record`](https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type)、[`unknown`](https://reference.langchain.com/javascript/langchain-community/document_loaders/fs/notion/NotionLoader/unknown)。

### `name` {#member-name-6}

类型：`string`。

### `outputParser` {#member-outputParser-7}

类型：`BaseOutputParser<unknown>`。

指定如何解析 LLM 根据格式化后的提示词生成的输出。

相关类型：[`BaseOutputParser`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseOutputParser)、[`unknown`](https://reference.langchain.com/javascript/langchain-community/document_loaders/fs/notion/NotionLoader/unknown)。

### `partialVariables` {#member-partialVariables-8}

类型：`PartialValues<PartialVariableName>`。

预先填入的变量。

相关类型：[`PartialValues`](https://reference.langchain.com/javascript/langchain-core/utils/types/PartialValues)。

### `promptMessages` {#member-promptMessages-9}

类型：`BaseMessage<MessageStructure<MessageToolSet>, MessageType> | BaseMessagePromptTemplate<any, BaseMessage<MessageStructure<MessageToolSet>, MessageType>[]>[]`。

提示词中的消息。

相关类型：[`BaseMessage`](https://reference.langchain.com/javascript/langchain-core/messages/BaseMessage)、[`MessageStructure`](https://reference.langchain.com/javascript/langchain-core/messages/MessageStructure)、[`MessageToolSet`](https://reference.langchain.com/javascript/langchain-core/messages/MessageToolSet)、[`MessageType`](https://reference.langchain.com/javascript/langchain-core/messages/MessageType)、[`BaseMessagePromptTemplate`](https://reference.langchain.com/javascript/langchain-core/prompts/BaseMessagePromptTemplate)。

### `PromptValueReturnType` {#member-PromptValueReturnType-10}

类型：`ChatPromptValueInterface`。

相关类型：[`ChatPromptValueInterface`](https://reference.langchain.com/javascript/langchain-core/prompt_values/ChatPromptValueInterface)。

### `tags` {#member-tags-11}

类型：`string[]`。

用于追踪的标签。

### `templateFormat` {#member-templateFormat-12}

类型：`TemplateFormat`。

格式化提示词时采用的方法。

相关类型：[`TemplateFormat`](https://reference.langchain.com/javascript/langchain-core/prompts/TemplateFormat)。

### `validateTemplate` {#member-validateTemplate-13}

类型：`boolean`。

是否在初始化时尝试验证模板。

### `lc_aliases` {#member-lc_aliases-14}

类型：`Record<string, string>`。

相关类型：[`Record`](https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type)。

### `lc_attributes` {#member-lc_attributes-15}

类型：`SerializedFields | undefined`。

### `lc_id` {#member-lc_id-16}

类型：`string[]`。

### `lc_secrets` {#member-lc_secrets-17}

类型：`__type | undefined`。

相关类型：[`type`](https://reference.langchain.com/javascript/langchain-core/utils/json_schema/JsonSchema7StringType/type)。

### `lc_serializable_keys` {#member-lc_serializable_keys-18}

类型：`string[] | undefined`。

## 方法 {#methods}

### [`_batchWithConfig`](https://reference.langchain.com/javascript/langchain-core/prompts/ChatPromptTemplate/_batchWithConfig) {#member-_batchWithConfig-0}

返回类型：`Promise<Error | ChatPromptValueInterface[]>`。

处理 Runnable 批量执行和配置的内部方法。接受函数、输入值和可选配置，并返回一个解析为输出值的 Promise。

### [`_callWithConfig`](https://reference.langchain.com/javascript/langchain-core/prompts/ChatPromptTemplate/_callWithConfig) {#member-_callWithConfig-1}

返回类型：`Promise<ChatPromptValueInterface>`。

### [`_getOptionsList`](https://reference.langchain.com/javascript/langchain-core/prompts/ChatPromptTemplate/_getOptionsList) {#member-_getOptionsList-2}

返回类型：`Partial<O>[]`。

### [`_getPromptType`](https://reference.langchain.com/javascript/langchain-core/prompts/ChatPromptTemplate/_getPromptType) {#member-_getPromptType-3}

返回类型：`"chat"`。

返回能够唯一标识此类提示词模板的字符串类型键。

### [`_separateRunnableConfigFromCallOptions`](https://reference.langchain.com/javascript/langchain-core/prompts/ChatPromptTemplate/_separateRunnableConfigFromCallOptions) {#member-_separateRunnableConfigFromCallOptions-4}

返回类型：`[RunnableConfig<Record<string, any>>, Omit<Partial<RunnableConfig<Record<string, any>>>, keyof RunnableConfig<Record<string, any>>>]`。

### [`_streamIterator`](https://reference.langchain.com/javascript/langchain-core/prompts/ChatPromptTemplate/_streamIterator) {#member-_streamIterator-5}

返回类型：`AsyncGenerator<ChatPromptValueInterface>`。

默认的流式实现。支持流式输出的子类应覆盖此方法。

### [`_streamLog`](https://reference.langchain.com/javascript/langchain-core/prompts/ChatPromptTemplate/_streamLog) {#member-_streamLog-6}

返回类型：`AsyncGenerator<RunLogPatch>`。

### [`_transformStreamWithConfig`](https://reference.langchain.com/javascript/langchain-core/prompts/ChatPromptTemplate/_transformStreamWithConfig) {#member-_transformStreamWithConfig-7}

返回类型：`AsyncGenerator<O>`。

辅助方法：将输入值的迭代器转换为输出值的迭代器，并支持回调。可用于在 Runnable 子类中实现 `stream()` 或 `transform()`。

### [`assign`](https://reference.langchain.com/javascript/langchain-core/prompts/ChatPromptTemplate/assign) {#member-assign-8}

返回类型：`Runnable`。

给该 Runnable 的字典输出添加字段，并返回新的 Runnable。

### [`asTool`](https://reference.langchain.com/javascript/langchain-core/prompts/ChatPromptTemplate/asTool) {#member-asTool-9}

返回类型：`RunnableToolLike<InteropZodType<ToolCall<string, Record<string, any>> | T>, ChatPromptValueInterface>`。

将 Runnable 转为工具，返回一个新的 `RunnableToolLike` 实例，其中包含该 Runnable、名称、描述和模式。

### [`batch`](https://reference.langchain.com/javascript/langchain-core/prompts/ChatPromptTemplate/batch) {#member-batch-10}

返回类型：`Promise<ChatPromptValueInterface[]>`。

`batch()` 的默认实现会调用 `invoke()` N 次。如果子类有更高效的批处理方式，应覆盖此方法。

### [`format`](https://reference.langchain.com/javascript/langchain-core/prompts/ChatPromptTemplate/format) {#member-format-11}

返回类型：`Promise<string>`。

根据输入值格式化提示词。

### [`formatMessages`](https://reference.langchain.com/javascript/langchain-core/prompts/ChatPromptTemplate/formatMessages) {#member-formatMessages-12}

返回类型：`Promise<BaseMessage<MessageStructure<MessageToolSet>, MessageType>[]>`。

### [`formatPromptValue`](https://reference.langchain.com/javascript/langchain-core/prompts/ChatPromptTemplate/formatPromptValue) {#member-formatPromptValue-13}

返回类型：`Promise<ChatPromptValueInterface>`。

根据输入值格式化提示词，并返回格式化好的提示词值。

### [`getGraph`](https://reference.langchain.com/javascript/langchain-core/prompts/ChatPromptTemplate/getGraph) {#member-getGraph-14}

返回类型：`Graph`。

### [`getName`](https://reference.langchain.com/javascript/langchain-core/prompts/ChatPromptTemplate/getName) {#member-getName-15}

返回类型：`string`。

### [`invoke`](https://reference.langchain.com/javascript/langchain-core/prompts/ChatPromptTemplate/invoke) {#member-invoke-16}

返回类型：`Promise<ChatPromptValueInterface>`。

使用提供的输入和选项调用提示词模板。

### [`mergePartialAndUserVariables`](https://reference.langchain.com/javascript/langchain-core/prompts/ChatPromptTemplate/mergePartialAndUserVariables) {#member-mergePartialAndUserVariables-17}

返回类型：`Promise<InputValues<PartialVariableName | Extract<keyof RunInput, string>>>`。

合并预填变量和用户传入的变量。

### [`partial`](https://reference.langchain.com/javascript/langchain-core/prompts/ChatPromptTemplate/partial) {#member-partial-18}

返回类型：`Promise<ChatPromptTemplate<InputValues<Exclude<Extract<keyof RunInput, string>, NewPartialVariableName>>, any>>`。

### [`pick`](https://reference.langchain.com/javascript/langchain-core/prompts/ChatPromptTemplate/pick) {#member-pick-19}

返回类型：`Runnable`。

从该 Runnable 的字典输出中选取指定键，并返回新的 Runnable。

### [`pipe`](https://reference.langchain.com/javascript/langchain-core/prompts/ChatPromptTemplate/pipe) {#member-pipe-20}

返回类型：`Runnable<RunInput, Exclude<NewRunOutput, Error>>`。

创建一个按顺序执行的 Runnable 序列，将一个 Runnable 的输出传给下一个 Runnable 或兼容对象。

### [`stream`](https://reference.langchain.com/javascript/langchain-core/prompts/ChatPromptTemplate/stream) {#member-stream-21}

返回类型：`Promise<IterableReadableStream<ChatPromptValueInterface>>`。

以流式方式逐块返回输出。

### [`streamEvents`](https://reference.langchain.com/javascript/langchain-core/prompts/ChatPromptTemplate/streamEvents) {#member-streamEvents-22}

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

### [`toJSON`](https://reference.langchain.com/javascript/langchain-core/prompts/ChatPromptTemplate/toJSON) {#member-toJSON-23}

返回类型：`Serialized`。

### [`toJSONNotImplemented`](https://reference.langchain.com/javascript/langchain-core/prompts/ChatPromptTemplate/toJSONNotImplemented) {#member-toJSONNotImplemented-24}

返回类型：`SerializedNotImplemented`。

### [`transform`](https://reference.langchain.com/javascript/langchain-core/prompts/ChatPromptTemplate/transform) {#member-transform-25}

返回类型：`AsyncGenerator<ChatPromptValueInterface>`。

`transform()` 的默认实现会先缓冲输入，再调用 `stream()`。如果子类能在输入尚未生成完毕时就开始输出，应覆盖此方法。

### [`withConfig`](https://reference.langchain.com/javascript/langchain-core/prompts/ChatPromptTemplate/withConfig) {#member-withConfig-26}

返回类型：`Runnable<RunInput, ChatPromptValueInterface, RunnableConfig<Record<string, any>>>`。

将配置绑定到 Runnable 并返回新的 Runnable。

### [`withFallbacks`](https://reference.langchain.com/javascript/langchain-core/prompts/ChatPromptTemplate/withFallbacks) {#member-withFallbacks-27}

返回类型：`RunnableWithFallbacks<RunInput, ChatPromptValueInterface>`。

基于当前 Runnable 创建一个新的 Runnable。第一次调用失败时，它会尝试调用传入的备用 Runnable。

### [`withListeners`](https://reference.langchain.com/javascript/langchain-core/prompts/ChatPromptTemplate/withListeners) {#member-withListeners-28}

返回类型：`Runnable<RunInput, ChatPromptValueInterface, RunnableConfig<Record<string, any>>>`。

将生命周期监听器绑定到 Runnable，并返回新的 Runnable。`Run` 对象记录本次运行的 `id`、`type`、`input`、`output`、`error`、`startTime`、`endTime`，以及为本次运行添加的标签和元数据。

### [`withRetry`](https://reference.langchain.com/javascript/langchain-core/prompts/ChatPromptTemplate/withRetry) {#member-withRetry-29}

返回类型：`RunnableRetry<RunInput, ChatPromptValueInterface, RunnableConfig<Record<string, any>>>`。

给现有 Runnable 添加重试逻辑。

### [`fromMessages`](https://reference.langchain.com/javascript/langchain-core/prompts/ChatPromptTemplate/fromMessages) {#member-fromMessages-30}

返回类型：`ChatPromptTemplate<RunInput>`。

根据一条条聊天消息或类似消息的元组创建供聊天模型使用的提示词。

### [`fromTemplate`](https://reference.langchain.com/javascript/langchain-core/prompts/ChatPromptTemplate/fromTemplate) {#member-fromTemplate-31}

返回类型：`ChatPromptTemplate<ExtractedFStringParams<T, RunInput>>`。

从一个 `f-string` 模板加载提示词模板。

### [`isRunnable`](https://reference.langchain.com/javascript/langchain-core/prompts/ChatPromptTemplate/isRunnable) {#member-isRunnable-32}

返回类型：`thing is Runnable<any, any, RunnableConfig<Record<string, any>>>`。

### [`lc_name`](https://reference.langchain.com/javascript/langchain-core/prompts/ChatPromptTemplate/lc_name) {#member-lc_name-33}

返回类型：`string`。

可序列化对象的名称。可通过覆盖该方法提供别名，或在代码压缩后保留序列化模块的名称。为支持加载逻辑，此方法设计为静态方法。

### [`streamLog`](https://reference.langchain.com/javascript/langchain-core/prompts/ChatPromptTemplate/streamLog) {#member-streamLog-34}

返回类型：`AsyncGenerator<RunLogPatch>`。

**已弃用。**

以流式方式返回 Runnable 向回调系统报告的全部输出，包括 LLM、检索器和工具等组件的内部运行。输出是 `Log` 对象，其中包含一组 JSON Patch 操作，记录每一步的状态变化和运行的最终状态。按顺序应用这些操作即可重建状态。

## 继承的成员 {#inherited-members}

### 继承自 [`BaseChatPromptTemplate`](https://reference.langchain.com/javascript/langchain-core/prompts/BaseChatPromptTemplate) {#inherited-BaseChatPromptTemplate}

#### 属性 {#inherited-BaseChatPromptTemplate-properties}

- <span id="inherited-BaseChatPromptTemplate-inputVariables-0"></span>[`inputVariables`](https://reference.langchain.com/javascript/langchain-core/prompts/BaseChatPromptTemplate/inputVariables)：`Extract<keyof RunInput, string>[]`。 提示词模板所需的变量名列表。
- <span id="inherited-BaseChatPromptTemplate-lc_kwargs-1"></span>[`lc_kwargs`](https://reference.langchain.com/javascript/langchain-core/prompts/BaseChatPromptTemplate/lc_kwargs)：`SerializedFields`。
- <span id="inherited-BaseChatPromptTemplate-lc_namespace-2"></span>[`lc_namespace`](https://reference.langchain.com/javascript/langchain-core/prompts/BaseChatPromptTemplate/lc_namespace)：`string[]`。 包含该类的模块路径，例如 `["langchain", "llms"]`。通常应与导出该类的入口路径一致。
- <span id="inherited-BaseChatPromptTemplate-lc_runnable-3"></span>[`lc_runnable`](https://reference.langchain.com/javascript/langchain-core/prompts/BaseChatPromptTemplate/lc_runnable)：`boolean`。
- <span id="inherited-BaseChatPromptTemplate-lc_serializable-4"></span>[`lc_serializable`](https://reference.langchain.com/javascript/langchain-core/prompts/BaseChatPromptTemplate/lc_serializable)：`boolean`。
- <span id="inherited-BaseChatPromptTemplate-metadata-5"></span>[`metadata`](https://reference.langchain.com/javascript/langchain-core/prompts/BaseChatPromptTemplate/metadata)：`Record<string, unknown>`。 用于追踪的元数据。
- <span id="inherited-BaseChatPromptTemplate-name-6"></span>[`name`](https://reference.langchain.com/javascript/langchain-core/prompts/BaseChatPromptTemplate/name)：`string`。
- <span id="inherited-BaseChatPromptTemplate-outputParser-7"></span>[`outputParser`](https://reference.langchain.com/javascript/langchain-core/prompts/BaseChatPromptTemplate/outputParser)：`BaseOutputParser<unknown>`。 指定如何解析 LLM 根据格式化后的提示词生成的输出。
- <span id="inherited-BaseChatPromptTemplate-partialVariables-8"></span>[`partialVariables`](https://reference.langchain.com/javascript/langchain-core/prompts/BaseChatPromptTemplate/partialVariables)：`PartialValues<PartialVariableName>`。 预先填入的变量。
- <span id="inherited-BaseChatPromptTemplate-PromptValueReturnType-9"></span>[`PromptValueReturnType`](https://reference.langchain.com/javascript/langchain-core/prompts/BaseChatPromptTemplate/PromptValueReturnType)：`ChatPromptValueInterface`。
- <span id="inherited-BaseChatPromptTemplate-tags-10"></span>[`tags`](https://reference.langchain.com/javascript/langchain-core/prompts/BaseChatPromptTemplate/tags)：`string[]`。 用于追踪的标签。
- <span id="inherited-BaseChatPromptTemplate-lc_aliases-11"></span>[`lc_aliases`](https://reference.langchain.com/javascript/langchain-core/prompts/BaseChatPromptTemplate/lc_aliases)：`__type | undefined`。
- <span id="inherited-BaseChatPromptTemplate-lc_attributes-12"></span>[`lc_attributes`](https://reference.langchain.com/javascript/langchain-core/prompts/BaseChatPromptTemplate/lc_attributes)：`SerializedFields | undefined`。
- <span id="inherited-BaseChatPromptTemplate-lc_id-13"></span>[`lc_id`](https://reference.langchain.com/javascript/langchain-core/prompts/BaseChatPromptTemplate/lc_id)：`string[]`。
- <span id="inherited-BaseChatPromptTemplate-lc_secrets-14"></span>[`lc_secrets`](https://reference.langchain.com/javascript/langchain-core/prompts/BaseChatPromptTemplate/lc_secrets)：`__type | undefined`。
- <span id="inherited-BaseChatPromptTemplate-lc_serializable_keys-15"></span>[`lc_serializable_keys`](https://reference.langchain.com/javascript/langchain-core/prompts/BaseChatPromptTemplate/lc_serializable_keys)：`string[] | undefined`。

#### 方法 {#inherited-BaseChatPromptTemplate-methods}

- <span id="inherited-BaseChatPromptTemplate-_batchWithConfig-0"></span>[`_batchWithConfig`](https://reference.langchain.com/javascript/langchain-core/prompts/BaseChatPromptTemplate/_batchWithConfig) → `Promise<Error | ChatPromptValueInterface[]>`。 处理 Runnable 批量执行和配置的内部方法。接受函数、输入值和可选配置，并返回一个解析为输出值的 Promise。
- <span id="inherited-BaseChatPromptTemplate-_callWithConfig-1"></span>[`_callWithConfig`](https://reference.langchain.com/javascript/langchain-core/prompts/BaseChatPromptTemplate/_callWithConfig) → `Promise<ChatPromptValueInterface>`。
- <span id="inherited-BaseChatPromptTemplate-_getOptionsList-2"></span>[`_getOptionsList`](https://reference.langchain.com/javascript/langchain-core/prompts/BaseChatPromptTemplate/_getOptionsList) → `Partial<O>[]`。
- <span id="inherited-BaseChatPromptTemplate-_getPromptType-3"></span>[`_getPromptType`](https://reference.langchain.com/javascript/langchain-core/prompts/BaseChatPromptTemplate/_getPromptType) → `string`。 返回能够唯一标识此类提示词模板的字符串类型键。
- <span id="inherited-BaseChatPromptTemplate-_separateRunnableConfigFromCallOptions-4"></span>[`_separateRunnableConfigFromCallOptions`](https://reference.langchain.com/javascript/langchain-core/prompts/BaseChatPromptTemplate/_separateRunnableConfigFromCallOptions) → `[RunnableConfig<Record<string, any>>, Omit<Partial<RunnableConfig<Record<string, any>>>, keyof RunnableConfig<Record<string, any>>>]`。
- <span id="inherited-BaseChatPromptTemplate-_streamIterator-5"></span>[`_streamIterator`](https://reference.langchain.com/javascript/langchain-core/prompts/BaseChatPromptTemplate/_streamIterator) → `AsyncGenerator<ChatPromptValueInterface>`。 默认的流式实现。支持流式输出的子类应覆盖此方法。
- <span id="inherited-BaseChatPromptTemplate-_streamLog-6"></span>[`_streamLog`](https://reference.langchain.com/javascript/langchain-core/prompts/BaseChatPromptTemplate/_streamLog) → `AsyncGenerator<RunLogPatch>`。
- <span id="inherited-BaseChatPromptTemplate-_transformStreamWithConfig-7"></span>[`_transformStreamWithConfig`](https://reference.langchain.com/javascript/langchain-core/prompts/BaseChatPromptTemplate/_transformStreamWithConfig) → `AsyncGenerator<O>`。 辅助方法：将输入值的迭代器转换为输出值的迭代器，并支持回调。可用于在 Runnable 子类中实现 `stream()` 或 `transform()`。
- <span id="inherited-BaseChatPromptTemplate-assign-8"></span>[`assign`](https://reference.langchain.com/javascript/langchain-core/prompts/BaseChatPromptTemplate/assign) → `Runnable`。 给该 Runnable 的字典输出添加字段，并返回新的 Runnable。
- <span id="inherited-BaseChatPromptTemplate-asTool-9"></span>[`asTool`](https://reference.langchain.com/javascript/langchain-core/prompts/BaseChatPromptTemplate/asTool) → `RunnableToolLike<InteropZodType<ToolCall<string, Record<string, any>> | T>, ChatPromptValueInterface>`。 将 Runnable 转为工具，返回一个新的 `RunnableToolLike` 实例，其中包含该 Runnable、名称、描述和模式。
- <span id="inherited-BaseChatPromptTemplate-batch-10"></span>[`batch`](https://reference.langchain.com/javascript/langchain-core/prompts/BaseChatPromptTemplate/batch) → `Promise<ChatPromptValueInterface[]>`。 `batch()` 的默认实现会调用 `invoke()` N 次。如果子类有更高效的批处理方式，应覆盖此方法。
- <span id="inherited-BaseChatPromptTemplate-format-11"></span>[`format`](https://reference.langchain.com/javascript/langchain-core/prompts/BaseChatPromptTemplate/format) → `Promise<string>`。 根据输入值格式化提示词。
- <span id="inherited-BaseChatPromptTemplate-formatMessages-12"></span>[`formatMessages`](https://reference.langchain.com/javascript/langchain-core/prompts/BaseChatPromptTemplate/formatMessages) → `Promise<BaseMessage<MessageStructure<MessageToolSet>, MessageType>[]>`。
- <span id="inherited-BaseChatPromptTemplate-formatPromptValue-13"></span>[`formatPromptValue`](https://reference.langchain.com/javascript/langchain-core/prompts/BaseChatPromptTemplate/formatPromptValue) → `Promise<ChatPromptValueInterface>`。 根据输入值格式化提示词，并返回格式化好的提示词值。
- <span id="inherited-BaseChatPromptTemplate-getGraph-14"></span>[`getGraph`](https://reference.langchain.com/javascript/langchain-core/prompts/BaseChatPromptTemplate/getGraph) → `Graph`。
- <span id="inherited-BaseChatPromptTemplate-getName-15"></span>[`getName`](https://reference.langchain.com/javascript/langchain-core/prompts/BaseChatPromptTemplate/getName) → `string`。
- <span id="inherited-BaseChatPromptTemplate-invoke-16"></span>[`invoke`](https://reference.langchain.com/javascript/langchain-core/prompts/BaseChatPromptTemplate/invoke) → `Promise<ChatPromptValueInterface>`。 使用提供的输入和选项调用提示词模板。
- <span id="inherited-BaseChatPromptTemplate-mergePartialAndUserVariables-17"></span>[`mergePartialAndUserVariables`](https://reference.langchain.com/javascript/langchain-core/prompts/BaseChatPromptTemplate/mergePartialAndUserVariables) → `Promise<InputValues<PartialVariableName | Extract<keyof RunInput, string>>>`。 合并预填变量和用户传入的变量。
- <span id="inherited-BaseChatPromptTemplate-partial-18"></span>[`partial`](https://reference.langchain.com/javascript/langchain-core/prompts/BaseChatPromptTemplate/partial) → `Promise<BasePromptTemplate<RunInput, ChatPromptValueInterface, PartialVariableName>>`。
- <span id="inherited-BaseChatPromptTemplate-pick-19"></span>[`pick`](https://reference.langchain.com/javascript/langchain-core/prompts/BaseChatPromptTemplate/pick) → `Runnable`。 从该 Runnable 的字典输出中选取指定键，并返回新的 Runnable。
- <span id="inherited-BaseChatPromptTemplate-pipe-20"></span>[`pipe`](https://reference.langchain.com/javascript/langchain-core/prompts/BaseChatPromptTemplate/pipe) → `Runnable<RunInput, Exclude<NewRunOutput, Error>>`。 创建一个按顺序执行的 Runnable 序列，将一个 Runnable 的输出传给下一个 Runnable 或兼容对象。
- <span id="inherited-BaseChatPromptTemplate-stream-21"></span>[`stream`](https://reference.langchain.com/javascript/langchain-core/prompts/BaseChatPromptTemplate/stream) → `Promise<IterableReadableStream<ChatPromptValueInterface>>`。 以流式方式逐块返回输出。
- <span id="inherited-BaseChatPromptTemplate-streamEvents-22"></span>[`streamEvents`](https://reference.langchain.com/javascript/langchain-core/prompts/BaseChatPromptTemplate/streamEvents) → `IterableReadableStream<StreamEvent>`。 生成由 Runnable 内部各步骤发出的事件流。
- <span id="inherited-BaseChatPromptTemplate-streamLog-23"></span>[`streamLog`](https://reference.langchain.com/javascript/langchain-core/prompts/BaseChatPromptTemplate/streamLog) → `AsyncGenerator<RunLogPatch>`。 以流式方式返回 Runnable 向回调系统报告的全部输出，包括 LLM、检索器和工具等组件的内部运行。输出是 `Log` 对象，其中包含一组 JSON Patch 操作，记录每一步的状态变化和运行的最终状态。按顺序应用这些操作即可重建状态。
- <span id="inherited-BaseChatPromptTemplate-toJSON-24"></span>[`toJSON`](https://reference.langchain.com/javascript/langchain-core/prompts/BaseChatPromptTemplate/toJSON) → `Serialized`。
- <span id="inherited-BaseChatPromptTemplate-toJSONNotImplemented-25"></span>[`toJSONNotImplemented`](https://reference.langchain.com/javascript/langchain-core/prompts/BaseChatPromptTemplate/toJSONNotImplemented) → `SerializedNotImplemented`。
- <span id="inherited-BaseChatPromptTemplate-transform-26"></span>[`transform`](https://reference.langchain.com/javascript/langchain-core/prompts/BaseChatPromptTemplate/transform) → `AsyncGenerator<ChatPromptValueInterface>`。 `transform()` 的默认实现会先缓冲输入，再调用 `stream()`。如果子类能在输入尚未生成完毕时就开始输出，应覆盖此方法。
- <span id="inherited-BaseChatPromptTemplate-withConfig-27"></span>[`withConfig`](https://reference.langchain.com/javascript/langchain-core/prompts/BaseChatPromptTemplate/withConfig) → `Runnable<RunInput, ChatPromptValueInterface, RunnableConfig<Record<string, any>>>`。 将配置绑定到 Runnable 并返回新的 Runnable。
- <span id="inherited-BaseChatPromptTemplate-withFallbacks-28"></span>[`withFallbacks`](https://reference.langchain.com/javascript/langchain-core/prompts/BaseChatPromptTemplate/withFallbacks) → `RunnableWithFallbacks<RunInput, ChatPromptValueInterface>`。 基于当前 Runnable 创建一个新的 Runnable。第一次调用失败时，它会尝试调用传入的备用 Runnable。
- <span id="inherited-BaseChatPromptTemplate-withListeners-29"></span>[`withListeners`](https://reference.langchain.com/javascript/langchain-core/prompts/BaseChatPromptTemplate/withListeners) → `Runnable<RunInput, ChatPromptValueInterface, RunnableConfig<Record<string, any>>>`。 将生命周期监听器绑定到 Runnable，并返回新的 Runnable。`Run` 对象记录本次运行的 `id`、`type`、`input`、`output`、`error`、`startTime`、`endTime`，以及为本次运行添加的标签和元数据。
- <span id="inherited-BaseChatPromptTemplate-withRetry-30"></span>[`withRetry`](https://reference.langchain.com/javascript/langchain-core/prompts/BaseChatPromptTemplate/withRetry) → `RunnableRetry<RunInput, ChatPromptValueInterface, RunnableConfig<Record<string, any>>>`。 给现有 Runnable 添加重试逻辑。
- <span id="inherited-BaseChatPromptTemplate-isRunnable-31"></span>[`isRunnable`](https://reference.langchain.com/javascript/langchain-core/prompts/BaseChatPromptTemplate/isRunnable) → `thing is Runnable<any, any, RunnableConfig<Record<string, any>>>`。
- <span id="inherited-BaseChatPromptTemplate-lc_name-32"></span>[`lc_name`](https://reference.langchain.com/javascript/langchain-core/prompts/BaseChatPromptTemplate/lc_name) → `string`。 可序列化对象的名称。可通过覆盖该方法提供别名，或在代码压缩后保留序列化模块的名称。为支持加载逻辑，此方法设计为静态方法。

### 继承自 [`BasePromptTemplate`](https://reference.langchain.com/javascript/langchain-core/prompts/BasePromptTemplate) {#inherited-BasePromptTemplate}

#### 属性 {#inherited-BasePromptTemplate-properties}

- <span id="inherited-BasePromptTemplate-inputVariables-0"></span>[`inputVariables`](https://reference.langchain.com/javascript/langchain-core/prompts/BasePromptTemplate/inputVariables)：`Extract<keyof RunInput, string>[]`。 提示词模板所需的变量名列表。
- <span id="inherited-BasePromptTemplate-lc_kwargs-1"></span>[`lc_kwargs`](https://reference.langchain.com/javascript/langchain-core/prompts/BasePromptTemplate/lc_kwargs)：`SerializedFields`。
- <span id="inherited-BasePromptTemplate-lc_namespace-2"></span>[`lc_namespace`](https://reference.langchain.com/javascript/langchain-core/prompts/BasePromptTemplate/lc_namespace)：`string[]`。 包含该类的模块路径，例如 `["langchain", "llms"]`。通常应与导出该类的入口路径一致。
- <span id="inherited-BasePromptTemplate-lc_runnable-3"></span>[`lc_runnable`](https://reference.langchain.com/javascript/langchain-core/prompts/BasePromptTemplate/lc_runnable)：`boolean`。
- <span id="inherited-BasePromptTemplate-lc_serializable-4"></span>[`lc_serializable`](https://reference.langchain.com/javascript/langchain-core/prompts/BasePromptTemplate/lc_serializable)：`boolean`。
- <span id="inherited-BasePromptTemplate-metadata-5"></span>[`metadata`](https://reference.langchain.com/javascript/langchain-core/prompts/BasePromptTemplate/metadata)：`Record<string, unknown>`。 用于追踪的元数据。
- <span id="inherited-BasePromptTemplate-name-6"></span>[`name`](https://reference.langchain.com/javascript/langchain-core/prompts/BasePromptTemplate/name)：`string`。
- <span id="inherited-BasePromptTemplate-outputParser-7"></span>[`outputParser`](https://reference.langchain.com/javascript/langchain-core/prompts/BasePromptTemplate/outputParser)：`BaseOutputParser<unknown>`。 指定如何解析 LLM 根据格式化后的提示词生成的输出。
- <span id="inherited-BasePromptTemplate-partialVariables-8"></span>[`partialVariables`](https://reference.langchain.com/javascript/langchain-core/prompts/BasePromptTemplate/partialVariables)：`PartialValues<PartialVariableName>`。 预先填入的变量。
- <span id="inherited-BasePromptTemplate-PromptValueReturnType-9"></span>[`PromptValueReturnType`](https://reference.langchain.com/javascript/langchain-core/prompts/BasePromptTemplate/PromptValueReturnType)：`RunOutput`。
- <span id="inherited-BasePromptTemplate-tags-10"></span>[`tags`](https://reference.langchain.com/javascript/langchain-core/prompts/BasePromptTemplate/tags)：`string[]`。 用于追踪的标签。
- <span id="inherited-BasePromptTemplate-lc_aliases-11"></span>[`lc_aliases`](https://reference.langchain.com/javascript/langchain-core/prompts/BasePromptTemplate/lc_aliases)：`__type | undefined`。
- <span id="inherited-BasePromptTemplate-lc_attributes-12"></span>[`lc_attributes`](https://reference.langchain.com/javascript/langchain-core/prompts/BasePromptTemplate/lc_attributes)：`SerializedFields | undefined`。
- <span id="inherited-BasePromptTemplate-lc_id-13"></span>[`lc_id`](https://reference.langchain.com/javascript/langchain-core/prompts/BasePromptTemplate/lc_id)：`string[]`。
- <span id="inherited-BasePromptTemplate-lc_secrets-14"></span>[`lc_secrets`](https://reference.langchain.com/javascript/langchain-core/prompts/BasePromptTemplate/lc_secrets)：`__type | undefined`。
- <span id="inherited-BasePromptTemplate-lc_serializable_keys-15"></span>[`lc_serializable_keys`](https://reference.langchain.com/javascript/langchain-core/prompts/BasePromptTemplate/lc_serializable_keys)：`string[] | undefined`。

#### 方法 {#inherited-BasePromptTemplate-methods}

- <span id="inherited-BasePromptTemplate-_batchWithConfig-0"></span>[`_batchWithConfig`](https://reference.langchain.com/javascript/langchain-core/prompts/BasePromptTemplate/_batchWithConfig) → `Promise<Error | RunOutput[]>`。 处理 Runnable 批量执行和配置的内部方法。接受函数、输入值和可选配置，并返回一个解析为输出值的 Promise。
- <span id="inherited-BasePromptTemplate-_callWithConfig-1"></span>[`_callWithConfig`](https://reference.langchain.com/javascript/langchain-core/prompts/BasePromptTemplate/_callWithConfig) → `Promise<RunOutput>`。
- <span id="inherited-BasePromptTemplate-_getOptionsList-2"></span>[`_getOptionsList`](https://reference.langchain.com/javascript/langchain-core/prompts/BasePromptTemplate/_getOptionsList) → `Partial<O>[]`。
- <span id="inherited-BasePromptTemplate-_getPromptType-3"></span>[`_getPromptType`](https://reference.langchain.com/javascript/langchain-core/prompts/BasePromptTemplate/_getPromptType) → `string`。 返回能够唯一标识此类提示词模板的字符串类型键。
- <span id="inherited-BasePromptTemplate-_separateRunnableConfigFromCallOptions-4"></span>[`_separateRunnableConfigFromCallOptions`](https://reference.langchain.com/javascript/langchain-core/prompts/BasePromptTemplate/_separateRunnableConfigFromCallOptions) → `[RunnableConfig<Record<string, any>>, Omit<Partial<RunnableConfig<Record<string, any>>>, keyof RunnableConfig<Record<string, any>>>]`。
- <span id="inherited-BasePromptTemplate-_streamIterator-5"></span>[`_streamIterator`](https://reference.langchain.com/javascript/langchain-core/prompts/BasePromptTemplate/_streamIterator) → `AsyncGenerator<RunOutput>`。 默认的流式实现。支持流式输出的子类应覆盖此方法。
- <span id="inherited-BasePromptTemplate-_streamLog-6"></span>[`_streamLog`](https://reference.langchain.com/javascript/langchain-core/prompts/BasePromptTemplate/_streamLog) → `AsyncGenerator<RunLogPatch>`。
- <span id="inherited-BasePromptTemplate-_transformStreamWithConfig-7"></span>[`_transformStreamWithConfig`](https://reference.langchain.com/javascript/langchain-core/prompts/BasePromptTemplate/_transformStreamWithConfig) → `AsyncGenerator<O>`。 辅助方法：将输入值的迭代器转换为输出值的迭代器，并支持回调。可用于在 Runnable 子类中实现 `stream()` 或 `transform()`。
- <span id="inherited-BasePromptTemplate-assign-8"></span>[`assign`](https://reference.langchain.com/javascript/langchain-core/prompts/BasePromptTemplate/assign) → `Runnable`。 给该 Runnable 的字典输出添加字段，并返回新的 Runnable。
- <span id="inherited-BasePromptTemplate-asTool-9"></span>[`asTool`](https://reference.langchain.com/javascript/langchain-core/prompts/BasePromptTemplate/asTool) → `RunnableToolLike<InteropZodType<ToolCall<string, Record<string, any>> | T>, RunOutput>`。 将 Runnable 转为工具，返回一个新的 `RunnableToolLike` 实例，其中包含该 Runnable、名称、描述和模式。
- <span id="inherited-BasePromptTemplate-batch-10"></span>[`batch`](https://reference.langchain.com/javascript/langchain-core/prompts/BasePromptTemplate/batch) → `Promise<RunOutput[]>`。 `batch()` 的默认实现会调用 `invoke()` N 次。如果子类有更高效的批处理方式，应覆盖此方法。
- <span id="inherited-BasePromptTemplate-format-11"></span>[`format`](https://reference.langchain.com/javascript/langchain-core/prompts/BasePromptTemplate/format) → `Promise<string>`。 根据输入值格式化提示词。
- <span id="inherited-BasePromptTemplate-formatPromptValue-12"></span>[`formatPromptValue`](https://reference.langchain.com/javascript/langchain-core/prompts/BasePromptTemplate/formatPromptValue) → `Promise<RunOutput>`。 根据输入值格式化提示词，并返回格式化好的提示词值。
- <span id="inherited-BasePromptTemplate-getGraph-13"></span>[`getGraph`](https://reference.langchain.com/javascript/langchain-core/prompts/BasePromptTemplate/getGraph) → `Graph`。
- <span id="inherited-BasePromptTemplate-getName-14"></span>[`getName`](https://reference.langchain.com/javascript/langchain-core/prompts/BasePromptTemplate/getName) → `string`。
- <span id="inherited-BasePromptTemplate-invoke-15"></span>[`invoke`](https://reference.langchain.com/javascript/langchain-core/prompts/BasePromptTemplate/invoke) → `Promise<RunOutput>`。 使用提供的输入和选项调用提示词模板。
- <span id="inherited-BasePromptTemplate-mergePartialAndUserVariables-16"></span>[`mergePartialAndUserVariables`](https://reference.langchain.com/javascript/langchain-core/prompts/BasePromptTemplate/mergePartialAndUserVariables) → `Promise<InputValues<PartialVariableName | Extract<keyof RunInput, string>>>`。 合并预填变量和用户传入的变量。
- <span id="inherited-BasePromptTemplate-partial-17"></span>[`partial`](https://reference.langchain.com/javascript/langchain-core/prompts/BasePromptTemplate/partial) → `Promise<BasePromptTemplate<RunInput, RunOutput, PartialVariableName>>`。
- <span id="inherited-BasePromptTemplate-pick-18"></span>[`pick`](https://reference.langchain.com/javascript/langchain-core/prompts/BasePromptTemplate/pick) → `Runnable`。 从该 Runnable 的字典输出中选取指定键，并返回新的 Runnable。
- <span id="inherited-BasePromptTemplate-pipe-19"></span>[`pipe`](https://reference.langchain.com/javascript/langchain-core/prompts/BasePromptTemplate/pipe) → `Runnable<RunInput, Exclude<NewRunOutput, Error>>`。 创建一个按顺序执行的 Runnable 序列，将一个 Runnable 的输出传给下一个 Runnable 或兼容对象。
- <span id="inherited-BasePromptTemplate-stream-20"></span>[`stream`](https://reference.langchain.com/javascript/langchain-core/prompts/BasePromptTemplate/stream) → `Promise<IterableReadableStream<RunOutput>>`。 以流式方式逐块返回输出。
- <span id="inherited-BasePromptTemplate-streamEvents-21"></span>[`streamEvents`](https://reference.langchain.com/javascript/langchain-core/prompts/BasePromptTemplate/streamEvents) → `IterableReadableStream<StreamEvent>`。 生成由 Runnable 内部各步骤发出的事件流。
- <span id="inherited-BasePromptTemplate-streamLog-22"></span>[`streamLog`](https://reference.langchain.com/javascript/langchain-core/prompts/BasePromptTemplate/streamLog) → `AsyncGenerator<RunLogPatch>`。 以流式方式返回 Runnable 向回调系统报告的全部输出，包括 LLM、检索器和工具等组件的内部运行。输出是 `Log` 对象，其中包含一组 JSON Patch 操作，记录每一步的状态变化和运行的最终状态。按顺序应用这些操作即可重建状态。
- <span id="inherited-BasePromptTemplate-toJSON-23"></span>[`toJSON`](https://reference.langchain.com/javascript/langchain-core/prompts/BasePromptTemplate/toJSON) → `Serialized`。
- <span id="inherited-BasePromptTemplate-toJSONNotImplemented-24"></span>[`toJSONNotImplemented`](https://reference.langchain.com/javascript/langchain-core/prompts/BasePromptTemplate/toJSONNotImplemented) → `SerializedNotImplemented`。
- <span id="inherited-BasePromptTemplate-transform-25"></span>[`transform`](https://reference.langchain.com/javascript/langchain-core/prompts/BasePromptTemplate/transform) → `AsyncGenerator<RunOutput>`。 `transform()` 的默认实现会先缓冲输入，再调用 `stream()`。如果子类能在输入尚未生成完毕时就开始输出，应覆盖此方法。
- <span id="inherited-BasePromptTemplate-withConfig-26"></span>[`withConfig`](https://reference.langchain.com/javascript/langchain-core/prompts/BasePromptTemplate/withConfig) → `Runnable<RunInput, RunOutput, RunnableConfig<Record<string, any>>>`。 将配置绑定到 Runnable 并返回新的 Runnable。
- <span id="inherited-BasePromptTemplate-withFallbacks-27"></span>[`withFallbacks`](https://reference.langchain.com/javascript/langchain-core/prompts/BasePromptTemplate/withFallbacks) → `RunnableWithFallbacks<RunInput, RunOutput>`。 基于当前 Runnable 创建一个新的 Runnable。第一次调用失败时，它会尝试调用传入的备用 Runnable。
- <span id="inherited-BasePromptTemplate-withListeners-28"></span>[`withListeners`](https://reference.langchain.com/javascript/langchain-core/prompts/BasePromptTemplate/withListeners) → `Runnable<RunInput, RunOutput, RunnableConfig<Record<string, any>>>`。 将生命周期监听器绑定到 Runnable，并返回新的 Runnable。`Run` 对象记录本次运行的 `id`、`type`、`input`、`output`、`error`、`startTime`、`endTime`，以及为本次运行添加的标签和元数据。
- <span id="inherited-BasePromptTemplate-withRetry-29"></span>[`withRetry`](https://reference.langchain.com/javascript/langchain-core/prompts/BasePromptTemplate/withRetry) → `RunnableRetry<RunInput, RunOutput, RunnableConfig<Record<string, any>>>`。 给现有 Runnable 添加重试逻辑。
- <span id="inherited-BasePromptTemplate-isRunnable-30"></span>[`isRunnable`](https://reference.langchain.com/javascript/langchain-core/prompts/BasePromptTemplate/isRunnable) → `thing is Runnable<any, any, RunnableConfig<Record<string, any>>>`。
- <span id="inherited-BasePromptTemplate-lc_name-31"></span>[`lc_name`](https://reference.langchain.com/javascript/langchain-core/prompts/BasePromptTemplate/lc_name) → `string`。 可序列化对象的名称。可通过覆盖该方法提供别名，或在代码压缩后保留序列化模块的名称。为支持加载逻辑，此方法设计为静态方法。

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
