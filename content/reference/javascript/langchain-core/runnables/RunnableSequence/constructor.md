---
title: constructor
kind: constructor
source: https://reference.langchain.com/javascript/langchain-core/runnables/RunnableSequence/constructor
descriptionZh: "由首尾步骤及可选的中间步骤构造执行序列。"
status: translated
qualifiedName: "@langchain/core/runnables/RunnableSequence/constructor"
version: 1.4.1
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/runnables/base.ts#L1969
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# constructor

> [`@langchain/core`](https://reference.langchain.com/javascript/langchain-core) 的 `runnables` 模块中 [`RunnableSequence`](https://reference.langchain.com/javascript/langchain-core/runnables/RunnableSequence) 的构造函数。自 v1.4 起提供。

由首尾步骤及可选的中间步骤构造执行序列。

## 签名 {#signature}

```typescript
new <
  RunInput = any,
  RunOutput = any,
>(fields: RunnableSequenceFields<RunInput, RunOutput>) => RunnableSequence<RunInput, RunOutput>
```

## 参数 {#parameters}

### `fields` {#fields}

类型：`RunnableSequenceFields<RunInput, RunOutput>`。必填。定义整个 Runnable 序列的字段。

- `first`、`last`：必填，分别为第一个和最后一个 Runnable。
- `middle`（可选）：按顺序位于首尾步骤之间的 Runnable 列表，默认为空数组。
- `name`（可选）：序列的名称。
- `omitSequenceTags`（可选）：是否省略标识序列步骤的默认标签，默认值为 `false`。
- `tracePolicy`（可选）：控制 `LangChainTracer` 向 LangSmith 发送的当前序列运行数据。不改变执行、子运行、`streamEvents` 或其他回调处理器，也不会序列化或由 `pipe()` 保留。

## 返回值 {#returns}

`RunnableSequence<RunInput, RunOutput>`。新建的 [`RunnableSequence`](https://reference.langchain.com/javascript/langchain-core/runnables/RunnableSequence) 实例。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/runnables/base.ts#L1969)
