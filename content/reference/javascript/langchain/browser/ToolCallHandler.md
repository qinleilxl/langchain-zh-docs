---
title: ToolCallHandler
kind: alias
source: https://reference.langchain.com/javascript/langchain/browser/ToolCallHandler
descriptionZh: "定义工具调用包装钩子用于执行工具的处理函数。"
status: translated
qualifiedName: "langchain/browser/ToolCallHandler"
version: 1.6.6
since: 1.6
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain/src/agents/middleware/types.ts#L189
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain/LICENSE
---

定义工具调用包装钩子用于执行工具的处理函数。

## 签名 {#signature}

```typescript
export type ToolCallHandler<
  TSchema extends Record<string, unknown> = AgentBuiltInState,
  TContext = unknown,
> = (
  request: ToolCallRequest<TSchema, TContext>
) => PromiseOrValue<ToolMessage | Command>;
```

接收工具调用请求 [`ToolCallRequest`](https://reference.langchain.com/javascript/langchain/browser/ToolCallRequest)。执行结果可以是工具消息 `ToolMessage` 或控制流程的 `Command`，也允许通过 Promise 返回。

