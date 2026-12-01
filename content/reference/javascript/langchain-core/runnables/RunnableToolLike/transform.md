---
title: transform
kind: method
source: https://reference.langchain.com/javascript/langchain-core/runnables/RunnableToolLike/transform
descriptionZh: 用当前 Runnable 转换输入流并逐块输出。
status: translated
qualifiedName: "@langchain/core/runnables/RunnableToolLike/transform"
version: 1.4.1
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/runnables/base.ts#L1462
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# transform

> `RunnableToolLike` 的方法。自 v1.4 起提供。

用当前 Runnable 转换输入流并逐块输出。

合并绑定的配置和本次配置，再把输入生成器传给底层 Runnable 的 `transform()`。具体何时开始输出取决于底层实现。

基础 `Runnable.transform()` 会先缓冲输入再进行流式输出；若支持边读边输出，子类可覆盖该方法。本页描述的是 RunnableToolLike 的实现。

## 签名 {#signature}

```typescript
transform(generator: AsyncGenerator<InferInteropZodOutput<InferInteropZodOutput<RunInput>>>, options?: Partial<RunnableConfig<Record<string, any>>>): AsyncGenerator<RunOutput>
```

## 参数 {#parameters}

### `generator` {#generator}

类型：`AsyncGenerator<InferInteropZodOutput<InferInteropZodOutput<RunInput>>>`。必填。逐块产生输入的异步生成器。

### `options` {#options}

类型：`Partial<RunnableConfig<Record<string, any>>>`。可选。本次运行的配置。

## 返回值 {#returns}

`AsyncGenerator<RunOutput>`。返回逐块生成输出的异步生成器。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/runnables/base.ts#L1462)
