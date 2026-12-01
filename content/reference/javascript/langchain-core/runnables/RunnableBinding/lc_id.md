---
title: "lc_id"
kind: property
source: https://reference.langchain.com/javascript/langchain-core/runnables/RunnableBinding/lc_id
descriptionZh: "返回序列化时用于标识所属类的完整标识符。"
status: translated
qualifiedName: "@langchain/core/runnables/RunnableBinding/lc_id"
version: 1.4.1
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/load/serializable.ts#L121
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# lc_id

> `@langchain/core/runnables` 中 [`RunnableBinding`](https://reference.langchain.com/javascript/langchain-core/runnables/RunnableBinding) 的只读属性。自 v1.4 起提供。

返回序列化时用于标识所属类的完整标识符。

这是只读属性。它先取 `lc_namespace` 中的路径片段，再在末尾追加类的唯一名称。

## 签名 {#signature}

```typescript
get lc_id(): string[]
```

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/load/serializable.ts#L121)
