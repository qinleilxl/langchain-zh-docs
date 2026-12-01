---
title: _streamIterator
kind: method
source: https://reference.langchain.com/javascript/langchain-core/runnables/RunnableToolLike/_streamIterator
descriptionZh: 生成当前 Runnable 的流式输出迭代器。
status: translated
qualifiedName: "@langchain/core/runnables/RunnableToolLike/_streamIterator"
version: 1.4.1
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/runnables/base.ts#L1442
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# _streamIterator

> `RunnableToolLike` 的方法。自 v1.4 起提供。

生成当前 Runnable 的流式输出迭代器。

基础实现调用 `invoke()` 一次并产生其输出。支持分块流式输出的子类可以覆盖此方法。

此绑定版本先合并运行配置，再把输入交给底层 Runnable 的流式迭代器，并逐块转发结果。

## 签名 {#signature}

```typescript
async *_streamIterator(input: InferInteropZodOutput<RunInput>, options?: Partial<RunnableConfig>): AsyncGenerator<Awaited<RunOutput>, void, any>
```

## 参数 {#parameters}

### `input` {#input}

类型：`InferInteropZodOutput<RunInput>`。必填。传给 Runnable 或执行函数的输入。

### `options` {#options}

类型：`Partial<RunnableConfig>`。可选。本次运行的配置。

## 返回值 {#returns}

`AsyncGenerator<Awaited<RunOutput>, void, any>`。逐块生成当前 Runnable 的输出。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/runnables/base.ts#L1442)
