---
title: kwargs
kind: property
source: https://reference.langchain.com/javascript/langchain-core/runnables/RunnableBinding/kwargs
descriptionZh: "保留旧版的调用选项。"
status: translated
qualifiedName: "@langchain/core/runnables/RunnableBinding/kwargs"
version: 1.4.1
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/runnables/base.ts#L1332
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# kwargs

> [`@langchain/core`](https://reference.langchain.com/javascript/langchain-core) 中 [`RunnableBinding`](https://reference.langchain.com/javascript/langchain-core/runnables/RunnableBinding) 的属性。自 v1.4 起提供。

保留旧版的调用选项。

此属性可省略，包装器在合并运行配置时仍会使用它。[`RunnableBindingArgs`](https://reference.langchain.com/javascript/langchain-core/runnables/RunnableBindingArgs) 中的同名参数已弃用，请改用 [`config`](https://reference.langchain.com/javascript/langchain-core/runnables/RunnableBinding/config)。

## 签名 {#signature}

```typescript
kwargs?: Partial<CallOptions>
```

## 相关类型 {#related-types}

[`Partial`](https://www.typescriptlang.org/docs/handbook/utility-types.html#partialtype)。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/runnables/base.ts#L1332)
