---
title: invoke
kind: method
source: https://reference.langchain.com/javascript/langchain-core/runnables/RunnableSequence/invoke
descriptionZh: 按此 Runnable 的实现执行一次调用。
status: translated
qualifiedName: "@langchain/core/runnables/RunnableSequence/invoke"
version: 1.4.1
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/runnables/base.ts#L1991
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# invoke

> `RunnableSequence` 的方法。自 v1.4 起提供。

按此 Runnable 的实现执行一次调用。

按顺序运行各步骤。首个步骤接收原输入，之后每个步骤接收前一步的输出，结果取自最后一步。

## 签名 {#signature}

```typescript
invoke(input: RunInput, options?: RunnableConfig<Record<string, any>>): Promise<RunOutput>
```

## 参数 {#parameters}

### `input` {#input}

类型：`RunInput`。必填。传给当前 Runnable 的输入。

### `options` {#options}

类型：`RunnableConfig<Record<string, any>>`。可选。本次运行的配置。

## 返回值 {#returns}

`Promise<RunOutput>`。解析为调用的结果。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/runnables/base.ts#L1991)
