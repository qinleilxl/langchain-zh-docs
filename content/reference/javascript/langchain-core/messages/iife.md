---
title: iife
kind: function
source: https://reference.langchain.com/javascript/langchain-core/messages/iife
descriptionZh: 立即调用传入的函数并返回其结果。
status: translated
qualifiedName: "@langchain/core/messages/iife"
version: 1.4.1
since: 1.4
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/messages/utils.ts#L178
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# iife

传入一个不接收参数的函数，`iife` 会立即调用它一次。这是立即调用函数表达式的辅助写法。

## 签名 {#signature}

```typescript
iife<T>(fn: () => T): T
```

## 参数 {#parameters}

### `fn` {#fn}

类型：`() => T`。必填。要执行的函数。

## 返回值 {#returns}

`T`。返回该函数的结果。如果回调返回 Promise，则原样返回该 Promise。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/messages/utils.ts#L178)
