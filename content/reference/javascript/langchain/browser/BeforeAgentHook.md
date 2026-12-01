---
title: BeforeAgentHook
kind: alias
source: https://reference.langchain.com/javascript/langchain/browser/BeforeAgentHook
descriptionZh: "定义 beforeAgent 生命周期钩子的类型。"
status: translated
qualifiedName: "langchain/browser/BeforeAgentHook"
version: 1.6.6
since: 1.6
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain/src/agents/middleware/types.ts#L267
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain/LICENSE
---

定义 beforeAgent 生命周期钩子的类型。

## 签名 {#signature}

```typescript
export type BeforeAgentHook<
  TSchema extends StateDefinitionInit | undefined = undefined,
  TContext = unknown,
> =
  | BeforeAgentHandler<TSchema, TContext>
  | {
      hook: BeforeAgentHandler<TSchema, TContext>;
      canJumpTo?: JumpToTarget[];
    };
```

智能体开始执行时调用一次，早于模型调用和工具执行。 可以直接提供处理函数，也可提供包含 `hook` 和可选 `canJumpTo` 的配置对象。处理函数接收状态与运行时上下文，返回 [`MiddlewareResult`](https://reference.langchain.com/javascript/langchain/browser/MiddlewareResult)。

