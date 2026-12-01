---
title: JumpTo
kind: alias
source: https://reference.langchain.com/javascript/langchain/browser/JumpTo
descriptionZh: "表示智能体内部路由使用的目标。"
status: translated
qualifiedName: "langchain/browser/JumpTo"
version: 1.6.6
since: 1.6
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain/src/agents/types.ts#L547
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain/LICENSE
---

表示智能体内部路由使用的目标。

## 签名 {#signature}

```typescript
export type JumpTo = "model_request" | "tools" | typeof END;
```

内部值包括 `"model_request"`、`"tools"` 和 LangGraph 的 `END`。应用代码在中间件中声明跳转时应使用 [`JumpToTarget`](https://reference.langchain.com/javascript/langchain/browser/JumpToTarget)。

