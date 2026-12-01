---
title: callbacks/promises
kind: module
source: https://reference.langchain.com/javascript/langchain-core/callbacks/promises
descriptionZh: "处理 LangChain 回调产生的异步任务队列。"
status: translated
qualifiedName: "@langchain/core/callbacks/promises"
version: 1.4.1
sourceDate: 2026-11-15
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/callbacks/promises.ts#L1
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

使用 `consumeCallback` 处理单个回调任务，再用 `awaitAllCallbacks` 等待队列中的任务完成。

## 导入 {#signature}

```typescript
import { ... } from "@langchain/core/callbacks/promises";
```

## 函数 {#functions}

### [`awaitAllCallbacks`](https://reference.langchain.com/javascript/langchain-core/callbacks/promises/awaitAllCallbacks) {#member-awaitAllCallbacks-0}

等待队列中所有 Promise 完成。如果队列不存在，返回的 Promise 立即完成。

### [`consumeCallback`](https://reference.langchain.com/javascript/langchain-core/callbacks/promises/consumeCallback) {#member-consumeCallback-1}

处理一个 Promise：将它加入队列，或等待它完成。
