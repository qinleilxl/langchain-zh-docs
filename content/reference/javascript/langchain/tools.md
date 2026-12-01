---
source: https://reference.langchain.com/javascript/langchain/tools
title: tools
kind: module
status: translated
version: 1.6.6
sourceDate: 2026-11-15
since: 1.6
qualifiedName: "langchain/tools"
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain/src/tools/index.ts#L1
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain/LICENSE
descriptionZh: LangChain 工具。此模块为 LangChain 智能体提供工具相关的实用功能。
---

LangChain 工具。此模块为 LangChain 智能体提供工具相关的实用功能。

## 导入 {#signature}

```typescript
import { ... } from "langchain/tools";
```

将示例中的 `...` 替换为要导入的标识符。

## 相关指南 {#related-docs}

- [Anthropic 集成](https://docs.langchain.com/oss/javascript/integrations/tools/anthropic)
- [OpenAI 集成](https://docs.langchain.com/oss/javascript/integrations/tools/openai)

## 类型别名 {#type-aliases}

### [`HeadlessTool`](https://reference.langchain.com/javascript/langchain/tools/HeadlessTool) {#member-HeadlessTool-0}

`HeadlessTool: DynamicStructuredTool<SchemaT, InferInteropZodOutput<SchemaT>, InferInteropZodInput<SchemaT>, unknown, unknown, NameT> & __type`

无头工具总会中断智能体在服务端的执行。客户端通过 `.implement()` 提供具体实现，并将其传给 `useStream({ tools: [...] })`。

### [`HeadlessToolFields`](https://reference.langchain.com/javascript/langchain/tools/HeadlessToolFields) {#member-HeadlessToolFields-1}

创建无头工具时使用的配置字段。

### [`HeadlessToolImplementation`](https://reference.langchain.com/javascript/langchain/tools/HeadlessToolImplementation) {#member-HeadlessToolImplementation-2}

将无头工具与负责执行的函数配对。对 `HeadlessTool` 调用 `.implement()` 即可创建，然后在客户端传给 `useStream({ tools: [...] })`。

## 变量 {#variables}

### `tool` {#member-tool-0}

`tool: HeadlessToolOverload & typeof coreTool`

LangChain 智能体统一使用的工具接口。

它在 `@langchain/core/tools` 的 `tool` 函数上增加了无头重载：如果调用时不传入实现函数，此工具会中断智能体的执行，改由客户端提供实现。

普通工具：将实现函数作为第一个参数传入。

```typescript
import { tool } from "langchain/tools";
import { z } from "zod";

const getWeather = tool(
  async ({ city }) => `The weather in ${city} is sunny.`,
  {
    name: "get_weather",
    description: "Get the weather for a city",
    schema: z.object({ city: z.string() }),
  }
);
```

无头工具：省略实现函数，稍后由客户端提供。

```typescript
import { tool } from "langchain/tools";
import { z } from "zod";

// Server: define the tool shape — no implementation needed
export const getLocation = tool({
  name: "get_location",
  description: "Get the user's current GPS location",
  schema: z.object({
    highAccuracy: z.boolean().optional().describe("Request high accuracy GPS"),
  }),
});

// Server: register with the agent
const agent = createAgent({
  model: "openai:gpt-4o",
  tools: [getLocation],
});

// Client: provide the implementation in useStream
const stream = useStream({
  assistantId: "agent",
  tools: [
    getLocation.implement(async ({ highAccuracy }) => {
      return new Promise((resolve, reject) => {
        navigator.geolocation.getCurrentPosition(
          (pos) => resolve({
            latitude: pos.coords.latitude,
            longitude: pos.coords.longitude,
          }),
          (err) => reject(new Error(err.message)),
          { enableHighAccuracy: highAccuracy }
        );
      });
    }),
  ],
});
```
