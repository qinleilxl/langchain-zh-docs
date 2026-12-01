---
title: "ToolCallFromTool"
kind: "alias"
source: "https://reference.langchain.com/javascript/langchain-react/ToolCallFromTool"
descriptionZh: "从单个 LangChain 工具定义推断流式工具调用句柄。"
status: "translated"
qualifiedName: "@langchain/react/ToolCallFromTool"
version: "1.2.14"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/src/ui/types-inference.ts#L42"
licenseSource: "https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/LICENSE"
---

# ToolCallFromTool

> `@langchain/react`

从一个 LangChain 工具定义推断流式的 [`AssembledToolCall`](https://reference.langchain.com/javascript/langchain-react/AssembledToolCall) 句柄。

它对应于用来推断消息级工具调用的同名类型。组件从 `stream.toolCalls` 接收一个条目，并且知道对应的工具定义时，可用这个类型推断调用形状。

## 签名 {#signature}

```javascript
ToolCallFromTool: AssembledToolCallFromToolCall<ToolCallFromTool<T>, InferToolOutput<T>>
```

## 示例 {#examples}

```ts
const searchWeb = tool(/* ... */);

function SearchWebCall({ toolCall }: {
  toolCall: AssembledToolCallFromTool<typeof searchWeb>;
}) {
  // toolCall.name is "search_web", args/input are schema-inferred
}
```

v1 框架包（如 `@langchain/react` 和 `@langchain/vue`）将此类型重新导出为 `ToolCallFromTool`。直到调用成功前，[`AssembledToolCall.output`](https://reference.langchain.com/javascript/langchain-react/AssembledToolCall/output) 都是 `null`；要更新界面，请读取 `status` 或 `error`。

[在 GitHub 查看固定版本源码](https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/src/ui/types-inference.ts#L42)。

实现源码采用 [LangGraph SDK 的 MIT 许可](https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/LICENSE)。
