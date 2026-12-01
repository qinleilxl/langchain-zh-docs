---
title: callbacks/dispatch
kind: module
source: https://reference.langchain.com/javascript/langchain-core/callbacks/dispatch
descriptionZh: "在非浏览器环境中分发 LangChain 自定义回调事件。"
status: translated
qualifiedName: "@langchain/core/callbacks/dispatch"
version: 1.4.1
sourceDate: 2026-11-15
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/callbacks/dispatch/index.ts#L1
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

自定义事件用于报告应用自己的运行进度或状态。这一入口使用 Node.js 的异步上下文推断配置；浏览器应改用 `@langchain/core/callbacks/dispatch/web`。

## 导入 {#signature}

```typescript
import { ... } from "@langchain/core/callbacks/dispatch";
```

## 函数 {#functions}

### [`dispatchCustomEvent`](https://reference.langchain.com/javascript/langchain-core/callbacks/dispatch/dispatchCustomEvent) {#member-dispatchCustomEvent-0}

分发自定义事件。由于使用 `async_hooks` 推断配置，此入口只支持非 Web 环境。浏览器中请从 `@langchain/core/callbacks/dispatch/web` 导入同名函数。
