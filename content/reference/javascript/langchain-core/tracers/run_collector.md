---
title: tracers/run_collector
kind: module
source: https://reference.langchain.com/javascript/langchain-core/tracers/run_collector
descriptionZh: "在内存中收集 LangChain 已追踪运行的回调处理器。"
status: translated
qualifiedName: "@langchain/core/tracers/run_collector"
version: 1.4.1
sourceDate: 2026-11-15
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/tracers/run_collector.ts#L1
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

需要在调用完成后取得运行记录时，可以使用此模块的收集器。

## 导入 {#signature}

将省略号替换为要导入的符号。

```typescript
import { ... } from "@langchain/core/tracers/run_collector";
```

## 类 {#classes}

### [`RunCollectorCallbackHandler`](https://reference.langchain.com/javascript/langchain-core/tracers/run_collector/RunCollectorCallbackHandler) {#member-RunCollectorCallbackHandler-0}

收集已追踪运行的回调处理器。通过任意 LangChain 对象执行调用后，可以方便地取出对应的运行对象。例如，可以取出运行 ID，用它记录反馈。
