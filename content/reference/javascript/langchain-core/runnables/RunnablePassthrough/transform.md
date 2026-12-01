---
title: transform
kind: method
source: https://reference.langchain.com/javascript/langchain-core/runnables/RunnablePassthrough/transform
descriptionZh: 用当前 Runnable 转换输入流并逐块输出。
status: translated
qualifiedName: "@langchain/core/runnables/RunnablePassthrough/transform"
version: 1.4.1
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/runnables/passthrough.ts#L81
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# transform

> `RunnablePassthrough` 的方法。自 v1.4 起提供。

用当前 Runnable 转换输入流并逐块输出。

逐块原样转发输入。若配置了 `func` 且可合并输入块，则合并后把结果交给 `func`。

基础 `Runnable.transform()` 会先缓冲输入再进行流式输出；若支持边读边输出，子类可覆盖该方法。本页描述的是 RunnablePassthrough 的实现。

## 签名 {#signature}

```typescript
transform(generator: AsyncGenerator<RunInput>, options: Partial<RunnableConfig>): AsyncGenerator<RunInput>
```

## 参数 {#parameters}

### `generator` {#generator}

类型：`AsyncGenerator<RunInput>`。必填。逐块产生输入的异步生成器。

### `options` {#options}

类型：`Partial<RunnableConfig>`。必填。本次运行的配置。

## 返回值 {#returns}

`AsyncGenerator<RunInput>`。返回逐块生成输出的异步生成器。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/runnables/passthrough.ts#L81)
