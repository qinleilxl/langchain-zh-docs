---
title: "lc_namespace"
kind: property
source: https://reference.langchain.com/javascript/langchain-core/runnables/Runnable/lc_namespace
descriptionZh: "指定序列化时使用的模块路径。"
status: translated
qualifiedName: "@langchain/core/runnables/Runnable/lc_namespace"
version: 1.4.1
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/load/serializable.ts#L106
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# lc_namespace

> `@langchain/core/runnables` 中 [`Runnable`](https://reference.langchain.com/javascript/langchain-core/runnables/Runnable) 的抽象属性。自 v1.4 起提供。

类所在模块的路径，例如 `["langchain", "llms"]`。通常应与导出此类的入口一致。

该属性继承自 `Serializable`，具体值由各子类提供。

## 签名 {#signature}

```typescript
abstract lc_namespace: string[]
```

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/load/serializable.ts#L106)
