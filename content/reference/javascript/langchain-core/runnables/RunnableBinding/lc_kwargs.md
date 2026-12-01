---
title: "lc_kwargs"
kind: property
source: https://reference.langchain.com/javascript/langchain-core/runnables/RunnableBinding/lc_kwargs
descriptionZh: "保存构造时传入的参数，供序列化使用。"
status: translated
qualifiedName: "@langchain/core/runnables/RunnableBinding/lc_kwargs"
version: 1.4.1
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/load/serializable.ts#L100
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# lc_kwargs

> `@langchain/core/runnables` 中 [`RunnableBinding`](https://reference.langchain.com/javascript/langchain-core/runnables/RunnableBinding) 的属性。自 v1.4 起提供。

保存构造时传入的参数，供序列化使用。

构造时如果指定了 `lc_serializable_keys`，只保留其中列出的字段；否则保留传入的全部字段。未传入参数时，默认保存一个空对象。

## 签名 {#signature}

```typescript
lc_kwargs: SerializedFields
```

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/load/serializable.ts#L100)
