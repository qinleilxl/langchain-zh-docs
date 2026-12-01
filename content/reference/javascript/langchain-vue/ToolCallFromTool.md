---
title: ToolCallFromTool
kind: alias
source: https://reference.langchain.com/javascript/langchain-vue/ToolCallFromTool
descriptionZh: 从一个 LangChain 工具推断流式 AssembledToolCall 句柄。
status: translated
qualifiedName: @langchain/vue/ToolCallFromTool
version: 1.2.14
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/src/ui/types-inference.ts#L42
licenseSource: https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/LICENSE
---

# ToolCallFromTool

> `@langchain/vue` 类型别名

从一个 LangChain 工具推断流式 `AssembledToolCall` 句柄。

作用类似于消息层中的 `ToolCallFromTool`，但用于流式界面：当组件收到 `stream.toolCalls` 的一项、并知道它来自哪个工具定义时，可用此类型。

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

v1 框架包（如 `@langchain/react` 和 `@langchain/vue`）以 `ToolCallFromTool` 的名称重新导出此类型。工具调用成功前，`AssembledToolCall.output` 为 `null`。界面可以通过 `status` 和 `error` 显示状态。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/src/ui/types-inference.ts#L42)。
