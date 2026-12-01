---
title: invoke
kind: method
source: https://reference.langchain.com/javascript/langchain/browser/ReactAgent/invoke
descriptionZh: "运行智能体，并在处理结束后返回最终状态。"
status: translated
qualifiedName: "langchain/browser/ReactAgent/invoke"
version: 1.6.6
since: 1.6
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain/src/agents/ReactAgent.ts#L1223
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain/LICENSE
---

运行智能体，并在处理结束后返回最终状态。

## 签名 {#signature}

```typescript
async invoke(
  state: InvokeStateParameter<Types>,
  config?: InvokeConfiguration<
    InferContextInput<
      Types["Context"] extends AnyAnnotationRoot | InteropZodObject
        ? Types["Context"]
        : AnyAnnotationRoot
    > &
      InferMiddlewareContextInputs<Types["Middleware"]>
  >
): Promise<MergedAgentState<Types>>;
```

一次调用会处理输入消息，运行已配置的中间件钩子，调用语言模型，并执行模型请求的工具。方法以异步方式等待整次运行；如果需要边运行边读取更新，可使用 [`stream()`](https://reference.langchain.com/javascript/langchain/browser/ReactAgent/stream)。

## 参数 {#parameters}

### `state` {#state}

必填。传入带有 `messages` 数组的初始状态，也可以一并传入中间件定义的状态字段。需要更灵活的流程控制时，可传入 LangGraph 的 `Command`。

### `config` {#config}

可选。可配置本次调用的运行参数：

- `context`：本次调用的上下文。
- `configurable`：LangGraph 运行选项，例如 `thread_id` 或 `run_id`。
- `store`：智能体可访问的存储，参见[记忆存储](https://docs.langchain.com/oss/javascript/langgraph/memory#memory-storage)。
- `signal`：可选的 `AbortSignal`，用于取消运行。
- `recursionLimit`：限制图可执行的步数。

## 返回值 {#returns}

返回解析为 `MergedAgentState<Types>` 的 Promise。结果包含 `messages`（输入、模型响应、工具调用及结果）、已配置的 `structuredResponse`，以及智能体与中间件定义的状态字段。

## 示例 {#examples}

以下为上游示例，保留原样。该片段中的旧字段 `llm` 在本版本应改为 `model`；通常通过 [`createAgent()`](https://reference.langchain.com/javascript/langchain/browser/createAgent) 创建智能体。

```typescript
const agent = new ReactAgent({
  llm: myModel,
  tools: [calculator, webSearch],
  responseFormat: z.object({
    weather: z.string(),
  }),
});

const result = await agent.invoke({
  messages: [{ role: "human", content: "What's the weather in Paris?" }]
});

console.log(result.structuredResponse.weather); // outputs: "It's sunny and 75°F."
```

