---
title: stream
kind: method
source: https://reference.langchain.com/javascript/langchain-core/runnables/RunnableParallel/stream
descriptionZh: 按当前 Runnable 的实现逐块返回输出。
status: translated
qualifiedName: "@langchain/core/runnables/RunnableParallel/stream"
version: 1.4.1
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/runnables/base.ts#L2427
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# stream

> `RunnableParallel` 的方法。自 v1.4 起提供。

按当前 Runnable 的实现逐块返回输出。

向映射中的各步骤传入相同输入。哪个步骤先产生数据，就先输出该步骤的数据块；输出块以步骤键组织。

## 签名 {#signature}

```typescript
stream(input: RunInput, options?: Partial<RunnableConfig<Record<string, any>>>): Promise<IterableReadableStream<Record<string, any>>>
```

## 参数 {#parameters}

### `input` {#input}

类型：`RunInput`。必填。传给当前 Runnable 的输入。

### `options` {#options}

类型：`Partial<RunnableConfig<Record<string, any>>>`。可选。本次运行的配置。

## 返回值 {#returns}

`Promise<IterableReadableStream<Record<string, any>>>`。解析为既可读取又可进行异步迭代的流。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/runnables/base.ts#L2427)
