---
title: AgentMiddleware
kind: interface
source: https://reference.langchain.com/javascript/langchain/browser/AgentMiddleware
descriptionZh: "定义可接入智能体执行流程的中间件。"
status: translated
qualifiedName: "langchain/browser/AgentMiddleware"
version: 1.6.6
since: 1.6
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain/src/agents/middleware/types.ts#L404
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain/LICENSE
---

定义可接入智能体执行流程的中间件。

## 签名 {#signature}

```typescript
export interface AgentMiddleware<
  TSchema extends StateDefinitionInit | undefined = any,
  TContextSchema extends
    | InteropZodObject
    | InteropZodDefault<InteropZodObject>
    | InteropZodOptional<InteropZodObject>
    | undefined = any,
  TFullContext = any,
  TTools extends readonly (ClientTool | ServerTool)[] = readonly (
    | ClientTool
    | ServerTool
  )[],
  TStreamTransformers extends ReadonlyArray<() => StreamTransformer<any>> =
    ReadonlyArray<() => StreamTransformer<any>>,
> {
  readonly [MIDDLEWARE_BRAND]: true;

  readonly "~middlewareTypes"?: MiddlewareTypeConfig<
    TSchema,
    TContextSchema,
    TFullContext,
    TTools,
    TStreamTransformers
  >;

  name: string;

  stateSchema?: TSchema;

  contextSchema?: TContextSchema;

  tools?: TTools;

  streamTransformers?: TStreamTransformers;

  tracePolicy?: TracePolicy;

  wrapToolCall?: WrapToolCallHook<TSchema, TFullContext>;

  wrapModelCall?: WrapModelCallHook<TSchema, TFullContext>;

  beforeAgent?: BeforeAgentHook<TSchema, TFullContext>;

  beforeModel?: BeforeModelHook<TSchema, TFullContext>;

  afterModel?: AfterModelHook<TSchema, TFullContext>;

  afterAgent?: AfterAgentHook<TSchema, TFullContext>;
}
```

通常用 [`createMiddleware`](https://reference.langchain.com/javascript/langchain/browser/createMiddleware) 创建中间件，在定义状态或上下文 schema 时保留类型推导。

## 属性 {#properties}

### `afterAgent` {#member-afterAgent-0}

类型：`AfterAgentHook<TSchema, TFullContext>`。智能体调用结束时运行一次，可在所有模型调用和工具执行完成后修改最终状态。

### `afterModel` {#member-afterModel-1}

类型：`AfterModelHook<TSchema, TFullContext>`。每次模型调用完成后、执行任何工具前运行，可更新状态，例如调整模型返回的工具调用参数。

### `beforeAgent` {#member-beforeAgent-2}

类型：`BeforeAgentHook<TSchema, TFullContext>`。智能体调用开始时运行一次，可在模型调用和工具执行开始前更新状态。

### `beforeModel` {#member-beforeModel-3}

类型：`BeforeModelHook<TSchema, TFullContext>`。每次模型调用前、`wrapModelCall` 之前运行，可更新智能体状态。

### `contextSchema` {#member-contextSchema-4}

类型：`TContextSchema`。只读的中间件上下文 schema，不在多次调用之间持久化。可使用 Zod 对象、可选或带默认值的 Zod 对象，也可省略。

### `name` {#member-name-5}

类型：`string`。中间件名称。同一个智能体的中间件名称必须唯一。

### `stateSchema` {#member-stateSchema-6}

类型：`TSchema`。定义中间件的状态。可使用 `InteropZodObject`、LangGraph 的 `StateSchema`（支持 `ReducedValue` 和 `UntrackedValue`）或 `AnnotationRoot`，也可省略。使用检查点保存器时，可跨调用存储状态。

### `streamTransformers` {#member-streamTransformers-7}

类型：`TStreamTransformers`。中间件注册的流转换器工厂。编译智能体时，与 `createAgent({ streamTransformers })` 提供的工厂合并。

### `tools` {#member-tools-8}

类型：`TTools`。中间件为智能体注册的额外工具。

### `tracePolicy` {#member-tracePolicy-9}

类型：`TracePolicy`。控制 `LangChainTracer` 向 LangSmith 发送哪些生命周期钩子数据。执行流程、流式输出和其他回调仍收到原始值。

```typescript
import { createMiddleware } from "langchain";
import { omitPayload } from "@langchain/core/tracers/tracer_langchain";

const middleware = createMiddleware({
  name: "PrivateMiddleware",
  tracePolicy: { processInputs: omitPayload },
  beforeModel: () => undefined,
});
```

### `wrapModelCall` {#member-wrapModelCall-10}

类型：`WrapModelCallHook<TSchema, TFullContext>`。以自定义逻辑包装模型调用。可在调用前修改请求、在发生错误时更换参数重试、处理响应，或实现缓存和日志等通用功能。

```typescript
wrapModelCall: async (request, handler) => {
  // Modify request before calling
  const modifiedRequest = { ...request, systemPrompt: "You are helpful" };

  try {
    // Call the model
    return await handler(modifiedRequest);
  } catch (error) {
    // Handle errors and retry with fallback
    const fallbackRequest = { ...request, model: fallbackModel };
    return await handler(fallbackRequest);
  }
}
```

### `wrapToolCall` {#member-wrapToolCall-11}

类型：`WrapToolCallHook<TSchema, TFullContext>`。以自定义逻辑包装工具调用。可在执行前修改参数、处理异常并重试、加工工具结果，或实现缓存、日志及认证。也可返回 `Command` 控制流程。钩子接收 [`ToolCallRequest`](https://reference.langchain.com/javascript/langchain/browser/ToolCallRequest) 和用于执行工具的处理函数。

```typescript
wrapToolCall: async (request, handler) => {
  console.log(`Calling tool: ${request.tool.name}`);
  console.log(`Tool description: ${request.tool.description}`);

  try {
    // Execute the tool
    const result = await handler(request);
    console.log(`Tool ${request.tool.name} succeeded`);
    return result;
  } catch (error) {
    console.error(`Tool ${request.tool.name} failed:`, error);
    // Could return a custom error message or retry
    throw error;
  }
}
```

```typescript
wrapToolCall: async (request, handler) => {
  // Check if user is authorized for this tool
  if (!request.runtime.context.isAuthorized(request.tool.name)) {
    return new ToolMessage({
      content: "Unauthorized to call this tool",
      tool_call_id: request.toolCall.id,
    });
  }
  return handler(request);
}
```

```typescript
const cache = new Map();
wrapToolCall: async (request, handler) => {
  const cacheKey = `${request.tool.name}:${JSON.stringify(request.toolCall.args)}`;
  if (cache.has(cacheKey)) {
    return cache.get(cacheKey);
  }
  const result = await handler(request);
  cache.set(cacheKey, result);
  return result;
}
```

## 示例 {#examples}

```typescript
const middleware = createMiddleware({
  name: "myMiddleware",
  stateSchema: z.object({ count: z.number() }),
  tools: [myTool],
});
```

