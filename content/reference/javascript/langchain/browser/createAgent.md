---
title: createAgent
kind: function
source: https://reference.langchain.com/javascript/langchain/browser/createAgent
descriptionZh: "创建一个将语言模型、工具和中间件组合在一起的 ReAct 智能体。"
status: translated
qualifiedName: "langchain/browser/createAgent"
version: 1.6.6
since: 1.6
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain/src/agents/index.ts#L176
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain/LICENSE
---

创建一个将语言模型、工具和中间件组合在一起的 ReAct 智能体。

## 签名 {#signature}

```typescript
export function createAgent<
  StructuredResponseFormat extends Record<string, any> = Record<string, any>,
  TStateSchema extends StateDefinitionInit | undefined = undefined,
  ContextSchema extends AnyAnnotationRoot | InteropZodObject =
    AnyAnnotationRoot,
  const TMiddleware extends readonly AnyAgentMiddleware[] =
    readonly AnyAgentMiddleware[],
  const TTools extends readonly (ClientTool | ServerTool)[] = readonly (
    | ClientTool
    | ServerTool
  )[],
  const TStreamTransformers extends ReadonlyArray<
    () => StreamTransformer<any>
  > = readonly [],
>(
  params: CreateAgentParams<
    StructuredResponseFormat,
    TStateSchema,
    ContextSchema,
    InteropZodType<StructuredResponseFormat>
  > & {
    responseFormat: InteropZodType<StructuredResponseFormat>;
    middleware?: TMiddleware;
    tools?: TTools;
    streamTransformers?: TStreamTransformers;
  }
): ReactAgent<
  AgentTypeConfig<
    StructuredResponseFormat,
    TStateSchema,
    ContextSchema,
    TMiddleware,
    CombineTools<TTools, TMiddleware>,
    CombineStreamTransformers<TStreamTransformers, TMiddleware>
  >
>;
```

ReAct（Reasoning + Acting）将推理步骤与工具调用交替进行。智能体可以根据任务选择工具，迭代解决问题，按配置顺序或并行执行多次工具调用，并在多轮交互中维护状态。执行过程也可以追踪和审查。

## 核心组件 {#core-components}

### 模型 {#model}

- 用 `"openai:gpt-4o"` 这类字符串标识指定提供商和模型。
- 传入已配置的 LangChain 聊天模型实例，直接控制模型参数。
- 需要按状态在运行时选择模型时，在 `wrapModelCall` 中更换本次请求的模型。

### 工具 {#tools}

传入使用 `tool()` 创建的工具数组，或其他符合签名的客户端工具和服务端工具。可以用中间件自定义错误处理。此版本的 `tools` 不直接接受 `ToolNode`。

### 系统提示词 {#prompt}

简单指令可传字符串；需要多个内容块或块级元数据时，可传 `SystemMessage`。要依据状态或调用上下文动态构造提示词，可使用动态系统提示词中间件或 `wrapModelCall`。

### 中间件 {#middleware}

中间件可在模型调用前后注入上下文或验证结果，也可增加提前结束和重试等控制流程，加入人工介入环节，或修改工具调用及其结果。

## 进阶功能 {#advanced-features}

- **结构化输出**：给 `responseFormat` 提供 Zod 等受支持的 schema 或输出策略，结果由 `structuredResponse` 返回。
- **记忆**：扩展 `stateSchema`，并使用检查点在多轮交互间保留信息。
- **流式输出**：运行过程中接收实时更新。

上方为接受 Zod schema 的公开重载之一。该函数还有接受其他 schema、显式输出策略或不配置结构化输出的重载，完整定义见[固定版本源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain/src/agents/index.ts#L176)。

## 参数 {#parameters}

### `params` {#params}

必填。智能体配置，见 [`CreateAgentParams`](https://reference.langchain.com/javascript/langchain/browser/CreateAgentParams)。置于重载签名中的附加类型会按 `responseFormat` 的形式推导输出，也会把智能体和中间件注册的工具、流转换器合并到返回类型。

## 返回值 {#returns}

返回已配置的 [`ReactAgent`](https://reference.langchain.com/javascript/langchain/browser/ReactAgent)。泛型从输出 schema、状态、上下文、中间件、工具和流转换器推导。

## 相关指南 {#related-docs}

- [智能体评估](https://docs.langchain.com/oss/javascript/langchain/test/evals)
- [用路由构建多来源知识库](https://docs.langchain.com/oss/javascript/langchain/multi-agent/router-knowledge-base)
- [用子智能体构建个人助理](https://docs.langchain.com/oss/javascript/langchain/multi-agent/subagents-personal-assistant)
- [构建按需加载技能的 SQL 助手](https://docs.langchain.com/oss/javascript/langchain/multi-agent/skills-sql-assistant)
- [用 LangChain 构建语音智能体](https://docs.langchain.com/oss/javascript/langchain/voice-agent)

## 示例 {#examples}

### 创建使用搜索工具的智能体 {#example-1}

```typescript
import { createAgent, tool } from "langchain";
import { z } from "zod";

const search = tool(
  ({ query }) => `Results for: ${query}`,
  {
    name: "search",
    description: "Search for information",
    schema: z.object({
      query: z.string().describe("The search query"),
    })
  }
);

const agent = createAgent({
  llm: "openai:gpt-4o",
  tools: [search],
});

const result = await agent.invoke({
  messages: [{ role: "user", content: "Search for ReAct agents" }],
});
```

### 用 Zod 声明结构化输出 {#example-2}

```typescript
import { createAgent } from "langchain";
import { z } from "zod";

const ContactInfo = z.object({
  name: z.string(),
  email: z.string(),
  phone: z.string(),
});

const agent = createAgent({
  llm: "openai:gpt-4o",
  tools: [],
  responseFormat: ContactInfo,
});

const result = await agent.invoke({
  messages: [{
    role: "user",
    content: "Extract: John Doe, john@example.com, (555) 123-4567"
  }],
});

console.log(result.structuredResponse);
// { name: 'John Doe', email: 'john@example.com', phone: '(555) 123-4567' }
```

### 流式读取更新 {#example-3}

```typescript
const stream = await agent.stream(
  { messages: [{ role: "user", content: "What's the weather?" }] },
  { streamMode: "values" }
);

for await (const chunk of stream) {
  // ...
}
```

### 使用 LangGraph 的 StateSchema {#example-4}

```typescript
import { createAgent } from "langchain";
import { StateSchema, ReducedValue } from "@langchain/langgraph";
import { z } from "zod";

const AgentState = new StateSchema({
  userId: z.string(),
  count: z.number().default(0),
  history: new ReducedValue(
    z.array(z.string()).default(() => []),
    { inputSchema: z.string(), reducer: (c, n) => [...c, n] }
  ),
});

const agent = createAgent({
  model: "openai:gpt-4o",
  tools: [searchTool],
  stateSchema: AgentState,
});
```

