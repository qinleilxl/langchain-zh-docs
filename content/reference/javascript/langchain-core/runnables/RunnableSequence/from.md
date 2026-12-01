---
title: from
kind: method
source: https://reference.langchain.com/javascript/langchain-core/runnables/RunnableSequence/from
descriptionZh: 从多个 Runnable 或可转换的步骤创建执行序列。
status: translated
qualifiedName: "@langchain/core/runnables/RunnableSequence/from"
version: 1.4.1
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/runnables/base.ts#L2252
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# from

> `RunnableSequence` 的方法。自 v1.4 起提供。

从多个 Runnable 或可转换的步骤创建执行序列。

至少需要首尾两个步骤，中间可以加入更多步骤。函数、Runnable 或符合约定的对象都会转换成 Runnable。第二个参数可以是序列名称，也可以是包含其他序列设置的对象。

## 签名 {#signature}

```typescript
static from<RunInput = any, RunOutput = any>(
  [first, ...runnables]: [
    RunnableLike<RunInput>,
    ...RunnableLike[],
    RunnableLike<any, RunOutput>,
  ],
  nameOrFields?:
    | string
    | Omit<RunnableSequenceFields<RunInput, RunOutput>, "first" | "middle" | "last">
): RunnableSequence<RunInput, Exclude<RunOutput, Error>>
```

## 参数 {#parameters}

### `__namedParameters` {#__namedParameters}

类型：`[RunnableLike<RunInput>, ...RunnableLike[], RunnableLike<any, RunOutput>]`。必填。由首个步骤、零个或多个中间步骤和最后一个步骤组成的元组。源码通过解构读取它。

### `nameOrFields` {#nameOrFields}

类型：`string | Omit<RunnableSequenceFields<RunInput, RunOutput>, "first" | "last" | "middle">`。可选。自定义序列名称，或除 `first`、`middle`、`last` 外的序列字段。

## 返回值 {#returns}

`RunnableSequence<RunInput, Exclude<RunOutput, Error>>`。返回新的 `RunnableSequence`。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/runnables/base.ts#L2252)
