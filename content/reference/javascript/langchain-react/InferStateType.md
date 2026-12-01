---
title: "InferStateType"
kind: "type"
source: "https://reference.langchain.com/javascript/langchain-react/InferStateType"
descriptionZh: "从智能体、图或直接给出的状态类型推断状态类型。"
status: "translated"
qualifiedName: "@langchain/react/InferStateType"
version: "1.2.14"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/src/ui/stream/index.ts#L32"
licenseSource: "https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/LICENSE"
---

# InferStateType

> `@langchain/react`

从智能体、图或直接给出的状态类型推断状态类型。

检测顺序：

1. 类智能体类型（`~agentTypes`）：使用 `InferAgentState`。
2. `CompiledGraph`（`~RunOutput`）：提取 `RunOutput`。
3. `Pregel`（`~OutputType`）：提取 `OutputType`。
4. 直接给出的状态类型：原样返回。

## 签名 {#signature}

```javascript
InferStateType: T extends __type ? InferAgentState<T> : T extends __type ? S extends object ? S : Record<string, unknown> : T extends __type ? O extends object ? O : Record<string, unknown> : [T] extends [object] ? T : Record<string, unknown>
```

实现源码采用 [LangGraph SDK 的 MIT 许可](https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/LICENSE)。
