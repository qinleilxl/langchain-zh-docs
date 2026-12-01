---
title: withConfig
kind: method
source: https://reference.langchain.com/javascript/langchain-core/runnables/RunnableParallel/withConfig
descriptionZh: 把配置绑定到当前 Runnable 并返回新 Runnable。
status: translated
qualifiedName: "@langchain/core/runnables/RunnableParallel/withConfig"
version: 1.4.1
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/runnables/base.ts#L176
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# withConfig

> `RunnableParallel` 继承的 [`Runnable.withConfig`](https://reference.langchain.com/javascript/langchain-core/runnables/Runnable/withConfig) 方法。自 v1.4 起提供。

把配置绑定到当前 Runnable 并返回新 Runnable。

当前 Runnable 保持不变。新包装器在调用时应用预先绑定的配置，也可以与当次传入的配置合并。

## 签名 {#signature}

```typescript
withConfig(config: Partial<RunnableConfig>): Runnable<RunInput, Record<string, any>, RunnableConfig>
```

## 参数 {#parameters}

### `config` {#config}

类型：`Partial<RunnableConfig>`。绑定到新 Runnable 的配置字段。必填。

## 返回值 {#returns}

`Runnable<RunInput, Record<string, any>, RunnableConfig>`。返回包含所传配置的 [`RunnableBinding`](https://reference.langchain.com/javascript/langchain-core/runnables/RunnableBinding)。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/runnables/base.ts#L176)
