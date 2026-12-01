---
title: "lc_serializable_keys"
kind: property
source: https://reference.langchain.com/javascript/langchain-core/runnables/RunnableBinding/lc_serializable_keys
descriptionZh: "指定构造参数中哪些字段可以参与序列化。"
status: translated
qualifiedName: "@langchain/core/runnables/RunnableBinding/lc_serializable_keys"
version: 1.4.1
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/load/serializable.ts#L161
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# lc_serializable_keys

> `@langchain/core/runnables` 中 [`RunnableBinding`](https://reference.langchain.com/javascript/langchain-core/runnables/RunnableBinding) 的只读属性。自 v1.4 起提供。

指定构造参数中哪些字段可以参与序列化。

覆盖此属性可指定要保留的字段名。默认返回 `undefined`，此时会保留构造时传入的全部字段，供序列化使用。

## 签名 {#signature}

```typescript
get lc_serializable_keys(): string[] | undefined
```

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/load/serializable.ts#L161)
