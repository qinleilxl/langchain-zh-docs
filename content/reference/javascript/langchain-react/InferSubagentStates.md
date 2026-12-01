---
title: "InferSubagentStates"
kind: "type"
source: "https://reference.langchain.com/javascript/langchain-react/InferSubagentStates"
descriptionZh: "从 DeepAgent 推断子智能体名称到状态类型的映射。"
status: "translated"
qualifiedName: "@langchain/react/InferSubagentStates"
version: "1.2.14"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/src/ui/stream/index.ts#L93"
licenseSource: "https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/LICENSE"
---

# InferSubagentStates

> `@langchain/react`

从 `DeepAgent` 推断子智能体状态映射。

如果是 `DeepAgent`，创建从子智能体名称到其状态类型的映射；否则返回 `DefaultSubagentStates`。

## 签名 {#signature}

```javascript
InferSubagentStates: T extends __type ? SubagentStateMap<T, InferAgentToolCalls<T>> : DefaultSubagentStates
```

实现源码采用 [LangGraph SDK 的 MIT 许可](https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/LICENSE)。
