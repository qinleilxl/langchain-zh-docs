---
title: MiddlewareResult
kind: alias
source: https://reference.langchain.com/javascript/langchain/browser/MiddlewareResult
descriptionZh: "约束中间件钩子返回的状态更新和可选的跳转目标。"
status: translated
qualifiedName: "langchain/browser/MiddlewareResult"
version: 1.6.6
since: 1.6
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain/src/agents/middleware/types.ts#L136
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain/LICENSE
---

约束中间件钩子返回的状态更新和可选的跳转目标。

## 签名 {#signature}

```typescript
export type MiddlewareResult<TState> =
  | (TState & {
      jumpTo?: JumpToTarget;
    })
  | void;
```

返回与 `TState` 相符的更新，可附带 [`JumpToTarget`](https://reference.langchain.com/javascript/langchain/browser/JumpToTarget) 类型的 `jumpTo`。不需要更新状态时，可以不返回值。

