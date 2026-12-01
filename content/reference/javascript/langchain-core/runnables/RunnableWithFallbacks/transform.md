---
title: transform
kind: method
source: https://reference.langchain.com/javascript/langchain-core/runnables/RunnableWithFallbacks/transform
descriptionZh: 转换异步输入流并逐块产出结果。
status: translated
qualifiedName: "@langchain/core/runnables/RunnableWithFallbacks/transform"
version: 1.4.1
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/runnables/base.ts#L656
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# transform

> `RunnableWithFallbacks` 继承的 [`Runnable.transform`](https://reference.langchain.com/javascript/langchain-core/runnables/Runnable/transform) 方法。自 v1.4 起提供。

转换异步输入流并逐块产出结果。

默认实现先缓冲输入，再进行流式输出。如果子类可以在输入尚未生成完毕时开始输出，应覆盖此方法。

## 签名 {#signature}

```typescript
transform(generator: AsyncGenerator<RunInput>, options: Partial<RunnableConfig>): AsyncGenerator<RunOutput>
```

## 参数 {#parameters}

### `generator` {#generator}

类型：`AsyncGenerator<RunInput>`。逐步产生输入的异步生成器。必填。

### `options` {#options}

类型：`Partial<RunnableConfig>`。本次转换的调用配置。必填。

## 返回值 {#returns}

`AsyncGenerator<RunOutput>`。用于读取转换所得的输出块。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/runnables/base.ts#L656)
