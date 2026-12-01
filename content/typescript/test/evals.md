---
title: "Agent Evals"
titleZh: "智能体评估"
source: https://docs.langchain.com/oss/javascript/langchain/test/evals
status: translated
---

> **文档索引**
> 完整文档索引：[llms.txt](https://docs.langchain.com/llms.txt)。
> 开始阅读前，可用该索引查找所有可用页面。

# 智能体评估

> 通过 AgentEvals 和 LangSmith，使用确定性匹配或 LLM-as-judge 评估智能体的执行轨迹。

评估（evals）根据智能体的执行轨迹来衡量它的表现。执行轨迹是智能体产生的消息和工具调用序列。[集成测试](https://docs.langchain.com/oss/javascript/langchain/test/integration-testing.md)验证基本功能是否正确；评估则根据参考轨迹或评分规则给智能体的行为打分，帮助你发现提示词、工具或模型变更带来的性能退化。

评估器是一个函数，接收智能体输出和可选的参考输出，返回评分：

```typescript theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
function evaluator({ outputs, referenceOutputs }: {
  outputs: Record<string, any>;
  referenceOutputs: Record<string, any>;
}) {
  const outputMessages = outputs.messages;
  const referenceMessages = referenceOutputs.messages;
  const score = compareMessages(outputMessages, referenceMessages);
  return { key: "evaluator_score", score: score };
}
```

[`agentevals`](https://github.com/langchain-ai/agentevals) 包提供现成的智能体轨迹评估器。你既可以做**轨迹匹配**（确定性比较），也可以让 **LLM 充当评判者**（定性评估）：

| 方法 | 适用情况 |
| --- | --- |
| [轨迹匹配](#trajectory-match-evaluator) | 你知道预期的工具调用，需要快速、确定、无调用成本的检查。 |
| [LLM-as-judge](#llm-as-judge-evaluator) | 你希望评估整体质量和推理过程，没有严格的预期轨迹。 |

## 安装 AgentEvals {#install-agentevals}

```bash theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
npm install agentevals @langchain/core
```

也可以直接克隆 [AgentEvals 仓库](https://github.com/langchain-ai/agentevals)。

## 轨迹匹配评估器 {#trajectory-match-evaluator}

AgentEvals 提供 `createTrajectoryMatchEvaluator` 函数，将智能体的轨迹与参考轨迹进行比较。它支持四种模式：

| 模式 | 说明 | 使用场景 |
| --- | --- | --- |
| `strict` | 消息结构和工具调用必须完全匹配，顺序也必须相同，但消息内容可以不同。 | 测试特定顺序，例如在授权前查询策略。 |
| `unordered` | 消息结构和工具调用与参考轨迹相同，但工具调用顺序不限。 | 验证信息检索结果，无需限制检索顺序。 |
| `subset` | 智能体只调用参考轨迹中的工具，不允许额外调用。 | 确认智能体没有超出预期范围。 |
| `superset` | 智能体至少调用参考轨迹中的工具，允许额外调用。 | 确认执行了最少要求完成的操作。 |

以下示例使用同一套初始配置：一个带有 `get_weather` 工具的智能体。

```ts theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import { createAgent } from "langchain";
import { tool } from "@langchain/core/tools";
import { HumanMessage, AIMessage, ToolMessage } from "@langchain/core/messages";
import { createTrajectoryMatchEvaluator } from "agentevals";
import * as z from "zod";

const getWeather = tool(
  async ({ city }) => {
    return `It's 75 degrees and sunny in ${city}.`;
  },
  {
    name: "get_weather",
    description: "Get weather information for a city.",
    schema: z.object({ city: z.string() }),
  }
);

const agent = createAgent({
  model: "claude-sonnet-4-6",
  tools: [getWeather],
});
```

> [accordion] 严格匹配
>
> `strict` 模式要求轨迹中的消息按同一顺序排列，且工具调用完全相同，但允许消息内容有差异。如果要强制按特定顺序执行操作，例如必须先查询策略才能授权，就可以使用这种模式。
>
> ```ts theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> const evaluator = createTrajectoryMatchEvaluator({  // [!code highlight]
>   trajectoryMatchMode: "strict",  // [!code highlight]
> });  // [!code highlight]
>
> async function testWeatherToolCalledStrict() {
>   const result = await agent.invoke({
>     messages: [new HumanMessage("What's the weather in San Francisco?")]
>   });
>
>   const referenceTrajectory = [
>     new HumanMessage("What's the weather in San Francisco?"),
>     new AIMessage({
>       content: "",
>       tool_calls: [
>         { id: "call_1", name: "get_weather", args: { city: "San Francisco" } }
>       ]
>     }),
>     new ToolMessage({
>       content: "It's 75 degrees and sunny in San Francisco.",
>       tool_call_id: "call_1"
>     }),
>     new AIMessage("The weather in San Francisco is 75 degrees and sunny."),
>   ];
>
>   const evaluation = await evaluator({
>     outputs: result.messages,
>     referenceOutputs: referenceTrajectory
>   });
>   expect(evaluation.score).toBe(true);
> }
> ```

> [accordion] 无序匹配
>
> `unordered` 模式允许以任意顺序执行相同的工具调用。若只需确认检索到了特定信息，而不关心先后顺序，这种模式就很合适。例如，智能体可以用不同的工具分别查询某城市的天气和活动。
>
> ```ts theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> const getEvents = tool(
>   async ({ city }: { city: string }) => {
>     return `Concert at the park in ${city} tonight.`;
>   },
>   {
>     name: "get_events",
>     description: "Get events happening in a city.",
>     schema: z.object({ city: z.string() }),
>   }
> );
>
> const agent = createAgent({
>   model: "claude-sonnet-4-6",
>   tools: [getWeather, getEvents],
> });
>
> const evaluator = createTrajectoryMatchEvaluator({  // [!code highlight]
>   trajectoryMatchMode: "unordered",  // [!code highlight]
> });  // [!code highlight]
>
> async function testMultipleToolsAnyOrder() {
>   const result = await agent.invoke({
>     messages: [new HumanMessage("What's happening in SF today?")]
>   });
>
>   const referenceTrajectory = [
>     new HumanMessage("What's happening in SF today?"),
>     new AIMessage({
>       content: "",
>       tool_calls: [
>         { id: "call_1", name: "get_events", args: { city: "SF" } },
>         { id: "call_2", name: "get_weather", args: { city: "SF" } },
>       ]
>     }),
>     new ToolMessage({
>       content: "Concert at the park in SF tonight.",
>       tool_call_id: "call_1"
>     }),
>     new ToolMessage({
>       content: "It's 75 degrees and sunny in SF.",
>       tool_call_id: "call_2"
>     }),
>     new AIMessage("Today in SF: 75 degrees and sunny with a concert at the park tonight."),
>   ];
>
>   const evaluation = await evaluator({
>     outputs: result.messages,
>     referenceOutputs: referenceTrajectory,
>   });
>   expect(evaluation.score).toBe(true);
> }
> ```

> [accordion] 子集与超集匹配
>
> `superset` 和 `subset` 模式用于部分轨迹匹配。`superset` 验证智能体至少调用了参考轨迹中的工具，允许额外调用；`subset` 则确保智能体没有额外调用参考轨迹以外的工具。
>
> ```ts theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> const getDetailedForecast = tool(
>   async ({ city }: { city: string }) => {
>     return `Detailed forecast for ${city}: sunny all week.`;
>   },
>   {
>     name: "get_detailed_forecast",
>     description: "Get detailed weather forecast for a city.",
>     schema: z.object({ city: z.string() }),
>   }
> );
>
> const agent = createAgent({
>   model: "claude-sonnet-4-6",
>   tools: [getWeather, getDetailedForecast],
> });
>
> const evaluator = createTrajectoryMatchEvaluator({  // [!code highlight]
>   trajectoryMatchMode: "superset",  // [!code highlight]
> });  // [!code highlight]
>
> async function testAgentCallsRequiredToolsPlusExtra() {
>   const result = await agent.invoke({
>     messages: [new HumanMessage("What's the weather in Boston?")]
>   });
>
>   const referenceTrajectory = [
>     new HumanMessage("What's the weather in Boston?"),
>     new AIMessage({
>       content: "",
>       tool_calls: [
>         { id: "call_1", name: "get_weather", args: { city: "Boston" } },
>       ]
>     }),
>     new ToolMessage({
>       content: "It's 75 degrees and sunny in Boston.",
>       tool_call_id: "call_1"
>     }),
>     new AIMessage("The weather in Boston is 75 degrees and sunny."),
>   ];
>
>   const evaluation = await evaluator({
>     outputs: result.messages,
>     referenceOutputs: referenceTrajectory,
>   });
>   expect(evaluation.score).toBe(true);
> }
> ```

> [!NOTE]
>
> 还可以设置 `toolArgsMatchMode`、`toolArgsMatchOverrides` 或两者，定制评估器判断实际轨迹中的工具调用何时与参考轨迹等同。默认只有对同一个工具使用相同参数的调用才算相等。详见[项目仓库](https://github.com/langchain-ai/agentevals?tab=readme-ov-file#tool-args-match-modes)。

## LLM-as-judge 评估器 {#llm-as-judge-evaluator}

你可以通过 `createTrajectoryLLMAsJudge` 函数，让 LLM 评估智能体的执行路径。轨迹匹配评估器需要参考轨迹；这种方法可以不提供参考轨迹，也可以在有参考轨迹时传入。

> [accordion] 无参考轨迹
>
> ```ts theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> import { createTrajectoryLLMAsJudge, TRAJECTORY_ACCURACY_PROMPT } from "agentevals";
>
> const evaluator = createTrajectoryLLMAsJudge({  // [!code highlight]
>   model: "openai:gpt-5.4-mini",  // [!code highlight]
>   prompt: TRAJECTORY_ACCURACY_PROMPT,  // [!code highlight]
> });  // [!code highlight]
>
> async function testTrajectoryQuality() {
>   const result = await agent.invoke({
>     messages: [new HumanMessage("What's the weather in Seattle?")]
>   });
>
>   const evaluation = await evaluator({
>     outputs: result.messages,
>   });
>   expect(evaluation.score).toBe(true);
> }
> ```

> [accordion] 有参考轨迹
>
> 如果有参考轨迹，可使用预置的 `TRAJECTORY_ACCURACY_PROMPT_WITH_REFERENCE` 提示词：
>
> ```ts theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> import { createTrajectoryLLMAsJudge, TRAJECTORY_ACCURACY_PROMPT_WITH_REFERENCE } from "agentevals";
>
> const evaluator = createTrajectoryLLMAsJudge({
>   model: "openai:gpt-5.4-mini",
>   prompt: TRAJECTORY_ACCURACY_PROMPT_WITH_REFERENCE,
> });
>
> const evaluation = await evaluator({
>   outputs: result.messages,
>   referenceOutputs: referenceTrajectory,
> });
> ```

> [!NOTE]
>
> 如需进一步定制 LLM 评估轨迹的方式，请参阅[项目仓库](https://github.com/langchain-ai/agentevals?tab=readme-ov-file#trajectory-llm-as-judge)。

## 在 LangSmith 中运行评估 {#run-evals-in-langsmith}

要长期跟踪实验结果，可将评估结果记录到 [LangSmith](https://smith.langchain.com?utm_source=docs\&utm_medium=cta\&utm_campaign=langsmith-signup\&utm_content=oss-langchain-test-evals)。首先，设置所需的环境变量：

```bash theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
export LANGSMITH_API_KEY="your_langsmith_api_key"
export LANGSMITH_TRACING="true"
```

LangSmith 提供两种主要的评估运行方式：[Vitest/Jest](https://docs.langchain.com/langsmith/vitest-jest.md) 集成和 `evaluate` 函数。

> [accordion] 使用 Vitest/Jest 集成
>
> ```ts theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> import * as ls from "langsmith/vitest";
> // import * as ls from "langsmith/jest";
>
> import { createTrajectoryLLMAsJudge, TRAJECTORY_ACCURACY_PROMPT } from "agentevals";
>
> const trajectoryEvaluator = createTrajectoryLLMAsJudge({
>   model: "openai:gpt-5.4-mini",
>   prompt: TRAJECTORY_ACCURACY_PROMPT,
> });
>
> ls.describe("trajectory accuracy", () => {
>   ls.test("accurate trajectory", {
>     inputs: {
>       messages: [
>         { role: "user", content: "What is the weather in SF?" }
>       ]
>     },
>     referenceOutputs: {
>       messages: [
>         new HumanMessage("What is the weather in SF?"),
>         new AIMessage({
>           content: "",
>           tool_calls: [
>             { id: "call_1", name: "get_weather", args: { city: "SF" } }
>           ]
>         }),
>         new ToolMessage({
>           content: "It's 75 degrees and sunny in SF.",
>           tool_call_id: "call_1"
>         }),
>         new AIMessage("The weather in SF is 75 degrees and sunny."),
>       ],
>     },
>   }, async ({ inputs, referenceOutputs }) => {
>     const result = await agent.invoke({
>       messages: [new HumanMessage("What is the weather in SF?")]
>     });
>
>     ls.logOutputs({ messages: result.messages });
>
>     await trajectoryEvaluator({
>       inputs,
>       outputs: result.messages,
>       referenceOutputs,
>     });
>   });
> });
> ```
>
> 用测试运行器运行评估：
>
> ```bash theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> vitest run test_trajectory.eval.ts
> # or
> jest test_trajectory.eval.ts
> ```

> [accordion] 使用 evaluate 函数
>
> 创建 [LangSmith 数据集](https://docs.langchain.com/langsmith/manage-datasets.md)，并使用 `evaluate` 函数。数据集必须有以下结构：
>
> * **input**：`{"messages": [...]}`，调用智能体时传入的消息。
> * **output**：`{"messages": [...]}`，智能体输出中预期的消息历史。评估轨迹时，可以选择只保留 assistant 消息。
>
> ```ts theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> import { evaluate } from "langsmith/evaluation";
> import { createTrajectoryLLMAsJudge, TRAJECTORY_ACCURACY_PROMPT } from "agentevals";
>
> const trajectoryEvaluator = createTrajectoryLLMAsJudge({
>   model: "openai:gpt-5.4-mini",
>   prompt: TRAJECTORY_ACCURACY_PROMPT,
> });
>
> async function runAgent(inputs: any) {
>   const result = await agent.invoke(inputs);
>   return result.messages;
> }
>
> await evaluate(
>   runAgent,
>   {
>     data: "your_dataset_name",
>     evaluators: [trajectoryEvaluator],
>   }
> );
> ```

> [!TIP]
>
> 有关智能体评估的更多信息，请参阅 [LangSmith 文档](https://docs.langchain.com/langsmith/vitest-jest.md)。

***

通过 MCP 将[这套文档接入](https://docs.langchain.com/use-these-docs.md)你使用的智能体，即可随时查询。

你也可以在 GitHub 上[编辑此页](https://github.com/langchain-ai/docs/edit/main/src/oss/langchain/test/evals.mdx)或[提交问题](https://github.com/langchain-ai/docs/issues/new/choose)。
