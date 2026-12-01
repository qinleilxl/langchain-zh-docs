---
title: pipe
kind: method
source: https://reference.langchain.com/javascript/langchain-core/runnables/RunnableSequence/pipe
descriptionZh: 在当前执行序列之后追加步骤，并返回新序列。
status: translated
qualifiedName: "@langchain/core/runnables/RunnableSequence/pipe"
version: 1.4.1
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/runnables/base.ts#L2222
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# pipe

> `RunnableSequence` 的方法。自 v1.4 起提供。

在当前执行序列之后追加步骤，并返回新序列。

返回新的执行序列，把当前序列的最后输出传给下一个 Runnable。若传入另一个 RunnableSequence，则把两个序列的步骤展开到同一个序列中；否则先将传入的值转换为 Runnable。

## 签名 {#signature}

```typescript
pipe<NewRunOutput>(coerceable: RunnableLike<RunOutput, NewRunOutput>): RunnableSequence<RunInput, Exclude<NewRunOutput, Error>>
```

## 参数 {#parameters}

### `coerceable` {#coerceable}

类型：`RunnableLike<RunOutput, NewRunOutput>`。必填。Runnable、函数，或值为 Runnable 或函数的对象。

## 返回值 {#returns}

`RunnableSequence<RunInput, Exclude<NewRunOutput, Error>>`。返回串联步骤后的新 [`RunnableSequence`](https://reference.langchain.com/javascript/langchain-core/runnables/RunnableSequence)。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/runnables/base.ts#L2222)
