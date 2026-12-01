---
title: pickRunnableConfigKeys
kind: function
source: https://reference.langchain.com/javascript/langchain-core/runnables/pickRunnableConfigKeys
descriptionZh: 从任意调用选项对象中提取可传给 Runnable 的配置字段。
status: translated
qualifiedName: "@langchain/core/runnables/pickRunnableConfigKeys"
version: 1.4.1
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/runnables/config.ts#L284
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# pickRunnableConfigKeys

> `@langchain/core/runnables` 函数。自 v1.4 起提供。

保留 `configurable`、`recursionLimit`、`callbacks`、`tags`、`metadata`、`maxConcurrency`、`timeout` 和 `signal`。也保留 LangGraph 的 `store` 和 `context` 运行时字段，以便子 Runnable 或工具中的辅助函数读取。不会复制 `runId`、`runName` 或任意其他调用选项。

## 签名 {#signature}

```typescript
pickRunnableConfigKeys<CallOptions extends Record<string, any>>(config?: CallOptions): Partial<RunnableConfig<Record<string, any>>> | undefined
```

## 参数 {#parameters}

### `config` {#config}

类型：`CallOptions`。可选。可能包含 Runnable 配置字段的调用选项。

## 返回值 {#returns}

`Partial<RunnableConfig<Record<string, any>>> | undefined`。未提供配置时返回 `undefined`。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/runnables/config.ts#L284)
