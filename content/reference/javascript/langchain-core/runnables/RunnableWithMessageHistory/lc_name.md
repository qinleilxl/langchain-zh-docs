---
title: "lc_name"
kind: method
source: https://reference.langchain.com/javascript/langchain-core/runnables/RunnableWithMessageHistory/lc_name
descriptionZh: "返回可序列化类使用的名称。"
status: translated
qualifiedName: "@langchain/core/runnables/RunnableWithMessageHistory/lc_name"
version: 1.4.1
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/runnables/base.ts#L1320
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# lc_name

> `@langchain/core/runnables` 中 [`RunnableWithMessageHistory`](https://reference.langchain.com/javascript/langchain-core/runnables/RunnableWithMessageHistory) 的静态方法。自 v1.4 起提供。

可序列化类使用的名称。可以覆盖此方法来指定别名，或在代码压缩后保留序列化所用的模块名称。

为便于加载器调用，此方法是静态方法。

`RunnableWithMessageHistory` 沿用 `RunnableBinding` 的静态方法。由于此类没有覆盖此方法，计算 `lc_id` 时仍会使用该类本身的名称。

## 签名 {#signature}

```typescript
static lc_name(): string
```

## 返回值 {#returns}

`string`。返回 `"RunnableBinding"`。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/runnables/base.ts#L1320)
