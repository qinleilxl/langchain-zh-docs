---
title: WrapModelCallHandler
kind: alias
source: https://reference.langchain.com/javascript/langchain/browser/WrapModelCallHandler
descriptionZh: "定义模型调用包装钩子用于调用模型的处理函数。"
status: translated
qualifiedName: "langchain/browser/WrapModelCallHandler"
version: 1.6.6
since: 1.6
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain/src/agents/middleware/types.ts#L215
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain/LICENSE
---

定义模型调用包装钩子用于调用模型的处理函数。

## 签名 {#signature}

```typescript
export type WrapModelCallHandler<
  TSchema extends StateDefinitionInit | undefined = undefined,
  TContext = unknown,
> = (
  request: Omit<
    ModelRequest<NormalizedSchemaInput<TSchema>, TContext>,
    "systemPrompt" | "systemMessage"
  > & { systemPrompt?: string; systemMessage?: SystemMessage }
) => PromiseOrValue<AIMessage>;
```

接收基于 [`ModelRequest`](https://reference.langchain.com/javascript/langchain/browser/ModelRequest) 的完整请求并返回 `AIMessage`，可同步或异步完成。类型允许重新设置或省略 `systemPrompt`、`systemMessage`。

