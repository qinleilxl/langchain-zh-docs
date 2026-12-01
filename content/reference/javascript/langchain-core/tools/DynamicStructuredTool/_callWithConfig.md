---
title: _callWithConfig
kind: method
source: https://reference.langchain.com/javascript/langchain-core/tools/DynamicStructuredTool/_callWithConfig
descriptionZh: "运行一个调用，并使用配置管理回调和运行上下文。"
status: translated
qualifiedName: "@langchain/core/tools/DynamicStructuredTool/_callWithConfig"
version: 1.4.1
since: 1.4
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/runnables/base.ts#L360
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

## 签名 {#signature}

```typescript
protected async _callWithConfig<T extends RunInput>(
  func:
    | ((input: T) => Promise<RunOutput>)
    | ((
        input: T,
        config?: Partial<CallOptions>,
        runManager?: CallbackManagerForChainRun
      ) => Promise<RunOutput>),
  input: T,
  options?: Partial<CallOptions> & { runType?: string }
);
```

此条目属于 [`DynamicStructuredTool`](https://reference.langchain.com/javascript/langchain-core/tools/DynamicStructuredTool)。

运行一个调用，并使用配置管理回调和运行上下文。

此成员继承自 [`Runnable`](https://reference.langchain.com/javascript/langchain-core/runnables/Runnable)。签名中的泛型沿用基类或基接口中的声明；具体输入和输出由当前工具类别决定。

## 参数 {#parameters}

### `func` {#func}

类型：`(input: T) => Promise<ToolMessage<MessageStructure<MessageToolSet>> | ToolOutputT> | (input: T, config?: Partial<RunnableConfig<Record<string, any>>>, runManager?: CallbackManagerForChainRun) => Promise<ToolMessage<MessageStructure<MessageToolSet>> | ToolOutputT>`。

在 Runnable 执行时调用的函数。

相关类型：[`Promise`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise)、[`ToolMessage`](https://reference.langchain.com/javascript/langchain-core/messages/tool/ToolMessage)、[`MessageStructure`](https://reference.langchain.com/javascript/langchain-core/messages/MessageStructure)、[`MessageToolSet`](https://reference.langchain.com/javascript/langchain-core/messages/MessageToolSet)、[`Partial`](https://www.typescriptlang.org/docs/handbook/utility-types.html#partialtype)、[`RunnableConfig`](https://reference.langchain.com/javascript/langchain-core/runnables/RunnableConfig)、[`Record`](https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type)、[`CallbackManagerForChainRun`](https://reference.langchain.com/javascript/langchain-core/callbacks/manager/CallbackManagerForChainRun)。

### `input` {#input}

类型：`T`。

传入本次调用的输入值。

### `options` {#options}

传给 Runnable 的运行配置或调用选项。

相关类型：[`Partial`](https://www.typescriptlang.org/docs/handbook/utility-types.html#partialtype)、[`RunnableConfig`](https://reference.langchain.com/javascript/langchain-core/runnables/RunnableConfig)、[`Record`](https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type)。

## 返回值 {#returns}

返回本次调用的输出。

相关类型：[`Promise`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise)、[`ToolMessage`](https://reference.langchain.com/javascript/langchain-core/messages/tool/ToolMessage)、[`MessageStructure`](https://reference.langchain.com/javascript/langchain-core/messages/MessageStructure)、[`MessageToolSet`](https://reference.langchain.com/javascript/langchain-core/messages/MessageToolSet)、[`Partial`](https://www.typescriptlang.org/docs/handbook/utility-types.html#partialtype)、[`RunnableConfig`](https://reference.langchain.com/javascript/langchain-core/runnables/RunnableConfig)、[`Record`](https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type)、[`CallbackManagerForChainRun`](https://reference.langchain.com/javascript/langchain-core/callbacks/manager/CallbackManagerForChainRun)。

