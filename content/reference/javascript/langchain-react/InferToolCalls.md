---
title: "InferToolCalls"
kind: "type"
source: "https://reference.langchain.com/javascript/langchain-react/InferToolCalls"
descriptionZh: "从智能体类型或工具数组推断工具调用句柄的可判别联合类型。"
status: "translated"
qualifiedName: "@langchain/react/InferToolCalls"
version: "1.2.14"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/src/ui/types-inference.ts#L68"
licenseSource: "https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/LICENSE"
---

# InferToolCalls

> `@langchain/react`

从智能体的品牌类型或 LangChain 工具数组推断 `AssembledToolCall` 句柄的可判别联合类型；无法推断时，使用无具体类型信息的默认句柄。

传入 `typeof agent` 或 `typeof tools`，并在工具调用界面组件中根据 `name` 或 `args`（`input` 的别名）收窄类型。

## 签名 {#signature}

```javascript
InferToolCalls: T extends readonly unknown[] ? ToolCallFromTool<T[number]> : ExtractAgentConfig<T>["Tools"] extends Tools ? InferToolCalls<T> extends TC ? TC extends __type ? AssembledFromMessageToolCall<TC, Tools> : AssembledToolCall : AssembledToolCall : AssembledToolCall
```

实现源码采用 [LangGraph SDK 的 MIT 许可](https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/LICENSE)。
