---
title: RunnableConfig
kind: interface
source: https://reference.langchain.com/javascript/langchain-core/runnables/RunnableConfig
descriptionZh: 定义传给 Runnable 的配置，包括回调、标签、并发、超时和运行标识。
status: translated
qualifiedName: "@langchain/core/runnables/RunnableConfig"
version: 1.4.1
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/runnables/types.ts#L80
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# RunnableConfig

> `@langchain/core/runnables` 接口。自 v1.4 起提供。

定义传给 Runnable 的配置，包括回调、标签、并发、超时和运行标识。

继承自 [`BaseCallbackConfig`](https://reference.langchain.com/javascript/langchain-core/callbacks/manager/BaseCallbackConfig)。

## 签名 {#signature}

```typescript
interface RunnableConfig<
  ConfigurableFieldType extends Record<string, any> = Record<string, any>,
> extends BaseCallbackConfig {
  configurable?: ConfigurableFieldType;

  recursionLimit?: number;

  maxConcurrency?: number;

  timeout?: number;

  signal?: AbortSignal;
}
```

## 相关指南 {#related-docs}

- [检查点保存器](https://docs.langchain.com/oss/javascript/langgraph/checkpointers)
- [跟踪 LangChain 智能体（Python 和 JS/TS）](https://docs.langchain.com/langsmith/trace-with-langchain)
- [ExaSearchResults 集成](https://docs.langchain.com/oss/javascript/integrations/tools/exa_search)

## 属性 {#properties}

### `callbacks` {#member-callbacks-0}

类型：`Callbacks`。可选。本次调用及其子调用所用的回调，例如链中调用 LLM 时触发的回调。所有回调都能收到标签；以 `Start` 结尾的 `handle*` 回调还会收到元数据。

### `configurable` {#member-configurable-1}

类型：`ConfigurableFieldType`。可选。此前设为可配置的属性在运行时使用的值，适用于当前 Runnable 及其子 Runnable。

### `maxConcurrency` {#member-maxConcurrency-2}

类型：`number`。可选。并行调用数的上限。

### `metadata` {#member-metadata-3}

类型：`Record<string, unknown>`。可选。本次调用及其子调用的元数据。键应为字符串，值应可序列化为 JSON。

### `recursionLimit` {#member-recursionLimit-4}

类型：`number`。可选。本次调用的最大递归次数。未指定时默认为 `25`。

### `runId` {#member-runId-5}

类型：`string`。可选。本次跟踪运行的唯一标识符。未指定时会生成新的 UUID。

### `runName` {#member-runName-6}

类型：`string`。可选。本次跟踪运行的名称。默认为类名。

### `signal` {#member-signal-7}

类型：`AbortSignal`。可选。本次调用使用的中止信号。提供此字段后，信号触发中止时，本次调用也会中止。参见 [MDN 中的 `AbortSignal`](https://developer.mozilla.org/en-US/docs/Web/API/AbortSignal)。

### `tags` {#member-tags-8}

类型：`string[]`。可选。本次调用及其子调用的标签，例如链中对 LLM 的调用。可用来筛选调用记录。

### `timeout` {#member-timeout-9}

类型：`number`。可选。本次调用的超时时间，以毫秒为单位。

## 继承自 BaseCallbackConfig 的属性 {#inherited-properties}

### `callbacks` {#inherited-BaseCallbackConfig-callbacks-0}

参见上文的 [`callbacks`](#member-callbacks-0)。

### `metadata` {#inherited-BaseCallbackConfig-metadata-1}

参见上文的 [`metadata`](#member-metadata-3)。

### `runId` {#inherited-BaseCallbackConfig-runId-2}

参见上文的 [`runId`](#member-runId-5)。

### `runName` {#inherited-BaseCallbackConfig-runName-3}

参见上文的 [`runName`](#member-runName-6)。

### `tags` {#inherited-BaseCallbackConfig-tags-4}

参见上文的 [`tags`](#member-tags-8)。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/runnables/types.ts#L80)
