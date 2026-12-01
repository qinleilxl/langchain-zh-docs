---
title: createMiddleware
kind: function
source: https://reference.langchain.com/javascript/langchain/browser/createMiddleware
descriptionZh: "创建中间件实例，并从配置自动推导 schema 和相关类型。"
status: translated
qualifiedName: "langchain/browser/createMiddleware"
version: 1.6.6
since: 1.6
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain/src/agents/middleware.ts#L77
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain/LICENSE
---

创建中间件实例，并从配置自动推导 schema 和相关类型。

## 签名 {#signature}

```typescript
export function createMiddleware<
  TSchema extends StateDefinitionInit | undefined = undefined,
  TContextSchema extends InteropZodObject | undefined = undefined,
  const TTools extends readonly (ClientTool | ServerTool)[] = readonly (
    | ClientTool
    | ServerTool
  )[],
  const TStreamTransformers extends ReadonlyArray<
    () => StreamTransformer<any>
  > = readonly [],
>(config: {
  name: string;
  stateSchema?: TSchema;
  contextSchema?: TContextSchema;
  tools?: TTools;
  streamTransformers?: TStreamTransformers;
  tracePolicy?: TracePolicy;
  wrapToolCall?: WrapToolCallHook<
    TSchema,
    NormalizeContextSchema<TContextSchema>
  >;

  wrapModelCall?: WrapModelCallHook<
    TSchema,
    NormalizeContextSchema<TContextSchema>
  >;
  beforeAgent?: BeforeAgentHook<
    TSchema,
    NormalizeContextSchema<TContextSchema>
  >;

  beforeModel?: BeforeModelHook<
    TSchema,
    NormalizeContextSchema<TContextSchema>
  >;

  afterModel?: AfterModelHook<TSchema, NormalizeContextSchema<TContextSchema>>;

  afterAgent?: AfterAgentHook<TSchema, NormalizeContextSchema<TContextSchema>>;
}): AgentMiddleware<
  TSchema,
  TContextSchema,
  NormalizeContextSchema<TContextSchema>,
  TTools,
  TStreamTransformers
>;
```

使用 [`AgentMiddleware`](https://reference.langchain.com/javascript/langchain/browser/AgentMiddleware) 向智能体添加生命周期钩子、模型或工具调用包装、额外工具和流转换器。

## 参数 {#parameters}

### `config` {#config}

必填。提供 `name`，以及所需的状态和上下文 schema、工具、流转换器、追踪策略和钩子。参见 [`AgentMiddleware`](https://reference.langchain.com/javascript/langchain/browser/AgentMiddleware) 的各个属性。

## 返回值 {#returns}

返回 [`AgentMiddleware`](https://reference.langchain.com/javascript/langchain/browser/AgentMiddleware) 实例，并保留所提供的状态、上下文、工具和流转换器的类型。

## 相关指南 {#related-docs}

- [为 Managed Deep Agents 添加自定义中间件](https://docs.langchain.com/langsmith/managed-deep-agents-middleware)
- [构建按需加载技能的 SQL 助手](https://docs.langchain.com/oss/javascript/langchain/multi-agent/skills-sql-assistant)
- [使用任务交接构建客服智能体](https://docs.langchain.com/oss/javascript/langchain/multi-agent/handoffs-customer-support)
- [CopilotKit](https://docs.langchain.com/oss/javascript/langchain/frontend/integrations/copilotkit)
- [自定义中间件](https://docs.langchain.com/oss/javascript/langchain/middleware/custom)

## 示例 {#examples}

### 使用 Zod 定义状态 {#example-1}

```typescript
const authMiddleware = createMiddleware({
  name: "AuthMiddleware",
  stateSchema: z.object({
    isAuthenticated: z.boolean().default(false),
  }),
  contextSchema: z.object({
    userId: z.string(),
  }),
  beforeModel: async (state, runtime) => {
    if (!state.isAuthenticated) {
      throw new Error("Not authenticated");
    }
  },
});
```

### 使用 StateSchema 定义状态 {#example-2}

```typescript
import { StateSchema, ReducedValue } from "@langchain/langgraph";

const historyMiddleware = createMiddleware({
  name: "HistoryMiddleware",
  stateSchema: new StateSchema({
    count: z.number().default(0),
    history: new ReducedValue(
      z.array(z.string()).default(() => []),
      { inputSchema: z.string(), reducer: (current, next) => [...current, next] }
    ),
  }),
  beforeModel: async (state, runtime) => {
    return { count: state.count + 1 };
  },
});
```

