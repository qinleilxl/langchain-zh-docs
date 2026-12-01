---
title: _streamIterator
kind: method
source: https://reference.langchain.com/javascript/langchain-core/runnables/RunnableWithFallbacks/_streamIterator
descriptionZh: 生成当前 Runnable 的流式输出迭代器。
status: translated
qualifiedName: "@langchain/core/runnables/RunnableWithFallbacks/_streamIterator"
version: 1.4.1
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/runnables/base.ts#L3035
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# _streamIterator

> `RunnableWithFallbacks` 的方法。自 v1.4 起提供。

生成当前 Runnable 的流式输出迭代器。

基础实现调用 `invoke()` 一次并产生其输出。支持分块流式输出的子类可以覆盖此方法。

按顺序尝试创建流。创建成功后从选中的 Runnable 逐块转发；流开始后发生的错误会直接传播，不会切换到下一个备用项。

## 签名 {#signature}

```typescript
async *_streamIterator(input: RunInput, options?: Partial<RunnableConfig>): AsyncGenerator<RunOutput>
```

## 参数 {#parameters}

### `input` {#input}

类型：`RunInput`。必填。传给 Runnable 或执行函数的输入。

### `options` {#options}

类型：`Partial<RunnableConfig>`。可选。本次运行的配置。

## 返回值 {#returns}

`AsyncGenerator<RunOutput>`。逐块生成当前 Runnable 的输出。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/runnables/base.ts#L3035)
