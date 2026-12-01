---
title: ToolRunnableConfig
kind: alias
source: https://reference.langchain.com/javascript/langchain-core/tools/ToolRunnableConfig
descriptionZh: "扩展 Runnable 配置，用于携带工具调用和运行时上下文。"
status: translated
qualifiedName: "@langchain/core/tools/ToolRunnableConfig"
version: 1.4.1
since: 1.4
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/tools/types.ts#L120
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

## 签名 {#signature}

```typescript
export type ToolRunnableConfig<
  ConfigurableFieldType extends Record<string, any> = Record<string, any>,
  ContextSchema = any,
> = RunnableConfig<ConfigurableFieldType> & {
  toolCall?: ToolCall;
  context?: ContextSchema;
};
```

在 `RunnableConfig<ConfigurableFieldType>` 基础上增加可选的 `toolCall` 和 `context`。前者记录原始工具调用，后者携带本次执行的上下文。

相关类型：[`RunnableConfig`](https://reference.langchain.com/javascript/langchain-core/runnables/RunnableConfig)。

