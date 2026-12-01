---
title: _transform
kind: method
source: https://reference.langchain.com/javascript/langchain-core/runnables/RunnableParallel/_transform
descriptionZh: 并行转换共享的输入流，并按步骤键返回数据块。
status: translated
qualifiedName: "@langchain/core/runnables/RunnableParallel/_transform"
version: 1.4.1
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/runnables/base.ts#L2375
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# _transform

> `RunnableParallel` 的方法。自 v1.4 起提供。

并行转换共享的输入流，并按步骤键返回数据块。

继承自 `RunnableMap`。各步骤分别从共享输入流的副本读取，然后通过 `transform()` 生成数据块。哪个步骤先产生数据，就先返回哪个步骤的数据。

## 签名 {#signature}

```typescript
_transform(generator: AsyncGenerator<RunInput>, runManager?: CallbackManagerForChainRun, options?: Partial<RunnableConfig<Record<string, any>>>): AsyncGenerator<Record<string, any>>
```

## 参数 {#parameters}

### `generator` {#generator}

类型：`AsyncGenerator<RunInput>`。必填。逐块提供输入的异步生成器。

### `runManager` {#runManager}

类型：`CallbackManagerForChainRun`。可选。本次运行的回调管理器，可用于创建子回调。

### `options` {#options}

类型：`Partial<RunnableConfig<Record<string, any>>>`。可选。应用于本次流式转换的配置。

## 返回值 {#returns}

`AsyncGenerator<Record<string, any>>`。逐块生成以步骤键标记的输出对象。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/runnables/base.ts#L2375)
