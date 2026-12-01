---
title: _transformStreamWithConfig
kind: method
source: https://reference.langchain.com/javascript/langchain-core/tools/DynamicStructuredTool/_transformStreamWithConfig
descriptionZh: "带有回调支持的辅助方法，用于把输入迭代器转换为输出迭代器。可在 Runnable 子类中用它实现 stream() 或 transform()。"
status: translated
qualifiedName: "@langchain/core/tools/DynamicStructuredTool/_transformStreamWithConfig"
version: 1.4.1
since: 1.4
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/runnables/base.ts#L470
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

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
    options?: Partial<CallOptions>
  ) => AsyncGenerator<O>,
  options?: Partial<CallOptions> & { runType?: string }
): AsyncGenerator<O>;
```

此条目属于 [`DynamicStructuredTool`](https://reference.langchain.com/javascript/langchain-core/tools/DynamicStructuredTool)。

带有回调支持的辅助方法，用于把输入迭代器转换为输出迭代器。可在 Runnable 子类中用它实现 `stream()` 或 `transform()`。

此成员继承自 [`Runnable`](https://reference.langchain.com/javascript/langchain-core/runnables/Runnable)。签名中的泛型沿用基类或基接口中的声明；具体输入和输出由当前工具类别决定。

## 参数 {#parameters}

### `inputGenerator` {#inputGenerator}

类型：`AsyncGenerator<I>`。

输入值的异步生成器。

相关类型：[`AsyncGenerator`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/AsyncGenerator)。

### `transformer` {#transformer}

类型：`(generator: AsyncGenerator<I>, runManager?: CallbackManagerForChainRun, options?: Partial<RunnableConfig<Record<string, any>>>) => AsyncGenerator<O>`。

将输入流转换为输出流的函数。

相关类型：[`AsyncGenerator`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/AsyncGenerator)、[`CallbackManagerForChainRun`](https://reference.langchain.com/javascript/langchain-core/callbacks/manager/CallbackManagerForChainRun)、[`Partial`](https://www.typescriptlang.org/docs/handbook/utility-types.html#partialtype)、[`RunnableConfig`](https://reference.langchain.com/javascript/langchain-core/runnables/RunnableConfig)、[`Record`](https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type)。

### `options` {#options}

传给 Runnable 的运行配置或调用选项。

相关类型：[`Partial`](https://www.typescriptlang.org/docs/handbook/utility-types.html#partialtype)、[`RunnableConfig`](https://reference.langchain.com/javascript/langchain-core/runnables/RunnableConfig)、[`Record`](https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type)。

## 返回值 {#returns}

返回产生转换结果的异步生成器。

相关类型：[`AsyncGenerator`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/AsyncGenerator)、[`CallbackManagerForChainRun`](https://reference.langchain.com/javascript/langchain-core/callbacks/manager/CallbackManagerForChainRun)、[`Partial`](https://www.typescriptlang.org/docs/handbook/utility-types.html#partialtype)、[`RunnableConfig`](https://reference.langchain.com/javascript/langchain-core/runnables/RunnableConfig)、[`Record`](https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type)。

