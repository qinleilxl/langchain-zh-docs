---
title: getStepsKeys
kind: method
source: https://reference.langchain.com/javascript/langchain-core/runnables/RunnableParallel/getStepsKeys
descriptionZh: "返回所有已配置步骤的名称。"
status: translated
qualifiedName: "@langchain/core/runnables/RunnableParallel/getStepsKeys"
version: 1.4.1
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/runnables/base.ts#L2313
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# getStepsKeys

> [`@langchain/core`](https://reference.langchain.com/javascript/langchain-core) 中 [`RunnableParallel`](https://reference.langchain.com/javascript/langchain-core/runnables/RunnableParallel) 的方法。自 v1.4 起提供。

返回所有已配置步骤的名称。

此方法继承自 [`RunnableMap`](https://reference.langchain.com/javascript/langchain-core/runnables/RunnableMap)。

此方法读取 [`steps`](https://reference.langchain.com/javascript/langchain-core/runnables/RunnableMap/steps) 对象的键，不执行任何步骤。

## 签名 {#signature}

```typescript
public getStepsKeys(): string[]
```

## 返回值 {#returns}

`string[]`。由 `Object.keys()` 返回的步骤名称数组。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/runnables/base.ts#L2313)
