---
title: "lc_attributes"
kind: property
source: https://reference.langchain.com/javascript/langchain-core/runnables/RunnableBinding/lc_attributes
descriptionZh: "提供要随构造参数一起序列化的额外属性。"
status: translated
qualifiedName: "@langchain/core/runnables/RunnableBinding/lc_attributes"
version: 1.4.1
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/load/serializable.ts#L143
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# lc_attributes

> `@langchain/core/runnables` 中 [`RunnableBinding`](https://reference.langchain.com/javascript/langchain-core/runnables/RunnableBinding) 的只读属性。自 v1.4 起提供。

提供要随构造参数一起序列化的额外属性。

返回属性名与属性值的映射。序列化时会把它合并到构造参数中；构造函数也必须能接收这些额外属性。默认返回 `undefined`。

## 签名 {#signature}

```typescript
get lc_attributes(): SerializedFields | undefined
```

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/load/serializable.ts#L143)
