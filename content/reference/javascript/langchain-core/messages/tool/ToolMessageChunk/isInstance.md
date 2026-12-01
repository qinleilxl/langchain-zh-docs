---
title: isInstance
kind: method
source: https://reference.langchain.com/javascript/langchain-core/messages/tool/ToolMessageChunk/isInstance
descriptionZh: "判断传入的值是否为 ToolMessageChunk。这是一个静态类型守卫，检查成功后会收窄 TypeScript 类型。"
status: translated
qualifiedName: "@langchain/core/messages/tool/ToolMessageChunk/isInstance"
version: 1.4.1
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/messages/tool.ts#L211
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# isInstance

> `@langchain/core/messages` 中 [`ToolMessageChunk`](https://reference.langchain.com/javascript/langchain-core/messages/tool/ToolMessageChunk) 的方法。

判断传入的值是否为 `ToolMessageChunk`。这是一个静态类型守卫，检查成功后会收窄 TypeScript 类型。

## 签名 {#signature}

```typescript
static isInstance(obj: unknown): obj is ToolMessageChunk
```

## 参数 {#parameters}

### `obj` {#obj}

类型：`unknown`。必填。要检查的对象。

## 返回值 {#returns}

`obj is ToolMessageChunk`。满足类型条件时为 `true`，否则为 `false`。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/messages/tool.ts#L211)
