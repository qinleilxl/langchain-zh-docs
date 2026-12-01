---
title: JumpToTarget
kind: alias
source: https://reference.langchain.com/javascript/langchain/browser/JumpToTarget
descriptionZh: "指定中间件可以请求跳转到的公开目标。"
status: translated
qualifiedName: "langchain/browser/JumpToTarget"
version: 1.6.6
since: 1.6
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain/src/agents/constants.ts#L5
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain/LICENSE
---

指定中间件可以请求跳转到的公开目标。

## 签名 {#signature}

```typescript
export type JumpToTarget = (typeof JUMP_TO_TARGETS)[number];
```

支持 `"model"`、`"tools"` 和 `"end"`，分别表示进入模型调用、执行工具和结束路由。钩子可用 `canJumpTo` 声明其允许的目标，然后返回对应的 `jumpTo`。

