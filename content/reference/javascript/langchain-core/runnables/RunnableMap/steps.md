---
title: steps
kind: property
source: https://reference.langchain.com/javascript/langchain-core/runnables/RunnableMap/steps
descriptionZh: "保存各命名步骤对应的 Runnable。"
status: translated
qualifiedName: "@langchain/core/runnables/RunnableMap/steps"
version: 1.4.1
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/runnables/base.ts#L2311
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# steps

> [`@langchain/core`](https://reference.langchain.com/javascript/langchain-core) 中 [`RunnableMap`](https://reference.langchain.com/javascript/langchain-core/runnables/RunnableMap) 的属性。自 v1.4 起提供。

保存各命名步骤对应的 Runnable。

这是受保护的属性。构造时，[`RunnableMap`](https://reference.langchain.com/javascript/langchain-core/runnables/RunnableMap) 会将传入的步骤转换为 Runnable，并按名称存入此对象。各步骤在执行时都接收同一份输入。要从外部获取步骤名称，请使用 [`getStepsKeys()`](https://reference.langchain.com/javascript/langchain-core/runnables/RunnableMap/getStepsKeys)。

## 签名 {#signature}

```typescript
protected steps: Record<string, Runnable<RunInput>>
```

## 相关类型 {#related-types}

[`Record`](https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type)。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/runnables/base.ts#L2311)
