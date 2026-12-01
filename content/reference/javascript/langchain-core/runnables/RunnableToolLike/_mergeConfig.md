---
title: _mergeConfig
kind: method
source: https://reference.langchain.com/javascript/langchain-core/runnables/RunnableToolLike/_mergeConfig
descriptionZh: "合并绑定配置、当次传入的选项和配置工厂的结果。"
status: translated
qualifiedName: "@langchain/core/runnables/RunnableToolLike/_mergeConfig"
version: 1.4.1
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/runnables/base.ts#L1350
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# _mergeConfig

> [`@langchain/core`](https://reference.langchain.com/javascript/langchain-core) 中 [`RunnableToolLike`](https://reference.langchain.com/javascript/langchain-core/runnables/RunnableToolLike) 的方法。自 v1.4 起提供。

合并绑定配置、当次传入的选项和配置工厂的结果。

此方法继承自 [`RunnableBinding`](https://reference.langchain.com/javascript/langchain-core/runnables/RunnableBinding)。

先用 [`mergeConfigs`](https://reference.langchain.com/javascript/langchain-core/runnables/mergeConfigs) 合并 [`config`](https://reference.langchain.com/javascript/langchain-core/runnables/RunnableBinding/config) 和传入的选项。若设置了 [`configFactories`](https://reference.langchain.com/javascript/langchain-core/runnables/RunnableBinding/configFactories)，每个工厂都会收到这份合并结果。方法会等待所有工厂返回，再按列表顺序合并它们的结果。

官方签名未显示剩余参数语法。请分别传入各项配置；若手头已有配置数组，可用 `...` 展开传入。

## 签名 {#signature}

```typescript
async _mergeConfig(
  ...options: (Partial<RunnableConfig> | RunnableConfig | undefined)[]
): Promise<Partial<RunnableConfig>>
```

## 参数 {#parameters}

### `options` {#options}

类型：`(Partial<RunnableConfig> | RunnableConfig | undefined)[]`。剩余参数。可按顺序传入零个或多个配置；`undefined` 项会被跳过。

## 返回值 {#returns}

`Promise<Partial<RunnableConfig>>`。解析为最终合并的运行配置。

## 相关类型 {#related-types}

[`RunnableConfig`](https://reference.langchain.com/javascript/langchain-core/runnables/RunnableConfig)、[`Record`](https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type)、[`Promise`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise)、[`Partial`](https://www.typescriptlang.org/docs/handbook/utility-types.html#partialtype)。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/runnables/base.ts#L1350)
