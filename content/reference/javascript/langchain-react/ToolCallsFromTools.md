---
title: "ToolCallsFromTools"
kind: "type"
source: "https://reference.langchain.com/javascript/langchain-react/ToolCallsFromTools"
descriptionZh: "从工具数组推断工具调用类型的联合。"
status: "translated"
qualifiedName: "@langchain/react/ToolCallsFromTools"
version: "1.2.14"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/src/types.messages.ts#L252"
licenseSource: "https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/LICENSE"
---

# ToolCallsFromTools

> `@langchain/react`

从工具数组推断工具调用类型的联合。支持由 `@langchain/core/tools` 的 `tool()` 创建的工具。

## 签名 {#signature}

```javascript
ToolCallsFromTools: T extends readonly [First, ...Rest] ? ToolCallFromTool<First> | ToolCallsFromTools<Rest> : never
```

## 示例 {#examples}

```ts
import { tool } from "@langchain/core/tools";
import { z } from "zod";

const getWeather = tool(
  async ({ location }) => `Weather in ${location}`,
  { name: "get_weather", schema: z.object({ location: z.string() }) }
);

const search = tool(
  async ({ query }) => `Results for ${query}`,
  { name: "search", schema: z.object({ query: z.string() }) }
);

const tools = [getWeather, search] as const;

// Infer union:
// | { name: "get_weather"; args: { location: string }; id?: string; type?: "tool_call" }
// | { name: "search"; args: { query: string }; id?: string; type?: "tool_call" }
type MyToolCalls = ToolCallsFromTools<typeof tools>;
```

实现源码采用 [LangGraph SDK 的 MIT 许可](https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/LICENSE)。
