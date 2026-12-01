---
title: _getInputMessages
kind: method
source: https://reference.langchain.com/javascript/langchain-core/runnables/RunnableWithMessageHistory/_getInputMessages
descriptionZh: 把调用输入转换成用于会话历史的消息数组。
status: translated
qualifiedName: "@langchain/core/runnables/RunnableWithMessageHistory/_getInputMessages"
version: 1.4.1
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/runnables/history.ts#L154
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# _getInputMessages

> `RunnableWithMessageHistory` 的方法。自 v1.4 起提供。

把调用输入转换成用于会话历史的消息数组。

对对象输入，优先使用 `inputMessagesKey`；未设置时，使用唯一的字段或 `input` 字段。字符串转换成一条 `HumanMessage`，单条消息包装成数组，已有数组直接返回。无法转换时抛出异常。

## 签名 {#signature}

```typescript
_getInputMessages(inputValue: string | BaseMessage | BaseMessage[] | Record<string, any>): BaseMessage[]
```

## 参数 {#parameters}

### `inputValue` {#inputValue}

类型：`string | BaseMessage | BaseMessage[] | Record<string, any>`。必填。输入字符串、单条消息、消息数组，或包含这些值的对象。

## 返回值 {#returns}

`BaseMessage[]`。返回规范化后的输入消息。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/runnables/history.ts#L154)
