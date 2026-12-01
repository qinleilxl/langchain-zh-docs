---
title: "toJSONNotImplemented"
kind: method
source: https://reference.langchain.com/javascript/langchain-core/runnables/RunnableWithMessageHistory/toJSONNotImplemented
descriptionZh: "创建表示未实现序列化的标记对象。"
status: translated
qualifiedName: "@langchain/core/runnables/RunnableWithMessageHistory/toJSONNotImplemented"
version: 1.4.1
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/load/serializable.ts#L263
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# toJSONNotImplemented

> `@langchain/core/runnables` 中 [`RunnableWithMessageHistory`](https://reference.langchain.com/javascript/langchain-core/runnables/RunnableWithMessageHistory) 的方法。自 v1.4 起提供。

创建表示未实现序列化的标记对象。

标记对象包含 `lc: 1`、`type: "not_implemented"` 和取自 `lc_id` 的 `id`。

## 签名 {#signature}

```typescript
toJSONNotImplemented(): SerializedNotImplemented
```

## 返回值 {#returns}

[`SerializedNotImplemented`](https://reference.langchain.com/javascript/langchain-core/load/serializable/SerializedNotImplemented)。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/load/serializable.ts#L263)
