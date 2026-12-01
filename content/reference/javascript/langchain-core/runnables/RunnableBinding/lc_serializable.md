---
title: "lc_serializable"
kind: property
source: https://reference.langchain.com/javascript/langchain-core/runnables/RunnableBinding/lc_serializable
descriptionZh: "控制是否为实例生成可用于重建它的序列化表示。"
status: translated
qualifiedName: "@langchain/core/runnables/RunnableBinding/lc_serializable"
version: 1.4.1
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/runnables/base.ts#L1326
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# lc_serializable

> `@langchain/core/runnables` 中 [`RunnableBinding`](https://reference.langchain.com/javascript/langchain-core/runnables/RunnableBinding) 的属性。自 v1.4 起提供。

控制是否为实例生成可用于重建它的序列化表示。

默认值为 `true`。值为 `false` 时，`toJSON()` 返回未实现序列化的标记。

## 签名 {#signature}

```typescript
lc_serializable: boolean
```

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/runnables/base.ts#L1326)
