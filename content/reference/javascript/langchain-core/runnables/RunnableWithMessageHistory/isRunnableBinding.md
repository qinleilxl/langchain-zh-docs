---
title: isRunnableBinding
kind: method
source: https://reference.langchain.com/javascript/langchain-core/runnables/RunnableWithMessageHistory/isRunnableBinding
descriptionZh: "判断给定值是否具有 RunnableBinding 的结构。"
status: translated
qualifiedName: "@langchain/core/runnables/RunnableWithMessageHistory/isRunnableBinding"
version: 1.4.1
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/runnables/base.ts#L1548
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# isRunnableBinding

> [`@langchain/core`](https://reference.langchain.com/javascript/langchain-core) 中 [`RunnableWithMessageHistory`](https://reference.langchain.com/javascript/langchain-core/runnables/RunnableWithMessageHistory) 的静态方法。自 v1.4 起提供。

判断给定值是否具有 RunnableBinding 的结构。

此静态方法继承自 [`RunnableBinding`](https://reference.langchain.com/javascript/langchain-core/runnables/RunnableBinding)。

这是 TypeScript 类型守卫。它读取对象的 `bound` 属性，再用 [`Runnable.isRunnable()`](https://reference.langchain.com/javascript/langchain-core/runnables/Runnable/isRunnable) 判断底层对象是否为 Runnable，不使用 `instanceof`。

## 签名 {#signature}

```typescript
static isRunnableBinding(thing: any): thing is RunnableBinding<any, any, any>
```

## 参数 {#parameters}

### `thing` {#thing}

类型：`any`。要检查的值。实现会直接读取其属性，请勿传入 `null` 或 `undefined`。

## 返回值 {#returns}

`thing is RunnableBinding<any, any, any>`。判断通过时，TypeScript 将 `thing` 的类型收窄为 [`RunnableBinding`](https://reference.langchain.com/javascript/langchain-core/runnables/RunnableBinding) 类型。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/runnables/base.ts#L1548)
