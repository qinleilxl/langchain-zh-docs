---
title: patchConfig
kind: function
source: https://reference.langchain.com/javascript/langchain-core/runnables/patchConfig
descriptionZh: 规范化 Runnable 配置，并用指定字段更新它。
status: translated
qualifiedName: "@langchain/core/runnables/patchConfig"
version: 1.4.1
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/runnables/config.ts#L245
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# patchConfig

> `@langchain/core/runnables` 函数。自 v1.4 起提供。

先用 `ensureConfig` 规范化原配置，再按第二个参数中实际提供的字段更新。替换 `callbacks` 时会清除原有的 `runName`；若同时显式传入新的 `runName`，则使用新名称。即使传入了 `runId`，这个辅助函数也不会把它写入新配置，而是移除原有的 `runId`。

可更新的其余字段为 `maxConcurrency`、`recursionLimit` 和 `configurable`。其中 `configurable` 采用浅合并，后传入的同名值覆盖原值。

## 签名 {#signature}

```typescript
patchConfig<CallOptions extends RunnableConfig<Record<string, any>>>(config: Partial<CallOptions> = {}, __namedParameters: RunnableConfig = {}): Partial<CallOptions>
```

## 参数 {#parameters}

### `config` {#config}

类型：`Partial<CallOptions>`。可选。原配置，默认值为 `{}`。

### `__namedParameters` {#__namedParameters}

类型：`RunnableConfig`。可选。包含待更新字段的对象，默认值为 `{}`。

## 返回值 {#returns}

`Partial<CallOptions>`。返回更新后的配置。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/runnables/config.ts#L245)
