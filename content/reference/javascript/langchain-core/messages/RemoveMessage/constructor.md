---
title: constructor
kind: constructor
source: https://reference.langchain.com/javascript/langchain-core/messages/RemoveMessage/constructor
descriptionZh: "通过字段对象指定要删除的消息 ID。此消息的内容始终为空，不能传入其他内容。"
status: translated
qualifiedName: "@langchain/core/messages/RemoveMessage/constructor"
version: 1.4.1
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/messages/modifier.ts#L30
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# constructor

> `@langchain/core/messages` 中 [`RemoveMessage`](https://reference.langchain.com/javascript/langchain-core/messages/RemoveMessage) 的构造函数。

通过字段对象指定要删除的消息 ID。此消息的内容始终为空，不能传入其他内容。

传入待删除消息的 ID。

## 签名 {#signature}

```typescript
constructor(fields: RemoveMessageFields)
```

## 参数 {#parameters}

### `fields` {#fields}

类型：`RemoveMessageFields`。必填。包含待删除消息 ID 的对象。

## 返回值 {#returns}

`RemoveMessage`。构造一个删除消息实例。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/messages/modifier.ts#L30)
