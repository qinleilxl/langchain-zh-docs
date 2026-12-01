---
title: _enterHistory
kind: method
source: https://reference.langchain.com/javascript/langchain-core/runnables/RunnableWithMessageHistory/_enterHistory
descriptionZh: 在调用开始时读取当前会话的消息历史。
status: translated
qualifiedName: "@langchain/core/runnables/RunnableWithMessageHistory/_enterHistory"
version: 1.4.1
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/runnables/history.ts#L243
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# _enterHistory

> `RunnableWithMessageHistory` 的方法。自 v1.4 起提供。

在调用开始时读取当前会话的消息历史。

从 `kwargs.configurable.messageHistory` 取得已配置的历史存储。若设置了 `historyMessagesKey`，只返回既有历史；否则在历史之后追加本次的输入消息。

## 签名 {#signature}

```typescript
async _enterHistory(input: any, kwargs?: RunnableConfig): Promise<BaseMessage[]>
```

## 参数 {#parameters}

### `input` {#input}

类型：`any`。必填。要处理的输入。

### `kwargs` {#kwargs}

类型：`RunnableConfig`。可选。运行配置。输入虽然可省略，但读取历史需要 `configurable.messageHistory`。

## 返回值 {#returns}

`Promise<BaseMessage[]>`。解析为上面规则生成的消息数组。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/runnables/history.ts#L243)
