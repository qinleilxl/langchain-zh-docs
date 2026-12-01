---
title: _exitHistory
kind: method
source: https://reference.langchain.com/javascript/langchain-core/runnables/RunnableWithMessageHistory/_exitHistory
descriptionZh: 调用结束后把本次输入和输出追加到会话历史。
status: translated
qualifiedName: "@langchain/core/runnables/RunnableWithMessageHistory/_exitHistory"
version: 1.4.1
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/runnables/history.ts#L256
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# _exitHistory

> `RunnableWithMessageHistory` 的方法。自 v1.4 起提供。

调用结束后把本次输入和输出追加到会话历史。

从运行记录提取输入和输出消息。如果历史已经拼到输入前面，先排除重复的历史部分，再一起写入新增输入和输出。运行记录缺少输出时抛出异常。

## 签名 {#signature}

```typescript
_exitHistory(run: Run, config: RunnableConfig): Promise<void>
```

## 参数 {#parameters}

### `run` {#run}

类型：`Run`。必填。已结束的运行记录，包含本次的输入和输出。

### `config` {#config}

类型：`RunnableConfig`。必填。必须能通过 `configurable.messageHistory` 读取会话历史存储。

## 返回值 {#returns}

`Promise<void>`。写入完成后解析，无返回值。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/runnables/history.ts#L256)
