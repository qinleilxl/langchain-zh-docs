---
title: WrapToolCallHook
kind: alias
source: https://reference.langchain.com/javascript/langchain/browser/WrapToolCallHook
descriptionZh: "定义用于包装工具执行的 wrapToolCall 钩子。"
status: translated
qualifiedName: "langchain/browser/WrapToolCallHook"
version: 1.6.6
since: 1.6
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain/src/agents/middleware/types.ts#L200
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain/LICENSE
---

定义用于包装工具执行的 wrapToolCall 钩子。

## 签名 {#signature}

```typescript
export type WrapToolCallHook<
  TSchema extends StateDefinitionInit | undefined = undefined,
  TContext = unknown,
> = (
  request: ToolCallRequest<NormalizedSchemaInput<TSchema>, TContext>,
  handler: ToolCallHandler<NormalizedSchemaInput<TSchema>, TContext>
) => PromiseOrValue<ToolMessage | Command>;
```

接收 [`ToolCallRequest`](https://reference.langchain.com/javascript/langchain/browser/ToolCallRequest) 和 [`ToolCallHandler`](https://reference.langchain.com/javascript/langchain/browser/ToolCallHandler)，允许中间件在工具执行前后追加自定义逻辑。钩子返回 `ToolMessage` 或 `Command`，可以同步或异步完成。

