---
title: "lc_name"
kind: method
source: https://reference.langchain.com/javascript/langchain-core/runnables/RunnablePassthrough/lc_name
descriptionZh: "返回可序列化类使用的名称。"
status: translated
qualifiedName: "@langchain/core/runnables/RunnablePassthrough/lc_name"
version: 1.4.1
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/runnables/passthrough.ts#L48
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# lc_name

> `@langchain/core/runnables` 中 [`RunnablePassthrough`](https://reference.langchain.com/javascript/langchain-core/runnables/RunnablePassthrough) 的静态方法。自 v1.4 起提供。

可序列化类使用的名称。可以覆盖此方法来指定别名，或在代码压缩后保留序列化所用的模块名称。

为便于加载器调用，此方法是静态方法。

## 签名 {#signature}

```typescript
static lc_name(): string
```

## 返回值 {#returns}

`string`。返回 `"RunnablePassthrough"`。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/runnables/passthrough.ts#L48)
