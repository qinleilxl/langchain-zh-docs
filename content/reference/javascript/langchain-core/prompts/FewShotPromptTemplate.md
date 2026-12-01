---
title: FewShotPromptTemplate
kind: class
source: https://reference.langchain.com/javascript/langchain-core/prompts/FewShotPromptTemplate
descriptionZh: "包含少样本示例的提示词模板。"
status: translated
qualifiedName: "@langchain/core/prompts/FewShotPromptTemplate"
version: 1.4.1
since: 1.4
sourceDate: 2026-11-15
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/prompts/few_shot.ts#L106
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

包含少样本示例的提示词模板。

## 签名 {#signature}

```typescript
class FewShotPromptTemplate
```

## 基类 {#bases}

`BaseStringPromptTemplate`

## 示例 {#examples}

```typescript
const examplePrompt = PromptTemplate.fromTemplate(
  "Input: {input}\nOutput: {output}",
);

const exampleSelector = await SemanticSimilarityExampleSelector.fromExamples(
  [
    { input: "happy", output: "sad" },
    { input: "tall", output: "short" },
    { input: "energetic", output: "lethargic" },
    { input: "sunny", output: "gloomy" },
    { input: "windy", output: "calm" },
  ],
  new OpenAIEmbeddings(),
  HNSWLib,
  { k: 1 },
);

const dynamicPrompt = new FewShotPromptTemplate({
  exampleSelector,
  examplePrompt,
  prefix: "Give the antonym of every input",
  suffix: "Input: {adjective}\nOutput:",
  inputVariables: ["adjective"],
});

// Format the dynamic prompt with the input 'rainy'
console.log(await dynamicPrompt.format({ adjective: "rainy" }));
```

## 构造函数 {#constructors}

### [`constructor`](https://reference.langchain.com/javascript/langchain-core/prompts/FewShotPromptTemplate/constructor) {#member-constructor-0}

返回类型：`FewShotPromptTemplate`。

## 属性 {#properties}

### `examplePrompt` {#member-examplePrompt-0}

类型：`PromptTemplate`。

用于格式化单个示例的 `PromptTemplate`。

相关类型：[`PromptTemplate`](https://reference.langchain.com/javascript/langchain-core/prompts/PromptTemplate)。

### `examples` {#member-examples-1}

类型：`InputValues[]`。

要格式化到提示词中的示例。此项和 `exampleSelector` 必须二选一。

相关类型：[`InputValues`](https://reference.langchain.com/javascript/langchain-core/utils/types/InputValues)。

### `exampleSelector` {#member-exampleSelector-2}

类型：`BaseExampleSelector`。

选择要格式化到提示词中的示例的 `BaseExampleSelector`。此项和 `examples` 必须二选一。

相关类型：[`BaseExampleSelector`](https://reference.langchain.com/javascript/langchain-core/example_selectors/BaseExampleSelector)。

### `exampleSeparator` {#member-exampleSeparator-3}

类型：`string`。

连接前缀、示例和后缀时使用的分隔符。

### `inputVariables` {#member-inputVariables-4}

类型：`string[]`。

提示词模板所需的变量名列表。

### `lc_kwargs` {#member-lc_kwargs-5}

类型：`SerializedFields`。

### `lc_namespace` {#member-lc_namespace-6}

类型：`string[]`。

包含该类的模块路径，例如 `["langchain", "llms"]`。通常应与导出该类的入口路径一致。

### `lc_runnable` {#member-lc_runnable-7}

类型：`boolean`。

### `lc_serializable` {#member-lc_serializable-8}

类型：`boolean`。

### `metadata` {#member-metadata-9}

类型：`Record<string, unknown>`。

用于追踪的元数据。

相关类型：[`Record`](https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type)、[`unknown`](https://reference.langchain.com/javascript/langchain-community/document_loaders/fs/notion/NotionLoader/unknown)。

### `name` {#member-name-10}

类型：`string`。

### `outputParser` {#member-outputParser-11}

类型：`BaseOutputParser<unknown>`。

指定如何解析 LLM 根据格式化后的提示词生成的输出。

相关类型：[`BaseOutputParser`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseOutputParser)、[`unknown`](https://reference.langchain.com/javascript/langchain-community/document_loaders/fs/notion/NotionLoader/unknown)。

### `partialVariables` {#member-partialVariables-12}

类型：`PartialValues<PartialVariableName>`。

预先填入的变量。

相关类型：[`PartialValues`](https://reference.langchain.com/javascript/langchain-core/utils/types/PartialValues)。

### `prefix` {#member-prefix-13}

类型：`string`。

放在示例之前的提示词模板字符串。

### `PromptValueReturnType` {#member-PromptValueReturnType-14}

类型：`StringPromptValueInterface`。

相关类型：[`StringPromptValueInterface`](https://reference.langchain.com/javascript/langchain-core/prompt_values/StringPromptValueInterface)。

### `suffix` {#member-suffix-15}

类型：`string`。

放在示例之后的提示词模板字符串。

### `tags` {#member-tags-16}

类型：`string[]`。

用于追踪的标签。

### `templateFormat` {#member-templateFormat-17}

类型：`TemplateFormat`。

提示词模板的格式。此处使用 `f-string`。

相关类型：[`TemplateFormat`](https://reference.langchain.com/javascript/langchain-core/prompts/TemplateFormat)。

### `validateTemplate` {#member-validateTemplate-18}

类型：`boolean`。

是否在初始化时尝试验证模板。

### `lc_aliases` {#member-lc_aliases-19}

类型：`__type | undefined`。

相关类型：[`type`](https://reference.langchain.com/javascript/langchain-core/utils/json_schema/JsonSchema7StringType/type)。

### `lc_attributes` {#member-lc_attributes-20}

类型：`SerializedFields | undefined`。

### `lc_id` {#member-lc_id-21}

类型：`string[]`。

### `lc_secrets` {#member-lc_secrets-22}

类型：`__type | undefined`。

相关类型：[`type`](https://reference.langchain.com/javascript/langchain-core/utils/json_schema/JsonSchema7StringType/type)。

### `lc_serializable_keys` {#member-lc_serializable_keys-23}

类型：`string[] | undefined`。

## 方法 {#methods}

### [`_batchWithConfig`](https://reference.langchain.com/javascript/langchain-core/prompts/FewShotPromptTemplate/_batchWithConfig) {#member-_batchWithConfig-0}

返回类型：`Promise<Error | StringPromptValueInterface[]>`。

处理 Runnable 批量执行和配置的内部方法。接受函数、输入值和可选配置，并返回一个解析为输出值的 Promise。

### [`_callWithConfig`](https://reference.langchain.com/javascript/langchain-core/prompts/FewShotPromptTemplate/_callWithConfig) {#member-_callWithConfig-1}

返回类型：`Promise<StringPromptValueInterface>`。

### [`_getOptionsList`](https://reference.langchain.com/javascript/langchain-core/prompts/FewShotPromptTemplate/_getOptionsList) {#member-_getOptionsList-2}

返回类型：`Partial<O>[]`。

### [`_getPromptType`](https://reference.langchain.com/javascript/langchain-core/prompts/FewShotPromptTemplate/_getPromptType) {#member-_getPromptType-3}

返回类型：`"few_shot"`。

返回能够唯一标识此类提示词模板的字符串类型键。

### [`_separateRunnableConfigFromCallOptions`](https://reference.langchain.com/javascript/langchain-core/prompts/FewShotPromptTemplate/_separateRunnableConfigFromCallOptions) {#member-_separateRunnableConfigFromCallOptions-4}

返回类型：`[RunnableConfig<Record<string, any>>, Omit<Partial<RunnableConfig<Record<string, any>>>, keyof RunnableConfig<Record<string, any>>>]`。

### [`_streamIterator`](https://reference.langchain.com/javascript/langchain-core/prompts/FewShotPromptTemplate/_streamIterator) {#member-_streamIterator-5}

返回类型：`AsyncGenerator<StringPromptValueInterface>`。

默认的流式实现。支持流式输出的子类应覆盖此方法。

### [`_streamLog`](https://reference.langchain.com/javascript/langchain-core/prompts/FewShotPromptTemplate/_streamLog) {#member-_streamLog-6}

返回类型：`AsyncGenerator<RunLogPatch>`。

### [`_transformStreamWithConfig`](https://reference.langchain.com/javascript/langchain-core/prompts/FewShotPromptTemplate/_transformStreamWithConfig) {#member-_transformStreamWithConfig-7}

返回类型：`AsyncGenerator<O>`。

辅助方法：将输入值的迭代器转换为输出值的迭代器，并支持回调。可用于在 Runnable 子类中实现 `stream()` 或 `transform()`。

### [`assign`](https://reference.langchain.com/javascript/langchain-core/prompts/FewShotPromptTemplate/assign) {#member-assign-8}

返回类型：`Runnable`。

给该 Runnable 的字典输出添加字段，并返回新的 Runnable。

### [`asTool`](https://reference.langchain.com/javascript/langchain-core/prompts/FewShotPromptTemplate/asTool) {#member-asTool-9}

返回类型：`RunnableToolLike<InteropZodType<ToolCall<string, Record<string, any>> | T>, StringPromptValueInterface>`。

将 Runnable 转为工具，返回一个新的 `RunnableToolLike` 实例，其中包含该 Runnable、名称、描述和模式。

### [`batch`](https://reference.langchain.com/javascript/langchain-core/prompts/FewShotPromptTemplate/batch) {#member-batch-10}

返回类型：`Promise<StringPromptValueInterface[]>`。

`batch()` 的默认实现会调用 `invoke()` N 次。如果子类有更高效的批处理方式，应覆盖此方法。

### [`format`](https://reference.langchain.com/javascript/langchain-core/prompts/FewShotPromptTemplate/format) {#member-format-11}

返回类型：`Promise<string>`。

用传入的值格式化提示词。

### [`formatPromptValue`](https://reference.langchain.com/javascript/langchain-core/prompts/FewShotPromptTemplate/formatPromptValue) {#member-formatPromptValue-12}

返回类型：`Promise<StringPromptValueInterface>`。

根据输入值格式化提示词，并返回格式化好的提示词值。

### [`getGraph`](https://reference.langchain.com/javascript/langchain-core/prompts/FewShotPromptTemplate/getGraph) {#member-getGraph-13}

返回类型：`Graph`。

### [`getName`](https://reference.langchain.com/javascript/langchain-core/prompts/FewShotPromptTemplate/getName) {#member-getName-14}

返回类型：`string`。

### [`invoke`](https://reference.langchain.com/javascript/langchain-core/prompts/FewShotPromptTemplate/invoke) {#member-invoke-15}

返回类型：`Promise<StringPromptValueInterface>`。

使用提供的输入和选项调用提示词模板。

### [`mergePartialAndUserVariables`](https://reference.langchain.com/javascript/langchain-core/prompts/FewShotPromptTemplate/mergePartialAndUserVariables) {#member-mergePartialAndUserVariables-16}

返回类型：`Promise<InputValues<any>>`。

合并预填变量和用户传入的变量。

### [`partial`](https://reference.langchain.com/javascript/langchain-core/prompts/FewShotPromptTemplate/partial) {#member-partial-17}

返回类型：`Promise<FewShotPromptTemplate>`。

### [`pick`](https://reference.langchain.com/javascript/langchain-core/prompts/FewShotPromptTemplate/pick) {#member-pick-18}

返回类型：`Runnable`。

从该 Runnable 的字典输出中选取指定键，并返回新的 Runnable。

### [`pipe`](https://reference.langchain.com/javascript/langchain-core/prompts/FewShotPromptTemplate/pipe) {#member-pipe-19}

返回类型：`Runnable<any, Exclude<NewRunOutput, Error>>`。

创建一个按顺序执行的 Runnable 序列，将一个 Runnable 的输出传给下一个 Runnable 或兼容对象。

### [`serialize`](https://reference.langchain.com/javascript/langchain-core/prompts/FewShotPromptTemplate/serialize) {#member-serialize-20}

返回类型：`SerializedFewShotTemplate`。

### [`stream`](https://reference.langchain.com/javascript/langchain-core/prompts/FewShotPromptTemplate/stream) {#member-stream-21}

返回类型：`Promise<IterableReadableStream<StringPromptValueInterface>>`。

以流式方式逐块返回输出。

### [`streamEvents`](https://reference.langchain.com/javascript/langchain-core/prompts/FewShotPromptTemplate/streamEvents) {#member-streamEvents-22}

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

### [`toJSON`](https://reference.langchain.com/javascript/langchain-core/prompts/FewShotPromptTemplate/toJSON) {#member-toJSON-23}

返回类型：`Serialized`。

### [`toJSONNotImplemented`](https://reference.langchain.com/javascript/langchain-core/prompts/FewShotPromptTemplate/toJSONNotImplemented) {#member-toJSONNotImplemented-24}

返回类型：`SerializedNotImplemented`。

### [`transform`](https://reference.langchain.com/javascript/langchain-core/prompts/FewShotPromptTemplate/transform) {#member-transform-25}

返回类型：`AsyncGenerator<StringPromptValueInterface>`。

`transform()` 的默认实现会先缓冲输入，再调用 `stream()`。如果子类能在输入尚未生成完毕时就开始输出，应覆盖此方法。

### [`withConfig`](https://reference.langchain.com/javascript/langchain-core/prompts/FewShotPromptTemplate/withConfig) {#member-withConfig-26}

返回类型：`Runnable<any, StringPromptValueInterface, RunnableConfig<Record<string, any>>>`。

将配置绑定到 Runnable 并返回新的 Runnable。

### [`withFallbacks`](https://reference.langchain.com/javascript/langchain-core/prompts/FewShotPromptTemplate/withFallbacks) {#member-withFallbacks-27}

返回类型：`RunnableWithFallbacks<any, StringPromptValueInterface>`。

基于当前 Runnable 创建一个新的 Runnable。第一次调用失败时，它会尝试调用传入的备用 Runnable。

### [`withListeners`](https://reference.langchain.com/javascript/langchain-core/prompts/FewShotPromptTemplate/withListeners) {#member-withListeners-28}

返回类型：`Runnable<any, StringPromptValueInterface, RunnableConfig<Record<string, any>>>`。

将生命周期监听器绑定到 Runnable，并返回新的 Runnable。`Run` 对象记录本次运行的 `id`、`type`、`input`、`output`、`error`、`startTime`、`endTime`，以及为本次运行添加的标签和元数据。

### [`withRetry`](https://reference.langchain.com/javascript/langchain-core/prompts/FewShotPromptTemplate/withRetry) {#member-withRetry-29}

返回类型：`RunnableRetry<any, StringPromptValueInterface, RunnableConfig<Record<string, any>>>`。

给现有 Runnable 添加重试逻辑。

### [`deserialize`](https://reference.langchain.com/javascript/langchain-core/prompts/FewShotPromptTemplate/deserialize) {#member-deserialize-30}

返回类型：`Promise<FewShotPromptTemplate>`。

### [`isRunnable`](https://reference.langchain.com/javascript/langchain-core/prompts/FewShotPromptTemplate/isRunnable) {#member-isRunnable-31}

返回类型：`thing is Runnable<any, any, RunnableConfig<Record<string, any>>>`。

### [`lc_name`](https://reference.langchain.com/javascript/langchain-core/prompts/FewShotPromptTemplate/lc_name) {#member-lc_name-32}

返回类型：`string`。

可序列化对象的名称。可通过覆盖该方法提供别名，或在代码压缩后保留序列化模块的名称。为支持加载逻辑，此方法设计为静态方法。

### [`streamLog`](https://reference.langchain.com/javascript/langchain-core/prompts/FewShotPromptTemplate/streamLog) {#member-streamLog-33}

返回类型：`AsyncGenerator<RunLogPatch>`。

**已弃用。**

以流式方式返回 Runnable 向回调系统报告的全部输出，包括 LLM、检索器和工具等组件的内部运行。输出是 `Log` 对象，其中包含一组 JSON Patch 操作，记录每一步的状态变化和运行的最终状态。按顺序应用这些操作即可重建状态。

## 继承的成员 {#inherited-members}

### 继承自 [`BaseStringPromptTemplate`](https://reference.langchain.com/javascript/langchain-core/prompts/BaseStringPromptTemplate) {#inherited-BaseStringPromptTemplate}

#### 属性 {#inherited-BaseStringPromptTemplate-properties}

- <span id="inherited-BaseStringPromptTemplate-inputVariables-0"></span>[`inputVariables`](https://reference.langchain.com/javascript/langchain-core/prompts/BaseStringPromptTemplate/inputVariables)：`Extract<keyof RunInput, string>[]`。 提示词模板所需的变量名列表。
- <span id="inherited-BaseStringPromptTemplate-lc_kwargs-1"></span>[`lc_kwargs`](https://reference.langchain.com/javascript/langchain-core/prompts/BaseStringPromptTemplate/lc_kwargs)：`SerializedFields`。
- <span id="inherited-BaseStringPromptTemplate-lc_namespace-2"></span>[`lc_namespace`](https://reference.langchain.com/javascript/langchain-core/prompts/BaseStringPromptTemplate/lc_namespace)：`string[]`。 包含该类的模块路径，例如 `["langchain", "llms"]`。通常应与导出该类的入口路径一致。
- <span id="inherited-BaseStringPromptTemplate-lc_runnable-3"></span>[`lc_runnable`](https://reference.langchain.com/javascript/langchain-core/prompts/BaseStringPromptTemplate/lc_runnable)：`boolean`。
- <span id="inherited-BaseStringPromptTemplate-lc_serializable-4"></span>[`lc_serializable`](https://reference.langchain.com/javascript/langchain-core/prompts/BaseStringPromptTemplate/lc_serializable)：`boolean`。
- <span id="inherited-BaseStringPromptTemplate-metadata-5"></span>[`metadata`](https://reference.langchain.com/javascript/langchain-core/prompts/BaseStringPromptTemplate/metadata)：`Record<string, unknown>`。 用于追踪的元数据。
- <span id="inherited-BaseStringPromptTemplate-name-6"></span>[`name`](https://reference.langchain.com/javascript/langchain-core/prompts/BaseStringPromptTemplate/name)：`string`。
- <span id="inherited-BaseStringPromptTemplate-outputParser-7"></span>[`outputParser`](https://reference.langchain.com/javascript/langchain-core/prompts/BaseStringPromptTemplate/outputParser)：`BaseOutputParser<unknown>`。 指定如何解析 LLM 根据格式化后的提示词生成的输出。
- <span id="inherited-BaseStringPromptTemplate-partialVariables-8"></span>[`partialVariables`](https://reference.langchain.com/javascript/langchain-core/prompts/BaseStringPromptTemplate/partialVariables)：`PartialValues<PartialVariableName>`。 预先填入的变量。
- <span id="inherited-BaseStringPromptTemplate-PromptValueReturnType-9"></span>[`PromptValueReturnType`](https://reference.langchain.com/javascript/langchain-core/prompts/BaseStringPromptTemplate/PromptValueReturnType)：`StringPromptValueInterface`。
- <span id="inherited-BaseStringPromptTemplate-tags-10"></span>[`tags`](https://reference.langchain.com/javascript/langchain-core/prompts/BaseStringPromptTemplate/tags)：`string[]`。 用于追踪的标签。
- <span id="inherited-BaseStringPromptTemplate-lc_aliases-11"></span>[`lc_aliases`](https://reference.langchain.com/javascript/langchain-core/prompts/BaseStringPromptTemplate/lc_aliases)：`__type | undefined`。
- <span id="inherited-BaseStringPromptTemplate-lc_attributes-12"></span>[`lc_attributes`](https://reference.langchain.com/javascript/langchain-core/prompts/BaseStringPromptTemplate/lc_attributes)：`SerializedFields | undefined`。
- <span id="inherited-BaseStringPromptTemplate-lc_id-13"></span>[`lc_id`](https://reference.langchain.com/javascript/langchain-core/prompts/BaseStringPromptTemplate/lc_id)：`string[]`。
- <span id="inherited-BaseStringPromptTemplate-lc_secrets-14"></span>[`lc_secrets`](https://reference.langchain.com/javascript/langchain-core/prompts/BaseStringPromptTemplate/lc_secrets)：`__type | undefined`。
- <span id="inherited-BaseStringPromptTemplate-lc_serializable_keys-15"></span>[`lc_serializable_keys`](https://reference.langchain.com/javascript/langchain-core/prompts/BaseStringPromptTemplate/lc_serializable_keys)：`string[] | undefined`。

#### 方法 {#inherited-BaseStringPromptTemplate-methods}

- <span id="inherited-BaseStringPromptTemplate-_batchWithConfig-0"></span>[`_batchWithConfig`](https://reference.langchain.com/javascript/langchain-core/prompts/BaseStringPromptTemplate/_batchWithConfig) → `Promise<Error | StringPromptValueInterface[]>`。 处理 Runnable 批量执行和配置的内部方法。接受函数、输入值和可选配置，并返回一个解析为输出值的 Promise。
- <span id="inherited-BaseStringPromptTemplate-_callWithConfig-1"></span>[`_callWithConfig`](https://reference.langchain.com/javascript/langchain-core/prompts/BaseStringPromptTemplate/_callWithConfig) → `Promise<StringPromptValueInterface>`。
- <span id="inherited-BaseStringPromptTemplate-_getOptionsList-2"></span>[`_getOptionsList`](https://reference.langchain.com/javascript/langchain-core/prompts/BaseStringPromptTemplate/_getOptionsList) → `Partial<O>[]`。
- <span id="inherited-BaseStringPromptTemplate-_getPromptType-3"></span>[`_getPromptType`](https://reference.langchain.com/javascript/langchain-core/prompts/BaseStringPromptTemplate/_getPromptType) → `string`。 返回能够唯一标识此类提示词模板的字符串类型键。
- <span id="inherited-BaseStringPromptTemplate-_separateRunnableConfigFromCallOptions-4"></span>[`_separateRunnableConfigFromCallOptions`](https://reference.langchain.com/javascript/langchain-core/prompts/BaseStringPromptTemplate/_separateRunnableConfigFromCallOptions) → `[RunnableConfig<Record<string, any>>, Omit<Partial<RunnableConfig<Record<string, any>>>, keyof RunnableConfig<Record<string, any>>>]`。
- <span id="inherited-BaseStringPromptTemplate-_streamIterator-5"></span>[`_streamIterator`](https://reference.langchain.com/javascript/langchain-core/prompts/BaseStringPromptTemplate/_streamIterator) → `AsyncGenerator<StringPromptValueInterface>`。 默认的流式实现。支持流式输出的子类应覆盖此方法。
- <span id="inherited-BaseStringPromptTemplate-_streamLog-6"></span>[`_streamLog`](https://reference.langchain.com/javascript/langchain-core/prompts/BaseStringPromptTemplate/_streamLog) → `AsyncGenerator<RunLogPatch>`。
- <span id="inherited-BaseStringPromptTemplate-_transformStreamWithConfig-7"></span>[`_transformStreamWithConfig`](https://reference.langchain.com/javascript/langchain-core/prompts/BaseStringPromptTemplate/_transformStreamWithConfig) → `AsyncGenerator<O>`。 辅助方法：将输入值的迭代器转换为输出值的迭代器，并支持回调。可用于在 Runnable 子类中实现 `stream()` 或 `transform()`。
- <span id="inherited-BaseStringPromptTemplate-assign-8"></span>[`assign`](https://reference.langchain.com/javascript/langchain-core/prompts/BaseStringPromptTemplate/assign) → `Runnable`。 给该 Runnable 的字典输出添加字段，并返回新的 Runnable。
- <span id="inherited-BaseStringPromptTemplate-asTool-9"></span>[`asTool`](https://reference.langchain.com/javascript/langchain-core/prompts/BaseStringPromptTemplate/asTool) → `RunnableToolLike<InteropZodType<ToolCall<string, Record<string, any>> | T>, StringPromptValueInterface>`。 将 Runnable 转为工具，返回一个新的 `RunnableToolLike` 实例，其中包含该 Runnable、名称、描述和模式。
- <span id="inherited-BaseStringPromptTemplate-batch-10"></span>[`batch`](https://reference.langchain.com/javascript/langchain-core/prompts/BaseStringPromptTemplate/batch) → `Promise<StringPromptValueInterface[]>`。 `batch()` 的默认实现会调用 `invoke()` N 次。如果子类有更高效的批处理方式，应覆盖此方法。
- <span id="inherited-BaseStringPromptTemplate-format-11"></span>[`format`](https://reference.langchain.com/javascript/langchain-core/prompts/BaseStringPromptTemplate/format) → `Promise<string>`。 根据输入值格式化提示词。
- <span id="inherited-BaseStringPromptTemplate-formatPromptValue-12"></span>[`formatPromptValue`](https://reference.langchain.com/javascript/langchain-core/prompts/BaseStringPromptTemplate/formatPromptValue) → `Promise<StringPromptValueInterface>`。 根据输入值格式化提示词，并返回格式化好的提示词值。
- <span id="inherited-BaseStringPromptTemplate-getGraph-13"></span>[`getGraph`](https://reference.langchain.com/javascript/langchain-core/prompts/BaseStringPromptTemplate/getGraph) → `Graph`。
- <span id="inherited-BaseStringPromptTemplate-getName-14"></span>[`getName`](https://reference.langchain.com/javascript/langchain-core/prompts/BaseStringPromptTemplate/getName) → `string`。
- <span id="inherited-BaseStringPromptTemplate-invoke-15"></span>[`invoke`](https://reference.langchain.com/javascript/langchain-core/prompts/BaseStringPromptTemplate/invoke) → `Promise<StringPromptValueInterface>`。 使用提供的输入和选项调用提示词模板。
- <span id="inherited-BaseStringPromptTemplate-mergePartialAndUserVariables-16"></span>[`mergePartialAndUserVariables`](https://reference.langchain.com/javascript/langchain-core/prompts/BaseStringPromptTemplate/mergePartialAndUserVariables) → `Promise<InputValues<PartialVariableName | Extract<keyof RunInput, string>>>`。 合并预填变量和用户传入的变量。
- <span id="inherited-BaseStringPromptTemplate-partial-17"></span>[`partial`](https://reference.langchain.com/javascript/langchain-core/prompts/BaseStringPromptTemplate/partial) → `Promise<BasePromptTemplate<RunInput, StringPromptValueInterface, PartialVariableName>>`。
- <span id="inherited-BaseStringPromptTemplate-pick-18"></span>[`pick`](https://reference.langchain.com/javascript/langchain-core/prompts/BaseStringPromptTemplate/pick) → `Runnable`。 从该 Runnable 的字典输出中选取指定键，并返回新的 Runnable。
- <span id="inherited-BaseStringPromptTemplate-pipe-19"></span>[`pipe`](https://reference.langchain.com/javascript/langchain-core/prompts/BaseStringPromptTemplate/pipe) → `Runnable<RunInput, Exclude<NewRunOutput, Error>>`。 创建一个按顺序执行的 Runnable 序列，将一个 Runnable 的输出传给下一个 Runnable 或兼容对象。
- <span id="inherited-BaseStringPromptTemplate-stream-20"></span>[`stream`](https://reference.langchain.com/javascript/langchain-core/prompts/BaseStringPromptTemplate/stream) → `Promise<IterableReadableStream<StringPromptValueInterface>>`。 以流式方式逐块返回输出。
- <span id="inherited-BaseStringPromptTemplate-streamEvents-21"></span>[`streamEvents`](https://reference.langchain.com/javascript/langchain-core/prompts/BaseStringPromptTemplate/streamEvents) → `IterableReadableStream<StreamEvent>`。 生成由 Runnable 内部各步骤发出的事件流。
- <span id="inherited-BaseStringPromptTemplate-streamLog-22"></span>[`streamLog`](https://reference.langchain.com/javascript/langchain-core/prompts/BaseStringPromptTemplate/streamLog) → `AsyncGenerator<RunLogPatch>`。 以流式方式返回 Runnable 向回调系统报告的全部输出，包括 LLM、检索器和工具等组件的内部运行。输出是 `Log` 对象，其中包含一组 JSON Patch 操作，记录每一步的状态变化和运行的最终状态。按顺序应用这些操作即可重建状态。
- <span id="inherited-BaseStringPromptTemplate-toJSON-23"></span>[`toJSON`](https://reference.langchain.com/javascript/langchain-core/prompts/BaseStringPromptTemplate/toJSON) → `Serialized`。
- <span id="inherited-BaseStringPromptTemplate-toJSONNotImplemented-24"></span>[`toJSONNotImplemented`](https://reference.langchain.com/javascript/langchain-core/prompts/BaseStringPromptTemplate/toJSONNotImplemented) → `SerializedNotImplemented`。
- <span id="inherited-BaseStringPromptTemplate-transform-25"></span>[`transform`](https://reference.langchain.com/javascript/langchain-core/prompts/BaseStringPromptTemplate/transform) → `AsyncGenerator<StringPromptValueInterface>`。 `transform()` 的默认实现会先缓冲输入，再调用 `stream()`。如果子类能在输入尚未生成完毕时就开始输出，应覆盖此方法。
- <span id="inherited-BaseStringPromptTemplate-withConfig-26"></span>[`withConfig`](https://reference.langchain.com/javascript/langchain-core/prompts/BaseStringPromptTemplate/withConfig) → `Runnable<RunInput, StringPromptValueInterface, RunnableConfig<Record<string, any>>>`。 将配置绑定到 Runnable 并返回新的 Runnable。
- <span id="inherited-BaseStringPromptTemplate-withFallbacks-27"></span>[`withFallbacks`](https://reference.langchain.com/javascript/langchain-core/prompts/BaseStringPromptTemplate/withFallbacks) → `RunnableWithFallbacks<RunInput, StringPromptValueInterface>`。 基于当前 Runnable 创建一个新的 Runnable。第一次调用失败时，它会尝试调用传入的备用 Runnable。
- <span id="inherited-BaseStringPromptTemplate-withListeners-28"></span>[`withListeners`](https://reference.langchain.com/javascript/langchain-core/prompts/BaseStringPromptTemplate/withListeners) → `Runnable<RunInput, StringPromptValueInterface, RunnableConfig<Record<string, any>>>`。 将生命周期监听器绑定到 Runnable，并返回新的 Runnable。`Run` 对象记录本次运行的 `id`、`type`、`input`、`output`、`error`、`startTime`、`endTime`，以及为本次运行添加的标签和元数据。
- <span id="inherited-BaseStringPromptTemplate-withRetry-29"></span>[`withRetry`](https://reference.langchain.com/javascript/langchain-core/prompts/BaseStringPromptTemplate/withRetry) → `RunnableRetry<RunInput, StringPromptValueInterface, RunnableConfig<Record<string, any>>>`。 给现有 Runnable 添加重试逻辑。
- <span id="inherited-BaseStringPromptTemplate-isRunnable-30"></span>[`isRunnable`](https://reference.langchain.com/javascript/langchain-core/prompts/BaseStringPromptTemplate/isRunnable) → `thing is Runnable<any, any, RunnableConfig<Record<string, any>>>`。
- <span id="inherited-BaseStringPromptTemplate-lc_name-31"></span>[`lc_name`](https://reference.langchain.com/javascript/langchain-core/prompts/BaseStringPromptTemplate/lc_name) → `string`。 可序列化对象的名称。可通过覆盖该方法提供别名，或在代码压缩后保留序列化模块的名称。为支持加载逻辑，此方法设计为静态方法。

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
