---
title: BaseFunctionCallOptions
kind: interface
source: https://reference.langchain.com/javascript/langchain-core/language_models/base/BaseFunctionCallOptions
descriptionZh: "在语言模型调用选项上增加可用函数列表和函数调用选择。"
status: translated
qualifiedName: "@langchain/core/language_models/base/BaseFunctionCallOptions"
version: 1.4.1
since: 1.4
sourceDate: 2026-11-16
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/language_models/base.ts#L367
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# BaseFunctionCallOptions

> `@langchain/core/language_models/base` 中的接口。自 v1.4 起提供。

在语言模型调用选项上增加可用函数列表和函数调用选择。

## 签名 {#signature}

```typescript
interface BaseFunctionCallOptions
```

## 基类 {#bases}

- [`BaseLanguageModelCallOptions`](https://reference.langchain.com/javascript/langchain-core/language_models/base/BaseLanguageModelCallOptions)

## 属性 {#properties}

### `callbacks` {#member-callbacks-0}

类型：`Callbacks`。

本次调用及其子调用的回调，例如在链中调用 LLM。标签会传给所有回调，元数据会传给 `handle*Start` 回调。

### `configurable` {#member-configurable-1}

类型：`Record<string, any>`。

给当前 Runnable 或其子 Runnable 中已设为可配置的属性提供运行时值。

### `function_call` {#member-function_call-2}

类型：`FunctionCallOption`。

### `functions` {#member-functions-3}

类型：`FunctionDefinition[]`。

### `ls_structured_output_format` {#member-ls_structured_output_format-4}

类型：`__type`。

描述结构化输出的格式。若输出被视为结构化数据，应设置此项。

### `maxConcurrency` {#member-maxConcurrency-5}

类型：`number`。

允许并行执行的最大调用数。

### `maxRetries` {#member-maxRetries-6}

类型：`number`。

仅为本次调用覆盖模型配置的 `maxRetries`。

### `metadata` {#member-metadata-7}

类型：`Record<string, unknown>`。

本次调用及其子调用的元数据，例如在链中调用 LLM。键应为字符串，值应可序列化为 JSON。

### `recursionLimit` {#member-recursionLimit-8}

类型：`number`。

调用允许的最大递归次数。未指定时默认为 25。

### `runId` {#member-runId-9}

类型：`string`。

本次调用在追踪器中的运行唯一标识。未提供时会生成新的 UUID。

### `runName` {#member-runName-10}

类型：`string`。

本次调用在追踪器中的运行名称，默认为类名。

### `signal` {#member-signal-11}

类型：`AbortSignal`。

本次调用的中止信号。提供后，信号被触发时会中止调用。

### `stop` {#member-stop-12}

类型：`string[]`。

本次调用使用的停止 token。未提供时使用模型默认的停止 token。

### `tags` {#member-tags-13}

类型：`string[]`。

本次调用及其子调用的标签，例如在链中调用 LLM。可用来筛选调用。

### `timeout` {#member-timeout-14}

类型：`number`。

本次调用的超时时间，单位为毫秒。

## 继承自 [`BaseLanguageModelCallOptions`](https://reference.langchain.com/javascript/langchain-core/language_models/base/BaseLanguageModelCallOptions) {#inherited-from-BaseLanguageModelCallOptions}

### 属性

- [`callbacks`](https://reference.langchain.com/javascript/langchain-core/language_models/base/BaseLanguageModelCallOptions/callbacks)：`Callbacks`。本次调用及其子调用的回调，例如在链中调用 LLM。标签会传给所有回调，元数据会传给 `handle*Start` 回调。
- [`configurable`](https://reference.langchain.com/javascript/langchain-core/language_models/base/BaseLanguageModelCallOptions/configurable)：`Record<string, any>`。给当前 Runnable 或其子 Runnable 中已设为可配置的属性提供运行时值。
- [`ls_structured_output_format`](https://reference.langchain.com/javascript/langchain-core/language_models/base/BaseLanguageModelCallOptions/ls_structured_output_format)：`__type`。描述结构化输出的格式。若输出被视为结构化数据，应设置此项。
- [`maxConcurrency`](https://reference.langchain.com/javascript/langchain-core/language_models/base/BaseLanguageModelCallOptions/maxConcurrency)：`number`。允许并行执行的最大调用数。
- [`maxRetries`](https://reference.langchain.com/javascript/langchain-core/language_models/base/BaseLanguageModelCallOptions/maxRetries)：`number`。仅为本次调用覆盖模型配置的 `maxRetries`。
- [`metadata`](https://reference.langchain.com/javascript/langchain-core/language_models/base/BaseLanguageModelCallOptions/metadata)：`Record<string, unknown>`。本次调用及其子调用的元数据，例如在链中调用 LLM。键应为字符串，值应可序列化为 JSON。
- [`recursionLimit`](https://reference.langchain.com/javascript/langchain-core/language_models/base/BaseLanguageModelCallOptions/recursionLimit)：`number`。调用允许的最大递归次数。未指定时默认为 25。
- [`runId`](https://reference.langchain.com/javascript/langchain-core/language_models/base/BaseLanguageModelCallOptions/runId)：`string`。本次调用在追踪器中的运行唯一标识。未提供时会生成新的 UUID。
- [`runName`](https://reference.langchain.com/javascript/langchain-core/language_models/base/BaseLanguageModelCallOptions/runName)：`string`。本次调用在追踪器中的运行名称，默认为类名。
- [`signal`](https://reference.langchain.com/javascript/langchain-core/language_models/base/BaseLanguageModelCallOptions/signal)：`AbortSignal`。本次调用的中止信号。提供后，信号被触发时会中止调用。
- [`stop`](https://reference.langchain.com/javascript/langchain-core/language_models/base/BaseLanguageModelCallOptions/stop)：`string[]`。本次调用使用的停止 token。未提供时使用模型默认的停止 token。
- [`tags`](https://reference.langchain.com/javascript/langchain-core/language_models/base/BaseLanguageModelCallOptions/tags)：`string[]`。本次调用及其子调用的标签，例如在链中调用 LLM。可用来筛选调用。
- [`timeout`](https://reference.langchain.com/javascript/langchain-core/language_models/base/BaseLanguageModelCallOptions/timeout)：`number`。本次调用的超时时间，单位为毫秒。

## 继承自 [`RunnableConfig`](https://reference.langchain.com/javascript/langchain-core/runnables/RunnableConfig) {#inherited-from-RunnableConfig}

### 属性

- [`callbacks`](https://reference.langchain.com/javascript/langchain-core/runnables/RunnableConfig/callbacks)：`Callbacks`。本次调用及其子调用的回调，例如在链中调用 LLM。标签会传给所有回调，元数据会传给 `handle*Start` 回调。
- [`configurable`](https://reference.langchain.com/javascript/langchain-core/runnables/RunnableConfig/configurable)：`ConfigurableFieldType`。给当前 Runnable 或其子 Runnable 中已设为可配置的属性提供运行时值。
- [`maxConcurrency`](https://reference.langchain.com/javascript/langchain-core/runnables/RunnableConfig/maxConcurrency)：`number`。允许并行执行的最大调用数。
- [`metadata`](https://reference.langchain.com/javascript/langchain-core/runnables/RunnableConfig/metadata)：`Record<string, unknown>`。本次调用及其子调用的元数据，例如在链中调用 LLM。键应为字符串，值应可序列化为 JSON。
- [`recursionLimit`](https://reference.langchain.com/javascript/langchain-core/runnables/RunnableConfig/recursionLimit)：`number`。调用允许的最大递归次数。未指定时默认为 25。
- [`runId`](https://reference.langchain.com/javascript/langchain-core/runnables/RunnableConfig/runId)：`string`。本次调用在追踪器中的运行唯一标识。未提供时会生成新的 UUID。
- [`runName`](https://reference.langchain.com/javascript/langchain-core/runnables/RunnableConfig/runName)：`string`。本次调用在追踪器中的运行名称，默认为类名。
- [`signal`](https://reference.langchain.com/javascript/langchain-core/runnables/RunnableConfig/signal)：`AbortSignal`。本次调用的中止信号。提供后，信号被触发时会中止调用。
- [`tags`](https://reference.langchain.com/javascript/langchain-core/runnables/RunnableConfig/tags)：`string[]`。本次调用及其子调用的标签，例如在链中调用 LLM。可用来筛选调用。
- [`timeout`](https://reference.langchain.com/javascript/langchain-core/runnables/RunnableConfig/timeout)：`number`。本次调用的超时时间，单位为毫秒。

## 继承自 [`BaseLanguageModelTracingCallOptions`](https://reference.langchain.com/javascript/langchain-core/language_models/base/BaseLanguageModelTracingCallOptions) {#inherited-from-BaseLanguageModelTracingCallOptions}

### 属性

- [`ls_structured_output_format`](https://reference.langchain.com/javascript/langchain-core/language_models/base/BaseLanguageModelTracingCallOptions/ls_structured_output_format)：`__type`。描述结构化输出的格式。若输出被视为结构化数据，应设置此项。

## 继承自 [`BaseCallbackConfig`](https://reference.langchain.com/javascript/langchain-core/callbacks/manager/BaseCallbackConfig) {#inherited-from-BaseCallbackConfig}

### 属性

- [`callbacks`](https://reference.langchain.com/javascript/langchain-core/callbacks/manager/BaseCallbackConfig/callbacks)：`Callbacks`。本次调用及其子调用的回调，例如在链中调用 LLM。标签会传给所有回调，元数据会传给 `handle*Start` 回调。
- [`metadata`](https://reference.langchain.com/javascript/langchain-core/callbacks/manager/BaseCallbackConfig/metadata)：`Record<string, unknown>`。本次调用及其子调用的元数据，例如在链中调用 LLM。键应为字符串，值应可序列化为 JSON。
- [`runId`](https://reference.langchain.com/javascript/langchain-core/callbacks/manager/BaseCallbackConfig/runId)：`string`。本次调用在追踪器中的运行唯一标识。未提供时会生成新的 UUID。
- [`runName`](https://reference.langchain.com/javascript/langchain-core/callbacks/manager/BaseCallbackConfig/runName)：`string`。本次调用在追踪器中的运行名称，默认为类名。
- [`tags`](https://reference.langchain.com/javascript/langchain-core/callbacks/manager/BaseCallbackConfig/tags)：`string[]`。本次调用及其子调用的标签，例如在链中调用 LLM。可用来筛选调用。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/language_models/base.ts#L367)
