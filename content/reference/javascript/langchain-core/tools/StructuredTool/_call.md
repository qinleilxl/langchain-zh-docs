---
title: _call
kind: method
source: https://reference.langchain.com/javascript/langchain-core/tools/StructuredTool/_call
descriptionZh: "工具在验证并解析输入后调用的实现钩子。"
status: translated
qualifiedName: "@langchain/core/tools/StructuredTool/_call"
version: 1.4.1
since: 1.4
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/tools/index.ts#L163
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

## 签名 {#signature}

```typescript
protected abstract _call(
  arg: SchemaOutputT,
  runManager?: CallbackManagerForToolRun,
  parentConfig?: ToolRunnableConfig
): Promise<ToolOutputT> | AsyncGenerator<ToolEventT, ToolOutputT>;
```

此条目属于 [`StructuredTool`](https://reference.langchain.com/javascript/langchain-core/tools/StructuredTool)。

工具在验证并解析输入后调用的实现钩子。

## 参数 {#parameters}

### `arg` {#arg}

类型：`SchemaOutputT`。

交给工具的输入值。

### `runManager` {#runManager}

类型：`CallbackManagerForToolRun`。

本次工具运行的回调管理器。

相关类型：[`CallbackManagerForToolRun`](https://reference.langchain.com/javascript/langchain-core/callbacks/manager/CallbackManagerForToolRun)。

### `parentConfig` {#parentConfig}

类型：`ToolRunnableConfig`。

上层运行传下来的可选配置。

相关类型：[`ToolRunnableConfig`](https://reference.langchain.com/javascript/langchain-core/tools/ToolRunnableConfig)。

## 返回值 {#returns}

返回处理函数解析后的输出，或异步生成器。异步生成器产生的事件与其最终返回值分开处理。

相关类型：[`CallbackManagerForToolRun`](https://reference.langchain.com/javascript/langchain-core/callbacks/manager/CallbackManagerForToolRun)、[`ToolRunnableConfig`](https://reference.langchain.com/javascript/langchain-core/tools/ToolRunnableConfig)、[`Promise`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise)、[`AsyncGenerator`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/AsyncGenerator)。

