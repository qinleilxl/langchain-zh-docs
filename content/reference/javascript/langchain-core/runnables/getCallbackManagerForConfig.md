---
title: getCallbackManagerForConfig
kind: function
source: https://reference.langchain.com/javascript/langchain-core/runnables/getCallbackManagerForConfig
descriptionZh: 根据 Runnable 调用配置获取回调管理器。
status: translated
qualifiedName: "@langchain/core/runnables/getCallbackManagerForConfig"
version: 1.4.1
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/runnables/config.ts#L33
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# getCallbackManagerForConfig

> `@langchain/core/runnables` 函数。自 v1.4 起提供。

将配置中的 `callbacks`、`tags` 和 `metadata` 提供给回调管理器。对于跟踪元数据，还会考虑 `configurable` 中值为字符串、数字或布尔值的字段；跳过以 `__` 开头的键、`api_key` 以及已存在于 `metadata` 中的键。

## 签名 {#signature}

```typescript
getCallbackManagerForConfig(config?: RunnableConfig<Record<string, any>>): Promise<CallbackManager | undefined>
```

## 参数 {#parameters}

### `config` {#config}

类型：`RunnableConfig<Record<string, any>>`。可选。本次调用的配置。

## 返回值 {#returns}

`Promise<CallbackManager | undefined>`。结果为回调管理器；没有可用的管理器时为 `undefined`。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/runnables/config.ts#L33)
