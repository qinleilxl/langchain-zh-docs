---
title: func
kind: property
source: https://reference.langchain.com/javascript/langchain-core/tools/DynamicToolInput/func
descriptionZh: "工具调用时执行的函数。"
status: translated
qualifiedName: "@langchain/core/tools/DynamicToolInput/func"
version: 1.4.1
since: 1.4
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/tools/types.ts#L362
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

## 签名 {#signature}

```typescript
func: (
  input: string,
  runManager?: CallbackManagerForToolRun,
  config?: ToolRunnableConfig
) => Promise<ToolOutputT> | AsyncGenerator<ToolEventT, ToolOutputT>;
```

此条目属于 [`DynamicToolInput`](https://reference.langchain.com/javascript/langchain-core/tools/DynamicToolInput)。

工具调用时执行的函数。

相关类型：[`CallbackManagerForToolRun`](https://reference.langchain.com/javascript/langchain-core/callbacks/manager/CallbackManagerForToolRun)、[`ToolRunnableConfig`](https://reference.langchain.com/javascript/langchain-core/tools/ToolRunnableConfig)、[`Record`](https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type)、[`Promise`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise)、[`AsyncGenerator`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/AsyncGenerator)。

