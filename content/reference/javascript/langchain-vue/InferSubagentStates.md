---
title: InferSubagentStates
kind: alias
source: https://reference.langchain.com/javascript/langchain-vue/InferSubagentStates
descriptionZh: 从 DeepAgent 推断子智能体状态映射。
status: translated
qualifiedName: @langchain/vue/InferSubagentStates
version: 1.2.14
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/src/ui/stream/index.ts#L150
licenseSource: https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/LICENSE
---

# InferSubagentStates

> `@langchain/vue` 类型别名

从 DeepAgent 推断子智能体状态映射。

对 DeepAgent，生成从子智能体名称到其状态类型的映射；其他输入返回 `DefaultSubagentStates`。

## 签名 {#signature}

```typescript
export type InferSubagentStates<T> = T extends { "~deepAgentTypes": unknown }
  ? SubagentStateMap<T, InferAgentToolCalls<T>>
  : DefaultSubagentStates;
```

签名使用固定源码中的完整类型结构。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/src/ui/stream/index.ts#L150)。
