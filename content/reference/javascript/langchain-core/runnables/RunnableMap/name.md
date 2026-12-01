---
title: name
kind: property
source: https://reference.langchain.com/javascript/langchain-core/runnables/RunnableMap/name
descriptionZh: "指定 Runnable 的名称。"
status: translated
qualifiedName: "@langchain/core/runnables/RunnableMap/name"
version: 1.4.1
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/runnables/base.ts#L137
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# name

> [`@langchain/core`](https://reference.langchain.com/javascript/langchain-core) 中 [`RunnableMap`](https://reference.langchain.com/javascript/langchain-core/runnables/RunnableMap) 的属性。自 v1.4 起提供。

指定 Runnable 的名称。

此属性继承自 [`Runnable`](https://reference.langchain.com/javascript/langchain-core/runnables/Runnable)。

此属性可省略。调用 [`getName()`](https://reference.langchain.com/javascript/langchain-core/runnables/RunnableMap/getName) 时，若未指定名称，则先尝试采用类的 `lc_name()` 返回值，再使用构造函数的名称。

## 签名 {#signature}

```typescript
name?: string
```

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/runnables/base.ts#L137)
