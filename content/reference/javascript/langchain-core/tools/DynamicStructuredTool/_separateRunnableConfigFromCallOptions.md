---
title: _separateRunnableConfigFromCallOptions
kind: method
source: https://reference.langchain.com/javascript/langchain-core/tools/DynamicStructuredTool/_separateRunnableConfigFromCallOptions
descriptionZh: "将 Runnable 通用配置与调用专用选项分开。"
status: translated
qualifiedName: "@langchain/core/tools/DynamicStructuredTool/_separateRunnableConfigFromCallOptions"
version: 1.4.1
since: 1.4
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/runnables/base.ts#L326
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

## 签名 {#signature}

```typescript
protected _separateRunnableConfigFromCallOptions(
  options?: Partial<CallOptions>
): [RunnableConfig, Omit<Partial<CallOptions>, keyof RunnableConfig>];
```

此条目属于 [`DynamicStructuredTool`](https://reference.langchain.com/javascript/langchain-core/tools/DynamicStructuredTool)。

将 Runnable 通用配置与调用专用选项分开。

此成员继承自 [`Runnable`](https://reference.langchain.com/javascript/langchain-core/runnables/Runnable)。

## 参数 {#parameters}

### `options` {#options}

类型：`Partial<RunnableConfig<Record<string, any>>>`。

传给 Runnable 的运行配置或调用选项。

相关类型：[`Partial`](https://www.typescriptlang.org/docs/handbook/utility-types.html#partialtype)、[`RunnableConfig`](https://reference.langchain.com/javascript/langchain-core/runnables/RunnableConfig)、[`Record`](https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type)。

## 返回值 {#returns}

返回两个元素组成的元组，依次为 Runnable 运行配置和剩余的调用选项。

相关类型：[`Partial`](https://www.typescriptlang.org/docs/handbook/utility-types.html#partialtype)、[`RunnableConfig`](https://reference.langchain.com/javascript/langchain-core/runnables/RunnableConfig)、[`Record`](https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type)。

