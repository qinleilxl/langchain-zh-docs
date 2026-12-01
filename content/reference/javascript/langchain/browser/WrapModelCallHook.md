---
title: WrapModelCallHook
kind: alias
source: https://reference.langchain.com/javascript/langchain/browser/WrapModelCallHook
descriptionZh: "定义用于包装模型调用的 wrapModelCall 钩子。"
status: translated
qualifiedName: "langchain/browser/WrapModelCallHook"
version: 1.6.6
since: 1.6
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain/src/agents/middleware/types.ts#L241
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain/LICENSE
---

定义用于包装模型调用的 wrapModelCall 钩子。

## 签名 {#signature}

```typescript
export type WrapModelCallHook<
  TSchema extends StateDefinitionInit | undefined = undefined,
  TContext = unknown,
> = (
  request: ModelRequest<NormalizedSchemaInput<TSchema>, TContext>,
  handler: WrapModelCallHandler<TSchema, TContext>
) => PromiseOrValue<AIMessage | Command>;
```

该钩子接收 [`ModelRequest`](https://reference.langchain.com/javascript/langchain/browser/ModelRequest) 和调用模型的处理函数。它可在调用前更换系统提示词或工具，处理错误并重试，或在调用后处理模型响应。也可实现自定义缓存或记录日志等通用功能。可返回 `AIMessage` 或用于控制流程的 `Command`。

