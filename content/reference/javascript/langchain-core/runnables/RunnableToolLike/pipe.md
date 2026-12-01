---
title: pipe
kind: method
source: https://reference.langchain.com/javascript/langchain-core/runnables/RunnableToolLike/pipe
descriptionZh: 把当前 Runnable 和另一个 Runnable 串联为新的执行序列。
status: translated
qualifiedName: "@langchain/core/runnables/RunnableToolLike/pipe"
version: 1.4.1
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/runnables/base.ts#L616
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# pipe

> `RunnableToolLike` 继承的 [`Runnable.pipe`](https://reference.langchain.com/javascript/langchain-core/runnables/Runnable/pipe) 方法。自 v1.4 起提供。

把当前 Runnable 和另一个 Runnable 串联为新的执行序列。

新的序列按顺序执行各个步骤，并把上一步的输出交给下一步。传入的值会先用 [`_coerceToRunnable`](https://reference.langchain.com/javascript/langchain-core/runnables/_coerceToRunnable) 转换为 Runnable。

## 签名 {#signature}

```typescript
pipe<NewRunOutput>(coerceable: RunnableLike<RunOutput, NewRunOutput>): Runnable<InferInteropZodOutput<RunInput>, Exclude<NewRunOutput, Error>>
```

## 参数 {#parameters}

### `coerceable` {#coerceable}

类型：`RunnableLike<RunOutput, NewRunOutput>`。一个 Runnable、一个函数，或属性值为函数或 Runnable 的对象。必填。

## 返回值 {#returns}

`Runnable<InferInteropZodOutput<RunInput>, Exclude<NewRunOutput, Error>>`。返回新的 [`RunnableSequence`](https://reference.langchain.com/javascript/langchain-core/runnables/RunnableSequence)。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/runnables/base.ts#L616)
