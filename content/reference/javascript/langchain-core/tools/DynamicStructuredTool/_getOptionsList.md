---
title: _getOptionsList
kind: method
source: https://reference.langchain.com/javascript/langchain-core/tools/DynamicStructuredTool/_getOptionsList
descriptionZh: "将批处理配置整理为与各项输入一一对应的列表。"
status: translated
qualifiedName: "@langchain/core/tools/DynamicStructuredTool/_getOptionsList"
version: 1.4.1
since: 1.4
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/runnables/base.ts#L208
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

## 签名 {#signature}

```typescript
protected _getOptionsList<O extends CallOptions & { runType?: string }>(
  options: Partial<O> | Partial<O>[],
  length = 0
): Partial<O>[];
```

此条目属于 [`DynamicStructuredTool`](https://reference.langchain.com/javascript/langchain-core/tools/DynamicStructuredTool)。

将批处理配置整理为与各项输入一一对应的列表。

此成员继承自 [`Runnable`](https://reference.langchain.com/javascript/langchain-core/runnables/Runnable)。

## 参数 {#parameters}

### `options` {#options}

类型：`Partial<O> | Partial<O>[]`。

传给 Runnable 的运行配置或调用选项。

相关类型：[`Partial`](https://www.typescriptlang.org/docs/handbook/utility-types.html#partialtype)。

### `length` {#length}

类型：`number`。

需要生成的配置项数量。

## 返回值 {#returns}

返回与输入项数一致的配置数组。若传入了配置数组，其长度必须符合要求。

相关类型：[`RunnableConfig`](https://reference.langchain.com/javascript/langchain-core/runnables/RunnableConfig)、[`Record`](https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type)、[`Partial`](https://www.typescriptlang.org/docs/handbook/utility-types.html#partialtype)。

