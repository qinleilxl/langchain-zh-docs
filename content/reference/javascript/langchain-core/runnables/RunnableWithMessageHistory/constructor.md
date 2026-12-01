---
title: constructor
kind: constructor
source: https://reference.langchain.com/javascript/langchain-core/runnables/RunnableWithMessageHistory/constructor
descriptionZh: "创建自动加载并更新会话消息历史的 Runnable。"
status: translated
qualifiedName: "@langchain/core/runnables/RunnableWithMessageHistory/constructor"
version: 1.4.1
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/runnables/history.ts#L120
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# constructor

> [`@langchain/core`](https://reference.langchain.com/javascript/langchain-core) 的 `runnables` 模块中 [`RunnableWithMessageHistory`](https://reference.langchain.com/javascript/langchain-core/runnables/RunnableWithMessageHistory) 的构造函数。自 v1.4 起提供。

创建自动加载并更新会话消息历史的 Runnable。

**已弃用。** 此构造函数所属的类已弃用，请改用 LangGraph 内置的持久化机制。

## 签名 {#signature}

```typescript
new <
  RunInput,
  RunOutput,
>(fields: RunnableWithMessageHistoryInputs<RunInput, RunOutput>) => RunnableWithMessageHistory<RunInput, RunOutput>
```

## 参数 {#parameters}

### `fields` {#fields}

类型：`RunnableWithMessageHistoryInputs<RunInput, RunOutput>`。必填。需要底层 Runnable 以及查找会话历史的函数，类型见 [`RunnableWithMessageHistoryInputs`](https://reference.langchain.com/javascript/langchain-core/runnables/RunnableWithMessageHistoryInputs)。

- `runnable`：实际执行的 Runnable。包装器先加载历史，在底层运行结束后把本轮输入和输出的消息写入历史。
- `getMessageHistory`：根据会话 ID 取得消息历史，也可以返回 Promise。
- `inputMessagesKey`、`outputMessagesKey`、`historyMessagesKey`（可选）：分别指定输入消息、输出消息及单独注入历史消息的对象字段。若未设置单独的历史字段，历史会与本轮输入消息合并。
- `config`（可选）：预先绑定的运行配置。调用时须在 `configurable.sessionId` 中提供会话 ID。

## 返回值 {#returns}

`RunnableWithMessageHistory<RunInput, RunOutput>`。新建的 [`RunnableWithMessageHistory`](https://reference.langchain.com/javascript/langchain-core/runnables/RunnableWithMessageHistory) 实例。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/runnables/history.ts#L120)
