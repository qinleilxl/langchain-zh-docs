---
title: _transform
kind: method
source: https://reference.langchain.com/javascript/langchain-core/runnables/RunnableMap/_transform
descriptionZh: 将同一个输入流分发给映射中的各个 Runnable。
status: translated
qualifiedName: "@langchain/core/runnables/RunnableMap/_transform"
version: 1.4.1
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/runnables/base.ts#L2375
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# _transform

> `RunnableMap` 的方法。自 v1.4 起提供。

将同一个输入流分发给映射中的各个 Runnable。

每个映射步骤都从自己的输入流副本读取，并通过 `transform()` 独立生成输出。按各步准备好的先后顺序逐块返回，每块用对应映射键标记。

## 签名 {#signature}

```typescript
_transform(generator: AsyncGenerator<RunInput>, runManager?: CallbackManagerForChainRun, options?: Partial<RunnableConfig<Record<string, any>>>): AsyncGenerator<RunOutput>
```

## 参数 {#parameters}

### `generator` {#generator}

类型：`AsyncGenerator<RunInput>`。必填。逐块提供输入的异步生成器。

### `runManager` {#runManager}

类型：`CallbackManagerForChainRun`。可选。本次运行的回调管理器，可用于创建子回调。

### `options` {#options}

类型：`Partial<RunnableConfig<Record<string, any>>>`。可选。应用于本次流式转换的配置。

## 返回值 {#returns}

`AsyncGenerator<RunOutput>`。逐块生成以映射键组织的输出。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/runnables/base.ts#L2375)
