---
title: AgentTypeConfig
kind: interface
source: https://reference.langchain.com/javascript/langchain/browser/AgentTypeConfig
descriptionZh: "在一个接口中汇总智能体的泛型配置。"
status: translated
qualifiedName: "langchain/browser/AgentTypeConfig"
version: 1.6.6
since: 1.6
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain/src/agents/types.ts#L93
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain/LICENSE
---

在一个接口中汇总智能体的泛型配置。

## 签名 {#signature}

```typescript
export interface AgentTypeConfig<
  TResponse extends Record<string, any> | ResponseFormatUndefined =
    | Record<string, any>
    | ResponseFormatUndefined,
  TState extends StateDefinitionInit | undefined =
    | StateDefinitionInit
    | undefined,
  TContext extends AnyAnnotationRoot | InteropZodObject =
    | AnyAnnotationRoot
    | InteropZodObject,
  TMiddleware extends readonly AnyAgentMiddleware[] =
    readonly AnyAgentMiddleware[],
  TTools extends readonly (ClientTool | ServerTool)[] = readonly (
    | ClientTool
    | ServerTool
  )[],
  TStreamTransformers extends ReadonlyArray<() => StreamTransformer<any>> =
    ReadonlyArray<() => StreamTransformer<any>>,
> {
  Response: TResponse;
  State: TState;
  Context: TContext;
  Middleware: TMiddleware;
  Tools: TTools;
  StreamTransformers: TStreamTransformers;
}
```

集中声明输出、状态和上下文等类型后，各函数不必逐一列出相同的泛型参数。新增类型参数时也只需要调整这项配置。

## 属性 {#properties}

### `Context` {#member-Context-0}

类型：`TContext`。智能体运行上下文的 schema 类型。

### `Middleware` {#member-Middleware-1}

类型：`TMiddleware`。中间件数组的类型。

### `Response` {#member-Response-2}

类型：`TResponse`。用 `responseFormat` 时的结构化响应类型。

### `State` {#member-State-3}

类型：`TState`。智能体自定义状态的 schema 类型。

### `StreamTransformers` {#member-StreamTransformers-4}

类型：`TStreamTransformers`。流转换器工厂元组，用于推导 `streamEvents(..., { version: "v3" })` 返回流上的 `run.extensions`。

### `Tools` {#member-Tools-5}

类型：`TTools`。智能体与中间件注册的工具合并后的类型。

## 示例 {#examples}

```typescript
// Define a type configuration
type MyAgentTypes = AgentTypeConfig<
  { name: string; email: string },  // Response type
  typeof MyStateSchema,              // State schema
  typeof MyContextSchema,            // Context schema
  typeof myMiddleware,               // Middleware array
  typeof myTools,                    // Tools array
  typeof myStreamTransformers        // Stream transformer factories
>;

// Use with ReactAgent
const agent: ReactAgent<MyAgentTypes> = createAgent({ ... });
```

