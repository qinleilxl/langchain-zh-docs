---
title: _separateRunnableConfigFromCallOptions
kind: method
source: https://reference.langchain.com/javascript/langchain-core/runnables/RunnableWithMessageHistory/_separateRunnableConfigFromCallOptions
descriptionZh: 把标准 Runnable 配置和其余调用选项拆分为一个二元组。
status: translated
qualifiedName: "@langchain/core/runnables/RunnableWithMessageHistory/_separateRunnableConfigFromCallOptions"
version: 1.4.1
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/runnables/base.ts#L326
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# _separateRunnableConfigFromCallOptions

> `RunnableWithMessageHistory` 的方法。自 v1.4 起提供。

把标准 Runnable 配置和其余调用选项拆分为一个二元组。

提取并规范化常用的 Runnable 字段，包括回调、标签、元数据、运行名、可配置项、递归上限、并发上限、运行 ID、超时和信号。返回的第二项是原调用选项去除这些字段后的副本。

## 签名 {#signature}

```typescript
protected _separateRunnableConfigFromCallOptions(
  options?: Partial<RunnableConfig>
): [RunnableConfig, Omit<Partial<RunnableConfig>, keyof RunnableConfig>]
```

## 参数 {#parameters}

### `options` {#options}

类型：`Partial<RunnableConfig>`。可选。需要拆分的调用选项。

## 返回值 {#returns}

`[RunnableConfig, Omit<Partial<RunnableConfig>, keyof RunnableConfig>]`。第一项是规范化后的 Runnable 配置；第二项是其余调用选项。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/runnables/base.ts#L326)
