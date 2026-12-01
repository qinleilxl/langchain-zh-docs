---
title: isRunnableSequence
kind: method
source: https://reference.langchain.com/javascript/langchain-core/runnables/RunnableSequence/isRunnableSequence
descriptionZh: "判断给定值是否具有 RunnableSequence 的结构。"
status: translated
qualifiedName: "@langchain/core/runnables/RunnableSequence/isRunnableSequence"
version: 1.4.1
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/runnables/base.ts#L2247
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# isRunnableSequence

> [`@langchain/core`](https://reference.langchain.com/javascript/langchain-core) 中 [`RunnableSequence`](https://reference.langchain.com/javascript/langchain-core/runnables/RunnableSequence) 的静态方法。自 v1.4 起提供。

判断给定值是否具有 RunnableSequence 的结构。

这是 TypeScript 类型守卫。它检查 `middle` 是否是数组，并用 [`Runnable.isRunnable()`](https://reference.langchain.com/javascript/langchain-core/runnables/Runnable/isRunnable) 判断对象是否为 Runnable，不逐一验证各步骤。

## 签名 {#signature}

```typescript
static isRunnableSequence(thing: any): thing is RunnableSequence
```

## 参数 {#parameters}

### `thing` {#thing}

类型：`any`。要检查的值。实现会直接读取其属性，请勿传入 `null` 或 `undefined`。

## 返回值 {#returns}

`thing is RunnableSequence`。判断通过时，TypeScript 将 `thing` 的类型收窄为 [`RunnableSequence`](https://reference.langchain.com/javascript/langchain-core/runnables/RunnableSequence) 类型。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/runnables/base.ts#L2247)
