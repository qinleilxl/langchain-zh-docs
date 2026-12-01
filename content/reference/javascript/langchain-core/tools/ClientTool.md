---
title: ClientTool
kind: alias
source: https://reference.langchain.com/javascript/langchain-core/tools/ClientTool
descriptionZh: "在客户端运行的工具类型。"
status: translated
qualifiedName: "@langchain/core/tools/ClientTool"
version: 1.4.1
since: 1.4
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/tools/index.ts#L1090
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

## 签名 {#signature}

```typescript
export type ClientTool =
  | StructuredToolInterface
  | DynamicTool
  | RunnableToolLike;
```

客户端工具可以是 `StructuredToolInterface`、`DynamicTool` 或 `RunnableToolLike`。与之相对，`ServerTool` 用于描述在服务端执行的工具。

相关类型：[`StructuredToolInterface`](https://reference.langchain.com/javascript/langchain-core/tools/StructuredToolInterface)、[`DynamicTool`](https://reference.langchain.com/javascript/langchain-core/tools/DynamicTool)、[`RunnableToolLike`](https://reference.langchain.com/javascript/langchain-core/runnables/RunnableToolLike)。

