---
title: tracers/console
kind: module
source: https://reference.langchain.com/javascript/langchain-core/tracers/console
descriptionZh: "将 LangChain 追踪事件输出到控制台。"
status: translated
qualifiedName: "@langchain/core/tracers/console"
version: 1.4.1
sourceDate: 2026-11-15
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/tracers/console.ts#L1
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

此模块提供一个基于 `BaseTracer` 的控制台追踪器。

## 导入 {#signature}

将省略号替换为要导入的符号。

```typescript
import { ... } from "@langchain/core/tracers/console";
```

## 类 {#classes}

### [`ConsoleCallbackHandler`](https://reference.langchain.com/javascript/langchain-core/tracers/console/ConsoleCallbackHandler) {#member-ConsoleCallbackHandler-0}

将所有追踪事件记录到控制台的追踪器。它继承 `BaseTracer`，并覆盖其方法以实现控制台日志。
