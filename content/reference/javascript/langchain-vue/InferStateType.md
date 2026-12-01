---
title: InferStateType
kind: alias
source: https://reference.langchain.com/javascript/langchain-vue/InferStateType
descriptionZh: 从智能体、图或直接提供的状态类型推断状态。
status: translated
qualifiedName: @langchain/vue/InferStateType
version: 1.2.14
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/src/ui/stream/index.ts#L75
licenseSource: https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/LICENSE
---

# InferStateType

> `@langchain/vue` 类型别名

从智能体、图或直接提供的状态类型推断状态。

检测顺序如下：

1. 类智能体类型（具有 `~agentTypes`）：使用 `InferAgentState`。
2. 已编译图（具有 `~RunOutput`）：提取 `RunOutput`。
3. Pregel（具有 `~OutputType`）：提取 `OutputType`。
4. 直接提供状态类型：保留原类型。

## 签名 {#signature}

```typescript
export type InferStateType<T> = T extends { "~agentTypes": unknown }
  ? InferAgentState<T>
  : T extends { "~RunOutput": infer S }
    ? S extends object
      ? S
      : Record<string, unknown>
    : T extends { "~OutputType": infer O }
      ? O extends object
        ? O
        : Record<string, unknown>
      : [T] extends [object]
        ? T
        : Record<string, unknown>;
```

签名使用固定源码中的完整类型结构。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/src/ui/stream/index.ts#L75)。
