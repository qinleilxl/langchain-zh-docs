---
title: configFactories
kind: property
source: https://reference.langchain.com/javascript/langchain-core/runnables/RunnableBinding/configFactories
descriptionZh: "指定生成补充运行配置的函数列表。"
status: translated
qualifiedName: "@langchain/core/runnables/RunnableBinding/configFactories"
version: 1.4.1
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/runnables/base.ts#L1334
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# configFactories

> [`@langchain/core`](https://reference.langchain.com/javascript/langchain-core) 中 [`RunnableBinding`](https://reference.langchain.com/javascript/langchain-core/runnables/RunnableBinding) 的属性。自 v1.4 起提供。

指定生成补充运行配置的函数列表。

此属性可省略。每个配置工厂都接收同一份初步合并后的 [`RunnableConfig`](https://reference.langchain.com/javascript/langchain-core/runnables/RunnableConfig)，可以直接返回补充配置，也可以返回一个提供补充配置的 `Promise`。

[`_mergeConfig()`](https://reference.langchain.com/javascript/langchain-core/runnables/RunnableBinding/_mergeConfig) 会等待所有工厂执行完毕，再按列表顺序将它们返回的配置并入初步合并结果。

## 签名 {#signature}

```typescript
configFactories?: Array<
  (config: RunnableConfig) => RunnableConfig | Promise<RunnableConfig>
>
```

## 相关类型 {#related-types}

[`Record`](https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type)。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/runnables/base.ts#L1334)
