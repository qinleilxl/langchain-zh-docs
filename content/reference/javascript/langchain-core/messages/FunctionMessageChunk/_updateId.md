---
title: _updateId
kind: method
source: https://reference.langchain.com/javascript/langchain-core/messages/FunctionMessageChunk/_updateId
descriptionZh: "更新消息对象的 ID，并同步更新用于序列化的构造参数。传入 undefined 可清除 ID。"
status: translated
qualifiedName: "@langchain/core/messages/FunctionMessageChunk/_updateId"
version: 1.4.1
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/messages/base.ts#L380
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# _updateId

> `@langchain/core/messages` 中 [`FunctionMessageChunk`](https://reference.langchain.com/javascript/langchain-core/messages/FunctionMessageChunk) 的方法。

更新消息对象的 ID，并同步更新用于序列化的构造参数。传入 `undefined` 可清除 ID。

## 签名 {#signature}

```typescript
_updateId(value: string | undefined): void
```

## 参数 {#parameters}

### `value` {#value}

类型：`string | undefined`。必填。新的消息 ID；也可传入 `undefined`。

## 返回值 {#returns}

`void`。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/messages/base.ts#L380)
