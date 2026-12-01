---
title: RunnableWithMessageHistoryInputs
kind: interface
source: https://reference.langchain.com/javascript/langchain-core/runnables/RunnableWithMessageHistoryInputs
descriptionZh: 定义消息历史包装器所需的 Runnable、历史读取函数及消息字段。
status: translated
qualifiedName: "@langchain/core/runnables/RunnableWithMessageHistoryInputs"
version: 1.4.1
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/runnables/history.ts#L29
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# RunnableWithMessageHistoryInputs

> `@langchain/core/runnables` 接口。自 v1.4 起提供。

定义消息历史包装器所需的 Runnable、历史读取函数及消息字段。

继承 [`RunnableBindingArgs`](https://reference.langchain.com/javascript/langchain-core/runnables/RunnableBindingArgs) 中除 `bound` 和 `config` 外的字段。用 `runnable` 指定底层 Runnable，`config` 则改为可选。

## 签名 {#signature}

```typescript
interface RunnableWithMessageHistoryInputs<
  RunInput,
  RunOutput,
> extends Omit<RunnableBindingArgs<RunInput, RunOutput>, "bound" | "config"> {
  runnable: Runnable<RunInput, RunOutput>;
  getMessageHistory: GetSessionHistoryCallable;
  inputMessagesKey?: string;
  outputMessagesKey?: string;
  historyMessagesKey?: string;
  config?: RunnableConfig;
}
```

## 属性 {#properties}

### `config` {#member-config-0}

类型：`RunnableConfig`。可选。绑定的调用配置。调用时会与当次传入的配置合并。

### `configFactories` {#member-configFactories-1}

类型：`Array<(config: RunnableConfig) => RunnableConfig | Promise<RunnableConfig>>`。可选。配置工厂列表。每个工厂接收一份配置，可同步或异步返回配置。

### `getMessageHistory` {#member-getMessageHistory-2}

类型：`GetSessionHistoryCallable`。接收会话 ID 并返回该会话的历史记录。可同步返回 `BaseChatMessageHistory` 或 `BaseListChatMessageHistory`，也可返回对应的 Promise。

### `historyMessagesKey` {#member-historyMessagesKey-3}

类型：`string`。可选。存放历史消息的输入键。未设置时，会把历史消息和本次输入消息合在一起传给底层 Runnable。

### `inputMessagesKey` {#member-inputMessagesKey-4}

类型：`string`。可选。从对象输入中读取本次消息的键。

### `outputMessagesKey` {#member-outputMessagesKey-5}

类型：`string`。可选。从对象输出中提取要写入历史记录的消息的键。

### `runnable` {#member-runnable-6}

类型：`Runnable<RunInput, RunOutput>`。要添加历史记录管理的底层 Runnable。

### `kwargs` {#member-kwargs-7}

类型：`Partial<RunnableConfig>`。可选。已弃用，请改用 `config`。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/runnables/history.ts#L29)
