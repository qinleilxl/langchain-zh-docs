---
title: isMessage
kind: function
source: https://reference.langchain.com/javascript/langchain-core/messages/isMessage
descriptionZh: 根据对象形状判断一个值是否可视为 Message。
status: translated
qualifiedName: "@langchain/core/messages/isMessage"
version: 1.4.1
since: 1.4
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/messages/message.ts#L853
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# isMessage

> `@langchain/core/messages` 函数。自 v1.4 起提供。

这是用于缩小 TypeScript 类型的类型守卫。它检查传入值是否为非空对象，是否具有 `type` 和 `content` 属性，以及 `content` 是否为字符串或数组。它不要求该值是 `BaseMessage` 的实例，也不会检查 `type` 的取值或数组中各内容块的结构。

## 签名 {#signature}

```typescript
isMessage(message: unknown): message is Message<StandardMessageStructure, MessageType>
```

## 参数 {#parameters}

### `message` {#message}

类型：`unknown`。必填。要检查的值。

## 返回值 {#returns}

`message is Message<StandardMessageStructure, MessageType>`。通过上述检查时返回 `true`，否则返回 `false`。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/messages/message.ts#L853)
