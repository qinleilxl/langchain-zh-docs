---
title: stream
kind: method
source: https://reference.langchain.com/javascript/langchain-core/runnables/RunnableInterface/stream
descriptionZh: 为单个输入生成可异步迭代的输出流。
status: translated
qualifiedName: "@langchain/core/runnables/RunnableInterface/stream"
version: 1.4.1
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/runnables/types.ts#L52
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# stream

> `@langchain/core/runnables` 方法。自 v1.4 起提供。

为单个输入生成可异步迭代的输出流。

等待返回的 Promise 后，可通过异步迭代逐个读取输出。

## 签名 {#signature}

```typescript
stream(
  input: RunInput,
  options?: Partial<CallOptions>
): Promise<IterableReadableStreamInterface<RunOutput>>
```

## 参数 {#parameters}

### `input` {#input}

类型：`RunInput`。本次流式运行的输入。必填。

### `options` {#options}

类型：`Partial<CallOptions>`。可选。本次流式运行的配置。

## 返回值 {#returns}

`Promise<IterableReadableStreamInterface<RunOutput>>`。解析为可读取和迭代的输出流。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/runnables/types.ts#L52)
