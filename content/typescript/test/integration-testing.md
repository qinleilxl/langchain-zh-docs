---
title: "Integration testing"
titleZh: "集成测试"
source: https://docs.langchain.com/oss/javascript/langchain/test/integration-testing
status: translated
---

> **文档索引**
> 完整文档索引：[llms.txt](https://docs.langchain.com/llms.txt)。
> 开始阅读前，可用该索引查找所有可用页面。

# 集成测试

> 用真实 LLM API 测试智能体。了解如何组织测试、管理密钥、处理偶发失败和控制成本。

集成测试验证智能体能否正确使用模型 API 和外部服务。与使用替代对象和模拟对象的[单元测试](https://docs.langchain.com/oss/javascript/langchain/test/unit-testing.md)不同，集成测试会发起真实的网络请求，确认各组件能够协同工作、凭据有效，而且延迟可以接受。

由于 LLM 的响应并不确定，集成测试需要采用不同于传统软件测试的策略。本指南介绍如何组织、编写和运行智能体的集成测试。若想了解参与 LangChain 开发所需的通用测试配置，请参阅[贡献代码](https://docs.langchain.com/oss/javascript/contributing/code.md#running-tests)。

## 分开运行单元测试和集成测试 {#separate-unit-and-integration-tests}

集成测试速度较慢，而且需要 API 凭据，因此应与单元测试分开。这样就能在每次改动后快速运行单元测试，只在 CI 或部署前检查时运行集成测试。

用命名约定区分集成测试。将集成测试文件命名为 `*.int.test.ts`，并配置 Vitest，使默认运行时跳过这些文件：

```ts vitest.config.ts theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import { configDefaults, defineConfig } from "vitest/config";

export default defineConfig((env) => {
  if (env.mode === "int") {
    return {
      test: {
        testTimeout: 100_000,
        include: ["**/*.int.test.ts"],
        setupFiles: ["dotenv/config"],
      },
    };
  }

  return {
    test: {
      testTimeout: 30_000,
      exclude: ["**/*.int.test.ts", ...configDefaults.exclude],
    },
  };
});
```

在 `package.json` 中添加脚本：

```json theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
{
  "scripts": {
    "test": "vitest",
    "test:integration": "vitest --mode int"
  }
}
```

显式运行集成测试：

```bash theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
npm run test:integration
```

## 管理 API 密钥 {#manage-api-keys}

集成测试需要真实的 API 凭据。从环境变量读取凭据，避免将密钥纳入版本控制。

将 `dotenv/config` 配置为 Vitest 的初始化文件，让它自动从 `.env` 加载环境变量：

```ts vitest.config.ts theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
export default defineConfig({
  test: {
    setupFiles: ["dotenv/config"],
  },
});
```

```bash .env theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
OPENAI_API_KEY=sk-...
```

缺少密钥时跳过测试：

```ts theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import { test } from "vitest";

test.skipIf(!process.env.OPENAI_API_KEY)(
  "agent responds with tool call",
  async () => {
    // ...
  }
);
```

> [!WARNING]
>
> 把 `.env` 加到 `.gitignore`，避免提交凭据。在 CI 中，通过服务提供方的密钥管理功能（例如 GitHub Actions secrets）注入密钥。

## 断言响应结构 {#assert-on-structure-not-content}

LLM 的响应会随运行而变化。不要断言输出字符串完全相同，应验证响应的结构属性：消息类型、工具调用名称、参数结构和消息数量。

```ts theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
test("agent calls weather tool", async () => {
  const agent = createAgent({ model: "claude-sonnet-4-6", tools: [getWeather] });
  const result = await agent.invoke({
    messages: [new HumanMessage("What's the weather in SF?")]
  });

  const aiMsg = result.messages.find(
    (m) => AIMessage.isInstance(m) && m.tool_calls?.length
  );
  expect(aiMsg).toContainToolCall({ name: "get_weather" });
  expect(result.messages.at(-1)).toBeAIMessage();
});
```

此示例使用[自定义测试匹配器](#use-custom-test-matchers)。配置方式和完整的匹配器参考见下文。

> [!TIP]
>
> 如需对执行轨迹做更严格的断言，可以使用 [AgentEvals](https://docs.langchain.com/oss/javascript/langchain/test/evals.md) 评估器。它支持 `unordered` 和 `superset` 等灵活的匹配模式。

## 使用自定义测试匹配器 {#use-custom-test-matchers}

`langchain` 提供 [自定义 Vitest 匹配器](https://vitest.dev/guide/extending-matchers.html)，使结构断言更易读，并在失败时提供清楚的错误信息。在初始化文件中注册一次，之后每次调用 `expect()` 都能使用。

### 配置 {#set-up}

添加 Vitest 初始化文件，用 LangChain 的匹配器扩展 `expect`：

```ts vitest.setup.ts theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import { langchainMatchers } from "@langchain/core/testing";

expect.extend(langchainMatchers);
```

在 Vitest 配置中引用该文件：

```ts vitest.config.ts theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
export default defineConfig({
  test: {
    setupFiles: ["vitest.setup.ts"],
  },
});
```

TypeScript 类型会自动提供，无需额外配置即可使用自动补全。

### 检查消息类型 {#check-message-types}

每种消息类都有对应匹配器：`toBeHumanMessage()`、`toBeAIMessage()`、`toBeSystemMessage()` 和 `toBeToolMessage()`。不传参数时只检查类型；也可传入字符串，同时匹配内容：

```ts theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
const response = await agent.invoke({
  messages: [new HumanMessage("What's the weather?")]
});
const lastMessage = response.messages.at(-1);

expect(lastMessage).toBeAIMessage();
expect(lastMessage).toBeAIMessage("It's 72°F and sunny.");
```

传入对象以匹配指定的字段：

```ts theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
expect(lastMessage).toBeAIMessage({ name: "weather-bot" });
expect(toolMsg).toBeToolMessage({ tool_call_id: "call_1" });
```

### 断言工具调用 {#assert-on-tool-calls}

对 [`AIMessage`](https://reference.langchain.com/javascript/langchain-core/messages/AIMessage) 中的工具调用，可以使用三种匹配器：

```ts theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
const response = await agent.invoke({
  messages: [new HumanMessage("Weather in SF and NYC?")]
});
const aiMsg = response.messages.find(
  (m) => AIMessage.isInstance(m) && m.tool_calls?.length
);

// Check that specific tool calls are present (order-independent)
expect(aiMsg).toHaveToolCalls([
  { name: "get_weather", args: { city: "San Francisco" } },
  { name: "get_weather", args: { city: "New York" } },
]);

// Check only the count
expect(aiMsg).toHaveToolCallCount(2);

// Check that at least one tool call matches (supports .not)
expect(aiMsg).toContainToolCall({ name: "get_weather" });
expect(aiMsg).not.toContainToolCall({ name: "send_email" });
```

### 断言工具消息 {#assert-on-tool-messages}

`toHaveToolMessages()` 接收完整的消息数组，并按顺序检查其中的 [`ToolMessage`](https://reference.langchain.com/javascript/langchain-core/messages/ToolMessage) 实例：

```ts theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
expect(response.messages).toHaveToolMessages([
  { content: "72°F and sunny in San Francisco" },
  { content: "68°F and cloudy in New York" },
]);
```

### 断言中断和结构化响应 {#assert-on-interrupts-and-structured-responses}

`toHaveBeenInterrupted()` 检查 [LangGraph 中断](https://docs.langchain.com/oss/javascript/langchain/human-in-the-loop.md)的结果是否包含 `__interrupt__` 字段。也可以传入一个值来匹配中断的载荷：

```ts theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
const result = await graph.invoke(input);

expect(result).toHaveBeenInterrupted();
expect(result).toHaveBeenInterrupted("confirm_action");
```

`toHaveStructuredResponse()` 检查结果是否包含 `structuredResponse` 字段。传入对象可匹配特定字段：

```ts theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
expect(result).toHaveStructuredResponse();
expect(result).toHaveStructuredResponse({ name: "Alice", age: 30 });
```

### 匹配器参考 {#matcher-reference}

| 匹配器 | 说明 |
| --- | --- |
| `toBeHumanMessage(expected?)` | 检查值是否为 `HumanMessage`。可选匹配内容（字符串）或字段（对象）。 |
| `toBeAIMessage(expected?)` | 检查值是否为 `AIMessage`。可选匹配内容或字段。 |
| `toBeSystemMessage(expected?)` | 检查值是否为 `SystemMessage`。可选匹配内容或字段。 |
| `toBeToolMessage(expected?)` | 检查值是否为 `ToolMessage`。可选匹配内容或 `tool_call_id` 等字段。 |
| `toHaveToolCalls(expected)` | 检查 `AIMessage` 是否恰好包含指定的工具调用，不要求顺序相同。 |
| `toHaveToolCallCount(n)` | 检查 `AIMessage` 是否恰好包含 `n` 次工具调用。 |
| `toContainToolCall(expected)` | 检查 `AIMessage` 是否包含至少一次匹配的工具调用。支持 `.not`。 |
| `toHaveToolMessages(expected)` | 检查消息数组是否按顺序包含指定的 `ToolMessage` 实例。 |
| `toHaveBeenInterrupted(value?)` | 检查结果是否包含 `__interrupt__`。可选匹配中断值。 |
| `toHaveStructuredResponse(expected?)` | 检查结果是否包含 `structuredResponse`。可选匹配特定字段。 |

## 降低成本和延迟 {#reduce-cost-and-latency}

调用 LLM API 的集成测试会产生实际费用。可以通过以下做法让测试既快又省：

* **使用较小的模型**：只需验证工具调用和响应结构时，用 `gemini-3.1-flash-lite` 或同类模型。
* **限制输出 token 数量**：限制聊天模型的响应长度，避免过长且昂贵的生成结果。
* **缩小测试范围**：每项测试只验证一种行为。如果单轮测试就够用，不要使用串联多次 LLM 调用的端到端场景。
* **按需运行**：按[前文](#separate-unit-and-integration-tests)所述分开配置测试，只在 CI 或部署前运行集成测试，无需每次保存文件都运行。

```ts theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import { createAgent, initChatModel } from "langchain";

const model = await initChatModel("google-genai:gemini-3.1-flash-lite", {
  maxOutputTokens: 256,
});

const agent = createAgent({
  model,
  tools: [getWeather],
});
```

## 后续步骤 {#next-steps}

参阅[评估](https://docs.langchain.com/oss/javascript/langchain/test/evals.md)，了解如何用确定性匹配或 LLM-as-judge 评估器检查智能体的执行轨迹。

***

通过 MCP 将[这套文档接入](https://docs.langchain.com/use-these-docs.md)你使用的智能体，即可随时查询。

你也可以在 GitHub 上[编辑此页](https://github.com/langchain-ai/docs/edit/main/src/oss/langchain/test/integration-testing.mdx)或[提交问题](https://github.com/langchain-ai/docs/issues/new/choose)。
