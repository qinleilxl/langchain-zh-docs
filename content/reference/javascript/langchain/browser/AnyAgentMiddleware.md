---
title: AnyAgentMiddleware
kind: alias
source: https://reference.langchain.com/javascript/langchain/browser/AnyAgentMiddleware
descriptionZh: "为智能体配置中的中间件数组提供通用类型。"
status: translated
qualifiedName: "langchain/browser/AnyAgentMiddleware"
version: 1.6.6
since: 1.6
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain/src/agents/middleware/types.ts#L374
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain/LICENSE
---

为智能体配置中的中间件数组提供通用类型。

## 签名 {#signature}

```typescript
export type AnyAgentMiddleware = AgentMiddleware<
  StateDefinitionInit | undefined,
  | InteropZodObject
  | InteropZodDefault<InteropZodObject>
  | InteropZodOptional<InteropZodObject>
  | undefined,
  any,
  readonly (ClientTool | ServerTool)[],
  ReadonlyArray<() => StreamTransformer<any>>
>;
```

数组可以容纳工具和流转换器各不相同的中间件实例。以常量元组形式传入时，仍可保留各中间件的精确类型推导。

