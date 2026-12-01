---
title: _mergeConfig
kind: method
source: https://reference.langchain.com/javascript/langchain-core/runnables/RunnableWithMessageHistory/_mergeConfig
descriptionZh: "合并运行配置，并载入当前会话的消息历史。"
status: translated
qualifiedName: "@langchain/core/runnables/RunnableWithMessageHistory/_mergeConfig"
version: 1.4.1
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/runnables/history.ts#L289
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# _mergeConfig

> [`@langchain/core`](https://reference.langchain.com/javascript/langchain-core) 中 [`RunnableWithMessageHistory`](https://reference.langchain.com/javascript/langchain-core/runnables/RunnableWithMessageHistory) 的方法。自 v1.4 起提供。

合并运行配置，并载入当前会话的消息历史。

该方法先调用 [`RunnableBinding._mergeConfig()`](https://reference.langchain.com/javascript/langchain-core/runnables/RunnableBinding/_mergeConfig)，再将合并后的 `configurable.sessionId` 传给 `getMessageHistory` 以查找会话的消息历史。

**已弃用。** 此方法所属的类已弃用，请改用 LangGraph 内置的持久化机制。

官方签名未显示剩余参数语法。请分别传入各项配置；若手头已有配置数组，可用 `...` 展开传入。

## 签名 {#signature}

```typescript
async _mergeConfig(...configs: Array<RunnableConfig | undefined>): Promise<Partial<RunnableConfig>>
```

## 参数 {#parameters}

### `configs` {#configs}

类型：`Array<RunnableConfig | undefined>`。剩余参数。可传入零个或多个配置；`undefined` 项会被跳过。合并结果中必须含有 `configurable.sessionId`，否则会抛出错误。

## 返回值 {#returns}

`Promise<Partial<RunnableConfig>>`。解析为合并后的运行配置，其中 `configurable.messageHistory` 保存已载入的消息历史。

## 相关类型 {#related-types}

[`RunnableConfig`](https://reference.langchain.com/javascript/langchain-core/runnables/RunnableConfig)、[`Record`](https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type)、[`Promise`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise)、[`Partial`](https://www.typescriptlang.org/docs/handbook/utility-types.html#partialtype)。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/runnables/history.ts#L289)
