---
title: getGraph
kind: method
source: https://reference.langchain.com/javascript/langchain-core/tools/DynamicStructuredTool/getGraph
descriptionZh: "返回描述此 Runnable 结构的图。"
status: translated
qualifiedName: "@langchain/core/tools/DynamicStructuredTool/getGraph"
version: 1.4.1
since: 1.4
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/runnables/base.ts#L588
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

## 签名 {#signature}

```typescript
getGraph(_?: RunnableConfig): Graph;
```

此条目属于 [`DynamicStructuredTool`](https://reference.langchain.com/javascript/langchain-core/tools/DynamicStructuredTool)。

返回描述此 Runnable 结构的图。

此成员继承自 [`Runnable`](https://reference.langchain.com/javascript/langchain-core/runnables/Runnable)。

## 参数 {#parameters}

### `_` {#_}

类型：`RunnableConfig<Record<string, any>>`。

为兼容 Runnable 接口保留的可选配置。

相关类型：[`RunnableConfig`](https://reference.langchain.com/javascript/langchain-core/runnables/RunnableConfig)、[`Record`](https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type)。

## 返回值 {#returns}

返回描述 Runnable 拓扑的 `Graph`。

相关类型：[`RunnableConfig`](https://reference.langchain.com/javascript/langchain-core/runnables/RunnableConfig)、[`Record`](https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type)、[`Graph`](https://reference.langchain.com/javascript/langchain-core/runnables/graph/Graph)。

