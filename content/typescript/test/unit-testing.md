---
title: "Unit testing"
titleZh: "单元测试"
source: https://docs.langchain.com/oss/javascript/langchain/test/unit-testing
status: translated
---

> **文档索引**
> 完整文档索引：[llms.txt](https://docs.langchain.com/llms.txt)。
> 开始阅读前，可用该索引查找所有可用页面。

# 单元测试

> 使用模拟聊天模型和内存持久化来测试智能体逻辑，无需调用 API。

单元测试隔离测试智能体中小而确定的部分。把真实的 LLM 换成内存中的模拟对象（也可作为测试夹具），就能预设确切的响应，包括文本、工具调用和错误。这样，测试运行快、没有调用成本、可重复执行，也无需 API 密钥。

## 使用 `fakeModel` 模拟聊天模型 {#mock-chat-model-with-fakemodel}

[`fakeModel`](https://reference.langchain.com/javascript/langchain/index/fakeModel) 是一个可链式配置的模拟聊天模型。你可以为它设置确切的响应（文本、工具调用或错误），并断言模型实际收到了什么。它继承自 [`BaseChatModel`](https://reference.langchain.com/javascript/langchain-core/language_models/chat_models/BaseChatModel)，凡是需要真实模型的地方都可以用它替代。

```typescript theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import { fakeModel } from "langchain";
```

### 快速开始 {#quick-start}

创建模型，用 `.respond()` 将响应排入队列，然后调用模型。每次 `invoke()` 都会按顺序取出下一个响应：

```typescript theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import { fakeModel } from "langchain";
import { AIMessage, HumanMessage } from "@langchain/core/messages";

const model = fakeModel()
  .respond(new AIMessage("I can help with that."))
  .respond(new AIMessage("Here's what I found."))
  .respond(new AIMessage("You're welcome!"));

const r1 = await model.invoke([new HumanMessage("Can you help?")]);
// r1.content === "I can help with that."

const r2 = await model.invoke([new HumanMessage("What did you find?")]);
// r2.content === "Here's what I found."

const r3 = await model.invoke([new HumanMessage("Thanks!")]);
// r3.content === "You're welcome!"
```

如果调用次数超过队列中的响应数，模型会抛出带有详细说明的错误：

```typescript theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
const model = fakeModel()
  .respond(new AIMessage("only one"));

await model.invoke([new HumanMessage("first")]);  // works
await model.invoke([new HumanMessage("second")]); // throws: "no response queued for invocation 1"
```

### 含工具调用的响应 {#tool-calling-responses}

要用 `.respond()` 模拟工具调用，可以传入带有 `tool_calls` 的 [`AIMessage`](https://reference.langchain.com/javascript/langchain-core/messages/AIMessage)：

```typescript theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import { fakeModel } from "langchain";
import { AIMessage, HumanMessage } from "@langchain/core/messages";

const model = fakeModel()
  .respond(new AIMessage({
    content: "",
    tool_calls: [
      { name: "get_weather", args: { city: "San Francisco" }, id: "call_1", type: "tool_call" },
    ],
  }))
  .respond(new AIMessage("It's 72°F and sunny in San Francisco."));

const r1 = await model.invoke([new HumanMessage("What's the weather in SF?")]);
console.log(r1.tool_calls[0].name); // "get_weather"

const r2 = await model.invoke([new HumanMessage("Thanks")]);
console.log(r2.content); // "It's 72°F and sunny in San Francisco."
```

`.respondWithTools()` 是另一种更简短的写法。无需构造完整的 `AIMessage`，只需提供工具名称和参数：

```typescript theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
// These two queue entries produce identical responses:

model.respond(new AIMessage({
  content: "",
  tool_calls: [
    { name: "get_weather", args: { city: "SF" }, id: "call_1", type: "tool_call" },
  ],
}));

// Equivalent shorthand:
model.respondWithTools([  // [!code highlight]
  { name: "get_weather", args: { city: "SF" }, id: "call_1" },  // [!code highlight]
]);  // [!code highlight]
```

`id` 字段可选。省略时会自动生成唯一 ID。

> [!TIP]
>
> `.respond()` 和 `.respondWithTools()` 可以按任意顺序混用。这特别适合测试智能体循环中模型在工具调用与文本响应之间切换的情况。

### 模拟错误 {#simulate-errors}

#### 在指定轮次抛出错误 {#errors-at-specific-turns}

向 `.respond()` 传入 `Error` 后，模型会在对应的调用中抛出错误。错误可以出现在响应序列的任何位置：

```typescript theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import { fakeModel } from "langchain";
import { AIMessage, HumanMessage } from "@langchain/core/messages";

const model = fakeModel()
  .respond(new Error("rate limit exceeded"))  // Turn 1: throws  // [!code highlight]
  .respond(new AIMessage("Recovered!"));      // Turn 2: succeeds

try {
  await model.invoke([new HumanMessage("first")]);
} catch (e) {
  console.log(e.message); // "rate limit exceeded"
}

const result = await model.invoke([new HumanMessage("retry")]);
console.log(result.content); // "Recovered!"
```

#### 每次调用都抛出错误 {#errors-on-every-call}

`.alwaysThrow()` 使每次调用都抛出错误，不受队列内容影响。它适合测试错误处理和重试逻辑：

```typescript theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import { fakeModel } from "langchain";
import { HumanMessage } from "@langchain/core/messages";

const model = fakeModel().alwaysThrow(new Error("service unavailable"));

await model.invoke([new HumanMessage("a")]); // throws "service unavailable"
await model.invoke([new HumanMessage("b")]); // throws "service unavailable"
```

### 用工厂函数生成动态响应 {#dynamic-responses-with-factory-functions}

`.respond()` 也接受一个根据输入消息计算响应的函数。函数会收到完整的消息数组，并返回 [`BaseMessage`](https://reference.langchain.com/javascript/langchain-core/messages/BaseMessage) 或 `Error`：

```typescript theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import { fakeModel } from "langchain";
import { AIMessage, HumanMessage } from "@langchain/core/messages";

const model = fakeModel()
  .respond((messages) => {  // [!code highlight]
    const last = messages[messages.length - 1].text;  // [!code highlight]
    return new AIMessage(`You said: ${last}`);  // [!code highlight]
  });  // [!code highlight]

const result = await model.invoke([new HumanMessage("hello")]);
console.log(result.content); // "You said: hello"
```

工厂函数也可以返回错误：

```typescript theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import { fakeModel } from "langchain";
import { AIMessage, HumanMessage } from "@langchain/core/messages";

const model = fakeModel()
  .respond((messages) => {
    const content = messages[messages.length - 1].text;
    if (content.includes("forbidden")) {
      return new Error("Content policy violation");
    }
    return new AIMessage("OK");
  });

await model.invoke([new HumanMessage("forbidden topic")]); // throws "Content policy violation"
```

> [!NOTE]
>
> 每个函数占用队列中的一项，只会被取用一次。要在多个轮次复用同一套动态逻辑，请多次调用 `respond`，将该函数多次加入队列。

### 结构化输出 {#structured-output}

如果被测代码使用 `.withStructuredOutput()`，可用 `.structuredResponse()` 设置模拟返回值：

```typescript theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import { fakeModel } from "langchain";
import { HumanMessage } from "@langchain/core/messages";
import { z } from "zod";

const model = fakeModel()
  .structuredResponse({ temperature: 72, unit: "fahrenheit" });  // [!code highlight]

const structured = model.withStructuredOutput(
  z.object({
    temperature: z.number(),
    unit: z.string(),
  })
);

const result = await structured.invoke([new HumanMessage("Weather?")]);
console.log(result);
// { temperature: 72, unit: "fahrenheit" }
```

传给 `.withStructuredOutput()` 的模式会被忽略。模型始终返回用 `.structuredResponse()` 配置的值，让测试专注于应用逻辑，无需检验解析过程。

### 断言模型收到的内容 {#assert-what-the-model-received}

`fakeModel` 会记录每次调用，包括传入模型的消息和选项。这与传统测试框架中的 spy 或 mock 类似：

```typescript theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import { fakeModel } from "langchain";
import { AIMessage, HumanMessage } from "@langchain/core/messages";

const model = fakeModel()
  .respond(new AIMessage("first"))
  .respond(new AIMessage("second"));

await model.invoke([new HumanMessage("question 1")]);
await model.invoke([new HumanMessage("question 2")]);

console.log(model.callCount); // 2

console.log(model.calls[0].messages[0].content); // "question 1"
console.log(model.calls[1].messages[0].content); // "question 2"
```

即使模型抛出错误，该次调用也会被记录：

```typescript theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import { fakeModel } from "langchain";
import { HumanMessage } from "@langchain/core/messages";

const model = fakeModel().respond(new Error("boom"));

try {
  await model.invoke([new HumanMessage("will fail")]);
} catch {
  // error handled
}

console.log(model.callCount); // 1
console.log(model.calls[0].messages[0].content); // "will fail"
```

### 与 `bindTools` 一起使用 {#use-with-bindtools}

LangChain 智能体和 LangGraph 等智能体框架会在内部调用 `model.bindTools(tools)`。`fakeModel` 会自动处理。绑定工具后的模型和原模型共享响应队列与调用记录，无需额外配置：

```typescript theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import { fakeModel } from "langchain";
import { AIMessage, HumanMessage } from "@langchain/core/messages";
import { tool } from "@langchain/core/tools";
import { z } from "zod";

const searchTool = tool(async ({ query }) => `Results for: ${query}`, {
  name: "search",
  description: "Search the web",
  schema: z.object({ query: z.string() }),
});

const model = fakeModel()
  .respondWithTools([{ name: "search", args: { query: "weather" }, id: "1" }])
  .respond(new AIMessage("The weather is sunny."));

const bound = model.bindTools([searchTool]);

const r1 = await bound.invoke([new HumanMessage("weather?")]);
console.log(r1.tool_calls[0].name); // "search"

const r2 = await bound.invoke([new HumanMessage("thanks")]);
console.log(r2.content); // "The weather is sunny."

// Call recording is shared. Inspect via the original model.
console.log(model.callCount); // 2
```

> [accordion] 完整示例：用 Vitest 测试调用工具的智能体
>
> ```typescript theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> import { describe, test, expect } from "vitest";
> import { fakeModel } from "langchain";
> import { AIMessage, HumanMessage, ToolMessage } from "@langchain/core/messages";
> import { tool } from "@langchain/core/tools";
> import { z } from "zod";
>
> const getWeather = tool(
>   async ({ city }) => `72°F and sunny in ${city}`,
>   {
>     name: "get_weather",
>     description: "Get weather for a city",
>     schema: z.object({ city: z.string() }),
>   }
> );
>
> async function runAgent(
>   model: ReturnType<typeof fakeModel>,
>   input: string
> ) {
>   const messages: any[] = [new HumanMessage(input)];
>   const bound = model.bindTools([getWeather]);
>
>   while (true) {
>     const response = await bound.invoke(messages);
>     messages.push(response);
>
>     if (!response.tool_calls?.length) {
>       return { messages, finalResponse: response };
>     }
>
>     for (const tc of response.tool_calls) {
>       const result = await getWeather.invoke(tc.args);
>       messages.push(new ToolMessage({
>         content: result as string,
>         tool_call_id: tc.id!,
>       }));
>     }
>   }
> }
>
> describe("weather agent", () => {
>   test("calls get_weather and returns a final answer", async () => {
>     const model = fakeModel()
>       .respondWithTools([
>         { name: "get_weather", args: { city: "SF" }, id: "call_1" },
>       ])
>       .respond(new AIMessage("It's 72°F and sunny in SF!"));
>
>     const { finalResponse } = await runAgent(model, "Weather in SF?");
>
>     expect(finalResponse.content).toBe("It's 72°F and sunny in SF!");
>     expect(model.callCount).toBe(2);
>
>     const secondCall = model.calls[1].messages;
>     const toolMsg = secondCall.find((m: any) => m._getType() === "tool");
>     expect(toolMsg?.content).toContain("72°F and sunny in SF");
>   });
>
>   test("handles model errors gracefully", async () => {
>     const model = fakeModel()
>       .respond(new Error("rate limit"));
>
>     await expect(
>       runAgent(model, "Weather?")
>     ).rejects.toThrow("rate limit");
>
>     expect(model.callCount).toBe(1);
>   });
> });
> ```

## 后续步骤 {#next-steps}

参阅[集成测试](https://docs.langchain.com/oss/javascript/langchain/test/integration-testing.md)，了解如何使用真实的模型供应商 API 测试智能体。

***

通过 MCP 将[这套文档接入](https://docs.langchain.com/use-these-docs.md)你使用的智能体，即可随时查询。

你也可以在 GitHub 上[编辑此页](https://github.com/langchain-ai/docs/edit/main/src/oss/langchain/test/unit-testing.mdx)或[提交问题](https://github.com/langchain-ai/docs/issues/new/choose)。
