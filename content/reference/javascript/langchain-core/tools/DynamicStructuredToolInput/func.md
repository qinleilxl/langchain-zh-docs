---
title: func
kind: property
source: https://reference.langchain.com/javascript/langchain-core/tools/DynamicStructuredToolInput/func
descriptionZh: "调用工具时实际执行的处理函数。"
status: translated
qualifiedName: "@langchain/core/tools/DynamicStructuredToolInput/func"
version: 1.4.1
since: 1.4
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/tools/types.ts#L391
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

## 签名 {#signature}

```typescript
func: (
  input: SchemaOutputT,
  runManager?: CallbackManagerForToolRun,
  config?: RunnableConfig
) => Promise<ToolOutputT> | AsyncGenerator<ToolEventT, ToolOutputT>;
```

此条目属于 [`DynamicStructuredToolInput`](https://reference.langchain.com/javascript/langchain-core/tools/DynamicStructuredToolInput)。

调用工具时实际执行的处理函数。

相关类型：[`CallbackManagerForToolRun`](https://reference.langchain.com/javascript/langchain-core/callbacks/manager/CallbackManagerForToolRun)、[`RunnableConfig`](https://reference.langchain.com/javascript/langchain-core/runnables/RunnableConfig)、[`Record`](https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type)、[`Promise`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise)、[`AsyncGenerator`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/AsyncGenerator)。

