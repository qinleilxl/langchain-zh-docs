---
title: BeforeModelHook
kind: alias
source: https://reference.langchain.com/javascript/langchain/browser/BeforeModelHook
descriptionZh: "定义 beforeModel 生命周期钩子的类型。"
status: translated
qualifiedName: "langchain/browser/BeforeModelHook"
version: 1.6.6
since: 1.6
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain/src/agents/middleware/types.ts#L295
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain/LICENSE
---

定义 beforeModel 生命周期钩子的类型。

## 签名 {#signature}

```typescript
export type BeforeModelHook<
  TSchema extends StateDefinitionInit | undefined = undefined,
  TContext = unknown,
> =
  | BeforeModelHandler<TSchema, TContext>
  | {
      hook: BeforeModelHandler<TSchema, TContext>;
      canJumpTo?: JumpToTarget[];
    };
```

每次调用模型前运行，早于 `wrapModelCall`。 可以直接提供处理函数，也可提供包含 `hook` 和可选 `canJumpTo` 的配置对象。处理函数接收状态与运行时上下文，返回 [`MiddlewareResult`](https://reference.langchain.com/javascript/langchain/browser/MiddlewareResult)。

