---
title: _call
kind: method
source: https://reference.langchain.com/javascript/langchain-core/tools/DynamicStructuredTool/_call
descriptionZh: "用解析后的输入、回调管理器和运行配置调用构造时传入的 func。"
status: translated
qualifiedName: "@langchain/core/tools/DynamicStructuredTool/_call"
version: 1.4.1
since: 1.4
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/tools/index.ts#L560
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

## 签名 {#signature}

```typescript
protected _call(
  arg: Parameters<
    DynamicStructuredToolInput<
      SchemaT,
      SchemaOutputT,
      ToolOutputT,
      ToolEventT
    >["func"]
  >[0],
  runManager?: CallbackManagerForToolRun,
  parentConfig?: RunnableConfig
): Promise<ToolOutputT> | AsyncGenerator<ToolEventT, ToolOutputT>;
```

此条目属于 [`DynamicStructuredTool`](https://reference.langchain.com/javascript/langchain-core/tools/DynamicStructuredTool)。

用解析后的输入、回调管理器和运行配置调用构造时传入的 `func`。

## 参数 {#parameters}

### `arg` {#arg}

类型：`SchemaOutputT`。

交给工具的输入值。

### `runManager` {#runManager}

类型：`CallbackManagerForToolRun`。

本次工具运行的回调管理器。

相关类型：[`CallbackManagerForToolRun`](https://reference.langchain.com/javascript/langchain-core/callbacks/manager/CallbackManagerForToolRun)。

### `parentConfig` {#parentConfig}

类型：`RunnableConfig<Record<string, any>>`。

上层运行传下来的可选配置。

相关类型：[`RunnableConfig`](https://reference.langchain.com/javascript/langchain-core/runnables/RunnableConfig)、[`Record`](https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type)。

## 返回值 {#returns}

返回由 `func` 产生的 Promise 或异步生成器。

相关类型：[`CallbackManagerForToolRun`](https://reference.langchain.com/javascript/langchain-core/callbacks/manager/CallbackManagerForToolRun)、[`RunnableConfig`](https://reference.langchain.com/javascript/langchain-core/runnables/RunnableConfig)、[`Record`](https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type)、[`Promise`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise)、[`AsyncGenerator`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/AsyncGenerator)。

