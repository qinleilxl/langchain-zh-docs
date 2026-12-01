---
title: ensureConfig
kind: function
source: https://reference.langchain.com/javascript/langchain-core/runnables/ensureConfig
descriptionZh: 规范化 Runnable 调用配置，补上默认值并处理继承和超时。
status: translated
qualifiedName: "@langchain/core/runnables/ensureConfig"
version: 1.4.1
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/runnables/config.ts#L153
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# ensureConfig

> `@langchain/core/runnables` 函数。自 v1.4 起提供。

确保传入的配置是包含所有必需字段的对象。先设置默认的空标签和空元数据、递归上限 `25` 及未设置的 `runId`，再叠加异步上下文中的配置和显式传入的配置。异步上下文中的 `runId` 和 `runName` 不会被继承，值为 `undefined` 的字段不会覆盖已有值。

正数 `timeout` 会转为中止信号；若已有 `signal` 且运行环境支持 `AbortSignal.any()`，则合并这两个信号。规范化后移除原来的 `timeout` 字段，避免下游重复设置超时；若还未设置 `metadata.timeoutMs`，则在该字段保留原来的毫秒数。非正数超时会抛出异常。若 `configurable.model` 是字符串且 `metadata.model` 未设置，也会把模型名写入元数据。

## 签名 {#signature}

```typescript
ensureConfig<CallOptions extends RunnableConfig<Record<string, any>>>(config?: CallOptions): CallOptions
```

## 参数 {#parameters}

### `config` {#config}

类型：`CallOptions`。可选。显式传入的调用配置；其中已定义的字段会覆盖继承值。

## 返回值 {#returns}

`CallOptions`。返回规范化后的配置。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/runnables/config.ts#L153)
