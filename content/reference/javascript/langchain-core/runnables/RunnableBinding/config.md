---
title: config
kind: property
source: https://reference.langchain.com/javascript/langchain-core/runnables/RunnableBinding/config
descriptionZh: "保存预先绑定的运行配置。"
status: translated
qualifiedName: "@langchain/core/runnables/RunnableBinding/config"
version: 1.4.1
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/runnables/base.ts#L1330
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# config

> [`@langchain/core`](https://reference.langchain.com/javascript/langchain-core) 中 [`RunnableBinding`](https://reference.langchain.com/javascript/langchain-core/runnables/RunnableBinding) 的属性。自 v1.4 起提供。

保存预先绑定的运行配置。

这是一个 [`RunnableConfig`](https://reference.langchain.com/javascript/langchain-core/runnables/RunnableConfig)。运行时，[`_mergeConfig()`](https://reference.langchain.com/javascript/langchain-core/runnables/RunnableBinding/_mergeConfig) 会把它与当次传入的选项合并。

## 签名 {#signature}

```typescript
config: RunnableConfig
```

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/runnables/base.ts#L1330)
