---
title: BaseRetriever
kind: class
source: https://reference.langchain.com/javascript/langchain-core/retrievers/BaseRetriever
descriptionZh: "实现按字符串查询取回相关文档的检索器基类。"
status: translated
qualifiedName: "@langchain/core/retrievers/BaseRetriever"
version: 1.4.1
since: 1.4
sourceDate: 2026-11-15
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/retrievers/index.ts#L65
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# BaseRetriever

> `@langchain/core/retrievers` 类。上游参考页标注为自 v1.4 起提供。

这个抽象基类接受字符串查询，从数据源取回相关文档。它负责处理检索运行的通用设置，例如回调、标签、元数据和详细日志。自定义检索器继承此类，并在 `_getRelevantDocuments` 中实现具体检索逻辑。

## 签名 {#signature}

```typescript
export abstract class BaseRetriever<
  Metadata extends Record<string, any> = Record<string, any>,
> extends Runnable<string, DocumentInterface<Metadata>[]>
  implements BaseRetrieverInterface
```

`Metadata` 是每份文档的元数据类型，默认为 `Record<string, any>`。返回元素遵循 [`DocumentInterface`](https://reference.langchain.com/javascript/langchain-core/documents/DocumentInterface)。

## 基类 {#bases}

[`Runnable<string, DocumentInterface<Metadata>[]>`](https://reference.langchain.com/javascript/langchain-core/runnables/Runnable)

## 构造函数 {#constructors}

### [`constructor`](https://reference.langchain.com/javascript/langchain-core/retrievers/BaseRetriever/constructor) {#member-constructor-0}

```typescript
constructor(fields?: BaseRetrieverInput)
```

可选的 [`BaseRetrieverInput`](https://reference.langchain.com/javascript/langchain-core/retrievers/BaseRetrieverInput) 包含 `callbacks`、`tags`、`metadata` 和 `verbose`。

## 属性 {#properties}

### `callbacks` {#member-callbacks-0}

类型：`Callbacks`。 可选。

用于处理检索开始、结束和错误等事件的可选回调。

### `lc_kwargs` {#member-lc_kwargs-1}

类型：`SerializedFields`。

保存传给可序列化对象的构造参数。

### `lc_namespace` {#member-lc_namespace-2}

类型：`string[]`。

包含此类的模块路径，例如 `["langchain", "llms"]`。通常应与导出入口的路径一致。

### `lc_runnable` {#member-lc_runnable-3}

类型：`boolean`。

指明对象是 Runnable。

### `lc_serializable` {#member-lc_serializable-4}

类型：`boolean`。

标记实例是否支持序列化。

### `metadata` {#member-metadata-5}

类型：`Record<string, unknown>`。 可选。

为检索运行提供附加上下文，默认是空对象。

### `name` {#member-name-6}

类型：`string`。

用于标识此 Runnable 的名称。

### `tags` {#member-tags-7}

类型：`string[]`。 可选。

用来标记、分类检索运行的标签，默认为空数组。

### `verbose` {#member-verbose-8}

类型：`boolean`。 可选。

设为 `true` 可启用检索过程的详细日志；默认 `false`。

### `lc_aliases` {#member-lc_aliases-9}

类型：`{ [key: string]: string } | undefined`。

序列化时使用的参数别名。

### `lc_attributes` {#member-lc_attributes-10}

类型：`SerializedFields | undefined`。

序列化时需要额外写入的属性。

### `lc_id` {#member-lc_id-11}

类型：`string[]`。

标识该可序列化类型的路径。

### `lc_secrets` {#member-lc_secrets-12}

类型：`{ [key: string]: string } | undefined`。

构造参数路径到密钥标识符的映射。

### `lc_serializable_keys` {#member-lc_serializable_keys-13}

类型：`string[] | undefined`。

允许写入序列化结果的构造参数键。


## 方法 {#methods}

### [`_batchWithConfig`](https://reference.langchain.com/javascript/langchain-core/retrievers/BaseRetriever/_batchWithConfig) {#member-_batchWithConfig-0}

返回类型：`Promise<Error | DocumentInterface<Metadata>[][]>`。

内部辅助方法，按配置执行批处理：接收调用函数、输入和可选配置，返回一组输出。

### [`_callWithConfig`](https://reference.langchain.com/javascript/langchain-core/retrievers/BaseRetriever/_callWithConfig) {#member-_callWithConfig-1}

返回类型：`Promise<DocumentInterface<Metadata>[]>`。

按配置执行一次内部调用。

### [`_getOptionsList`](https://reference.langchain.com/javascript/langchain-core/retrievers/BaseRetriever/_getOptionsList) {#member-_getOptionsList-2}

返回类型：`Partial<O>[]`。

整理批处理每项输入的调用选项。

### [`_getRelevantDocuments`](https://reference.langchain.com/javascript/langchain-core/retrievers/BaseRetriever/_getRelevantDocuments) {#member-_getRelevantDocuments-3}

返回类型：`Promise<DocumentInterface<Metadata>[]>`。

```typescript
_getRelevantDocuments(
  _query: string,
  _callbacks?: CallbackManagerForRetrieverRun
): Promise<DocumentInterface<Metadata>[]>
```

子类在这里实现检索逻辑。`_query` 是查询字符串，`_callbacks` 是该检索运行的可选回调管理器。返回与查询相关的文档数组。基类当前实现抛出 `Error("Not implemented!")`。固定版本源码注释计划在下一个主要版本将它改为抽象方法。

### [`_separateRunnableConfigFromCallOptions`](https://reference.langchain.com/javascript/langchain-core/retrievers/BaseRetriever/_separateRunnableConfigFromCallOptions) {#member-_separateRunnableConfigFromCallOptions-4}

返回类型：`[RunnableConfig<Record<string, any>>, Omit<Partial<RunnableConfig<Record<string, any>>>, keyof RunnableConfig<Record<string, any>>>]`。

将 Runnable 配置与其余调用选项分开。

### [`_streamIterator`](https://reference.langchain.com/javascript/langchain-core/retrievers/BaseRetriever/_streamIterator) {#member-_streamIterator-5}

返回类型：`AsyncGenerator<DocumentInterface<Metadata>[]>`。

默认的异步流式实现。若子类可以增量输出，可覆盖此方法。

### [`_streamLog`](https://reference.langchain.com/javascript/langchain-core/retrievers/BaseRetriever/_streamLog) {#member-_streamLog-6}

返回类型：`AsyncGenerator<RunLogPatch>`。

生成用于跟踪运行状态变化的日志补丁。

### [`_transformStreamWithConfig`](https://reference.langchain.com/javascript/langchain-core/retrievers/BaseRetriever/_transformStreamWithConfig) {#member-_transformStreamWithConfig-7}

返回类型：`AsyncGenerator<O>`。

在保留回调的情况下，将输入迭代器转换为输出迭代器。子类实现 `stream()` 或 `transform()` 时可使用它。

### [`assign`](https://reference.langchain.com/javascript/langchain-core/retrievers/BaseRetriever/assign) {#member-assign-8}

返回类型：`Runnable`。

向字典输出添加字段，返回新的 Runnable。

### [`asTool`](https://reference.langchain.com/javascript/langchain-core/retrievers/BaseRetriever/asTool) {#member-asTool-9}

返回类型：`RunnableToolLike<InteropZodType<ToolCall<string, Record<string, any>> | T>, DocumentInterface<Metadata>[]>`。

封装为工具，返回包含 Runnable、名称、说明和输入模式的 `RunnableToolLike`。

### [`batch`](https://reference.langchain.com/javascript/langchain-core/retrievers/BaseRetriever/batch) {#member-batch-10}

返回类型：`Promise<DocumentInterface<Metadata>[][]>`。

默认对每条输入调用一次 `invoke`。如果子类可以整体处理批次，应覆盖此方法以提高效率。

### [`getGraph`](https://reference.langchain.com/javascript/langchain-core/retrievers/BaseRetriever/getGraph) {#member-getGraph-11}

返回类型：`Graph`。

返回此 Runnable 的运行图。

### [`getName`](https://reference.langchain.com/javascript/langchain-core/retrievers/BaseRetriever/getName) {#member-getName-12}

返回类型：`string`。

获取此 Runnable 的名称。

### [`invoke`](https://reference.langchain.com/javascript/langchain-core/retrievers/BaseRetriever/invoke) {#member-invoke-13}

返回类型：`Promise<DocumentInterface<Metadata>[]>`。

```typescript
invoke(
  input: string,
  options?: RunnableConfig
): Promise<DocumentInterface<Metadata>[]>
```

使用查询字符串 `input` 检索文档。可选的 `options` 为这次运行设置回调、标签和元数据。方法调用 `_getRelevantDocuments` 并返回文档数组；如果检索出错，会先报告错误，再将错误抛出。

### [`pick`](https://reference.langchain.com/javascript/langchain-core/retrievers/BaseRetriever/pick) {#member-pick-14}

返回类型：`Runnable`。

从字典输出选择指定的键，返回新的 Runnable。

### [`pipe`](https://reference.langchain.com/javascript/langchain-core/retrievers/BaseRetriever/pipe) {#member-pipe-15}

返回类型：`Runnable<string, Exclude<NewRunOutput, Error>>`。

把多个 Runnable 串为顺序执行的流程，将前一步的输出传给后一步。

### [`stream`](https://reference.langchain.com/javascript/langchain-core/retrievers/BaseRetriever/stream) {#member-stream-16}

返回类型：`Promise<IterableReadableStream<DocumentInterface<Metadata>[]>>`。

按块返回输出。

### [`streamEvents`](https://reference.langchain.com/javascript/langchain-core/retrievers/BaseRetriever/streamEvents) {#member-streamEvents-17}

返回类型：`IterableReadableStream<StreamEvent>`。

流式报告 Runnable 内部步骤（包括中间结果）的执行事件，以便实时观察进度。

事件对象的字段如下：

- `event`（`string`）：标准事件名采用 `on_[runnable_type]_(start|stream|end)` 格式。
- `name`（`string`）：发出事件的 Runnable 名称。
- `run_id`（`string`）：运行的随机 ID。父 Runnable 启动的各子运行有各自独立的 ID。
- `tags`（`string[]`）和 `metadata`（`Record<string, any>`）：事件来源的标签和元数据。
- `data`（`Record<string, any>`）：随事件发出的数据。

下面是 v2 事件中输入和输出的示意，省略了元数据。无法归入其他类别的 Runnable 默认发出 `on_chain_*` 事件。

| 事件 | 输入 | 输出或分块 |
| --- | --- | --- |
| `on_chat_model_start` | `{"messages": BaseMessage[]}` | |
| `on_chat_model_stream` | | `AIMessageChunk("hello")` |
| `on_chat_model_end` | `{"messages": BaseMessage[]}` | `AIMessageChunk("hello world")` |
| `on_llm_start` | `{'input': 'hello'}` | |
| `on_llm_stream` | | `'Hello'` |
| `on_llm_end` | `'Hello human!'` | |
| `on_chain_start` | | |
| `on_chain_stream` | | `"hello world!"` |
| `on_chain_end` | `[Document(...)]` | `"hello world!, goodbye world!"` |
| `on_tool_start` | `{"x": 1, "y": "2"}` | |
| `on_tool_end` | | `{"x": 1, "y": "2"}` |
| `on_retriever_start` | `{"query": "hello"}` | |
| `on_retriever_end` | `{"query": "hello"}` | `[Document(...), ..]` |
| `on_prompt_start` | `{"question": "hello"}` | |
| `on_prompt_end` | `{"question": "hello"}` | `ChatPromptValue(messages: BaseMessage[])` |

除了标准事件，还可发出自定义事件；只有 v2 API 会返回这类事件。自定义事件的 `name` 是自行指定的字符串名称，`data` 可以是任意数据。

#### 示例：发出自定义进度事件

在不支持 `async_hooks` 的网页环境中，使用 `@langchain/core/callbacks/dispatch/web`，并手动将配置传给子运行。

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

### [`toJSON`](https://reference.langchain.com/javascript/langchain-core/retrievers/BaseRetriever/toJSON) {#member-toJSON-18}

返回类型：`Serialized`。

返回该对象的序列化表示。

### [`toJSONNotImplemented`](https://reference.langchain.com/javascript/langchain-core/retrievers/BaseRetriever/toJSONNotImplemented) {#member-toJSONNotImplemented-19}

返回类型：`SerializedNotImplemented`。

返回表示此类型不支持序列化构造的记录。

### [`transform`](https://reference.langchain.com/javascript/langchain-core/retrievers/BaseRetriever/transform) {#member-transform-20}

返回类型：`AsyncGenerator<DocumentInterface<Metadata>[]>`。

默认先缓存输入，再调用 `stream`。如果可以在输入尚未结束时产出结果，子类应覆盖此方法。

### [`withConfig`](https://reference.langchain.com/javascript/langchain-core/retrievers/BaseRetriever/withConfig) {#member-withConfig-21}

返回类型：`Runnable<string, DocumentInterface<Metadata>[], RunnableConfig<Record<string, any>>>`。

把配置绑定到 Runnable 并返回新的 Runnable。

### [`withFallbacks`](https://reference.langchain.com/javascript/langchain-core/retrievers/BaseRetriever/withFallbacks) {#member-withFallbacks-22}

返回类型：`RunnableWithFallbacks<string, DocumentInterface<Metadata>[]>`。

包装此 Runnable；如果初次调用失败，依次尝试其他传入的备用 Runnable。

### [`withListeners`](https://reference.langchain.com/javascript/langchain-core/retrievers/BaseRetriever/withListeners) {#member-withListeners-23}

返回类型：`Runnable<string, DocumentInterface<Metadata>[], RunnableConfig<Record<string, any>>>`。

绑定生命周期监听器后返回新的 Runnable。监听器收到的 `Run` 对象记录 ID、类型、输入、输出、错误、起止时间、标签和元数据。

### [`withRetry`](https://reference.langchain.com/javascript/langchain-core/retrievers/BaseRetriever/withRetry) {#member-withRetry-24}

返回类型：`RunnableRetry<string, DocumentInterface<Metadata>[], RunnableConfig<Record<string, any>>>`。

通过包装现有的 Runnable 来增加重试逻辑。

### [`isRunnable`](https://reference.langchain.com/javascript/langchain-core/retrievers/BaseRetriever/isRunnable) {#member-isRunnable-25}

返回类型：`thing is Runnable<any, any, RunnableConfig<Record<string, any>>>`。

类型守卫，判断给出的值是否为 Runnable。

### [`lc_name`](https://reference.langchain.com/javascript/langchain-core/retrievers/BaseRetriever/lc_name) {#member-lc_name-26}

返回类型：`string`。

返回可序列化类型的名称。可覆盖此静态方法以设置别名或在压缩代码后保留序列化名称。

### [`streamLog`](https://reference.langchain.com/javascript/langchain-core/retrievers/BaseRetriever/streamLog) {#member-streamLog-27}

返回类型：`AsyncGenerator<RunLogPatch>`。

已弃用。通过回调系统流式输出日志，包括内部的模型、检索器和工具运行。可以依次应用返回的 JSON Patch 记录来重建运行状态。

## 继承自 `Runnable` {#inherited-from-runnable}

这些属性和方法继承自 [`Runnable`](https://reference.langchain.com/javascript/langchain-core/runnables/Runnable)。

### [`lc_kwargs`](https://reference.langchain.com/javascript/langchain-core/runnables/Runnable/lc_kwargs) {#inherited-Runnable-lc_kwargs-0}

类型：`SerializedFields`。

继承成员；参见上方类成员及所链接的基类详情。

### [`lc_namespace`](https://reference.langchain.com/javascript/langchain-core/runnables/Runnable/lc_namespace) {#inherited-Runnable-lc_namespace-1}

类型：`string[]`。

继承成员；参见上方类成员及所链接的基类详情。

### [`lc_runnable`](https://reference.langchain.com/javascript/langchain-core/runnables/Runnable/lc_runnable) {#inherited-Runnable-lc_runnable-2}

类型：`boolean`。

继承成员；参见上方类成员及所链接的基类详情。

### [`lc_serializable`](https://reference.langchain.com/javascript/langchain-core/runnables/Runnable/lc_serializable) {#inherited-Runnable-lc_serializable-3}

类型：`boolean`。

继承成员；参见上方类成员及所链接的基类详情。

### [`name`](https://reference.langchain.com/javascript/langchain-core/runnables/Runnable/name) {#inherited-Runnable-name-4}

类型：`string`。

继承成员；参见上方类成员及所链接的基类详情。

### [`lc_aliases`](https://reference.langchain.com/javascript/langchain-core/runnables/Runnable/lc_aliases) {#inherited-Runnable-lc_aliases-5}

类型：`{ [key: string]: string } | undefined`。

继承成员；参见上方类成员及所链接的基类详情。

### [`lc_attributes`](https://reference.langchain.com/javascript/langchain-core/runnables/Runnable/lc_attributes) {#inherited-Runnable-lc_attributes-6}

类型：`SerializedFields | undefined`。

继承成员；参见上方类成员及所链接的基类详情。

### [`lc_id`](https://reference.langchain.com/javascript/langchain-core/runnables/Runnable/lc_id) {#inherited-Runnable-lc_id-7}

类型：`string[]`。

继承成员；参见上方类成员及所链接的基类详情。

### [`lc_secrets`](https://reference.langchain.com/javascript/langchain-core/runnables/Runnable/lc_secrets) {#inherited-Runnable-lc_secrets-8}

类型：`{ [key: string]: string } | undefined`。

继承成员；参见上方类成员及所链接的基类详情。

### [`lc_serializable_keys`](https://reference.langchain.com/javascript/langchain-core/runnables/Runnable/lc_serializable_keys) {#inherited-Runnable-lc_serializable_keys-9}

类型：`string[] | undefined`。

继承成员；参见上方类成员及所链接的基类详情。

### [`_batchWithConfig`](https://reference.langchain.com/javascript/langchain-core/runnables/Runnable/_batchWithConfig) {#inherited-Runnable-_batchWithConfig-0}

返回类型：`Promise<Error | RunOutput[]>`。

继承成员；参见上方类成员及所链接的基类详情。

### [`_callWithConfig`](https://reference.langchain.com/javascript/langchain-core/runnables/Runnable/_callWithConfig) {#inherited-Runnable-_callWithConfig-1}

返回类型：`Promise<RunOutput>`。

继承成员；参见上方类成员及所链接的基类详情。

### [`_getOptionsList`](https://reference.langchain.com/javascript/langchain-core/runnables/Runnable/_getOptionsList) {#inherited-Runnable-_getOptionsList-2}

返回类型：`Partial<O>[]`。

继承成员；参见上方类成员及所链接的基类详情。

### [`_separateRunnableConfigFromCallOptions`](https://reference.langchain.com/javascript/langchain-core/runnables/Runnable/_separateRunnableConfigFromCallOptions) {#inherited-Runnable-_separateRunnableConfigFromCallOptions-3}

返回类型：`[RunnableConfig<Record<string, any>>, Omit<Partial<CallOptions>, keyof RunnableConfig<Record<string, any>>>]`。

继承成员；参见上方类成员及所链接的基类详情。

### [`_streamIterator`](https://reference.langchain.com/javascript/langchain-core/runnables/Runnable/_streamIterator) {#inherited-Runnable-_streamIterator-4}

返回类型：`AsyncGenerator<RunOutput>`。

继承成员；参见上方类成员及所链接的基类详情。

### [`_streamLog`](https://reference.langchain.com/javascript/langchain-core/runnables/Runnable/_streamLog) {#inherited-Runnable-_streamLog-5}

返回类型：`AsyncGenerator<RunLogPatch>`。

继承成员；参见上方类成员及所链接的基类详情。

### [`_transformStreamWithConfig`](https://reference.langchain.com/javascript/langchain-core/runnables/Runnable/_transformStreamWithConfig) {#inherited-Runnable-_transformStreamWithConfig-6}

返回类型：`AsyncGenerator<O>`。

继承成员；参见上方类成员及所链接的基类详情。

### [`assign`](https://reference.langchain.com/javascript/langchain-core/runnables/Runnable/assign) {#inherited-Runnable-assign-7}

返回类型：`Runnable`。

继承成员；参见上方类成员及所链接的基类详情。

### [`asTool`](https://reference.langchain.com/javascript/langchain-core/runnables/Runnable/asTool) {#inherited-Runnable-asTool-8}

返回类型：`RunnableToolLike<InteropZodType<T | ToolCall<string, Record<string, any>>>, RunOutput>`。

继承成员；参见上方类成员及所链接的基类详情。

### [`batch`](https://reference.langchain.com/javascript/langchain-core/runnables/Runnable/batch) {#inherited-Runnable-batch-9}

返回类型：`Promise<RunOutput[]>`。

继承成员；参见上方类成员及所链接的基类详情。

### [`getGraph`](https://reference.langchain.com/javascript/langchain-core/runnables/Runnable/getGraph) {#inherited-Runnable-getGraph-10}

返回类型：`Graph`。

继承成员；参见上方类成员及所链接的基类详情。

### [`getName`](https://reference.langchain.com/javascript/langchain-core/runnables/Runnable/getName) {#inherited-Runnable-getName-11}

返回类型：`string`。

继承成员；参见上方类成员及所链接的基类详情。

### [`invoke`](https://reference.langchain.com/javascript/langchain-core/runnables/Runnable/invoke) {#inherited-Runnable-invoke-12}

返回类型：`Promise<RunOutput>`。

继承成员；参见上方类成员及所链接的基类详情。

### [`pick`](https://reference.langchain.com/javascript/langchain-core/runnables/Runnable/pick) {#inherited-Runnable-pick-13}

返回类型：`Runnable`。

继承成员；参见上方类成员及所链接的基类详情。

### [`pipe`](https://reference.langchain.com/javascript/langchain-core/runnables/Runnable/pipe) {#inherited-Runnable-pipe-14}

返回类型：`Runnable<RunInput, Exclude<NewRunOutput, Error>>`。

继承成员；参见上方类成员及所链接的基类详情。

### [`stream`](https://reference.langchain.com/javascript/langchain-core/runnables/Runnable/stream) {#inherited-Runnable-stream-15}

返回类型：`Promise<IterableReadableStream<RunOutput>>`。

继承成员；参见上方类成员及所链接的基类详情。

### [`streamEvents`](https://reference.langchain.com/javascript/langchain-core/runnables/Runnable/streamEvents) {#inherited-Runnable-streamEvents-16}

返回类型：`IterableReadableStream<StreamEvent>`。

继承成员；参见上方类成员及所链接的基类详情。

### [`streamLog`](https://reference.langchain.com/javascript/langchain-core/runnables/Runnable/streamLog) {#inherited-Runnable-streamLog-17}

返回类型：`AsyncGenerator<RunLogPatch>`。

继承成员；参见上方类成员及所链接的基类详情。

### [`toJSON`](https://reference.langchain.com/javascript/langchain-core/runnables/Runnable/toJSON) {#inherited-Runnable-toJSON-18}

返回类型：`Serialized`。

继承成员；参见上方类成员及所链接的基类详情。

### [`toJSONNotImplemented`](https://reference.langchain.com/javascript/langchain-core/runnables/Runnable/toJSONNotImplemented) {#inherited-Runnable-toJSONNotImplemented-19}

返回类型：`SerializedNotImplemented`。

继承成员；参见上方类成员及所链接的基类详情。

### [`transform`](https://reference.langchain.com/javascript/langchain-core/runnables/Runnable/transform) {#inherited-Runnable-transform-20}

返回类型：`AsyncGenerator<RunOutput>`。

继承成员；参见上方类成员及所链接的基类详情。

### [`withConfig`](https://reference.langchain.com/javascript/langchain-core/runnables/Runnable/withConfig) {#inherited-Runnable-withConfig-21}

返回类型：`Runnable<RunInput, RunOutput, CallOptions>`。

继承成员；参见上方类成员及所链接的基类详情。

### [`withFallbacks`](https://reference.langchain.com/javascript/langchain-core/runnables/Runnable/withFallbacks) {#inherited-Runnable-withFallbacks-22}

返回类型：`RunnableWithFallbacks<RunInput, RunOutput>`。

继承成员；参见上方类成员及所链接的基类详情。

### [`withListeners`](https://reference.langchain.com/javascript/langchain-core/runnables/Runnable/withListeners) {#inherited-Runnable-withListeners-23}

返回类型：`Runnable<RunInput, RunOutput, CallOptions>`。

继承成员；参见上方类成员及所链接的基类详情。

### [`withRetry`](https://reference.langchain.com/javascript/langchain-core/runnables/Runnable/withRetry) {#inherited-Runnable-withRetry-24}

返回类型：`RunnableRetry<RunInput, RunOutput, CallOptions>`。

继承成员；参见上方类成员及所链接的基类详情。

### [`isRunnable`](https://reference.langchain.com/javascript/langchain-core/runnables/Runnable/isRunnable) {#inherited-Runnable-isRunnable-25}

返回类型：`thing is Runnable<any, any, RunnableConfig<Record<string, any>>>`。

继承成员；参见上方类成员及所链接的基类详情。

### [`lc_name`](https://reference.langchain.com/javascript/langchain-core/runnables/Runnable/lc_name) {#inherited-Runnable-lc_name-26}

返回类型：`string`。

继承成员；参见上方类成员及所链接的基类详情。

## 继承自 `Serializable` {#inherited-from-serializable}

这些属性和方法继承自 [`Serializable`](https://reference.langchain.com/javascript/langchain-core/load/serializable/Serializable)。

### [`lc_kwargs`](https://reference.langchain.com/javascript/langchain-core/load/serializable/Serializable/lc_kwargs) {#inherited-Serializable-lc_kwargs-0}

类型：`SerializedFields`。

继承成员；参见上方类成员及所链接的基类详情。

### [`lc_namespace`](https://reference.langchain.com/javascript/langchain-core/load/serializable/Serializable/lc_namespace) {#inherited-Serializable-lc_namespace-1}

类型：`string[]`。

继承成员；参见上方类成员及所链接的基类详情。

### [`lc_serializable`](https://reference.langchain.com/javascript/langchain-core/load/serializable/Serializable/lc_serializable) {#inherited-Serializable-lc_serializable-2}

类型：`boolean`。

继承成员；参见上方类成员及所链接的基类详情。

### [`lc_aliases`](https://reference.langchain.com/javascript/langchain-core/load/serializable/Serializable/lc_aliases) {#inherited-Serializable-lc_aliases-3}

类型：`{ [key: string]: string } | undefined`。

继承成员；参见上方类成员及所链接的基类详情。

### [`lc_attributes`](https://reference.langchain.com/javascript/langchain-core/load/serializable/Serializable/lc_attributes) {#inherited-Serializable-lc_attributes-4}

类型：`SerializedFields | undefined`。

继承成员；参见上方类成员及所链接的基类详情。

### [`lc_id`](https://reference.langchain.com/javascript/langchain-core/load/serializable/Serializable/lc_id) {#inherited-Serializable-lc_id-5}

类型：`string[]`。

继承成员；参见上方类成员及所链接的基类详情。

### [`lc_secrets`](https://reference.langchain.com/javascript/langchain-core/load/serializable/Serializable/lc_secrets) {#inherited-Serializable-lc_secrets-6}

类型：`{ [key: string]: string } | undefined`。

继承成员；参见上方类成员及所链接的基类详情。

### [`lc_serializable_keys`](https://reference.langchain.com/javascript/langchain-core/load/serializable/Serializable/lc_serializable_keys) {#inherited-Serializable-lc_serializable_keys-7}

类型：`string[] | undefined`。

继承成员；参见上方类成员及所链接的基类详情。

### [`toJSON`](https://reference.langchain.com/javascript/langchain-core/load/serializable/Serializable/toJSON) {#inherited-Serializable-toJSON-0}

返回类型：`Serialized`。

继承成员；参见上方类成员及所链接的基类详情。

### [`toJSONNotImplemented`](https://reference.langchain.com/javascript/langchain-core/load/serializable/Serializable/toJSONNotImplemented) {#inherited-Serializable-toJSONNotImplemented-1}

返回类型：`SerializedNotImplemented`。

继承成员；参见上方类成员及所链接的基类详情。

### [`lc_name`](https://reference.langchain.com/javascript/langchain-core/load/serializable/Serializable/lc_name) {#inherited-Serializable-lc_name-2}

返回类型：`string`。

继承成员；参见上方类成员及所链接的基类详情。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/retrievers/index.ts#L65)
