---
title: _transform
kind: method
source: https://reference.langchain.com/javascript/langchain-core/runnables/RunnableLambda/_transform
descriptionZh: 把异步输入交给封装的函数，并逐块返回结果。
status: translated
qualifiedName: "@langchain/core/runnables/RunnableLambda/_transform"
version: 1.4.1
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/runnables/base.ts#L2759
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# _transform

> `RunnableLambda` 的方法。自 v1.4 起提供。

把异步输入交给封装的函数，并逐块返回结果。

先读取输入流，尝试将输入块合并；无法合并时保留较新的块。执行函数后，若其返回 Runnable 或迭代器，则逐块转发输出。其他返回值作为一个输出块。

## 签名 {#signature}

```typescript
_transform(generator: AsyncGenerator<RunInput>, runManager?: CallbackManagerForChainRun, config?: Partial<CallOptions>): AsyncGenerator<RunOutput>
```

## 参数 {#parameters}

### `generator` {#generator}

类型：`AsyncGenerator<RunInput>`。必填。逐块提供输入的异步生成器。

### `runManager` {#runManager}

类型：`CallbackManagerForChainRun`。可选。本次运行的回调管理器，可用于创建子回调。

### `config` {#config}

类型：`Partial<CallOptions>`。可选。用于函数执行和转换的运行配置。

## 返回值 {#returns}

`AsyncGenerator<RunOutput>`。逐块生成函数或其返回的 Runnable 的输出。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/runnables/base.ts#L2759)
