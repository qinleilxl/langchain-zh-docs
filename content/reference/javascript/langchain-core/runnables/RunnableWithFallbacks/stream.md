---
title: stream
kind: method
source: https://reference.langchain.com/javascript/langchain-core/runnables/RunnableWithFallbacks/stream
descriptionZh: 逐块返回输出。
status: translated
qualifiedName: "@langchain/core/runnables/RunnableWithFallbacks/stream"
version: 1.4.1
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/runnables/base.ts#L311
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# stream

> `RunnableWithFallbacks` 继承的 [`Runnable.stream`](https://reference.langchain.com/javascript/langchain-core/runnables/Runnable/stream) 方法。自 v1.4 起提供。

逐块返回输出。

默认实现从内部的 `_streamIterator()` 获取数据；支持逐步输出的子类可以覆盖该方法。返回流前会先缓冲第一块，以便调用方能及时得知创建流时的错误。

## 签名 {#signature}

```typescript
stream(input: RunInput, options?: Partial<RunnableConfig>): Promise<IterableReadableStream<RunOutput>>
```

## 参数 {#parameters}

### `input` {#input}

类型：`RunInput`。要处理的输入。必填。

### `options` {#options}

类型：`Partial<RunnableConfig>`。可选。传给本次运行的配置。

## 返回值 {#returns}

`Promise<IterableReadableStream<RunOutput>>`。解析为既可读取又可异步迭代的流。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/runnables/base.ts#L311)
