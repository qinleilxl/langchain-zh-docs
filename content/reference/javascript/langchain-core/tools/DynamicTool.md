---
title: DynamicTool
kind: class
source: https://reference.langchain.com/javascript/langchain-core/tools/DynamicTool
descriptionZh: "把接受字符串的函数封装成工具。"
status: translated
qualifiedName: "@langchain/core/tools/DynamicTool"
version: 1.4.1
since: 1.4
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/tools/index.ts#L422
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

## 签名 {#signature}

```typescript
export class DynamicTool<
  ToolOutputT = ToolOutputType,
  ToolEventT = ToolEventType,
> extends Tool<ToolOutputT, ToolEventT>
```

从函数、名称和说明动态创建工具。

## 基类 {#bases}

- [`Tool`](https://reference.langchain.com/javascript/langchain-core/tools/Tool)

## 构造函数 {#constructors}

### [`constructor`](https://reference.langchain.com/javascript/langchain-core/tools/DynamicTool/constructor) {#member-constructor-0}

返回类型：`DynamicTool<ToolOutputT, ToolEventT>`。

创建并初始化此类实例。

## 属性 {#properties}

### [`callbacks`](https://reference.langchain.com/javascript/langchain-core/tools/DynamicTool/callbacks) {#member-callbacks-0}

类型：`Callbacks`。

运行时调用的回调，可用于跟踪和监控执行过程。

相关类型：[`Callbacks`](https://reference.langchain.com/javascript/langchain-core/callbacks/manager/Callbacks)。

### [`defaultConfig`](https://reference.langchain.com/javascript/langchain-core/tools/DynamicTool/defaultConfig) {#member-defaultConfig-1}

类型：`ToolRunnableConfig`。

工具作为 Runnable 运行时使用的默认配置。

相关类型：[`ToolRunnableConfig`](https://reference.langchain.com/javascript/langchain-core/tools/ToolRunnableConfig)。

### [`description`](https://reference.langchain.com/javascript/langchain-core/tools/DynamicTool/description) {#member-description-2}

类型：`string`。

工具用途说明。

### [`extras`](https://reference.langchain.com/javascript/langchain-core/tools/DynamicTool/extras) {#member-extras-3}

类型：`Record<string, unknown>`。

模型服务商专用的额外字段，可省略。

用于传递标准工具字段无法容纳的服务商配置。

相关类型：[`Record`](https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type)。

### [`func`](https://reference.langchain.com/javascript/langchain-core/tools/DynamicTool/func) {#member-func-4}

类型：`(input: string, runManager?: CallbackManagerForToolRun, config?: ToolRunnableConfig<Record<string, any>, any>) => Promise<ToolOutputT> | AsyncGenerator<ToolEventT, ToolOutputT, any>`。

工具调用时执行的函数。

相关类型：[`CallbackManagerForToolRun`](https://reference.langchain.com/javascript/langchain-core/callbacks/manager/CallbackManagerForToolRun)、[`ToolRunnableConfig`](https://reference.langchain.com/javascript/langchain-core/tools/ToolRunnableConfig)、[`Record`](https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type)、[`Promise`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise)、[`AsyncGenerator`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/AsyncGenerator)。

### [`lc_kwargs`](https://reference.langchain.com/javascript/langchain-core/tools/DynamicTool/lc_kwargs) {#member-lc_kwargs-5}

类型：`SerializedFields`。

对象构造时捕获的参数。

### [`lc_runnable`](https://reference.langchain.com/javascript/langchain-core/tools/DynamicTool/lc_runnable) {#member-lc_runnable-6}

类型：`boolean`。

标记此实例为 Runnable。

### [`lc_serializable`](https://reference.langchain.com/javascript/langchain-core/tools/DynamicTool/lc_serializable) {#member-lc_serializable-7}

类型：`boolean`。

标记此对象是否支持 LangChain 序列化。

### [`metadata`](https://reference.langchain.com/javascript/langchain-core/tools/DynamicTool/metadata) {#member-metadata-8}

类型：`Record<string, unknown>`。

附加到工具运行或消息中的元数据。

相关类型：[`Record`](https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type)。

### [`name`](https://reference.langchain.com/javascript/langchain-core/tools/DynamicTool/name) {#member-name-9}

类型：`string`。

工具的名称。

### [`responseFormat`](https://reference.langchain.com/javascript/langchain-core/tools/DynamicTool/responseFormat) {#member-responseFormat-10}

类型：`string`。

工具的响应格式。

使用 `"content"` 时，将工具输出作为 `ToolMessage` 的内容。使用 `"content_and_artifact"` 时，工具必须返回二元组，分别对应消息内容和产物，即 `[content, artifact]`。

### [`returnDirect`](https://reference.langchain.com/javascript/langchain-core/tools/DynamicTool/returnDirect) {#member-returnDirect-11}

类型：`boolean`。

是否直接返回工具的结果。

设为 `true` 时，智能体调用此工具后应停止继续循环。

### [`schema`](https://reference.langchain.com/javascript/langchain-core/tools/DynamicTool/schema) {#member-schema-12}

用于描述工具参数的 Zod 模式。

### [`tags`](https://reference.langchain.com/javascript/langchain-core/tools/DynamicTool/tags) {#member-tags-13}

类型：`string[]`。

附加给本次运行的标签。

### [`verbose`](https://reference.langchain.com/javascript/langchain-core/tools/DynamicTool/verbose) {#member-verbose-14}

类型：`boolean`。

是否打印响应文本。

### [`verboseParsingErrors`](https://reference.langchain.com/javascript/langchain-core/tools/DynamicTool/verboseParsingErrors) {#member-verboseParsingErrors-15}

类型：`boolean`。

是否在抛出的输入解析错误中包含详细信息，默认为 `false`。

### [`lc_aliases`](https://reference.langchain.com/javascript/langchain-core/tools/DynamicTool/lc_aliases) {#member-lc_aliases-16}

序列化字段名的别名映射。

### [`lc_attributes`](https://reference.langchain.com/javascript/langchain-core/tools/DynamicTool/lc_attributes) {#member-lc_attributes-17}

参与序列化但没有作为构造参数成员保存的属性。

### [`lc_id`](https://reference.langchain.com/javascript/langchain-core/tools/DynamicTool/lc_id) {#member-lc_id-18}

类型：`string[]`。

序列化时用于标识对象的路径。

### [`lc_namespace`](https://reference.langchain.com/javascript/langchain-core/tools/DynamicTool/lc_namespace) {#member-lc_namespace-19}

类型：`string[]`。

该类所在模块的路径，例如 `["langchain", "llms"]`。通常应与导出此类的入口保持一致。

### [`lc_secrets`](https://reference.langchain.com/javascript/langchain-core/tools/DynamicTool/lc_secrets) {#member-lc_secrets-20}

序列化时用于替换敏感字段的映射。

### [`lc_serializable_keys`](https://reference.langchain.com/javascript/langchain-core/tools/DynamicTool/lc_serializable_keys) {#member-lc_serializable_keys-21}

类型：`string[] | undefined`。

列出允许参与序列化的字段。

## 方法 {#methods}

### [`_addVersion`](https://reference.langchain.com/javascript/langchain-core/tools/DynamicTool/_addVersion) {#member-_addVersion-0}

向流事件数据添加指定的版本信息。

### [`_batchWithConfig`](https://reference.langchain.com/javascript/langchain-core/tools/DynamicTool/_batchWithConfig) {#member-_batchWithConfig-1}

返回类型：`Promise<ToolMessage<MessageStructure<MessageToolSet>> | Error | ToolOutputT[]>`。

处理 Runnable 批量执行和配置的内部方法。它接受函数、输入值列表和可选的配置，并返回一个兑现为输出值列表的 Promise。

### [`_callWithConfig`](https://reference.langchain.com/javascript/langchain-core/tools/DynamicTool/_callWithConfig) {#member-_callWithConfig-2}

返回类型：`Promise<ToolMessage<MessageStructure<MessageToolSet>> | ToolOutputT>`。

运行一个调用，并使用配置管理回调和运行上下文。

### [`_getOptionsList`](https://reference.langchain.com/javascript/langchain-core/tools/DynamicTool/_getOptionsList) {#member-_getOptionsList-3}

返回类型：`Partial<O>[]`。

将批处理配置整理为与各项输入一一对应的列表。

### [`_separateRunnableConfigFromCallOptions`](https://reference.langchain.com/javascript/langchain-core/tools/DynamicTool/_separateRunnableConfigFromCallOptions) {#member-_separateRunnableConfigFromCallOptions-4}

返回类型：`[RunnableConfig<Record<string, any>>, Omit<Partial<RunnableConfig<Record<string, any>>>, keyof RunnableConfig<Record<string, any>>>]`。

将 Runnable 通用配置与调用专用选项分开。

### [`_streamIterator`](https://reference.langchain.com/javascript/langchain-core/tools/DynamicTool/_streamIterator) {#member-_streamIterator-5}

返回类型：`AsyncGenerator<ToolMessage<MessageStructure<MessageToolSet>> | ToolOutputT>`。

默认的流式输出实现。支持分块输出的子类应重写此方法。

### [`_streamLog`](https://reference.langchain.com/javascript/langchain-core/tools/DynamicTool/_streamLog) {#member-_streamLog-6}

返回类型：`AsyncGenerator<RunLogPatch>`。

以流的方式输出 Runnable 的运行日志。

### [`_transformStreamWithConfig`](https://reference.langchain.com/javascript/langchain-core/tools/DynamicTool/_transformStreamWithConfig) {#member-_transformStreamWithConfig-7}

返回类型：`AsyncGenerator<O>`。

带有回调支持的辅助方法，用于把输入迭代器转换为输出迭代器。可在 Runnable 子类中用它实现 `stream()` 或 `transform()`。

### [`assign`](https://reference.langchain.com/javascript/langchain-core/tools/DynamicTool/assign) {#member-assign-8}

返回类型：`Runnable`。

在此 Runnable 的字典输出中添加新字段，返回新的 Runnable。

### [`asTool`](https://reference.langchain.com/javascript/langchain-core/tools/DynamicTool/asTool) {#member-asTool-9}

返回类型：`RunnableToolLike<InteropZodType<ToolCall<string, Record<string, any>> | T>, ToolMessage<MessageStructure<MessageToolSet>> | ToolOutputT>`。

将 Runnable 转换为工具。返回新的 `RunnableToolLike` 实例，其中包含原 Runnable、工具名称、说明和输入模式。

### [`batch`](https://reference.langchain.com/javascript/langchain-core/tools/DynamicTool/batch) {#member-batch-10}

返回类型：`Promise<ToolMessage<MessageStructure<MessageToolSet>> | ToolOutputT[]>`。

默认实现会针对每条输入调用一次 `invoke()`。如果子类可以更高效地批量处理输入，应重写此方法。

### [`getGraph`](https://reference.langchain.com/javascript/langchain-core/tools/DynamicTool/getGraph) {#member-getGraph-11}

返回类型：`Graph`。

返回描述此 Runnable 结构的图。

### [`getName`](https://reference.langchain.com/javascript/langchain-core/tools/DynamicTool/getName) {#member-getName-12}

返回类型：`string`。

返回此 Runnable 的名称，可为名称附加后缀。

### [`invoke`](https://reference.langchain.com/javascript/langchain-core/tools/DynamicTool/invoke) {#member-invoke-13}

返回类型：`Promise<ToolReturnType<TInput, TConfig, ToolOutputT>>`。

使用传入的参数和配置调用工具。

### [`pick`](https://reference.langchain.com/javascript/langchain-core/tools/DynamicTool/pick) {#member-pick-14}

返回类型：`Runnable`。

从此 Runnable 的字典输出中选取指定键，返回新的 Runnable。

### [`pipe`](https://reference.langchain.com/javascript/langchain-core/tools/DynamicTool/pipe) {#member-pipe-15}

返回类型：`Runnable<any, Exclude<NewRunOutput, Error>>`。

创建一个依次执行多个 Runnable 的序列。前一个 Runnable 的输出作为下一个 Runnable 或类 Runnable 对象的输入。

### [`stream`](https://reference.langchain.com/javascript/langchain-core/tools/DynamicTool/stream) {#member-stream-16}

返回类型：`Promise<IterableReadableStream<ToolMessage<MessageStructure<MessageToolSet>> | ToolOutputT>>`。

分块输出结果。

### [`streamEvents`](https://reference.langchain.com/javascript/langchain-core/tools/DynamicTool/streamEvents) {#member-streamEvents-17}

返回类型：`IterableReadableStream<StreamEvent>`。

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

### [`toJSON`](https://reference.langchain.com/javascript/langchain-core/tools/DynamicTool/toJSON) {#member-toJSON-18}

返回类型：`Serialized`。

返回本对象的 LangChain 序列化表示。

### [`toJSONNotImplemented`](https://reference.langchain.com/javascript/langchain-core/tools/DynamicTool/toJSONNotImplemented) {#member-toJSONNotImplemented-19}

返回类型：`SerializedNotImplemented`。

返回表示当前对象未实现序列化的占位对象。

### [`transform`](https://reference.langchain.com/javascript/langchain-core/tools/DynamicTool/transform) {#member-transform-20}

返回类型：`AsyncGenerator<ToolMessage<MessageStructure<MessageToolSet>> | ToolOutputT>`。

`transform()` 的默认实现会先缓冲输入，再调用 `stream()`。如果子类可以在输入仍在生成时就开始输出，应重写此方法。

### [`withConfig`](https://reference.langchain.com/javascript/langchain-core/tools/DynamicTool/withConfig) {#member-withConfig-21}

返回类型：`Runnable<any, ToolMessage<MessageStructure<MessageToolSet>> | ToolOutputT, RunnableConfig<Record<string, any>>>`。

将配置绑定到 Runnable 并返回新的 Runnable。

### [`withFallbacks`](https://reference.langchain.com/javascript/langchain-core/tools/DynamicTool/withFallbacks) {#member-withFallbacks-22}

返回类型：`RunnableWithFallbacks<any, ToolMessage<MessageStructure<MessageToolSet>> | ToolOutputT>`。

根据当前 Runnable 创建一个新 Runnable。首次调用失败时，按传入的后备 Runnable 继续尝试。

### [`withListeners`](https://reference.langchain.com/javascript/langchain-core/tools/DynamicTool/withListeners) {#member-withListeners-23}

返回类型：`Runnable<any, ToolMessage<MessageStructure<MessageToolSet>> | ToolOutputT, RunnableConfig<Record<string, any>>>`。

为 Runnable 绑定生命周期监听器并返回新的 Runnable。`Run` 对象包含运行 ID、类型、输入、输出、错误、开始时间、结束时间以及添加到这次运行的标签和元数据。

### [`withRetry`](https://reference.langchain.com/javascript/langchain-core/tools/DynamicTool/withRetry) {#member-withRetry-24}

返回类型：`RunnableRetry<any, ToolMessage<MessageStructure<MessageToolSet>> | ToolOutputT, RunnableConfig<Record<string, any>>>`。

为现有 Runnable 加上重试机制。

### [`isRunnable`](https://reference.langchain.com/javascript/langchain-core/tools/DynamicTool/isRunnable) {#member-isRunnable-25}

返回类型：`thing is Runnable<any, any, RunnableConfig<Record<string, any>>>`。

判断传入的值是否为 Runnable。

### [`lc_name`](https://reference.langchain.com/javascript/langchain-core/tools/DynamicTool/lc_name) {#member-lc_name-26}

返回类型：`string`。

可序列化对象的名称。可以重写此方法来设置别名，或在代码压缩后保留序列化时所用的模块名称。

此方法为静态方法，供加载过程使用。

### [`call`](https://reference.langchain.com/javascript/langchain-core/tools/DynamicTool/call) {#member-call-27}

返回类型：`Promise<ToolReturnType<NonNullable<TArg>, TConfig, ToolOutputT>>`。

使用参数调用工具。此方法已弃用，请改用 `invoke()`。

### [`streamLog`](https://reference.langchain.com/javascript/langchain-core/tools/DynamicTool/streamLog) {#member-streamLog-28}

返回类型：`AsyncGenerator<RunLogPatch>`。

以流的方式输出回调系统收到的 Runnable 输出，包括大语言模型、检索器、工具等所有内部运行的输出。输出采用日志对象，其中列出各步骤用于描述运行状态变化的 JSON Patch 操作，并包含运行的最终状态。按顺序应用这些操作即可还原状态。

## 继承自 `Tool` 的成员

### [`callbacks`](https://reference.langchain.com/javascript/langchain-core/tools/Tool/callbacks) {#inherited-Tool-callbacks-0}

类型：`Callbacks`。

### [`defaultConfig`](https://reference.langchain.com/javascript/langchain-core/tools/Tool/defaultConfig) {#inherited-Tool-defaultConfig-1}

类型：`ToolRunnableConfig`。

### [`description`](https://reference.langchain.com/javascript/langchain-core/tools/Tool/description) {#inherited-Tool-description-2}

类型：`string`。

### [`extras`](https://reference.langchain.com/javascript/langchain-core/tools/Tool/extras) {#inherited-Tool-extras-3}

类型：`Record<string, unknown>`。

### [`lc_kwargs`](https://reference.langchain.com/javascript/langchain-core/tools/Tool/lc_kwargs) {#inherited-Tool-lc_kwargs-4}

类型：`SerializedFields`。

### [`lc_runnable`](https://reference.langchain.com/javascript/langchain-core/tools/Tool/lc_runnable) {#inherited-Tool-lc_runnable-5}

类型：`boolean`。

### [`lc_serializable`](https://reference.langchain.com/javascript/langchain-core/tools/Tool/lc_serializable) {#inherited-Tool-lc_serializable-6}

类型：`boolean`。

### [`metadata`](https://reference.langchain.com/javascript/langchain-core/tools/Tool/metadata) {#inherited-Tool-metadata-7}

类型：`Record<string, unknown>`。

### [`name`](https://reference.langchain.com/javascript/langchain-core/tools/Tool/name) {#inherited-Tool-name-8}

类型：`string`。

### [`responseFormat`](https://reference.langchain.com/javascript/langchain-core/tools/Tool/responseFormat) {#inherited-Tool-responseFormat-9}

类型：`string`。

### [`returnDirect`](https://reference.langchain.com/javascript/langchain-core/tools/Tool/returnDirect) {#inherited-Tool-returnDirect-10}

类型：`boolean`。

### [`schema`](https://reference.langchain.com/javascript/langchain-core/tools/Tool/schema) {#inherited-Tool-schema-11}

此成员继承自 `Tool`。

### [`tags`](https://reference.langchain.com/javascript/langchain-core/tools/Tool/tags) {#inherited-Tool-tags-12}

类型：`string[]`。

### [`verbose`](https://reference.langchain.com/javascript/langchain-core/tools/Tool/verbose) {#inherited-Tool-verbose-13}

类型：`boolean`。

### [`verboseParsingErrors`](https://reference.langchain.com/javascript/langchain-core/tools/Tool/verboseParsingErrors) {#inherited-Tool-verboseParsingErrors-14}

类型：`boolean`。

### [`lc_aliases`](https://reference.langchain.com/javascript/langchain-core/tools/Tool/lc_aliases) {#inherited-Tool-lc_aliases-15}

此成员继承自 `Tool`。

### [`lc_attributes`](https://reference.langchain.com/javascript/langchain-core/tools/Tool/lc_attributes) {#inherited-Tool-lc_attributes-16}

此成员继承自 `Tool`。

### [`lc_id`](https://reference.langchain.com/javascript/langchain-core/tools/Tool/lc_id) {#inherited-Tool-lc_id-17}

类型：`string[]`。

### [`lc_namespace`](https://reference.langchain.com/javascript/langchain-core/tools/Tool/lc_namespace) {#inherited-Tool-lc_namespace-18}

类型：`string[]`。

### [`lc_secrets`](https://reference.langchain.com/javascript/langchain-core/tools/Tool/lc_secrets) {#inherited-Tool-lc_secrets-19}

此成员继承自 `Tool`。

### [`lc_serializable_keys`](https://reference.langchain.com/javascript/langchain-core/tools/Tool/lc_serializable_keys) {#inherited-Tool-lc_serializable_keys-20}

类型：`string[] | undefined`。

### [`_addVersion`](https://reference.langchain.com/javascript/langchain-core/tools/Tool/_addVersion) {#inherited-Tool-_addVersion-0}

此成员继承自 `Tool`。

### [`_batchWithConfig`](https://reference.langchain.com/javascript/langchain-core/tools/Tool/_batchWithConfig) {#inherited-Tool-_batchWithConfig-1}

类型：`Promise<ToolMessage<MessageStructure<MessageToolSet>> | Error | ToolOutputT[]>`。

### [`_call`](https://reference.langchain.com/javascript/langchain-core/tools/Tool/_call) {#inherited-Tool-_call-2}

类型：`Promise<ToolOutputT> | AsyncGenerator<ToolEventT, ToolOutputT, any>`。

### [`_callWithConfig`](https://reference.langchain.com/javascript/langchain-core/tools/Tool/_callWithConfig) {#inherited-Tool-_callWithConfig-3}

类型：`Promise<ToolMessage<MessageStructure<MessageToolSet>> | ToolOutputT>`。

### [`_getOptionsList`](https://reference.langchain.com/javascript/langchain-core/tools/Tool/_getOptionsList) {#inherited-Tool-_getOptionsList-4}

类型：`Partial<O>[]`。

### [`_separateRunnableConfigFromCallOptions`](https://reference.langchain.com/javascript/langchain-core/tools/Tool/_separateRunnableConfigFromCallOptions) {#inherited-Tool-_separateRunnableConfigFromCallOptions-5}

类型：`[RunnableConfig<Record<string, any>>, Omit<Partial<RunnableConfig<Record<string, any>>>, keyof RunnableConfig<Record<string, any>>>]`。

### [`_streamIterator`](https://reference.langchain.com/javascript/langchain-core/tools/Tool/_streamIterator) {#inherited-Tool-_streamIterator-6}

类型：`AsyncGenerator<ToolMessage<MessageStructure<MessageToolSet>> | ToolOutputT>`。

### [`_streamLog`](https://reference.langchain.com/javascript/langchain-core/tools/Tool/_streamLog) {#inherited-Tool-_streamLog-7}

类型：`AsyncGenerator<RunLogPatch>`。

### [`_transformStreamWithConfig`](https://reference.langchain.com/javascript/langchain-core/tools/Tool/_transformStreamWithConfig) {#inherited-Tool-_transformStreamWithConfig-8}

类型：`AsyncGenerator<O>`。

### [`assign`](https://reference.langchain.com/javascript/langchain-core/tools/Tool/assign) {#inherited-Tool-assign-9}

类型：`Runnable`。

### [`asTool`](https://reference.langchain.com/javascript/langchain-core/tools/Tool/asTool) {#inherited-Tool-asTool-10}

类型：`RunnableToolLike<InteropZodType<ToolCall<string, Record<string, any>> | T>, ToolMessage<MessageStructure<MessageToolSet>> | ToolOutputT>`。

### [`batch`](https://reference.langchain.com/javascript/langchain-core/tools/Tool/batch) {#inherited-Tool-batch-11}

类型：`Promise<ToolMessage<MessageStructure<MessageToolSet>> | ToolOutputT[]>`。

### [`call`](https://reference.langchain.com/javascript/langchain-core/tools/Tool/call) {#inherited-Tool-call-12}

类型：`Promise<ToolReturnType<NonNullable<TArg>, TConfig, ToolOutputT>>`。

### [`getGraph`](https://reference.langchain.com/javascript/langchain-core/tools/Tool/getGraph) {#inherited-Tool-getGraph-13}

类型：`Graph`。

### [`getName`](https://reference.langchain.com/javascript/langchain-core/tools/Tool/getName) {#inherited-Tool-getName-14}

类型：`string`。

### [`invoke`](https://reference.langchain.com/javascript/langchain-core/tools/Tool/invoke) {#inherited-Tool-invoke-15}

类型：`Promise<ToolReturnType<TInput, TConfig, ToolOutputT>>`。

### [`pick`](https://reference.langchain.com/javascript/langchain-core/tools/Tool/pick) {#inherited-Tool-pick-16}

类型：`Runnable`。

### [`pipe`](https://reference.langchain.com/javascript/langchain-core/tools/Tool/pipe) {#inherited-Tool-pipe-17}

类型：`Runnable<any, Exclude<NewRunOutput, Error>>`。

### [`stream`](https://reference.langchain.com/javascript/langchain-core/tools/Tool/stream) {#inherited-Tool-stream-18}

类型：`Promise<IterableReadableStream<ToolMessage<MessageStructure<MessageToolSet>> | ToolOutputT>>`。

### [`streamEvents`](https://reference.langchain.com/javascript/langchain-core/tools/Tool/streamEvents) {#inherited-Tool-streamEvents-19}

类型：`IterableReadableStream<StreamEvent>`。

### [`streamLog`](https://reference.langchain.com/javascript/langchain-core/tools/Tool/streamLog) {#inherited-Tool-streamLog-20}

类型：`AsyncGenerator<RunLogPatch>`。

### [`toJSON`](https://reference.langchain.com/javascript/langchain-core/tools/Tool/toJSON) {#inherited-Tool-toJSON-21}

类型：`Serialized`。

### [`toJSONNotImplemented`](https://reference.langchain.com/javascript/langchain-core/tools/Tool/toJSONNotImplemented) {#inherited-Tool-toJSONNotImplemented-22}

类型：`SerializedNotImplemented`。

### [`transform`](https://reference.langchain.com/javascript/langchain-core/tools/Tool/transform) {#inherited-Tool-transform-23}

类型：`AsyncGenerator<ToolMessage<MessageStructure<MessageToolSet>> | ToolOutputT>`。

### [`withConfig`](https://reference.langchain.com/javascript/langchain-core/tools/Tool/withConfig) {#inherited-Tool-withConfig-24}

类型：`Runnable<any, ToolMessage<MessageStructure<MessageToolSet>> | ToolOutputT, RunnableConfig<Record<string, any>>>`。

### [`withFallbacks`](https://reference.langchain.com/javascript/langchain-core/tools/Tool/withFallbacks) {#inherited-Tool-withFallbacks-25}

类型：`RunnableWithFallbacks<any, ToolMessage<MessageStructure<MessageToolSet>> | ToolOutputT>`。

### [`withListeners`](https://reference.langchain.com/javascript/langchain-core/tools/Tool/withListeners) {#inherited-Tool-withListeners-26}

类型：`Runnable<any, ToolMessage<MessageStructure<MessageToolSet>> | ToolOutputT, RunnableConfig<Record<string, any>>>`。

### [`withRetry`](https://reference.langchain.com/javascript/langchain-core/tools/Tool/withRetry) {#inherited-Tool-withRetry-27}

类型：`RunnableRetry<any, ToolMessage<MessageStructure<MessageToolSet>> | ToolOutputT, RunnableConfig<Record<string, any>>>`。

### [`isRunnable`](https://reference.langchain.com/javascript/langchain-core/tools/Tool/isRunnable) {#inherited-Tool-isRunnable-28}

类型：`thing is Runnable<any, any, RunnableConfig<Record<string, any>>>`。

### [`lc_name`](https://reference.langchain.com/javascript/langchain-core/tools/Tool/lc_name) {#inherited-Tool-lc_name-29}

类型：`string`。

## 继承自 `StructuredTool` 的成员

### [`callbacks`](https://reference.langchain.com/javascript/langchain-core/tools/StructuredTool/callbacks) {#inherited-StructuredTool-callbacks-0}

类型：`Callbacks`。

### [`defaultConfig`](https://reference.langchain.com/javascript/langchain-core/tools/StructuredTool/defaultConfig) {#inherited-StructuredTool-defaultConfig-1}

类型：`ToolRunnableConfig`。

### [`description`](https://reference.langchain.com/javascript/langchain-core/tools/StructuredTool/description) {#inherited-StructuredTool-description-2}

类型：`string`。

### [`extras`](https://reference.langchain.com/javascript/langchain-core/tools/StructuredTool/extras) {#inherited-StructuredTool-extras-3}

类型：`Record<string, unknown>`。

### [`lc_kwargs`](https://reference.langchain.com/javascript/langchain-core/tools/StructuredTool/lc_kwargs) {#inherited-StructuredTool-lc_kwargs-4}

类型：`SerializedFields`。

### [`lc_runnable`](https://reference.langchain.com/javascript/langchain-core/tools/StructuredTool/lc_runnable) {#inherited-StructuredTool-lc_runnable-5}

类型：`boolean`。

### [`lc_serializable`](https://reference.langchain.com/javascript/langchain-core/tools/StructuredTool/lc_serializable) {#inherited-StructuredTool-lc_serializable-6}

类型：`boolean`。

### [`metadata`](https://reference.langchain.com/javascript/langchain-core/tools/StructuredTool/metadata) {#inherited-StructuredTool-metadata-7}

类型：`Record<string, unknown>`。

### [`name`](https://reference.langchain.com/javascript/langchain-core/tools/StructuredTool/name) {#inherited-StructuredTool-name-8}

类型：`string`。

### [`responseFormat`](https://reference.langchain.com/javascript/langchain-core/tools/StructuredTool/responseFormat) {#inherited-StructuredTool-responseFormat-9}

类型：`string`。

### [`returnDirect`](https://reference.langchain.com/javascript/langchain-core/tools/StructuredTool/returnDirect) {#inherited-StructuredTool-returnDirect-10}

类型：`boolean`。

### [`schema`](https://reference.langchain.com/javascript/langchain-core/tools/StructuredTool/schema) {#inherited-StructuredTool-schema-11}

类型：`SchemaT`。

### [`tags`](https://reference.langchain.com/javascript/langchain-core/tools/StructuredTool/tags) {#inherited-StructuredTool-tags-12}

类型：`string[]`。

### [`verbose`](https://reference.langchain.com/javascript/langchain-core/tools/StructuredTool/verbose) {#inherited-StructuredTool-verbose-13}

类型：`boolean`。

### [`verboseParsingErrors`](https://reference.langchain.com/javascript/langchain-core/tools/StructuredTool/verboseParsingErrors) {#inherited-StructuredTool-verboseParsingErrors-14}

类型：`boolean`。

### [`lc_aliases`](https://reference.langchain.com/javascript/langchain-core/tools/StructuredTool/lc_aliases) {#inherited-StructuredTool-lc_aliases-15}

此成员继承自 `StructuredTool`。

### [`lc_attributes`](https://reference.langchain.com/javascript/langchain-core/tools/StructuredTool/lc_attributes) {#inherited-StructuredTool-lc_attributes-16}

此成员继承自 `StructuredTool`。

### [`lc_id`](https://reference.langchain.com/javascript/langchain-core/tools/StructuredTool/lc_id) {#inherited-StructuredTool-lc_id-17}

类型：`string[]`。

### [`lc_namespace`](https://reference.langchain.com/javascript/langchain-core/tools/StructuredTool/lc_namespace) {#inherited-StructuredTool-lc_namespace-18}

类型：`string[]`。

### [`lc_secrets`](https://reference.langchain.com/javascript/langchain-core/tools/StructuredTool/lc_secrets) {#inherited-StructuredTool-lc_secrets-19}

此成员继承自 `StructuredTool`。

### [`lc_serializable_keys`](https://reference.langchain.com/javascript/langchain-core/tools/StructuredTool/lc_serializable_keys) {#inherited-StructuredTool-lc_serializable_keys-20}

类型：`string[] | undefined`。

### [`_addVersion`](https://reference.langchain.com/javascript/langchain-core/tools/StructuredTool/_addVersion) {#inherited-StructuredTool-_addVersion-0}

此成员继承自 `StructuredTool`。

### [`_batchWithConfig`](https://reference.langchain.com/javascript/langchain-core/tools/StructuredTool/_batchWithConfig) {#inherited-StructuredTool-_batchWithConfig-1}

类型：`Promise<ToolMessage<MessageStructure<MessageToolSet>> | Error | ToolOutputT[]>`。

### [`_call`](https://reference.langchain.com/javascript/langchain-core/tools/StructuredTool/_call) {#inherited-StructuredTool-_call-2}

类型：`Promise<ToolOutputT> | AsyncGenerator<ToolEventT, ToolOutputT, any>`。

### [`_callWithConfig`](https://reference.langchain.com/javascript/langchain-core/tools/StructuredTool/_callWithConfig) {#inherited-StructuredTool-_callWithConfig-3}

类型：`Promise<ToolMessage<MessageStructure<MessageToolSet>> | ToolOutputT>`。

### [`_getOptionsList`](https://reference.langchain.com/javascript/langchain-core/tools/StructuredTool/_getOptionsList) {#inherited-StructuredTool-_getOptionsList-4}

类型：`Partial<O>[]`。

### [`_separateRunnableConfigFromCallOptions`](https://reference.langchain.com/javascript/langchain-core/tools/StructuredTool/_separateRunnableConfigFromCallOptions) {#inherited-StructuredTool-_separateRunnableConfigFromCallOptions-5}

类型：`[RunnableConfig<Record<string, any>>, Omit<Partial<RunnableConfig<Record<string, any>>>, keyof RunnableConfig<Record<string, any>>>]`。

### [`_streamIterator`](https://reference.langchain.com/javascript/langchain-core/tools/StructuredTool/_streamIterator) {#inherited-StructuredTool-_streamIterator-6}

类型：`AsyncGenerator<ToolMessage<MessageStructure<MessageToolSet>> | ToolOutputT>`。

### [`_streamLog`](https://reference.langchain.com/javascript/langchain-core/tools/StructuredTool/_streamLog) {#inherited-StructuredTool-_streamLog-7}

类型：`AsyncGenerator<RunLogPatch>`。

### [`_transformStreamWithConfig`](https://reference.langchain.com/javascript/langchain-core/tools/StructuredTool/_transformStreamWithConfig) {#inherited-StructuredTool-_transformStreamWithConfig-8}

类型：`AsyncGenerator<O>`。

### [`assign`](https://reference.langchain.com/javascript/langchain-core/tools/StructuredTool/assign) {#inherited-StructuredTool-assign-9}

类型：`Runnable`。

### [`asTool`](https://reference.langchain.com/javascript/langchain-core/tools/StructuredTool/asTool) {#inherited-StructuredTool-asTool-10}

类型：`RunnableToolLike<InteropZodType<ToolCall<string, Record<string, any>> | T>, ToolMessage<MessageStructure<MessageToolSet>> | ToolOutputT>`。

### [`batch`](https://reference.langchain.com/javascript/langchain-core/tools/StructuredTool/batch) {#inherited-StructuredTool-batch-11}

类型：`Promise<ToolMessage<MessageStructure<MessageToolSet>> | ToolOutputT[]>`。

### [`call`](https://reference.langchain.com/javascript/langchain-core/tools/StructuredTool/call) {#inherited-StructuredTool-call-12}

类型：`Promise<ToolReturnType<TArg, TConfig, ToolOutputT>>`。

### [`getGraph`](https://reference.langchain.com/javascript/langchain-core/tools/StructuredTool/getGraph) {#inherited-StructuredTool-getGraph-13}

类型：`Graph`。

### [`getName`](https://reference.langchain.com/javascript/langchain-core/tools/StructuredTool/getName) {#inherited-StructuredTool-getName-14}

类型：`string`。

### [`invoke`](https://reference.langchain.com/javascript/langchain-core/tools/StructuredTool/invoke) {#inherited-StructuredTool-invoke-15}

类型：`Promise<ToolReturnType<TInput, TConfig, ToolOutputT>>`。

### [`pick`](https://reference.langchain.com/javascript/langchain-core/tools/StructuredTool/pick) {#inherited-StructuredTool-pick-16}

类型：`Runnable`。

### [`pipe`](https://reference.langchain.com/javascript/langchain-core/tools/StructuredTool/pipe) {#inherited-StructuredTool-pipe-17}

类型：`Runnable<StructuredToolCallInput<SchemaT, SchemaInputT>, Exclude<NewRunOutput, Error>>`。

### [`stream`](https://reference.langchain.com/javascript/langchain-core/tools/StructuredTool/stream) {#inherited-StructuredTool-stream-18}

类型：`Promise<IterableReadableStream<ToolMessage<MessageStructure<MessageToolSet>> | ToolOutputT>>`。

### [`streamEvents`](https://reference.langchain.com/javascript/langchain-core/tools/StructuredTool/streamEvents) {#inherited-StructuredTool-streamEvents-19}

类型：`IterableReadableStream<StreamEvent>`。

### [`streamLog`](https://reference.langchain.com/javascript/langchain-core/tools/StructuredTool/streamLog) {#inherited-StructuredTool-streamLog-20}

类型：`AsyncGenerator<RunLogPatch>`。

### [`toJSON`](https://reference.langchain.com/javascript/langchain-core/tools/StructuredTool/toJSON) {#inherited-StructuredTool-toJSON-21}

类型：`Serialized`。

### [`toJSONNotImplemented`](https://reference.langchain.com/javascript/langchain-core/tools/StructuredTool/toJSONNotImplemented) {#inherited-StructuredTool-toJSONNotImplemented-22}

类型：`SerializedNotImplemented`。

### [`transform`](https://reference.langchain.com/javascript/langchain-core/tools/StructuredTool/transform) {#inherited-StructuredTool-transform-23}

类型：`AsyncGenerator<ToolMessage<MessageStructure<MessageToolSet>> | ToolOutputT>`。

### [`withConfig`](https://reference.langchain.com/javascript/langchain-core/tools/StructuredTool/withConfig) {#inherited-StructuredTool-withConfig-24}

类型：`Runnable<StructuredToolCallInput<SchemaT, SchemaInputT>, ToolMessage<MessageStructure<MessageToolSet>> | ToolOutputT, RunnableConfig<Record<string, any>>>`。

### [`withFallbacks`](https://reference.langchain.com/javascript/langchain-core/tools/StructuredTool/withFallbacks) {#inherited-StructuredTool-withFallbacks-25}

类型：`RunnableWithFallbacks<StructuredToolCallInput<SchemaT, SchemaInputT>, ToolMessage<MessageStructure<MessageToolSet>> | ToolOutputT>`。

### [`withListeners`](https://reference.langchain.com/javascript/langchain-core/tools/StructuredTool/withListeners) {#inherited-StructuredTool-withListeners-26}

类型：`Runnable<StructuredToolCallInput<SchemaT, SchemaInputT>, ToolMessage<MessageStructure<MessageToolSet>> | ToolOutputT, RunnableConfig<Record<string, any>>>`。

### [`withRetry`](https://reference.langchain.com/javascript/langchain-core/tools/StructuredTool/withRetry) {#inherited-StructuredTool-withRetry-27}

类型：`RunnableRetry<StructuredToolCallInput<SchemaT, SchemaInputT>, ToolMessage<MessageStructure<MessageToolSet>> | ToolOutputT, RunnableConfig<Record<string, any>>>`。

### [`isRunnable`](https://reference.langchain.com/javascript/langchain-core/tools/StructuredTool/isRunnable) {#inherited-StructuredTool-isRunnable-28}

类型：`thing is Runnable<any, any, RunnableConfig<Record<string, any>>>`。

### [`lc_name`](https://reference.langchain.com/javascript/langchain-core/tools/StructuredTool/lc_name) {#inherited-StructuredTool-lc_name-29}

类型：`string`。

## 继承自 `BaseLangChain` 的成员

### [`callbacks`](https://reference.langchain.com/javascript/langchain-core/language_models/base/BaseLangChain/callbacks) {#inherited-BaseLangChain-callbacks-0}

类型：`Callbacks`。

### [`lc_kwargs`](https://reference.langchain.com/javascript/langchain-core/language_models/base/BaseLangChain/lc_kwargs) {#inherited-BaseLangChain-lc_kwargs-1}

类型：`SerializedFields`。

### [`lc_namespace`](https://reference.langchain.com/javascript/langchain-core/language_models/base/BaseLangChain/lc_namespace) {#inherited-BaseLangChain-lc_namespace-2}

类型：`string[]`。

### [`lc_runnable`](https://reference.langchain.com/javascript/langchain-core/language_models/base/BaseLangChain/lc_runnable) {#inherited-BaseLangChain-lc_runnable-3}

类型：`boolean`。

### [`lc_serializable`](https://reference.langchain.com/javascript/langchain-core/language_models/base/BaseLangChain/lc_serializable) {#inherited-BaseLangChain-lc_serializable-4}

类型：`boolean`。

### [`metadata`](https://reference.langchain.com/javascript/langchain-core/language_models/base/BaseLangChain/metadata) {#inherited-BaseLangChain-metadata-5}

类型：`Record<string, unknown>`。

### [`name`](https://reference.langchain.com/javascript/langchain-core/language_models/base/BaseLangChain/name) {#inherited-BaseLangChain-name-6}

类型：`string`。

### [`tags`](https://reference.langchain.com/javascript/langchain-core/language_models/base/BaseLangChain/tags) {#inherited-BaseLangChain-tags-7}

类型：`string[]`。

### [`verbose`](https://reference.langchain.com/javascript/langchain-core/language_models/base/BaseLangChain/verbose) {#inherited-BaseLangChain-verbose-8}

类型：`boolean`。

### [`lc_aliases`](https://reference.langchain.com/javascript/langchain-core/language_models/base/BaseLangChain/lc_aliases) {#inherited-BaseLangChain-lc_aliases-9}

此成员继承自 `BaseLangChain`。

### [`lc_attributes`](https://reference.langchain.com/javascript/langchain-core/language_models/base/BaseLangChain/lc_attributes) {#inherited-BaseLangChain-lc_attributes-10}

此成员继承自 `BaseLangChain`。

### [`lc_id`](https://reference.langchain.com/javascript/langchain-core/language_models/base/BaseLangChain/lc_id) {#inherited-BaseLangChain-lc_id-11}

类型：`string[]`。

### [`lc_secrets`](https://reference.langchain.com/javascript/langchain-core/language_models/base/BaseLangChain/lc_secrets) {#inherited-BaseLangChain-lc_secrets-12}

此成员继承自 `BaseLangChain`。

### [`lc_serializable_keys`](https://reference.langchain.com/javascript/langchain-core/language_models/base/BaseLangChain/lc_serializable_keys) {#inherited-BaseLangChain-lc_serializable_keys-13}

类型：`string[] | undefined`。

### [`_addVersion`](https://reference.langchain.com/javascript/langchain-core/language_models/base/BaseLangChain/_addVersion) {#inherited-BaseLangChain-_addVersion-0}

此成员继承自 `BaseLangChain`。

### [`_batchWithConfig`](https://reference.langchain.com/javascript/langchain-core/language_models/base/BaseLangChain/_batchWithConfig) {#inherited-BaseLangChain-_batchWithConfig-1}

类型：`Promise<Error | RunOutput[]>`。

### [`_callWithConfig`](https://reference.langchain.com/javascript/langchain-core/language_models/base/BaseLangChain/_callWithConfig) {#inherited-BaseLangChain-_callWithConfig-2}

类型：`Promise<RunOutput>`。

### [`_getOptionsList`](https://reference.langchain.com/javascript/langchain-core/language_models/base/BaseLangChain/_getOptionsList) {#inherited-BaseLangChain-_getOptionsList-3}

类型：`Partial<O>[]`。

### [`_separateRunnableConfigFromCallOptions`](https://reference.langchain.com/javascript/langchain-core/language_models/base/BaseLangChain/_separateRunnableConfigFromCallOptions) {#inherited-BaseLangChain-_separateRunnableConfigFromCallOptions-4}

类型：`[RunnableConfig<Record<string, any>>, Omit<Partial<CallOptions>, keyof RunnableConfig<Record<string, any>>>]`。

### [`_streamIterator`](https://reference.langchain.com/javascript/langchain-core/language_models/base/BaseLangChain/_streamIterator) {#inherited-BaseLangChain-_streamIterator-5}

类型：`AsyncGenerator<RunOutput>`。

### [`_streamLog`](https://reference.langchain.com/javascript/langchain-core/language_models/base/BaseLangChain/_streamLog) {#inherited-BaseLangChain-_streamLog-6}

类型：`AsyncGenerator<RunLogPatch>`。

### [`_transformStreamWithConfig`](https://reference.langchain.com/javascript/langchain-core/language_models/base/BaseLangChain/_transformStreamWithConfig) {#inherited-BaseLangChain-_transformStreamWithConfig-7}

类型：`AsyncGenerator<O>`。

### [`assign`](https://reference.langchain.com/javascript/langchain-core/language_models/base/BaseLangChain/assign) {#inherited-BaseLangChain-assign-8}

类型：`Runnable`。

### [`asTool`](https://reference.langchain.com/javascript/langchain-core/language_models/base/BaseLangChain/asTool) {#inherited-BaseLangChain-asTool-9}

类型：`RunnableToolLike<InteropZodType<T | ToolCall<string, Record<string, any>>>, RunOutput>`。

### [`batch`](https://reference.langchain.com/javascript/langchain-core/language_models/base/BaseLangChain/batch) {#inherited-BaseLangChain-batch-10}

类型：`Promise<RunOutput[]>`。

### [`getGraph`](https://reference.langchain.com/javascript/langchain-core/language_models/base/BaseLangChain/getGraph) {#inherited-BaseLangChain-getGraph-11}

类型：`Graph`。

### [`getName`](https://reference.langchain.com/javascript/langchain-core/language_models/base/BaseLangChain/getName) {#inherited-BaseLangChain-getName-12}

类型：`string`。

### [`invoke`](https://reference.langchain.com/javascript/langchain-core/language_models/base/BaseLangChain/invoke) {#inherited-BaseLangChain-invoke-13}

类型：`Promise<RunOutput>`。

### [`pick`](https://reference.langchain.com/javascript/langchain-core/language_models/base/BaseLangChain/pick) {#inherited-BaseLangChain-pick-14}

类型：`Runnable`。

### [`pipe`](https://reference.langchain.com/javascript/langchain-core/language_models/base/BaseLangChain/pipe) {#inherited-BaseLangChain-pipe-15}

类型：`Runnable<RunInput, Exclude<NewRunOutput, Error>>`。

### [`stream`](https://reference.langchain.com/javascript/langchain-core/language_models/base/BaseLangChain/stream) {#inherited-BaseLangChain-stream-16}

类型：`Promise<IterableReadableStream<RunOutput>>`。

### [`streamEvents`](https://reference.langchain.com/javascript/langchain-core/language_models/base/BaseLangChain/streamEvents) {#inherited-BaseLangChain-streamEvents-17}

类型：`IterableReadableStream<StreamEvent>`。

### [`streamLog`](https://reference.langchain.com/javascript/langchain-core/language_models/base/BaseLangChain/streamLog) {#inherited-BaseLangChain-streamLog-18}

类型：`AsyncGenerator<RunLogPatch>`。

### [`toJSON`](https://reference.langchain.com/javascript/langchain-core/language_models/base/BaseLangChain/toJSON) {#inherited-BaseLangChain-toJSON-19}

类型：`Serialized`。

### [`toJSONNotImplemented`](https://reference.langchain.com/javascript/langchain-core/language_models/base/BaseLangChain/toJSONNotImplemented) {#inherited-BaseLangChain-toJSONNotImplemented-20}

类型：`SerializedNotImplemented`。

### [`transform`](https://reference.langchain.com/javascript/langchain-core/language_models/base/BaseLangChain/transform) {#inherited-BaseLangChain-transform-21}

类型：`AsyncGenerator<RunOutput>`。

### [`withConfig`](https://reference.langchain.com/javascript/langchain-core/language_models/base/BaseLangChain/withConfig) {#inherited-BaseLangChain-withConfig-22}

类型：`Runnable<RunInput, RunOutput, CallOptions>`。

### [`withFallbacks`](https://reference.langchain.com/javascript/langchain-core/language_models/base/BaseLangChain/withFallbacks) {#inherited-BaseLangChain-withFallbacks-23}

类型：`RunnableWithFallbacks<RunInput, RunOutput>`。

### [`withListeners`](https://reference.langchain.com/javascript/langchain-core/language_models/base/BaseLangChain/withListeners) {#inherited-BaseLangChain-withListeners-24}

类型：`Runnable<RunInput, RunOutput, CallOptions>`。

### [`withRetry`](https://reference.langchain.com/javascript/langchain-core/language_models/base/BaseLangChain/withRetry) {#inherited-BaseLangChain-withRetry-25}

类型：`RunnableRetry<RunInput, RunOutput, CallOptions>`。

### [`isRunnable`](https://reference.langchain.com/javascript/langchain-core/language_models/base/BaseLangChain/isRunnable) {#inherited-BaseLangChain-isRunnable-26}

类型：`thing is Runnable<any, any, RunnableConfig<Record<string, any>>>`。

### [`lc_name`](https://reference.langchain.com/javascript/langchain-core/language_models/base/BaseLangChain/lc_name) {#inherited-BaseLangChain-lc_name-27}

类型：`string`。

## 继承自 `Runnable` 的成员

### [`lc_kwargs`](https://reference.langchain.com/javascript/langchain-core/runnables/Runnable/lc_kwargs) {#inherited-Runnable-lc_kwargs-0}

类型：`SerializedFields`。

### [`lc_namespace`](https://reference.langchain.com/javascript/langchain-core/runnables/Runnable/lc_namespace) {#inherited-Runnable-lc_namespace-1}

类型：`string[]`。

### [`lc_runnable`](https://reference.langchain.com/javascript/langchain-core/runnables/Runnable/lc_runnable) {#inherited-Runnable-lc_runnable-2}

类型：`boolean`。

### [`lc_serializable`](https://reference.langchain.com/javascript/langchain-core/runnables/Runnable/lc_serializable) {#inherited-Runnable-lc_serializable-3}

类型：`boolean`。

### [`name`](https://reference.langchain.com/javascript/langchain-core/runnables/Runnable/name) {#inherited-Runnable-name-4}

类型：`string`。

### [`lc_aliases`](https://reference.langchain.com/javascript/langchain-core/runnables/Runnable/lc_aliases) {#inherited-Runnable-lc_aliases-5}

此成员继承自 `Runnable`。

### [`lc_attributes`](https://reference.langchain.com/javascript/langchain-core/runnables/Runnable/lc_attributes) {#inherited-Runnable-lc_attributes-6}

类型：`SerializedFields | undefined`。

### [`lc_id`](https://reference.langchain.com/javascript/langchain-core/runnables/Runnable/lc_id) {#inherited-Runnable-lc_id-7}

类型：`string[]`。

### [`lc_secrets`](https://reference.langchain.com/javascript/langchain-core/runnables/Runnable/lc_secrets) {#inherited-Runnable-lc_secrets-8}

此成员继承自 `Runnable`。

### [`lc_serializable_keys`](https://reference.langchain.com/javascript/langchain-core/runnables/Runnable/lc_serializable_keys) {#inherited-Runnable-lc_serializable_keys-9}

类型：`string[] | undefined`。

### [`_batchWithConfig`](https://reference.langchain.com/javascript/langchain-core/runnables/Runnable/_batchWithConfig) {#inherited-Runnable-_batchWithConfig-0}

类型：`Promise<Error | RunOutput[]>`。

### [`_callWithConfig`](https://reference.langchain.com/javascript/langchain-core/runnables/Runnable/_callWithConfig) {#inherited-Runnable-_callWithConfig-1}

类型：`Promise<RunOutput>`。

### [`_getOptionsList`](https://reference.langchain.com/javascript/langchain-core/runnables/Runnable/_getOptionsList) {#inherited-Runnable-_getOptionsList-2}

类型：`Partial<O>[]`。

### [`_separateRunnableConfigFromCallOptions`](https://reference.langchain.com/javascript/langchain-core/runnables/Runnable/_separateRunnableConfigFromCallOptions) {#inherited-Runnable-_separateRunnableConfigFromCallOptions-3}

类型：`[RunnableConfig<Record<string, any>>, Omit<Partial<CallOptions>, keyof RunnableConfig<Record<string, any>>>]`。

### [`_streamIterator`](https://reference.langchain.com/javascript/langchain-core/runnables/Runnable/_streamIterator) {#inherited-Runnable-_streamIterator-4}

类型：`AsyncGenerator<RunOutput>`。

### [`_streamLog`](https://reference.langchain.com/javascript/langchain-core/runnables/Runnable/_streamLog) {#inherited-Runnable-_streamLog-5}

类型：`AsyncGenerator<RunLogPatch>`。

### [`_transformStreamWithConfig`](https://reference.langchain.com/javascript/langchain-core/runnables/Runnable/_transformStreamWithConfig) {#inherited-Runnable-_transformStreamWithConfig-6}

类型：`AsyncGenerator<O>`。

### [`assign`](https://reference.langchain.com/javascript/langchain-core/runnables/Runnable/assign) {#inherited-Runnable-assign-7}

类型：`Runnable`。

### [`asTool`](https://reference.langchain.com/javascript/langchain-core/runnables/Runnable/asTool) {#inherited-Runnable-asTool-8}

类型：`RunnableToolLike<InteropZodType<T | ToolCall<string, Record<string, any>>>, RunOutput>`。

### [`batch`](https://reference.langchain.com/javascript/langchain-core/runnables/Runnable/batch) {#inherited-Runnable-batch-9}

类型：`Promise<RunOutput[]>`。

### [`getGraph`](https://reference.langchain.com/javascript/langchain-core/runnables/Runnable/getGraph) {#inherited-Runnable-getGraph-10}

类型：`Graph`。

### [`getName`](https://reference.langchain.com/javascript/langchain-core/runnables/Runnable/getName) {#inherited-Runnable-getName-11}

类型：`string`。

### [`invoke`](https://reference.langchain.com/javascript/langchain-core/runnables/Runnable/invoke) {#inherited-Runnable-invoke-12}

类型：`Promise<RunOutput>`。

### [`pick`](https://reference.langchain.com/javascript/langchain-core/runnables/Runnable/pick) {#inherited-Runnable-pick-13}

类型：`Runnable`。

### [`pipe`](https://reference.langchain.com/javascript/langchain-core/runnables/Runnable/pipe) {#inherited-Runnable-pipe-14}

类型：`Runnable<RunInput, Exclude<NewRunOutput, Error>>`。

### [`stream`](https://reference.langchain.com/javascript/langchain-core/runnables/Runnable/stream) {#inherited-Runnable-stream-15}

类型：`Promise<IterableReadableStream<RunOutput>>`。

### [`streamEvents`](https://reference.langchain.com/javascript/langchain-core/runnables/Runnable/streamEvents) {#inherited-Runnable-streamEvents-16}

类型：`IterableReadableStream<StreamEvent>`。

### [`streamLog`](https://reference.langchain.com/javascript/langchain-core/runnables/Runnable/streamLog) {#inherited-Runnable-streamLog-17}

类型：`AsyncGenerator<RunLogPatch>`。

### [`toJSON`](https://reference.langchain.com/javascript/langchain-core/runnables/Runnable/toJSON) {#inherited-Runnable-toJSON-18}

类型：`Serialized`。

### [`toJSONNotImplemented`](https://reference.langchain.com/javascript/langchain-core/runnables/Runnable/toJSONNotImplemented) {#inherited-Runnable-toJSONNotImplemented-19}

类型：`SerializedNotImplemented`。

### [`transform`](https://reference.langchain.com/javascript/langchain-core/runnables/Runnable/transform) {#inherited-Runnable-transform-20}

类型：`AsyncGenerator<RunOutput>`。

### [`withConfig`](https://reference.langchain.com/javascript/langchain-core/runnables/Runnable/withConfig) {#inherited-Runnable-withConfig-21}

类型：`Runnable<RunInput, RunOutput, CallOptions>`。

### [`withFallbacks`](https://reference.langchain.com/javascript/langchain-core/runnables/Runnable/withFallbacks) {#inherited-Runnable-withFallbacks-22}

类型：`RunnableWithFallbacks<RunInput, RunOutput>`。

### [`withListeners`](https://reference.langchain.com/javascript/langchain-core/runnables/Runnable/withListeners) {#inherited-Runnable-withListeners-23}

类型：`Runnable<RunInput, RunOutput, CallOptions>`。

### [`withRetry`](https://reference.langchain.com/javascript/langchain-core/runnables/Runnable/withRetry) {#inherited-Runnable-withRetry-24}

类型：`RunnableRetry<RunInput, RunOutput, CallOptions>`。

### [`isRunnable`](https://reference.langchain.com/javascript/langchain-core/runnables/Runnable/isRunnable) {#inherited-Runnable-isRunnable-25}

类型：`thing is Runnable<any, any, RunnableConfig<Record<string, any>>>`。

### [`lc_name`](https://reference.langchain.com/javascript/langchain-core/runnables/Runnable/lc_name) {#inherited-Runnable-lc_name-26}

类型：`string`。

## 继承自 `Serializable` 的成员

### [`lc_kwargs`](https://reference.langchain.com/javascript/langchain-core/load/serializable/Serializable/lc_kwargs) {#inherited-Serializable-lc_kwargs-0}

类型：`SerializedFields`。

### [`lc_namespace`](https://reference.langchain.com/javascript/langchain-core/load/serializable/Serializable/lc_namespace) {#inherited-Serializable-lc_namespace-1}

类型：`string[]`。

### [`lc_serializable`](https://reference.langchain.com/javascript/langchain-core/load/serializable/Serializable/lc_serializable) {#inherited-Serializable-lc_serializable-2}

类型：`boolean`。

### [`lc_aliases`](https://reference.langchain.com/javascript/langchain-core/load/serializable/Serializable/lc_aliases) {#inherited-Serializable-lc_aliases-3}

此成员继承自 `Serializable`。

### [`lc_attributes`](https://reference.langchain.com/javascript/langchain-core/load/serializable/Serializable/lc_attributes) {#inherited-Serializable-lc_attributes-4}

类型：`SerializedFields | undefined`。

### [`lc_id`](https://reference.langchain.com/javascript/langchain-core/load/serializable/Serializable/lc_id) {#inherited-Serializable-lc_id-5}

类型：`string[]`。

### [`lc_secrets`](https://reference.langchain.com/javascript/langchain-core/load/serializable/Serializable/lc_secrets) {#inherited-Serializable-lc_secrets-6}

此成员继承自 `Serializable`。

### [`lc_serializable_keys`](https://reference.langchain.com/javascript/langchain-core/load/serializable/Serializable/lc_serializable_keys) {#inherited-Serializable-lc_serializable_keys-7}

类型：`string[] | undefined`。

### [`toJSON`](https://reference.langchain.com/javascript/langchain-core/load/serializable/Serializable/toJSON) {#inherited-Serializable-toJSON-0}

类型：`Serialized`。

### [`toJSONNotImplemented`](https://reference.langchain.com/javascript/langchain-core/load/serializable/Serializable/toJSONNotImplemented) {#inherited-Serializable-toJSONNotImplemented-1}

类型：`SerializedNotImplemented`。

### [`lc_name`](https://reference.langchain.com/javascript/langchain-core/load/serializable/Serializable/lc_name) {#inherited-Serializable-lc_name-2}

类型：`string`。

