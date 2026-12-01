---
title: _getType
kind: method
source: https://reference.langchain.com/javascript/langchain-core/messages/FunctionMessageChunk/_getType
descriptionZh: "返回当前消息的类型。"
status: translated
qualifiedName: "@langchain/core/messages/FunctionMessageChunk/_getType"
version: 1.4.1
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/messages/base.ts#L264
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# _getType

> `@langchain/core/messages` 中 [`FunctionMessageChunk`](https://reference.langchain.com/javascript/langchain-core/messages/FunctionMessageChunk) 的方法。

返回当前消息的类型。

**已弃用。** 上游曾建议改用 `getType()` 或相应的类型守卫。固定版本中 `getType()` 也已弃用；读取类型时请用 `type`，收窄类型时请用相应消息类的 `isInstance()`。

## 签名 {#signature}

```typescript
_getType(): MessageType
```

## 返回值 {#returns}

`MessageType`。

## 示例 {#examples}

```typescript
import { isAIMessage } from "@langchain/core/messages";

const message = new AIMessage("Hello!");
isAIMessage(message); // true
```

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/messages/base.ts#L264)
