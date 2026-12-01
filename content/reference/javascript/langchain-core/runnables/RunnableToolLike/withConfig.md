---
title: withConfig
kind: method
source: https://reference.langchain.com/javascript/langchain-core/runnables/RunnableToolLike/withConfig
descriptionZh: 在现有绑定之上更新配置。
status: translated
qualifiedName: "@langchain/core/runnables/RunnableToolLike/withConfig"
version: 1.4.1
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/runnables/base.ts#L1366
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# withConfig

> `RunnableToolLike` 的方法。自 v1.4 起提供。

在现有绑定之上更新配置。

返回一个绑定了新配置的 Runnable。此实现使用当前对象的构造器生成实例，保留 `bound` 和 `kwargs`，并把传入的字段浅合并进原先的配置。同名字段以新值为准。

## 签名 {#signature}

```typescript
withConfig(config: Partial<RunnableConfig>): Runnable<InferInteropZodOutput<InferInteropZodOutput<RunInput>>, RunOutput, RunnableConfig<Record<string, any>>>
```

## 参数 {#parameters}

### `config` {#config}

类型：`Partial<RunnableConfig>`。必填。要绑定到新 Runnable 的配置字段。

## 返回值 {#returns}

`Runnable<InferInteropZodOutput<InferInteropZodOutput<RunInput>>, RunOutput, RunnableConfig<Record<string, any>>>`。返回包含合并后配置的新包装器。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/runnables/base.ts#L1366)
