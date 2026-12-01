---
title: _transformStreamWithConfig
kind: method
source: https://reference.langchain.com/javascript/langchain-core/runnables/RunnableWithMessageHistory/_transformStreamWithConfig
descriptionZh: 将输入迭代器转换为输出迭代器，同时处理运行回调。
status: translated
qualifiedName: "@langchain/core/runnables/RunnableWithMessageHistory/_transformStreamWithConfig"
version: 1.4.1
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/runnables/base.ts#L470
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# _transformStreamWithConfig

> `RunnableWithMessageHistory` 的方法。自 v1.4 起提供。

将输入迭代器转换为输出迭代器，同时处理运行回调。

可用这个辅助方法实现 Runnable 子类的 `stream()` 或 `transform()`。它规范化运行配置，把异步输入生成器和运行管理器交给转换函数，转发输出，并将开始、结束或错误报告给回调系统。

> **源码说明：** 签名展开官方参考中的内联配置对象，并保留固定源码对 `I` 和 `O` 的类型约束。

## 签名 {#signature}

```typescript
protected async *_transformStreamWithConfig<
  I extends RunInput,
  O extends RunOutput,
>(
  inputGenerator: AsyncGenerator<I>,
  transformer: (
    generator: AsyncGenerator<I>,
    runManager?: CallbackManagerForChainRun,
    options?: Partial<RunnableConfig>
  ) => AsyncGenerator<O>,
  options?: Partial<RunnableConfig> & { runType?: string }
): AsyncGenerator<O>
```

## 参数 {#parameters}

### `inputGenerator` {#inputGenerator}

类型：`AsyncGenerator<I>`。必填。逐个产生输入值的异步生成器。

### `transformer` {#transformer}

类型：`(generator: AsyncGenerator<I>, runManager?: CallbackManagerForChainRun, options?: Partial<RunnableConfig>) => AsyncGenerator<O>`。必填。接收输入生成器并产生输出的转换函数；它也可接收运行管理器和配置。

### `options` {#options}

类型：`Partial<RunnableConfig> & { runType?: string }`。可选。本次运行的配置。可选的 `runType` 字段用于指定回调中的运行类型。

## 返回值 {#returns}

`AsyncGenerator<O>`。逐块生成转换结果。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/runnables/base.ts#L470)
